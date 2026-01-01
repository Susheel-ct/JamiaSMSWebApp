/*..... Function for upload excel Sheet ......*/
function Upload() {
	var fileUpload = document.getElementById("fileUpload");
	var regex = /^([a-zA-Z0-9\s_\\.\-:])+(.xls|.xlsx)$/;
	if (regex.test(fileUpload.value.toLowerCase())) {
		if (typeof (FileReader) != "undefined") {
			var reader = new FileReader();
			//For Browsers other than IE.
			if (reader.readAsBinaryString) {
				reader.onload = function (e) {
					ProcessExcel(e.target.result);
				};
				reader.readAsBinaryString(fileUpload.files[0]);
			}
			else {
				//For IE Browser.
				reader.onload = function (e) {
					var data = "";
					var bytes = new Uint8Array(e.target.result);
					for (var i = 0; i < bytes.byteLength; i++) {
						data += String.fromCharCode(bytes[i]);
					}
					ProcessExcel(data);
				};
				reader.readAsArrayBuffer(fileUpload.files[0]);
			}
		}
		else {
			console.log("This browser does not support HTML5.")

			$("#snackbar").html('This browser does not support HTML5.').css('background-color', '#f44336');
			var x = document.getElementById("snackbar");
			x.className = "show";
			setTimeout(function () { x.className = x.className.replace("show", ""); }, 3000);
		}
	}
	else {
		console.log("Please upload a valid Excel file.")
		
		$("#snackbar").html('Please upload a valid Excel file...').css('background-color', '#f44336');
		var x = document.getElementById("snackbar");
		x.className = "show";
		setTimeout(function () { x.className = x.className.replace("show", ""); }, 3000);
	}
};

/*..... Function for Get Column Name .....*/
function ProcessExcel(data) {
	var workbook = XLSX.read(data, { type: 'binary' });
	// Fetch the name of the first sheet
	var firstSheet = workbook.SheetNames[0];
	let alphabet = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
	var worksheet = workbook.Sheets[firstSheet];
	console.log("worksheet" + "   " + worksheet);

	let maxColumn = worksheet["!ref"].split(":")[1].replace(/\d+/g, '');
	console.log("maxColumn" + "  " + maxColumn);

	let arrLength = alphabet.findIndex(val => val === maxColumn);
	console.log("arrLength" + "  " + arrLength);

	var kkk = [];
	var cells = Object.keys(worksheet);
	console.log("cells", cells);

	// Ensure we loop within the bounds of cells
	for (var m = 0; m <= arrLength+1; m++) {
		if (cells[m] && cells[m].indexOf('1') > -1) { // Check if cell[m] exists and has '1' in it
			console.log("cells1", cells[m]);
			kkk.push(worksheet[cells[m]].v); // Contains all column names
		}
	}
	var kkk1 = kkk.map(col => col.toLowerCase());
	var requiredColumns = ["amount", "enrolmentNumber"];
	var missingColumns = requiredColumns.filter(col => !kkk1.includes(col.toLowerCase()));

	if (missingColumns.length > 0) {
		alert("The following required columns are missing: " + missingColumns.join(", ") + " in your excel sheet.");
		return; // Stop processing further if the required columns are missing
	}

	$.ajax({
		url: baseURL + "importToExcelFeeDetail/GetAllColumnName",
		method: "POST",
		headers: {
			accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
		},
		success: function (data, headers) {
			$.each(data.responseValue.coulmnList, function (i, val) {
				var call = '<option value="' + val.name + '">' + val.name + '</option>';
				var call1 = val.name;

				$(call).appendTo('.sourceSelect');
				$(call1).appendTo('.menus');
			});
		},
		error: function (errorThrown) {
			// Handle error
		}
	});

	var test = JSON.stringify(worksheet);

	// Read all rows from the first sheet into a JSON array
	var excelRows = XLSX.utils.sheet_to_row_object_array(workbook.Sheets[firstSheet]);

	document.getElementById('total_count').innerHTML = kkk.length;

	// Create a table element
	var table = document.createElement("table");
	table.border = "1";
	table.classList.add("table", "table-striped");
	table.id = "example-table";

	// Add the header row
	var row = table.insertRow(-1);
	var row1 = table.insertRow(-1);
	row1.style.backgroundColor = "#7397f9";

	// Add the header cells
	var count = '0';
	for (var i = 0; i < kkk.length; i++) {
		console.log(kkk.length);
		count++;
		var ids = "header" + count;
		var headerCell = document.createElement("TH");
		headerCell.id = "header" + count;

		var headerCell1 = document.createElement("TD");

		headerCell1.innerHTML = '<select class="sourceSelect" style="background-color:white!important;color:black!important;" onchange="thchange(this.value,this.id)" id=' + ids + '><option value="">-Select-</option></select>';

		console.log(headerCell);

		checkColumn();
		function checkColumn() {
			// Define the correct column names, normalize to lowercase for comparison
			var validColumns = [
				"enrolmentNumber",
				"candidateName",
				"category",
				"dateOfTransfer",
				"UTRRefChequeDD",
				"accountHolderName",
				"accountNumber",
				"bankName",
				"amount",
				"mobileNumber"
			];

			var normalizedValidColumns = validColumns.map(function (col) {
			/*	return col.toLowerCase();*/
				return col;
			});

			// Normalize the current Excel column name to lowercase
			/*	var normalizedExcelColumn = kkk[i].toLowerCase();*/
			var normalizedExcelColumn = kkk[i];

			// Check if the current Excel column matches any valid column
			var match = normalizedValidColumns.some(function (validColumn) {
				return normalizedExcelColumn === validColumn;
			});

			if (match) {
				// If a valid match is found, set the header to the actual Excel column name
				console.log('Match found:', kkk[i]);
				headerCell.innerHTML = kkk[i];
			} else {
				// If no match, mark as 'Not Defined'
				console.log('No valid match for:', kkk[i]);
				headerCell.innerHTML = "Not Defined";
				headerCell.style.backgroundColor = "red";
			}
		}
		row1.appendChild(headerCell1);
		row.appendChild(headerCell);
	}

	// Add the data rows from the Excel file
	for (var j = 0; j < excelRows.length; j++) {
		var row = table.insertRow(-1);

		for (var i = 0; i < kkk.length; i++) {
			var cell = row.insertCell(-1);

			if (excelRows[j][kkk[i]] === undefined) {
				cell.innerHTML = "";
			} else {
				cell.innerHTML = excelRows[j][kkk[i]];
			}
		}
	}

	var dvExcel = document.getElementById("dvExcel");
	dvExcel.innerHTML = "";
	dvExcel.appendChild(table);
}

