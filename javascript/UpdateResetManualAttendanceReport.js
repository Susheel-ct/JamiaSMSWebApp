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
        url: baseURL + "DailyAttendance/getgroupList",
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
        courseId: $('#ddlCourse Option:selected ').val(),
        groupId: $('#group Option:selected').val(),
        fromdate: $('#fromdate').val(),
        todate: $('#todate').val(),
    }
    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#group option:selected').val() == "") {
        alert("Please Provide Group Detail!!");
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
        url: baseURL + "ManualAttendance/getupdateResetManualAttendance",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            $("#divSubmit").show();
            if (response.status == 1) {
                $('#dtAttendenceList tbody tr').remove();
                var row = $('#dtAttendenceList thead tr').clone();
                $.each(response.responseValue.manualAttendance, function (i) {
                    $('.td_timeId', row).html(this.timeTableId);
                    $('.td_date', row).html(this.date);
                    $('.td_punchingId', row).html(this.punchingID);
                    $('.td_groupname', row).html(this.groupName);
                    $('.td_preInTime', row).html(this.preInTime.split("T")[1]);
                    $('.td_ediInTime', row).html(this.editedInTime.split("T")[1]);
                    $('.td_ediInTime1', row).html(this.editedInTime);
                    $('.td_preOutTime', row).html(this.preOutTime.split("T")[1]);
                    $('.td_ediOutTime', row).html(this.editedOutTime.split("T")[1]);
                    $('.td_ediOutTime1', row).html(this.editedOutTime);
                    $('.td_preStatus', row).html(this.preStatus);
                    $('.td_ediStatus', row).html(this.editedStatus);
                    $('.td_FinalStatus', row).html(this.finalStatus);
                    $('.td_approved', row).html(this.isApproved);
                    $('.td_approvedRejectDate', row).html(this.approvedDateTime.split("T"));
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
//--For Reset--//
var clearAllControls = function () {
    window.location.reload();
}
//--For Update and Reset Attendance in Bulk--//
var updateAndResetAttendance = function (i) {
    var dtAttendanceList = [];
    var sno = 0;
    $('#dtAttendenceList tbody tr').each(function () {
        dtAttendanceList.push({
            userId: $(this).find('.td_punchingId').text(),
            timeTableId: $(this).find('.td_timeId').text(), 
            inTime: $(this).find('.td_ediInTime1').text(),
            outTime: $(this).find('.td_ediOutTime1').text(),
            attStatus: $(this).find('.td_FinalStatus').text()
               
        });
    })
    //alert(JSON.stringify(dtAttendanceList))   
    //return;
    var obj = {
        attendanceList: JSON.stringify(dtAttendanceList),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    //alert(JSON.stringify(dtAttendanceList))
    $.ajax({
        url: baseURL + "ManualAttendance/updateandResetInBulk",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            console.log(response)
            if (response.status == 1) {
                $("#dtAttendenceList tbody tr").remove();
                alert('Successfully Update!!');
                clearAllControls();
            }
            else {
                alert('Try Again !!');
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
