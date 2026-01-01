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
// BIND SEMESTER LIST IN DROPDOWN// (04-10-2023)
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
//--For getSearchAttendance--//
var getSearchAttendanceReport = function () {
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        sessionId: $('#ddlSession Option:selected ').val(),
        courseId: $('#ddlCourse Option:selected').val() ||null,
        semesterId: $('#ddlSemester Option:selected').val() || null,     
        groupId: $('#group Option:selected').val() || null,
        fromdate: $('#fromdate').val() || null,
        todate: $('#todate').val() || null,
        isApproved: $('#ddlstatus Option:selected').val(),
       
    }
    console.log(searchObj)
    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() == "") {
        alert("Please Provide Semester Detail !!");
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
    $.ajax({
        url: baseURL + "ManualAttendance/getAllManualAttendanceReport",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        beforeSend: function () {
            $('#loader').show();
        },
        success: function (response) {
            $('#loader').hide();
            if (response.status == 1) {
                $('#dtAttendenceList tbody tr').remove();
                var row = $('#dtAttendenceList thead tr:last').clone();
                $.each(response.responseValue.manualAttendance, function (i) {
                    $('.td_sno', row).html((i + 1));
                    $('.td_applicationNo', row).html(this.applicationNo);
                    $('.td_stdName', row).html(this.studentname);
                    $('.td_punchingId', row).html(this.punchingID);
                    $('.td_date', row).html(this.date.split("T")[0]);
                    $('.td_leacture', row).html(this.subjectname);
                    $('.td_actualInOutTime', row).html(this.actualInOutTime);
                    $('.td_editedInOutTime', row).html(this.editedInOutTime);
                    $('.td_approvedRejectDate', row).html(this.approvedDateTime);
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
//--For Reset--//
var clearAllControls = function () {
    window.location.reload();
}