/*..... Function for Get header Name  .....*/
function thchange(val, id) {
	
	var total_count = document.getElementById('total_count').innerHTML;
	var countt = '0';
	document.getElementById(id).innerHTML = val;
	document.getElementById(id).style.backgroundColor = "white";

	for (var k = 1; k < total_count + 1; k++) {
		var id_td = "header" + k;
		
		var jjj = document.getElementById(id_td).innerHTML;


		console.log("jjj", jjj)
		console.log("val", val)
		if (jjj == val && id_td != id) {
			document.getElementById(id_td).style.backgroundColor = "red";
		}
		if (jjj == val && id_td == id) {
			document.getElementById(id_td).style.backgroundColor = "#eeeef5";
		}
	}
}

/*..... Function for Submit Excel data  .....*/
function uploadExcelData() {
	var excelValues = "";
	var table = $('#example-table').tableToJSON();
	var isInvalidAmount = false;
	var isInvalidEnrollment = false;
	for (var js = 1; js < table.length; js++) {
		let filteredRow = {};
		
		for (let key in table[js]) {
		
			// Validate 'amount' column
			if (key === 'amount') {
				if (!isValidDecimal(table[js][key])) {
					isInvalidAmount = true;
					alert("Please provide a valid decimal number for each entry. Ensure all 'Amount' details are filled.");
					break;
				}
			}
			if (key === 'enrolmentNumber' && !table[js][key]) {
				isInvalidEnrollment = true;
				alert("Please provide an enrollment number for each entry.");
				break;
			}
			if (key !== 'not defined' && key !== "") {
				filteredRow[key] = table[js][key];
			}
		}
		//if (isInvalidAmount) {
		//	return; 
		//}
		if (isInvalidAmount || isInvalidEnrollment) {
			return;
		}
		excelValues += JSON.stringify(filteredRow) + ",";
	}

	// Remove the trailing comma and prepare the table data
	excelValuesNew = excelValues.slice(0, -1);
	var tableObject = "[" + excelValuesNew + "]";
	var tableData = JSON.parse(tableObject);

	// Check if the data is empty
	var isEmpty = tableData.every(function (item) {
		return Object.keys(item).length === 0 && item.constructor === Object;
	});

	if (isEmpty) {
		alert("The data is empty. Please provide valid input.");
		return;
	}

	var excelData = {
		userId: JSON.parse(localStorage.getItem('userDetails')).userId,
		dtStudentMaster: JSON.stringify(tableData)
	};

	// Proceed with the AJAX request to save the data
	$.ajax({
		url: baseURL + "importToExcelFeeDetail/insertFeeDetail",
		method: "POST",
		contentType: "application/json",
		dataType: 'json',
		headers: { accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken },
		data: JSON.stringify(excelData),
		beforeSend: function () {
			$(".loader").show();
		},
		success: function (data, headers) {
			alert("Save Successfully !!");
			$("#snackbar").html('Uploaded Successfully...').css('background-color', '#4CAF50');
			window.location.reload();
			var x = document.getElementById("snackbar");
			x.className = "show";
			setTimeout(function () { x.className = x.className.replace("show", ""); }, 3000);
		},
		complete: function () {
			$('.loader').hide();
		},
		error: function (errorThrown) {
			$("#snackbar").html(errorThrown.responseJSON).css('background-color', '#f44336');
			var x = document.getElementById("snackbar");
			x.className = "show";
			setTimeout(function () { x.className = x.className.replace("show", ""); }, 3000);
		}
	});
}

