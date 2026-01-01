$(document).ready(function () {
	getSessionList();
	getCourseList();
	getBatchList();
	getImortAttendanceReport();
	$("#refreshData").click(function () {
		
		$("#ddlBatch").val('');
		$("#ddlSession").val('');
		$("#ddlCourse").val('');
		$("#ddlSemester").val('');
		$("#dateFromFilter").val('');
		$("#dateToFilter").val('');
		$("#searchId").val('');
		$("#searchFilter").val('');
		getImortAttendanceReport();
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
			$('#ddlCourse').append($('<option value="">Course</option>'));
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
				$('#ddlSemester').append($('<option value="">Semester</option>'));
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
			$('#ddlSession').append($('<option value="">Session</option>'));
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
			$('#ddlBatch').append($('<option value="">Batch</option>'));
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
var getImortAttendanceReport = function () {
	var BatchId = $("#ddlBatch").val();
	var SessionId = $("#ddlSession").val();
	var CourseId = $("#ddlCourse").val();
	var SemesterId = $("#ddlSemester").val();
	var dateFromFilter = $("#dateFromFilter").val();
	var dateToFilter = $("#dateToFilter").val();
	var searchtext = $("#searchId").val();
	var obj = {
		userId: JSON.parse(localStorage.getItem('userDetails')).userId,
		batchId: BatchId,
		sessionId: SessionId,
		courseId: CourseId,
		semesterId: SemesterId,
		fromDate: dateFromFilter,
		toDate: dateToFilter,
		searchText: searchtext,
	}
	console.log("GetAtttObj:", obj)

	$.ajax({
		url: baseURL + "ImportToExcel/GetBulkAttendanceReport",
		method: "POST",
		contentType: "application/json",
		dataType: 'json',
		headers: { accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken },
		data: JSON.stringify(obj),		
		success: function (data) {
			console.log("Get All Data:", data)
			$("#GetImportAttendanceReport tbody tr").remove();
			var row = $('#GetImportAttendanceReport thead tr').clone();
			if (data.status == 1) {
				$.each(data.responseValue.bulkAttendanceList, function (i) {
					$('.td_srno', row).text(i + 1);
					$('.studentName', row).text(this.name + ' (' + this.attendanceid+')');
					$('.designation', row).text(this.usersdesignation);
					$('.divisionunit', row).text(this.divisionunits);
					$('.officelocation', row).text(this.officelocations);
					/*$('.punchdate', row).text(this.punchDate);*/
					$('.intime', row).text(this.punchInTime);
					$('.outtime', row).text(this.punchOutTime);
					$('.intimeshortfall', row).text(this.intimeshortfall);
					$('.outtimeshortfall', row).text(this.outtimeshortfall);
					$('.duration', row).text(this.duration);
					//if (this.statusName === 'Present') {
					//	$('.statusname', row).html('<span style="color:green;font-weight:600;">' + this.statusName + '</span>');
					//}
					//else if (this.statusName === 'Absent') {
					//	$('.statusname', row).html('<span style="color:red;font-weight:600;">' + this.statusName + '</span>');
					//}
					//else if (this.statusName === 'Leave') {
					//	$('.statusname', row).html('<span style="color:orange;font-weight:600;">' + this.statusName + '</span>');
					//} else if (this.statusName === 'Single Punch') {
					//	$('.statusname', row).html('<span style="color:#c1a30f;font-weight:600;">' + this.statusName + '</span>');
					//}
					//else {
					//	$('.statusname', row).text(this.statusName);
					//}
					

					$('#GetImportAttendanceReport tbody').append(row);
					row = $('#GetImportAttendanceReport tbody tr:last').clone();

				});
			} else {				
				$('#GetImportAttendanceReport tbody').html("<tr><td colspan=19 style='text-align:center;color:red'>No Record Found</td></tr>");
			}
		},
		complete: function () {
			$('.loader').hide();
		},
		error: function (errorThrown) {
			alert('error');
			
		}
	});
}
$("#searchFilter").on("keyup", function () {
	var value = $(this).val().toLowerCase();

	$("#GetImportAttendanceReport tbody tr").each(function () {

		var name = $(this).find(".studentName").text().toLowerCase();
		var designation = $(this).find(".designation").text().toLowerCase();
		var division = $(this).find(".divisionunit").text().toLowerCase();

		if (name.includes(value) || designation.includes(value) || division.includes(value)) {
			$(this).show();
		} else {
			$(this).hide();
		}
	});
});
$('#btnExportExcel').on('click', function () {
	// Clone table to remove hidden/action columns
	const tableClone = $('#GetImportAttendanceReport').clone();
	// Remove Actions column
	//tableClone.find('th:last-child, td:last-child').remove();

	// Convert table to workbook
	const wb = XLSX.utils.table_to_book(tableClone[0], { sheet: "Import Attendance Report" });
	XLSX.writeFile(wb, `Attendance_Report_${new Date().toISOString().split('T')[0]}.xlsx`);
});
$('#btnExportPDF').on('click', function () {
	const { jsPDF } = window.jspdf;
	const doc = new jsPDF('l', 'pt', 'a4'); // Landscape

	// Hide action column temporarily
	//$('#GetImportAttendanceReport th:last-child, #GetImportAttendanceReport td:last-child').hide();

	doc.text("Import Attendance Report", 40, 40);
	doc.autoTable({
		html: '#GetImportAttendanceReport',
		startY: 60,
		styles: {
			fontSize: 8,
			cellPadding: 4,
		},
		headStyles: { fillColor: [22, 160, 133] },
	});

	doc.save(`Attendance_Report_${new Date().toISOString().split('T')[0]}.pdf`);

	// Restore the column
	$('#GetImportAttendanceReport th:last-child, #GetImportAttendanceReport td:last-child').show();
});
$('#btnPrint').on('click', function () {
	// Hide Actions before printing
	//$('#GetImportAttendanceReport th:last-child, #GetImportAttendanceReport td:last-child').hide();

	const printWindow = window.open('', '', 'height=800,width=1200');
	printWindow.document.write('<html><head><title>Import Attendance Report</title>');
	printWindow.document.write('<link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css">');
	printWindow.document.write('<style>table {font-size: 12px; width: 100%; border-collapse: collapse;} th, td {border: 1px solid #ddd; padding: 6px;}</style>');
	printWindow.document.write('</head><body>');
	printWindow.document.write('<h4 class="text-center mb-3">Import Attendance Report</h4>');
	printWindow.document.write($('#GetImportAttendanceReport')[0].outerHTML);
	printWindow.document.write('</body></html>');
	printWindow.document.close();
	printWindow.print();

	// Restore Actions after print
	$('#GetImportAttendanceReport th:last-child, #GetImportAttendanceReport td:last-child').show();
});