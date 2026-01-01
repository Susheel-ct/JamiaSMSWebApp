$(document).ready(function () {
    getSessionList();
    getCourseList();
});
//  --Session List--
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
            $('#ddlSession').append($('<option value="" disabled selected>Session</option>'));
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
//  --Course List--
var getCourseList = function () {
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
//  --Semester List--
var getSemList = function () {
    if ($('#ddlCourse option:selected').val() !== 'select' && $('#ddlCourse option:selected').val() !== 0) {
        var semObj = {
            courseId: $('#ddlCourse option:selected').val() || id,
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
                if (semid) {
                    $('#ddlSemester').val(semid);
                }
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
}
//  --For Get Attendance With Percentage--
var intime;
var outtime;
var timetableId;
var locId;
var getSearchAttendance = function () {
    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() == "") {
        alert("Please Provide Semester Detail!!");
        return false;
    }
    if ($('#fromdate').val() == "") {
        alert("Please Provide From Date Detail!!");
        return false;
    }
    if ($('#todate').val() == "") {
        alert("Please Provide To Date Detail!!");
        return false;
    }
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        sessionId: $('#ddlSession Option:selected').val(),
        courseId: $('#ddlCourse Option:selected').val(),
        semesterId: $('#ddlSemester Option:selected').val(),
        fromdate: $('#fromdate').val(),
        todate: $('#todate').val(),
        percentage: $('#ddlpercentage Option:selected').val()
    }
    $.ajax({
        url: baseURL + "DailyAttendanceReport/getAlldailyAttendancewithpercentage",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtAttendenceList').show();
                $('#dtAttendenceList tbody tr').remove();
                var row = $('#dtAttendenceList thead tr').clone();
                $.each(response.responseValue.attendanceReport, function (i) {
                    intime = this.date + ' ' + this.inTime
                    outtime = this.date + ' ' + this.outTime
                    timetableId = this.timeTableId
                    locId = this.locationId
                    $('.td_srno', row).text(i + 1);
                    $('.td_timetableId', row).html(this.timeTableId);
                    $('.td_loctaionId', row).html(this.locationId);
                    $('.td_SubjectName', row).html(this.subjectName);
                    $('.td_classGroup', row).html(this.groupName);
                    $('.td_date', row).html(this.date);
                    $('.td_inTime', row).html(this.inTime);
                    $('.td_OutTime', row).html(this.outTime);
                    $('.td_ProcessStatus', row).html(this.processStatus);
                    $('.td_lectureHall', row).html(this.lectureHall);
                    $('.td_attendance', row).html(this.per);
                    $('.td_action', row).html('<a href="javascript:"; onclick="viewDailyAttendance(' + this.timeTableId + ')" ><img src="../images/opened-eye.png" title="View Daily Attandance"></a> ');
                    if (this.per == 0+'%') {
                        $('.td_approve', row).html('<a style="color:red;font-weight:bold;"  href="javascript:"; onclick="attendanceApproved(' + timetableId + ' )">' +this.approvalStatus +'</a> ');
                    }
                    else {
                        $('.td_approve', row).html(this.approvalStatus);
                    }
                    $('#dtAttendenceList tbody').append(row);
                    row = $('#dtAttendenceList tbody tr:last').clone();
                });
            }
            else {
                alert("No Record Found!!");
                $('#dtAttendenceList tbody tr').remove();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//  --For Reset--
var clearAllControls = function () {
    window.location.reload();
}
var viewDailyAttendance = function (timeTableId) {
    window.open("DailyAttendaneWithPercentageReport.html?id=" + timeTableId);
};
//  --For Report
var userId;
var dailyAttendanceReport = function (timetableId) {
    var obj = {
        timetableId: timetableId,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "DailyAttendanceReport/getAlldailyAttendancewithpercentageReport",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.DailyAttendanceWithPercentage.href = "../index.html";
            }
        },
        success: function (response) {
            console.log(response);
            if (response.responseValue != null) {
                if (response.status == 1) {
                    console.log(response.responseValue )                   
                    var collegeLogo = JSON.parse(localStorage.getItem('userDetails')).collegeLogo;
                    var collegeName = JSON.parse(localStorage.getItem('userDetails')).collegeName;
                    var date = response.responseValue.attendanceReport[0].date;
                    var subject = response.responseValue.attendanceReport[0].subjectName;
                    var classGroupName = response.responseValue.attendanceReport[0].groupName;
                    var LectureHall = response.responseValue.attendanceReport[0].lectureHall;
                    var course = response.responseValue.attendanceReport[0].courseName;
                    var semester = response.responseValue.attendanceReport[0].semester;
                    $('#college').text(collegeName);
                    $('.td_date').text(date);
                    $('.td_subject').text(subject);
                    $('.td_classgroup').text(classGroupName);
                    $('.td_lectureHall').text(LectureHall);
                    $('.td_course').text(course);
                    $('.td_semester').text(semester);
                    $("#dtDailyAttendanceReportList tbody tr").remove();
                    var row = $("#dtDailyAttendanceReportList thead tr").clone();
                    $.each(response.responseValue.attendanceReport, function (i) {
                        console.log(this.studentname);
                        $('.td_Srno', row).text(i + 1);
                        $('.td_punching', row).text(this.punchingId);
                        $('.td_studentId', row).text(this.studentId);
                        $('.td_Stdname', row).text(this.studentname);
                        $('.td_Date', row).text(this.date);
                        $('.td_inTime', row).text(this.inTime);
                        $('.td_OutTime', row).text(this.outTime);
                        $('.td_Status', row).text(this.attendanceStatus);
                        $("#dtDailyAttendanceReportList tbody").append(row);
                        row = $("#dtDailyAttendanceReportList thead tr:last").clone();
                    });
                }
                else {
                    alert(response.responseValue);
                }
            }
            else {
                $('#dtDailyAttendanceReportList tbody').html("<tr><td colspan='" + $("#dtDailyAttendanceReportList thead tr:first td").length + "' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
            $('#divDailyAttendance').show();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
// --For Approved
var attendanceApproved = function (timetableId) {
    console.log(timetableId)
    var loginObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        timetableId: timetableId,
    }
    $.ajax({
        url: baseURL + "DailyAttendanceReport/updatestudentAttendance",
        method: "POST",
        data: JSON.stringify(loginObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                alert('Send to the Approval!!');
                clearAllControls();
            }
            else {
                alert('No Data Found!!');
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

