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
//--Get Lecture List--//
var getLectureList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        groupId: $('#group Option:selected').val(),
    }
    $.ajax({
        url: baseURL + "DailyAttendanceReport/getSubjectList",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#ddlSubjectss option').remove();
                $('#ddlSubjectss').append($('<option value="" disabled selected>Subject</option>'));
                $.each(response.responseValue.subjectList, function () {
                    $('#ddlSubjectss').append($('<option value="' + this.subjectId + '">' + this.subjectName + '</option>'));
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
//FOR SUBJECT TYPE //
var getSubjectType = function () {
    var semObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    $.ajax({
        url: baseURL + "AddAndSubtractAttendance/getAllSubjectType",
        method: "POST",
        data: JSON.stringify(semObj),
        context: {},
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {

            $('#subjectType option').remove();
            $('#subjectType').append($('<option value="" disabled selected>All</option>'));
            $.each(data.responseValue.subjectType, function () {
                $('#subjectType').append($('<option value="' + this.id + '">' + this.type + '</option>'));
            });

        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--For getSearchAttendance--//
var getDateWiseAttendance = function () {
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        sessionId: $('#ddlSession Option:selected').val(),
        courseId: $('#ddlCourse Option:selected').val(),
        groupId: $('#group Option:selected').val(),
        subjectId:$('#ddlSubjectss Option:selected').val(),
        subjectTypeId:$('#subjectType Option:selected').val(),
        fromdate:$('#dateFrom').val(),
        todate: $('#dateTo').val(),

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
    if ($('#ddlSubjectss option:selected').val() == "") {
        alert("Please Provide Subject Detail!!");
        return false;
    }
    //if ($('#subjectType option:selected').val() == "") {
    //    alert("Please Provide Subject Type Detail!!");
    //    return false;
    //}
    if ($('#dateFrom ').val() == "") {
        alert("Please Provide From Date Detail!!");
        return false;
    }
    if ($('#dateTo ').val() == "") {
        alert("Please Provide To Date Detail!!");
        return false;
    }
    $.ajax({
        url: baseURL + "DailyAttendanceReport/getStudentDatewiseAttendance",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtAttendenceList tbody tr').remove();
                var row = $('#dtAttendenceList thead tr').clone();
                var nameLeft1 = $('#nameLeft').val();
                var footerLeft1 = $('#footerLeft').val();
                var nameRight1 = $('#nameRight').val();
                var footerRight1 = $('#footerRight').val();
                $('#nameLeft-ft').text(nameLeft1);
                $('#footerLeft_ft').text(footerLeft1);
                $('#nameright_ft').text(nameRight1);
                $('#footeright_ft').text(footerRight1);
                $.each(response.responseValue.attendanceList, function (i) {
                    //$('.td_sno', row).text(i+1);
                    //$('.td_punchid', row).html(this.studentPunchingId);
                    //$('.td_name', row).html(this.studentName);
                    //$('.td_percentage', row).html(this.per);
                    //$('.td_remark', row).html(this.remark);
                    //$('.td_totalcount', row).html(this.tc);
                    //$('.td_totalPresent', row).html(this.tp);
                    //$('.td_totalabsent', row).html(this.ta);
                    //$('#dtAttendenceList tbody').append(row);
                    //row = $('#dtAttendenceList tbody tr:last').clone();
                   // var fromDate = response.responseValue.attendanceList.fromdate;
                    //alert(this.subjectName)
                    var fromDate = $('#dateFrom').val();
                    var toDate = $('#dateTo').val();
                    var SubjectName = $('#ddlSubjectss Option:selected').text();
                    var courseName = $('#ddlCourse Option:selected').text(); //new(01-05-2023)
                    var groupName = $('#group Option:selected').text();  //new(01-05-2023)
                   /* var SubjectName = $('#ddlSubjectss Option:selected').text();*/
                    $('#fromdate2').html(fromDate.split("-")[2] + '-' + fromDate.split("-")[1] + '-' + fromDate.split("-")[0]);
                    $('#todate2').html(toDate.split("-")[2] + '-' + toDate.split("-")[1] + '-' + toDate.split("-")[0]);
                  /*  $('.td_subjectName').text(SubjectName);*/
                    $('#subjectName').text(SubjectName);
                 
                    $('#spnsubjectType').text($('#subjectType Option:selected').text())
                    $('#courseName').text(courseName);  //new(01-05-2023)
                    $('#groupName').text(groupName);
                    $('#dtAttendenceList tbody').append('<tr style="text-align:center"><td>' + (i + 1) + '</td><td>' + this.studentPunchingId + '</td><td>' + this.studentName + '</td><td  style="text-align:center">' + this.tc + '</td><td  style="text-align:center">' + this.tp + '</td><td  style="text-align:center">' + this.ta + '</td><td>' + this.per + '</td><td>' + this.remark +'</td></tr>')
                });
                $('#dt_footer tbody').append('<tr style="text-align:center"><td style="border:none;float:left;text-align:left;margin-left: 10px;"><span>' + nameLeft1 + '</span></td style="border:none;"><td style="border:none;"><span style="float: left;text-align:left; margin-left:260px;">' + nameRight1 + '</span></td></tr><tr><td style="border:none;float:left;text-align:left;margin-left: 10px;"><span>' + footerLeft1 + '</span></td><td style="border:none;"><span style="float:left;text-align:left; margin-left:260px;">' + footerRight1 + '</span></td></tr>')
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


