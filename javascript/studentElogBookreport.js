$(document).ready(function () {
    getCourseList();
    getBatchList();
   // studentActivityDetail();
});
//--Bind Course In Dropdown List--//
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
//--Bind Batch In Dropdown List--//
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

    console.log(sessionArr);
    return sessionArr;
}
//--For Get all Data --//
var userId
var getStudentList = function () {
    if ($('#ddlBatch option:selected').val() == "") {
        alert("Please Provide Batch Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    
    var searchObj = {
        courseId: $('#ddlCourse Option:selected').val(),
        batch: $('#ddlBatch Option:selected').val(),
        //userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    $.ajax({
        url: baseURL + "activityMaster/getallstudentList",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#data_table').show();
                $('#dtStudentList tbody tr').remove();
                var row = $('#dtStudentList thead tr').clone();
                $.each(response.responseValue.activitylist, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_stdName', row).html(this.studentName)
                    $('.td_studentId', row).html(this.studentId)
                    $('.td_enrollmentNo', row).html(this.enrollmentNo)
                    $('.stdId', row).html(this.userId)
                    $('.td_action', row).html('<a href="javascript:"; onclick="viewStudentElogBook(' + this.userId + ')" ><img src="../images/opened-eye.png" title="View Daily Attandance"></a> ');
                    $('#dtStudentList tbody').append(row);
                    row = $('#dtStudentList tbody tr:last').clone();
                });
            }
            else {
                alert("No Record Found")
                $('#data_table').hide();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var viewStudentElogBook = function (userId) {
    window.open("eLogBookReport.html?userId=" + userId);
};
//--For Get all Data --//
var studentActivityDetail = function (userId) {
    var searchObj = {
        //userId: 7914,
        userId: userId
    }
    $.ajax({
        url: baseURL + "activityMaster/getallLogBookDetail",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                if (response.responseValue.activitylist == '') {
                    $('#dtstudentactivityDetails tbody').append('<tr style="text-align:center"><td colspan="4" style="border: 1px solid black !important;padding: 15px;font-weight: bold;color:red;">' + 'No Record Found' + '</td></tr>')

                }
                $.each(response.responseValue.activitylist, function (i) {
                    $('#dtstudentactivityDetails tbody').append('<tr style="text-align:center"><td style="border: 1px solid black !important;padding: 15px;font-weight: bold;"> ' + this.date.split("T")[0] + '</td><td style="border: 1px solid black !important;padding: 15px;font-weight: bold;"> ' + this.activityName + '</td><td style="border: 1px solid black !important;padding: 15px;font-weight: bold;"> ' + this.title + '</td><td style="border: 1px solid black !important;padding: 15px;font-weight: bold;"> ' + '' + '</td></tr>')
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
//--Show Personal Details of Student--//
var showpersonalDetail = function (userId) {
    var searchObj = {
        userId: userId,
    }
    $.ajax({
        url: baseURL + "activityMaster/getallLogBookDetail",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $.each(response.responseValue.studentdetail, function (i) {
                    $('.stdName').text(this.studentName);
                    $('.stdbatch').text(this.batch);
                    $('.stdadmission').text(this.addmissionDate);
                    $('.stdstartdate').text('');
                    $('.punchId').text(this.punchingId);
                    $('.enrollmentNo').text(this.enrollmentNo);
                    $('.address').text(this.permanantAddress);
                    $('.email').text(this.emailId);
                    $('.mobileNo').text(this.mobileNo);
                    $('.course').text(this.coursename);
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
   // --For Reset--//
var clearAllControls = function () {
    window.location.reload();
}
