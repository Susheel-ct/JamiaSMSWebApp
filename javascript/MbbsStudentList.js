$(document).ready(function () {
    sessionList();
    getCourseList();
    getSessionList();
});
// BIND SESSION LIST DROPDOWN//
var sessionList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSession option').remove();
            $('#ddlSession').append($('<option value="">--Session---</option>'));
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
// Course List
var getCourseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">--Course--</option>'));
            $.each(data.responseValue.courseMaster, function () {
                if (this.name == "MBBS") {
                    $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                }
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// Semester List
var getSemList = function (semId) {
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
            $('#ddlSemester').append($('<option value="">--Semester--</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));

            });
            if (semId) {
                $('#ddlSemester').val(semId);
            }
        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// Batch / List bind
var getSessionList = function () {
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
            $('#ddlBatch').append($('<option value="">--Batch--</option>'));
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
            id: this.id,
            session: arr[0]
        });
    });
    console.log(sessionArr);
    return sessionArr;
}
var getAllStudentList = function () {
    var obj = {
        batchId: $('#ddlBatch').val(),
        sessionId: $('#ddlSession').val(),
        courseId: $('#ddlCourse').val(),
        semesterId: $('#ddlSemester').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    console.log(obj)
    $.ajax({
        url: baseURL + "MbbsStudentList/GetStudentList",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
            console.log(data);
            if (data.status === 1) {
                var cnt = 1;
                //$('#dtStudent tbody tr').remove();
                //var row = $("#dtStudent thead tr").clone();
                //$.each(data.responseValue.getstudent, function (i) {
                //    console.log(this.enrollmentNo);
                //    $('#lbl_course').text(this.course);
                //    $('#lbl_session').text(this.session);
                //    $('.td_srno', row).text(cnt++);
                //    $('.td_enrollment', row).text(this.enrollmentNo);
                //    $('.td_roll', row).text(this.rollNumber);
                //    $('.td_name', row).text(this.name);
                //    $('.td_father', row).text(this.fatherName);
                //    $('#dtStudent tbody').append(row);
                //    row = $("#dtStudent thead tr:last").clone();
                //    $("#btnSearch").show();
                //});

                $("#dtStudentList tbody tr").remove();
                var row = $("#dtStudentList thead tr").clone();
                $.each(data.responseValue.getstudent, function (i) {
                    $('.td_srno', row).text(i+1);
                    $('.td_enrollment', row).text(this.enrollmentNo);
                    $('.td_roll', row).text(this.rollNumber);
                    $('.td_name', row).text(this.name);
                    $('.td_father', row).text(this.fatherName);
                    $("#dtStudentList tbody").append(row);
                    row = $("#dtStudentList thead tr:last").clone();
                });
            }
            else {
                $("#dtStudentList tbody tr").remove();
                alert("No Student Found!!");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var printReport = function () {
    var divToPrint = document.getElementById('printarea');
    var style = "<style>";
    style = style + "table {width: 100%;font: 0.7rem Calibri;}";
    style = style + "thead { font-weight:bold;}";
    style = style + "table, tr, td {border: solid 1px #DDD; border-collapse: collapse;";
    style = style + "padding: 1px 3px;text-align: center;}";
    style = style + "</style>";
    var newWin = window.open('', 'Print-Window');
    newWin.document.open();
    // newWin.document.write('<img src="' +images/Eraprint.png + '" />');
    newWin.document.write(style);
    newWin.document.write('<html><body onload="window.print()">' + divToPrint.innerHTML + '</body></html>');
    // newWin.document.write('<table><tr><td>xdfd</td></tr></table>');
    newWin.document.close();
   
}