/*..... Function to check if a value is a valid decimal .....*/
function isValidDecimal(value) {
	var decimalPattern = /^\d+(\.\d{1,2})?$/; 
	return decimalPattern.test(value);
}






















function ProcessExcel28(data) {
	var workbook = XLSX.read(data, {
		type: 'binary'
	});
	//Fetch the name of First Sheet.
	var firstSheet = workbook.SheetNames[0];
	let alphabet = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]
	var worksheet = workbook.Sheets[firstSheet];
	console.log("worksheet" + "   " + worksheet)
	let maxColumn = worksheet["!ref"].split(":")[1].replace(/\d+/g, '')
	console.log("maxColumn" + "  " + maxColumn)
	let arrLength = alphabet.findIndex(val => val === maxColumn)
	var kkk = [];
	var cells = Object.keys(worksheet);
	console.log("arrLength" + "  " + arrLength)
	console.log("cells", cells)
	for (var m = 0; m <= arrLength + 1; m++) {
		if (cells[m].indexOf('1') > -1) {

			console.log("cells1", cells[m])
			kkk.push(worksheet[cells[m]].v); //Contails all column names
		}
	}
	$.ajax({
		url: baseURL + "importToExcelFeeDetail/GetAllColumnName",
		method: "POST",
		headers: {
			accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
		},
		success: function (data, headers) {
			$.each(data.responseValue.coulmnList, function (i, val) {

				var call = '<option value="' + val.name + '">' + val.name + '</option>';
				var call1 = val.name;

				$(call).appendTo('.sourceSelect');
				$(call1).appendTo('.menus');

			});
		},
		error: function (errorThrown) {

		}
	});

	var test = JSON.stringify(worksheet);

	//Read all rows from First Sheet into an JSON array.
	var excelRows = XLSX.utils.sheet_to_row_object_array(workbook.Sheets[firstSheet]);

	document.getElementById('total_count').innerHTML = kkk.length;

	//Create a HTML Table element.
	var table = document.createElement("table");
	table.border = "1"

	table.classList.add("table", "table-striped");

	table.id = "example-table";

	//Add the header row.
	var row = table.insertRow(-1);
	var row1 = table.insertRow(-1);
	row1.style.backgroundColor = "#7397f9"

	//Add the header cells.
	var count = '0';
	for (var i = 0; i < kkk.length; i++) {
		console.log(kkk.length)
		count++;
		var ids = "header" + count;
		var headerCell = document.createElement("TH");
		headerCell.id = "header" + count;

		var headerCell1 = document.createElement("TD");

		headerCell1.innerHTML = '<select class="sourceSelect" style="background-color:white!important;color:black!important;" onchange="thchange(this.value,this.id)" id=' + ids + '><option value="">-Select-</option></select>';

		console.log(headerCell);

		checkColumn();
		//function checkColumn() {
		//	var str = "candidateName,enrolmentNumber,category,dateOfTransfer,UTRRefChequeDD,accountHolderName,accountNumber,bankName,amount,mobileNumber";
		//	var str_new = str.toLowerCase();
		//	console.log("Fixhead", str_new)
		//	console.log("Excel",kkk[i])
		//	var res = str_new.match(kkk[i].toLowerCase());
		//	if (res) {
		//		console.log('testHead',kkk[i])
		//		headerCell.innerHTML = kkk[i];
		//	}
		//	else {
		//		headerCell.innerHTML = "Not Defined";
		//		headerCell.style.backgroundColor = "red";
		//	}
		//}
		function checkColumn() {
			// Define the correct column names, normalize to lowercase for comparison
			var validColumns = [
				"enrolmentNumber",
				"candidateName",
				"category",
				"dateOfTransfer",
				"UTRRefChequeDD",
				"accountHolderName",
				"accountNumber",
				"bankName",
				"amount",
				"mobileNumber"
			];

			var normalizedValidColumns = validColumns.map(function (col) {
				return col.toLowerCase();
			});

			// Normalize the current Excel column name to lowercase
			var normalizedExcelColumn = kkk[i].toLowerCase();

			// Check if the current Excel column matches any valid column
			var match = normalizedValidColumns.some(function (validColumn) {
				return normalizedExcelColumn === validColumn;
			});

			if (match) {
				// If a valid match is found, set the header to the actual Excel column name
				console.log('Match found:', kkk[i]);
				headerCell.innerHTML = kkk[i];
			} else {
				// If no match, mark as 'Not Defined'
				console.log('No valid match for:', kkk[i]);
				headerCell.innerHTML = "Not Defined";
				headerCell.style.backgroundColor = "red";
			}
		}
		row1.appendChild(headerCell1);
		row.appendChild(headerCell);

	}
	//Add the data rows from Excel file.

	for (var j = 0; j < excelRows.length; j++) {
		var row = table.insertRow(-1);

		for (var i = 0; i < kkk.length; i++) {
			var cell = row.insertCell(-1);

			if (excelRows[j][kkk[i]] == undefined) {
				cell.innerHTML = "";
			}
			else {
				cell.innerHTML = excelRows[j][kkk[i]];
			}
		}
	}

	var dvExcel = document.getElementById("dvExcel");

	dvExcel.innerHTML = "";
	dvExcel.appendChild(table);
};
function uploadExcelDatabackup() {

	var excelValues = "";
	var table = $('#example-table').tableToJSON();
	//alert(JSON.stringify(table));

	// Filter out columns with 'not defined'
	for (var js = 1; js < table.length; js++) {

		let filteredRow = {};
		for (let key in table[js]) {

			if (key.toLowerCase() !== 'not defined') {
				if (key.toLowerCase() !== "") {
					filteredRow[key] = table[js][key];
				}
			}
		}

		excelValues += JSON.stringify(filteredRow) + ",";
	}

	excelValuesNew = excelValues.slice(0, -1);

	var tableObject = "[" + excelValuesNew + "]";

	var tableData = JSON.parse(tableObject);

	var isEmpty = tableData.every(function (item) {
		return Object.keys(item).length === 0 && item.constructor === Object;
	});
	console.log("tableData" + tableData)
	if (isEmpty) {
		alert("The data is empty. Please provide valid input.");
		return
	}
	else {

	}
	var excelData = {
		userId: JSON.parse(localStorage.getItem('userDetails')).userId,
		dtStudentMaster: JSON.stringify(tableData)
	}
	console.log(excelData)

	$.ajax({
		url: baseURL + "importToExcelFeeDetail/insertFeeDetail",
		method: "POST",
		contentType: "application/json",
		dataType: 'json',
		headers: { accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken },
		data: JSON.stringify(excelData),

		beforeSend: function () {
			$(".loader").show();
		},
		success: function (data, headers) {
			alert("Save Sucessfully !!");
			$("#snackbar").html('Uploaded Succesfully...').css('background-color', '#4CAF50');
			var x = document.getElementById("snackbar");
			x.className = "show";
			setTimeout(function () { x.className = x.className.replace("show", ""); }, 3000);
		},
		complete: function () {
			$('.loader').hide();
		},
		error: function (errorThrown) {
			//alert('error');
			$("#snackbar").html(errorThrown.responseJSON).css('background-color', '#f44336');
			var x = document.getElementById("snackbar");
			x.className = "show";
			setTimeout(function () { x.className = x.className.replace("show", ""); }, 3000);
			//alert(errorThrown.responseJSON);
			//console.log(errorThrown);
		}
	});

}
function ProcessExcelBackup(data) {
	var workbook = XLSX.read(data, {
		type: 'binary'
	});
	//var firstSheet = workbook.SheetNames[0];
	//var worksheet = workbook.Sheets[firstSheet];
	//var kkk = [];
	//var cells = Object.keys(worksheet);
	//for (var m = 0; m < cells.length; m++) {
	//	if (cells[m].indexOf('1') > -1) {
	//		kkk.push(worksheet[cells[m]].v); //Contails all column names
	//	}
	//}
	//Fetch the name of First Sheet.
	var firstSheet = workbook.SheetNames[0];

	let alphabet = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]


	var worksheet = workbook.Sheets[firstSheet];
	// alert(worksheet);
	let maxColumn = worksheet["!ref"].split(":")[1].replace(/\d+/g, '')
	console.log("maxColumn" + maxColumn)
	let arrLength = alphabet.findIndex(val => val === maxColumn)

	var kkk = [];

	var cells = Object.keys(worksheet);

	//alert(worksheetObject.keys);

	for (var m = 0; m <= arrLength + 1; m++) {
		if (cells[m].indexOf('1') > -1) {
			kkk.push(worksheet[cells[m]].v); //Contails all column names
		}
	}
	$.ajax({
		url: baseURL + "importToExcelFeeDetail/GetAllColumnName",
		method: "POST",
		headers: {
			accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
		},
		success: function (data, headers) {
			$.each(data.responseValue.coulmnList, function (i, val) {
				console.log(data.responseValue.coulmnList)
				var call = '<option value="' + val.name + '">' + val.name + '</option>';
				var call1 = val.name;
				$(call).appendTo('.sourceSelect');
				$(call1).appendTo('.menus');
			});
		},
		error: function (errorThrown) {

		}
	});

	var test = JSON.stringify(worksheet);

	//Read all rows from First Sheet into an JSON array.
	var excelRows = XLSX.utils.sheet_to_row_object_array(workbook.Sheets[firstSheet]);

	document.getElementById('total_count').innerHTML = kkk.length;

	//Create a HTML Table element.
	var table = document.createElement("table");
	table.border = "1"

	table.classList.add("table", "table-striped");

	table.id = "example-table";

	//Add the header row.
	var row = table.insertRow(-1);
	var row1 = table.insertRow(-1);
	row1.style.backgroundColor = "#7397f9"

	//Add the header cells.
	var count = '0';
	for (var i = 0; i < kkk.length; i++) {
		console.log(kkk.length)
		count++;
		var ids = "header" + count;
		var headerCell = document.createElement("TH");
		headerCell.id = "header" + count;

		var headerCell1 = document.createElement("TD");

		headerCell1.innerHTML = '<select class="sourceSelect" style="background-color:white!important;color:black!important;" onchange="thchange(this.value,this.id)" id=' + ids + '><option value="">-Select-</option></select>';

		console.log(headerCell);

		checkColumn();
		function checkColumn() {
			var str = "candidateName,enrolmentNumber,category,dateOfTransfer,UTRRefChequeDD,accountHolderName,accountNumber,bankName,amount,mobileNumber";
			var str_new = str.toLowerCase();
			var res = str_new.match(kkk[i].toLowerCase());
			if (res) {
				console.log(kkk[i])
				headerCell.innerHTML = kkk[i];
			}
			else {
				headerCell.innerHTML = "Not Defined";
				headerCell.style.backgroundColor = "red";
			}
		}
		row1.appendChild(headerCell1);
		row.appendChild(headerCell);

	}
	//Add the data rows from Excel file.

	for (var j = 0; j < excelRows.length; j++) {
		var row = table.insertRow(-1);

		for (var i = 0; i < kkk.length; i++) {
			var cell = row.insertCell(-1);

			if (excelRows[j][kkk[i]] == undefined) {
				cell.innerHTML = "";
			}
			else {
				cell.innerHTML = excelRows[j][kkk[i]];
			}
		}
	}

	var dvExcel = document.getElementById("dvExcel");

	dvExcel.innerHTML = "";
	dvExcel.appendChild(table);
};


