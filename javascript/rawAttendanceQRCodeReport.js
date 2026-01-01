$(document).ready(function () {
    getCourseList();
});
//--For Reset--//
var clearAllControls = function () {
    window.location.reload();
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
//--FOR SEMESTER LIST--//
var getSemesterList = function () {
    if ($('#ddlCourse option:selected').text() !== "Select Course") {
        var obj = {
            courseId: $('#ddlCourse').val() || 0,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        $.ajax({
            url: baseURL + "SemesterMaster/GetSemesterById",
            method: "POST",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            success: function (data, headers) {
                $('#ddlSemester option').remove();
                $('#ddlSemester').append($('<option value="">--Select Semester--</option>'));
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
    else {
        $('#ddlSemester option').remove();
    }
};
// BIND SUBJECT IN DROPDOWN LIST //
var getSubjectList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId:$('#ddlCourse Option:selected').val(),
        semesterId: $('#ddlSemester Option:selected').val(),
        fromdate: $('#dateFrom').val(),
    }
    $.ajax({
        url: baseURL + "attendanceQRCode/GetSubject",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlsubject option').remove();
            $('#ddlsubject').append($('<option value="">Subject*</option>'));

            $.each(data.responseValue.subjectList, function () {

                $('#ddlsubject').append($('<option value="' + this.timetableId + '">' + this.subjectName + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--FOR GET REPORT--//
var getAttendanceReport = function () {
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlSemester Option:selected').val() == "") {
        alert("Please Provide Semester Detail!!");
        return false;
    }
    if ($('#dateFrom ').val() == "") {
        alert("Please Provide Date Detail!!");
        return false;
    }
    if ($('#ddlsubject Option:selected').val() == "") {
        alert("Please Provide Subject Detail!!");
        return false;
    }
    var searchObj = {
        courseId: $('#ddlCourse Option:selected').val(),
        semesterId: $('#ddlSemester Option:selected').val(),
        fromdate: $('#dateFrom').val(),
        timetableId: $('#ddlsubject Option:selected').val(),
    }
    $.ajax({
        url: baseURL + "attendanceQRCode/GetAttendanceQRCodeReport",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $("#dtAttendanceList tbody tr").remove();
                var row = $("#dtAttendanceList thead tr:last").clone();
                $.each(response.responseValue.attendanceReport, function (i) {
                    var fromDate = $('#dateFrom').val();
                    var SubjectName = $('#ddlsubject Option:selected').text();
                    var courseName = $('#ddlCourse Option:selected').text();
                    var semester = $('#ddlSemester Option:selected').text();
                    $('#fromdate2').html(fromDate.split("-")[2] + '-' + fromDate.split("-")[1] + '-' + fromDate.split("-")[0]);
                    $('#courseName').text(courseName);
                    $('#td_semester').text(semester);
                    $('#td_subject').text(SubjectName);
                    $('.td_Srno', row).text(i + 1);
                    $('.td_Date', row).text(this.attendancedate.split("T")[0]);
                    $('.inOutTime', row).text(this.inOutTime);
                    $('.td_PunchingId', row).text(this.punchingId);
                    $('.td_attendanceStatus', row).text(this.attStatus);
                    $('.td_name', row).text(this.studentName);
                    $("#dtAttendanceList tbody").append(row);
                    row = $("#dtAttendanceList thead tr:last").clone();
                });
            }
            else {
                alert("No record found!!")
                $("#dtAttendanceList tbody tr").remove();
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

