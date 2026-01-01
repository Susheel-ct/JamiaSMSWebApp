
var SubjectWiseStudentAttendanceById = 0;

$(document).ready(function () {
    getSubjectList();
    getCourseList();
    getSessionList();
    //$('#ddlCourse').on('change', getSemesterList);
});

var getCourseList = function () {
    //if ($('#ddlCourse option:selected').val() == '') {
    //    $('#ddlSemester option').remove();
    //    $('#ddlSemester').append($('<option value="" selected>--Select Semester--</option>'));
    //    $('#ddlSemester').prop("disabled", true);
    //    return;
    //}
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };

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
            $('#ddlCourse').append($('<option value="" disabled selected>Course*</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};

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
            $('#ddlSession').append($('<option value="" disabled selected>Session*</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};

var getSemesterList = function () {
    var obj = {
        courseId: $('#ddlCourse option:selected').val() || 0,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "SemesterMaster/GetAllSemester",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        success: function (data, headers) {
            $('#ddlSemester option').remove();
            $('#ddlSemester').append($('<option value="" disabled selected>Semester*</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            $('#ddlSemester').prop("disabled", false);
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};

var getSubjectList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "SubjectMaster/GetAllSubject",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        success: function (data, headers) {
            $('#ddlSubject option').remove();
            $('#ddlSubject').append($('<option value="" disabled selected>Subject*</option>'));
            $.each(data.responseValue.subjectMaster, function () {
                $('#ddlSubject').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};

var viewSubjectWiseStudentAttendance = function () {
    var $myForm = $('#frmSubjectWiseStudentAttendance');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    var type = 'subjectWiseStudentAttendance';
    var courseId = $('#ddlCourse option:selected').val();
    var sessionId = $('#ddlSession option:selected').val();
    
    var subjectID = $('#ddlSubject option:selected').val();
    var fromDate = convertDate($('#txtFromDate').val());
    var toDate = convertDate($('#txtToDate').val());
    window.open("AttendanceReport.html?type=" + type + "&cID=" + courseId + "&smID=" + sessionId + "&sbID=" + subjectID + "&fromDate=" + fromDate + "&toDate=" + toDate);
};

var subjectWiseStudentAttendanceReport = function (courseId, sessionId, subjectID, fromDate, toDate) {
    var obj = {
        courseId: courseId,
        sessionId: sessionId,
        subjectID: subjectID,
        fromDate: fromDate,
        toDate: toDate,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId

    };

    $.ajax({
        url: baseURL + "AttendanceReport/getAllSubjectWiseStudentAttendance",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.SubjectWiseStudentAttendance.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.responseValue != null) {
                if (response.status == 1) {
                    $("#dtSubjectWiseStudentAttendanceReportList tbody tr").remove();
                    var row = $("#dtSubjectWiseStudentAttendanceReportList thead tr:last").clone();
                    var collegeLogo = JSON.parse(localStorage.getItem('userDetails')).collegeLogo;
                    var collegeName = JSON.parse(localStorage.getItem('userDetails')).collegeName;
                    var subject = response.responseValue.attendanceReport[0].subject;
                    var semester = response.responseValue.attendanceReport[0].semester;
                    var courseName = response.responseValue.attendanceReport[0].courseName;
                    var date = response.responseValue.attendanceReport[0].date;
                    //$('#viewColgPhoto').html('<img style="width: 70px;" src="' + collegeLogo+'" alt="No Logo Available">');
                    $('#college').text(collegeName);
                    $('.td_Subject').text(subject);
                    $('.td_Semester').text(semester);
                    $('.td_Course').text(courseName);
                    $('.td_Date').text(date);
                    $.each(response.responseValue.attendanceReport, function (i) {
                        $('.td_Srno', row).text(i + 1);
                        $('.td_PuchingId', row).text(this.punchingId);
                        $('.td_Name', row).text(this.studentName);
                        $('.td_EnrollmentNo', row).text(this.enrollmentNo);
                        $('.td_TotalClass', row).text(this.totalClass);
                        $('.td_TotalPresent', row).text(this.totalPresent);
                        $('.td_TotalAbsent', row).text(this.totalAbsent);
                        $('.td_Percentage', row).text(this.percent);
                        $('.td_Remark', row).text(this.remark);
                        $("#dtSubjectWiseStudentAttendanceReportList tbody").append(row);
                        row = $("#dtSubjectWiseStudentAttendanceReportList thead tr:last").clone();
                        console.log(row);
                    });
                }
                else {
                    alert(response.responseValue);
                }
            }
            else {
                $('#dtSubjectWiseStudentAttendanceReportList tbody').html("<tr><td colspan='" + $("#dtSubjectWiseStudentAttendanceReportList thead tr:last td").length + "' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
            $('#divSubjectWiseStudentAttendance').show();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};

var emptyControls = function () {
    $('select').val('');
    $('input').val('');
    $('#dtSubjectWiseStudentAttendanceReportList tbody tr').remove();
};

function convertDate(inputFormat) {
    function pad(s) { return (s < 10) ? '0' + s : s; }
    var d = new Date(inputFormat);
    return [pad(d.getDate()), pad(d.getMonth() + 1), d.getFullYear()].join('/');
}
