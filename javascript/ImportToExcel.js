// JavaScript Document
$(document).ready(function () {
	getSessionList();
	getCourseList();
	getBatchList();
});
function Upload() {
	//Reference the FileUpload element.
	var fileUpload = document.getElementById("fileUpload");

	//Validate whether File is valid Excel file.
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
			} else {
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
		} else {
			//alert("This browser does not support HTML5.");
			$("#snackbar").html('This browser does not support HTML5.').css('background-color', '#f44336');
			var x = document.getElementById("snackbar");
			x.className = "show";
			setTimeout(function () { x.className = x.className.replace("show", ""); }, 3000);
		}
	} else {
		//alert("Please upload a valid Excel file.");
		$("#snackbar").html('Please upload a valid Excel file...').css('background-color', '#f44336');
		var x = document.getElementById("snackbar");
		x.className = "show";
		setTimeout(function () { x.className = x.className.replace("show", ""); }, 3000);
	}
};
function ProcessExcelBackup(data) {
	//Read the Excel File data.
	$('#courseDetails').show();
	var workbook = XLSX.read(data, {
		type: 'binary'
	});

	//Fetch the name of First Sheet.
	var firstSheet = workbook.SheetNames[0];

	let alphabet = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]


	var worksheet = workbook.Sheets[firstSheet];
	// alert(worksheet);
	let maxColumn = worksheet["!ref"].split(":")[1].replace(/\d+/g, '')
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
		url: baseURL +"ImportToExcel/GetAllColumnName",
		method: "POST",
		headers: {//userId: sessionStorage.getItem('userid'),
			accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
		},
		success: function (data, headers) {
			//alert("success");
			$.each(data.responseValue.coulmnList, function (i, val) {

				var call = '<option value="' + val.name + '">' + val.name + '</option>';
				var call1 = val.name;
				//alert(call1);
				$(call).appendTo('.sourceSelect');
				$(call1).appendTo('.menus');

			});

		},
		error: function (errorThrown) {
			//alert(errorThrown);
		}
	});

	var test = JSON.stringify(worksheet);
	//console.log(test);

	//Read all rows from First Sheet into an JSON array.
	var excelRows = XLSX.utils.sheet_to_row_object_array(workbook.Sheets[firstSheet]);
	//console.log(excelRows);

	//var kkk=Object.keys(excelRows[0]);
	//console.log(kkk);
	document.getElementById('total_count').innerHTML = kkk.length;

	//console.log(excelRows[0][kkk[2]]);

	//Create a HTML Table element.
	var table = document.createElement("table");
	table.border = "1"

	table.id = "example-table";


	//Add the header row.
	var row = table.insertRow(-1);
	var row1 = table.insertRow(-1);
	row1.style.backgroundColor = "black"
	//alert(excelRows.length);

	//Add the header cells.
	var count = '0';
	for (var i = 0; i < kkk.length; i++) {
		count++;
		var ids = "header" + count;
		var headerCell = document.createElement("TH");
		headerCell.id = "header" + count;

		var headerCell1 = document.createElement("TD");




		headerCell1.innerHTML = '<select class="sourceSelect" style="background-color: slategray!important;color: greenyellow!important;" onchange="thchange(this.value,this.id)" id=' + ids + '><option value="">-Select-</option></select>';
		console.log(headerCell);



		checkColumn();

		function checkColumn() {

			var str = "enrollmentNo,Name,adharNo,fatherName,mobileNo,dob,email,gender";

			var str_new = str.toLowerCase();

			var res = str_new.match(kkk[i].toLowerCase());
			if (res) {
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
		//Add the data row.
		var row = table.insertRow(-1);
		//alert(i);
		//Add the data cells.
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
	//alert(dvExcel.val);
	dvExcel.innerHTML = "";
	dvExcel.appendChild(table);

};
////////////////////////////////////////////////////////////////////////script////////////////////////////////////////////////////////////////////
function thchange(val, id) {

	var total_count = document.getElementById('total_count').innerHTML;

	var countt = '0';

	//alert(total_count);

	document.getElementById(id).innerHTML = val;
	document.getElementById(id).style.backgroundColor = "white";

	for (var k = 1; k < total_count + 1; k++) {

		var id_td = "header" + k;
		//alert(id_td);
		var jjj = document.getElementById(id_td).innerHTML;
		//alert(jjj);

		if (jjj == val && id_td != id) {
			document.getElementById(id_td).style.backgroundColor = "red";

		}
		if (jjj == val && id_td == id) {
			document.getElementById(id_td).style.backgroundColor = "white";

		}
	}
}
//////////////////////////////////////////////////////////////////////script///////////////////////////////////////////////////////////////////////////
//$('#convert-table').click( function() {
function uploadExcelData() {
	//alert("click");
	var excelValues = "";

	var table = $('#example-table').tableToJSON();

	//alert(JSON.stringify(table));

	// Filter out columns with 'not defined'
	for (var js = 1; js < table.length; js++) {
		// Create a new object excluding keys with 'not defined'
		let filteredRow = {};
		for (let key in table[js]) {

			if (key.toLowerCase() !== 'not defined') {
				if (key.toLowerCase() !== "") {
					filteredRow[key] = table[js][key];
                }
				
			}
		}

		// Add filtered row to the excelValues string
		excelValues += JSON.stringify(filteredRow) + ",";
	}

	//for (var js = 1; js < table.length; js++) {
	//	excelValues += JSON.stringify(table[js]) + ",";

	//}

	//alert(excelValues);
	excelValuesNew = excelValues.slice(0, -1);
	//alert(excelValuesNew);
	var tableObject = "[" + excelValuesNew + "]";

	//console.log(tableObject);

	var tableData = JSON.parse(tableObject);

	
		// Check if the array is empty or all objects are empty
	var isEmpty = tableData.every(function (item) {
			return Object.keys(item).length === 0 && item.constructor === Object;
		});

	if (isEmpty) {
		alert("The data is empty. Please provide valid input.");
		return
	} else {
		// Proceed with your logic here
	}
	//alert(tableData);
	/*validateSelection();*/

	let batch = document.getElementById("ddlBatch").value;
	let session = document.getElementById("ddlSession").value;
	let course = document.getElementById("ddlCourse").value;
	let semester = document.getElementById("ddlSemester").value;

	let warningMessage = '';

	if (!batch) {
		warningMessage += "Please select a Batch.\n";
	}
	if (!session) {
		warningMessage += "Please select a Session.\n";
	}
	if (!course) {
		warningMessage += "Please select a Course.\n";
	}
	if (!semester) {
		warningMessage += "Please select a Semester.\n";
	}

	if (warningMessage) {
		alert(warningMessage);
		return 
	}
	var excelData = {
		batchId: batch,
		sessionId: session,
		courseId: course,
		semesterId: semester,
		userId: JSON.parse(localStorage.getItem('userDetails')).userId,
		dtStudentMaster: JSON.stringify(tableData)
	}

	// var sss = JSON.stringify(excelData);
	// alert(sss);
	console.log(excelData)

	$.ajax({
		url: baseURL +"ImportToExcel/ImportData",
		method: "POST",
		contentType: "application/json",
		dataType: 'json',
		headers: { accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken },
		data: JSON.stringify(excelData),

		beforeSend: function () {
			$(".loader").show();
		},
		success: function (data, headers) {
			alert("success");
			// console.log(sss);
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
function validateSelection() {
	let batch = document.getElementById("ddlBatch").value;
	let session = document.getElementById("ddlSession").value;
	let course = document.getElementById("ddlCourse").value;
	let semester = document.getElementById("ddlSemester").value;

	let warningMessage = '';

	if (!batch) {
		warningMessage += "Please select a Batch.\n";
	}
	if (!session) {
		warningMessage += "Please select a Session.\n";
	}
	if (!course) {
		warningMessage += "Please select a Course.\n";
	}
	if (!semester) {
		warningMessage += "Please select a Semester.\n";
	}

	if (warningMessage) {
		alert(warningMessage);
		return false;
	}

	return true;
}
var getBatchList = function () {
	$.ajax({
		url: baseURL + "SessionMaster/GetAllSession",
		method: "POST",
		headers: {
			accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
		}, complete: function () {
		},
		success: function (data) {

			var sessionMaster = splitString(data.responseValue.sessionMaster);
			$('#ddlBatch option').remove();
			$('#ddlBatch').append($('<option value="">Batch*</option>'));
			$.each(sessionMaster, function () {
				$('#ddlBatch').append($('<option value="' + this.id + '">' + this.session + '</option>'));
			});
			//$('#btnSearch').attr("disabled", false);
			//$('#dtStudentMarksUpdate').hide();
		}, error: function (error) {
			alert(error.responseJSON);
		}, failure: function (data) {
			console.log(data);
		}
	});
}
function splitString(list) {
	var sessionArr = [];
	$.each(list, function (i) {
		var arr = this.session.split('-');
		sessionArr.push({
			id: this.id,//session id
			session: arr[0]
		});
	});

	//console.log(sessionArr);
	return sessionArr;
}
//---get courselist from CourseMaster---
var getCourseList = function () {

	var obj = {
		userId: JSON.parse(localStorage.getItem('userDetails')).userId
	}

	$.ajax({
		url: baseURL + "CourseMaster/GetAllCourse",
		method: "POST",
		data: obj,
		headers: {
			accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
		}, complete: function () {
		},
		success: function (data) {
			$('#ddlCourse option').remove();
			$('#ddlCourse').append($('<option value="">Course*</option>'));
			$.each(data.responseValue.courseMaster, function () {
				$('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
			});
		}, error: function (error) {
			alert(error.responseJSON);
		}, failure: function (data) {
			console.log(data);
		}
	});
}
//---getsemesterList from SemesterMasst---
var getSemList = function (semId) {
	if ($('#ddlCourse option:selected').val() !== 'select' && $('#ddlCourse option:selected').val() !== 0) {
		var semObj = {
			courseId: $('#ddlCourse option:selected').val()
		}
		$.ajax({
			url: baseURL + "SemesterMaster/GetSemesterById",
			method: "POST",
			data: JSON.stringify(semObj),
			contentType: "application/json; charset=utf-8",
			headers: {
				accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
			},
			success: function (data, headers) {
				$('#ddlSemester option').remove();
				$('#ddlSemester').append($('<option value="">Semester*</option>'));
				$.each(data.responseValue.semesterMaster, function () {
					$('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
				});
			}, complete: function () {
				if (semId) {
					$('#ddlSemester').val(semId);
				}

			}, error: function (error) {
				alert(error.responseJSON);
			}, failure: function (data) {
				console.log(data);
			}
		});
	}
}
//---get sessionlist from sessionMaster---
var getSessionList = function () {
	$.ajax({
		url: baseURL + "SessionMaster/GetAllSession",
		method: "POST",
		headers: {
			accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
		}, complete: function () {
		},
		success: function (data) {
			$('#ddlSession option').remove();
			$('#ddlSession').append($('<option value="">Session*</option>'));
			$.each(data.responseValue.sessionMaster, function () {
				$('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
			});
		}, error: function (error) {
			alert(error.responseJSON);
		}, failure: function (data) {
			console.log(data);
		}
	});
}
//});
function ProcessExcel(data) {
	//Read the Excel File data.
	$('#courseDetails').show();
	var workbook = XLSX.read(data, {
		type: 'binary'
	});

	//Fetch the name of First Sheet.
	var firstSheet = workbook.SheetNames[0];



	var worksheet = workbook.Sheets[firstSheet];
	// alert(worksheet);
	//console.log(worksheet);
	var kkk = [];

	var cells = Object.keys(worksheet);

	//alert(worksheetObject.keys);

	for (var m = 0; m < cells[row]; m++) {
		if (cells[m].indexOf('1') > -1) {
			kkk.push(worksheet[cells[row]].v); //Contails all column names
		}
	}

	$.ajax({
		url: baseURL + "ImportToExcel/GetAllColumnName",
		method: "POST",
		headers: {//userId: sessionStorage.getItem('userid'),
			accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
		},
		success: function (data, headers) {
			//alert("success");
			$.each(data.responseValue.coulmnList, function (i, val) {

				var call = '<option value="' + val.name + '">' + val.name + '</option>';
				var call1 = val.name;
				//alert(call1);
				$(call).appendTo('.sourceSelect');
				$(call1).appendTo('.menus');

			});

		},
		error: function (errorThrown) {
			//alert(errorThrown);
		}
	});

	var test = JSON.stringify(worksheet);
	//console.log(test);

	//Read all rows from First Sheet into an JSON array.
	var excelRows = XLSX.utils.sheet_to_row_object_array(workbook.Sheets[firstSheet]);
	//console.log(excelRows);

	//var kkk=Object.keys(excelRows[0]);
	//console.log(kkk);
	document.getElementById('total_count').innerHTML = kkk.length;

	//console.log(excelRows[0][kkk[2]]);

	//Create a HTML Table element.
	var table = document.createElement("table");
	table.border = "1"

	table.id = "example-table";


	//Add the header row.
	var row = table.insertRow(-1);
	var row1 = table.insertRow(-1);
	row1.style.backgroundColor = "black"
	//alert(excelRows.length);

	//Add the header cells.
	var count = '0';
	for (var i = 0; i < kkk.length; i++) {
		count++;
		var ids = "header" + count;
		var headerCell = document.createElement("TH");
		headerCell.id = "header" + count;

		var headerCell1 = document.createElement("TD");




		headerCell1.innerHTML = '<select class="sourceSelect" style="background-color: slategray!important;color: greenyellow!important;" onchange="thchange(this.value,this.id)" id=' + ids + '><option value="">-Select-</option></select>';
		console.log(headerCell);



		checkColumn();

		function checkColumn() {

			var str = "enrollmentNo,Name,adharNo,fatherName,mobileNo,dob,email,gender";

			var str_new = str.toLowerCase();

			var res = str_new.match(kkk[i].toLowerCase());
			if (res) {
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
		//Add the data row.
		var row = table.insertRow(-1);
		//alert(i);
		//Add the data cells.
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
	//alert(dvExcel.val);
	dvExcel.innerHTML = "";
	dvExcel.appendChild(table);

};