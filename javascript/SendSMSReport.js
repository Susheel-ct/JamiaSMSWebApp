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
// BIND COURSE IN DROPDOWN LIST //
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
        },
        success: function (data, headers) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">Course*</option>'));

            $.each(data.responseValue.courseMaster, function () {

                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--Get Group list--//
var getgroupList = function () {
    $('#group option').remove();
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        //courseId: $('#ddlCourses').val()
        courseId: $('#ddlCourse Option:selected').val(),
    }
    $.ajax({
        url: baseURL + "DailyAttendanceReport/getgroupList",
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

                $.each(response.responseValue.groupList, function () {

                    $('#group').append($('<option value="' + this.groupId + '">' + this.groupName + '</option>'));
                });

            }
            else {

            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--For Subject List (Dropdown)--//
var getsubjectList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        semesterId: $('#ddlSemester Option:selected').val() || null,
    }
    $.ajax({
        url: baseURL + "SendSMS/getlectureList",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
            $('#ddlleacture option').remove();
            $('#ddlleacture').append($('<option value="" disabled selected>Select Subject</option>'));
            $.each(data.responseValue.subjectList, function () {
                $('#ddlleacture').append($('<option value="' + this.subjectId + '">' + this.subjectname + '</option>'));
            });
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
//getSMSdetailReport//
var getSMSdetailReport = function () {
    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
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
    if ($('#ddlleacture option:selected').val() == "") {
        alert("Please Provide Subject Name !!");
        return false;
    }
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        sessionId: $('#ddlSession Option:selected ').val(),
        courseId: $('#ddlCourse Option:selected ').val(),
        groupId: $('#group Option:selected').val() || null,
        fromdate: $('#fromdate').val(),
        todate: $('#todate').val(),
        subjectId: $('#ddlleacture Option:selected').val(),
        semesterId: $('#ddlSemester Option:selected').val() || null,
    
    }
   
    $.ajax({
        url: baseURL + "SendSMS/getSendSMSdetailReport",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#printarea').show()
                $('#dtAttendenceList tbody tr').remove();
                var row = $('#dtAttendenceList thead tr').clone();
                $.each(response.responseValue.attendanceList, function (i) {
                    var fromDate = $('#fromdate').val();
                    var toDate = $('#todate').val();
                    var SubjectName = $('#ddlleacture Option:selected').text();
                    var GroupName = $('#group Option:selected').text();
                    var CourseName = $('#ddlCourse Option:selected').text();
                    var SemesterName = $('#ddlSemester Option:selected').text();
                    $('#fromdate2').html(fromDate.split("-")[2] + '-' + fromDate.split("-")[1] + '-' + fromDate.split("-")[0]);
                    $('#todate2').html(toDate.split("-")[2] + '-' + toDate.split("-")[1] + '-' + toDate.split("-")[0]);
                    $('#subjectName').text(SubjectName);
                    $('#groupName').text(GroupName);
                    $('#semesterName').text(SemesterName);
                    $('#courseName').text(CourseName);
                    $('.td_sno', row).html(i+1);
                    $('.td_rollNo', row).html(this.rollNumber);
                    $('.td_punchingId', row).html(this.punchingId);
                    $('.td_studentName', row).html(this.studentName);
                    $('.td_scheduleDate', row).html(this.lecturedate.split("T")[0]);
                    $('#dtAttendenceList tbody').append(row);
                    row = $('#dtAttendenceList tbody tr:last').clone();
                });
            }
            else {
                alert("No Record Found!!");
                $('#printarea').hide()
                //$('.report-heding').remove();
                //$('#dtAttendenceList tbody').remove();
            }
        }, complete: function () {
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
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
}

