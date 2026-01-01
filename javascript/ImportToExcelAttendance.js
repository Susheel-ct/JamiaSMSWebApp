// JavaScript Document
$(document).ready(function () {
	getSessionList();
	getCourseList();
	getBatchList();
	$("#submitbtn").hide();
	$("#refreshData").hide();
	$("#refreshData").click(function () {

		$("#submitbtn").hide();
		$("#refreshData").hide();
		$("#upload").show();
		$("#SampleAttTemplete").show();
		$("#example-table tbody tr").remove();
		//setTimeout(function () {
		//	location.reload();
		//}, 500);
	});
});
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
//--get batchList---
var getBatchList = function () {
	$.ajax({
		url: baseURL + "SessionMaster/GetAllSession",
		method: "POST",
		headers: {
			accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
		}, complete: function () {
		},
		success: function (data) {

			var sessionMaster = data.responseValue.sessionMaster;

			$('#ddlBatch option').remove();
			$('#ddlBatch').append($('<option value="">Batch*</option>'));
			$.each(sessionMaster, function () {
				var parts = this.session.split('-');
				var startYear = parts[0];
				$('#ddlBatch').append('<option value="' + this.id + '">' + startYear + '</option>');
			});
			
		}, error: function (error) {
			alert(error.responseJSON);
		}, failure: function (data) {
			console.log(data);
		}
	});
}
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
function ProcessExcel(data) {
	$("#submitbtn").show();
	$("#refreshData").show();
	$("#upload").hide();
	$("#SampleAttTemplete").hide();

	//$('#AttendanceDetails').show();
	var workbook = XLSX.read(data, { type: 'binary' });

	var firstSheet = workbook.SheetNames[0];
	var worksheet = workbook.Sheets[firstSheet];

	// -----------------------------
	// 1️⃣  GET ALL HEADER NAMES (First Row)
	// -----------------------------
	var range = XLSX.utils.decode_range(worksheet['!ref']);
	var kkk = [];

	for (let C = range.s.c; C <= range.e.c; ++C) {
		let cellAddress = XLSX.utils.encode_cell({ r: 0, c: C });
		let cell = worksheet[cellAddress];

		if (cell) {
			kkk.push(cell.v);
		} else {
			kkk.push("Not Defined");
		}
	}

	console.log("Excel Headers:", kkk);

	// -----------------------------
	// 2️⃣  AJAX TO GET COLUMN LIST
	// -----------------------------
	$.ajax({
		url: baseURL + "ImportToExcel/AttendanceColumnName",
		method: "POST",
		headers: {
			accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
		},
		success: function (data) {
			$('.sourceSelect').html('<option value="">-Select-</option>');

			$.each(data.responseValue.attendanceColumnNameCoulmnList, function (i, val) {
				$('.sourceSelect').append('<option value="' + val.name + '">' + val.name + '</option>');
			});
		}
	});

	// -----------------------------
	// 3️⃣  GENERATE TABLE
	// -----------------------------
	var table = document.createElement("table");
	table.border = "1";
	table.id = "example-table";

	var headerRow = table.insertRow(-1);
	var dropdownRow = table.insertRow(-1);
	dropdownRow.style.backgroundColor = "black";

	var count = 0;

	for (var i = 0; i < kkk.length; i++) {

		count++;
		let headerText = kkk[i];

		// ---------- HEADER CELL ----------
		var th = document.createElement("TH");
		th.id = "th" + count;

		const allowed = ["attendanceid","name","usersdesignation","divisionunits","officelocations","intime","outtime","intimeshortfall","outtimeshortfall","duration",	"status"];

		if (allowed.includes(headerText.toLowerCase())) {
			th.innerHTML = headerText;
			th.style.backgroundColor = "";
		} else {
			th.innerHTML = "Not Defined";
			th.style.backgroundColor = "red";
		}

		headerRow.appendChild(th);

		// ---------- DROPDOWN CELL ----------
		var td = document.createElement("TD");
		td.innerHTML = ` <select class="sourceSelect" id="dd${count}" data-th="th${count}"  onchange="thchange(this)"  style="background-color: slategray!important; color: greenyellow!important;width: 100%;"> <option value="">-Select-</option></select>`;
		dropdownRow.appendChild(td);
	}


	// -----------------------------
	// 4️⃣ ADD EXCEL ROW DATA
	// -----------------------------
	var excelRows = XLSX.utils.sheet_to_row_object_array(worksheet);

	excelRows.forEach(rowObj => {
		var row = table.insertRow(-1);
		kkk.forEach(colName => {
			var cell = row.insertCell(-1);
			cell.innerHTML = rowObj[colName] || "";
		});
	});

	document.getElementById("dvExcel").innerHTML = "";
	table.classList.add("excel-table");
	document.getElementById("dvExcel").appendChild(table);
}
function thchange(selectBox) {

	let value = selectBox.value;
	let thId = selectBox.getAttribute("data-th");
	let th = document.getElementById(thId);

	// Set selected value into TH
	th.innerHTML = value;
	th.style.backgroundColor = "white";

	// Duplicate highlight check
	let allTH = document.querySelectorAll("th[id^='th']");

	allTH.forEach(h => {

		if (h.id !== thId && h.innerHTML === value) {
			h.style.backgroundColor = "red";     
		}
		else if (h.id !== thId) {
			h.style.backgroundColor = "";  
		}
	});
}
function uploadExcelData() {
	//alert("click");
	var excelValues = "";

	var table = $('#example-table').tableToJSON();

	const mandatoryCols = ["attendanceid", "name", "intime", "outtime"];
	let hasError = false;
	let missingColumns = [];
	
	let firstRow = table[1]; // assuming row 0 is header
	let headers = Object.keys(firstRow).map(h => h.toLowerCase());


	for (let col of mandatoryCols) {
		if (!headers.includes(col)) {
			hasError = true;
			missingColumns.push(col);
		}
	}

	if (hasError) {
		alert("Missing Mandatory Fields Detected of Attendanceid, Name, InTime, OutTime Must be Provided..!!");
		return false;
	}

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

	//if (!batch) {
	//	warningMessage += "Please select a Batch.\n";
	//}
	//if (!session) {
	//	warningMessage += "Please select a Session.\n";
	//}
	//if (!course) {
	//	warningMessage += "Please select a Course.\n";
	//}
	//if (!semester) {
	//	warningMessage += "Please select a Semester.\n";
	//}

	//if (warningMessage) {
	//	alert(warningMessage);
	//	return
	//}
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
	console.log(JSON.stringify(excelData))

	$.ajax({
		url: baseURL + "ImportToExcel/ImportAttendanceData",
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
			setTimeout(function () {
				location.reload();
			}, 5000);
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
