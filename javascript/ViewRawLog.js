$(document).ready(function () {
    getSessionList();
    getCourseList();
});
//--For Session List--//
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
//--For Group List--//
var getgroupList = function () {
    $('#group option').remove();
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourse Option:selected').val()

    }
    $.ajax({
        url: baseURL + "GroupMaster/GetAllGroupMaster",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#group option').remove();
                $('#group').append($('<option value="" disabled selected>Group</option>'));
                $.each(response.responseValue.groupMaster, function () {
                    $('#group').append($('<option value="' + this.id + '">' + this.groupName + '</option>'));

                });

            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--For Reset--//
var clearAllControls = function () {
    window.location.reload();
}
//--CourseList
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
//--For getSearchAttendance--//
var getviewRawLog = function () {
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourse Option:selected').val(),
        sessionId: $('#ddlSession Option:selected ').val(),
        groupId: $('#group Option:selected').val(),
        date: $('#date').val(),
    }
    $.ajax({
        url: baseURL + "ViewRawLog/getAllViewRawLog",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtAttendenceList tbody tr').remove();
                var row = $('#dtAttendenceList thead tr').clone();
                $.each(response.responseValue.viewRawLog, function (i) {
                    $('.td_timetableId', row).html(this.timetableId);
                    //alert(this.timetableId);
                    $('.td_date', row).html(this.date);
                    $('.td_subjectName', row).html(this.subjectName);
                    $('.td_classgroupName', row).html(this.groupName);
                    $('.td_inTime', row).html(this.inTime);
                    $('.td_outTime', row).html(this.outTime);
                    $('.td_leactureHall', row).html(this.lectureHall);
                    $('.td_processStatus', row).html(this.status);
                    $('.td_Action', row).html('<a href="javascript:"; onclick="viewDailyAttendance(' + this.timetableId + ')" ><img src="../images/opened-eye.png" title="View Daily Attandance"></a> ');
                    $('#dtAttendenceList tbody').append(row);
                    row = $('#dtAttendenceList tbody tr:last').clone();
                });
            }
            else {
                alert("No Record Found!!");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var viewDailyAttendance = function (timetableId) {
    window.open("ViewRawAttendanceLogReport.html?id=" + timetableId);
};
//--For Daily Attendance Report--//
var dailyAttendanceReport = function (timetableId) {
    var obj = {
        timetableId: timetableId,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId

    };
    $.ajax({
        url: baseURL + "ViewRawLog/getViewRawLogById",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.ViewRawLogByStudent.href = "../index.html";
            }
        },
        success: function (response) {
            console.log(response);
            if (response.responseValue != null) {
                if (response.status == 1) {
                    $("#dtDailyAttendanceReportList tbody tr").remove();
                    var row = $("#dtDailyAttendanceReportList thead tr").clone();
                    var collegeLogo = JSON.parse(localStorage.getItem('userDetails')).collegeLogo;
                    var collegeName = JSON.parse(localStorage.getItem('userDetails')).collegeName;
                    var lecture = response.responseValue.viewRawLog[0].lectureTime;
                    var outTime = response.responseValue.viewRawLog[0].ouTime;
                    var subject = response.responseValue.viewRawLog[0].subjectName;
                    var classGroupName = response.responseValue.viewRawLog[0].groupName;
                    var LectureHall = response.responseValue.viewRawLog[0].lectureHall;
                    $('#college').text(collegeName);
                    $('.td_lectureTime').text(lecture);
                    $('.td_to').text(outTime);
                    $('.td_subject').text(subject);
                    $('.td_classgroup').text(classGroupName);
                    $('.td_lectureHall').text(LectureHall);
                    $.each(response.responseValue.viewRawLog, function (i) {
                        $('.td_Srno', row).text(i + 1);
                        $('.td_PuchingId', row).text(this.punchingId);
                        $('.td_Name', row).text(this.studentName);
                        $('.td_LogTime', row).text(this.logTime);
                        $('.td_logTransferTime', row).text(this.logTransferTime);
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


