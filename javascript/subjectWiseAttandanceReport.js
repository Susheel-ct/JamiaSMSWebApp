
var punchId = 0;
var attStatus = "";
$(document).ready(function () {
    getCollegeList();
    getSessionList();
    //getCourseList();
});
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
            $('#ddlSession').append($('<option value="">--Select Session--</option>'));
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
// BIND COLLEGE IN DROPDOWN LIST //

var getCollegeList = function () {


    var obj = {
        /* collegeId: $('#ddlCollege option:selected').val(),*/
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CollegeMaster/GetAllCollege",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCollege option').remove();

            $('#ddlCollege').append($('<option value="">College*</option>'));
            $.each(data.responseValue.collegeMaster, function () {
                $('#ddlCollege').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            //  alert();


        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getCourseList = function () {


    var obj = {
        collegeId: $('#ddlCollege option:selected').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "feePortfolio/GetCourseById",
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
            //  alert();


        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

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
            $('#ddlSemester').append($('<option value="">--Please Select--</option>'));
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
}// JavaScript source code
var getStudentList = function () {
    var obj = {
        collegeId: $('#ddlCollege option:selected').val(),
        courseId: $('#ddlCourse option:selected').val(),
        semesterId: $('#ddlSemester option:selected').val(),
        sessionId:$('#ddlSession option:selected').val()
    }
    $.ajax({
        url: baseURL + "subjectWiseAttandanceReport/GetAllStudentList",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=urf-8",
        headers: {
            accessToken:JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
           // alert(response.responseValue.studentList[0].punchingId);
            if (response.status == 1) {
                $('#dtStudentReport  tbody tr').remove();
                var row = $('#dtStudentReport thead tr').clone();
                var sno = 0;
                $.each(response.responseValue.studentList, function () {
                    sno++;
                    $('.td_sno', row).text(sno);
                    $('.td_enroll', row).text(this.enrollmentNo);
                    $('.td_roll', row).text(this.rollNumber);
                    $('.td_name', row).text(this.studentName);
                    $('.td_FatherName', row).text(this.fatherName);
                    $('.td_action', row).html('<u><a style="color:green" href="javascript:"; onclick="(getModalPopUp(\'' + this.studentName + '\',' + this.punchingId + '))">View Attendance</a></u>');
                    $("#dtStudentReport tbody").append(row);
                    row = $("#dtStudentReport thead tr:last").clone();
                });
            }
            else {
                $("#dtStudentReport tbody tr").remove();
                alert("No Record Found!!");
               
            }
        },
        complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getModalPopUp = function (studentName,punchingId) {
    /* $('#modalStudentInfo').show();*/

    resetTable();
    punchId = punchingId;
    $('#modalStudentInfo').modal('show');
    $('#courseName').html($('#ddlCourse option:selected').text());
    $('#PunchingId').html(punchId);
    $('#semester').html($('#ddlSemester option:selected').text());
    $('#name').html(studentName);
   
    getSubjectList();
    GetDetails();
    //alert();

}

var getSubjectList = function (subId) {
    //var isMakDB = 1;
    //var course = null;
    //var session = null;
    //var semester = null;

    //if ($('#ddlCourse option:selected').val() != "") {
    //    course = $('#ddlCourse option:selected').val();
    //}
    //if ($('#ddlSession option:selected').val() != "") {
    //    session = $('#ddlSession option:selected').val();
    //}
    //if ($('#ddlSemester option:selected').val() != "") {
    //    semester = $('#ddlSemester option:selected').val();
    //}
   // alert(course + '_' + semester + '_' + session);

    var obj = {
        //courseId: course,
        //sessionId: session,
        //semesterId: semester
        isMakDB : 1
    }
    $.ajax({
        url: baseURL + "SubjectMaster/GetAllSubject",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
            $('#ddlSubjectss option').remove();
            $('#ddlSubjectss').append($('<option value="">Subject*</option>'));
            $.each(data.responseValue.subjectMaster, function () {
                $('#ddlSubjectss').append($('<option value="' + this.subjectId + '">' + this.subjectName + '</option>'));
            });
            if (subId) {
                $('#ddlSubjectss').val(subId);
                //console.log(subId);
            }
        },
        complete: function () {
        },
        error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var GetDetails = function () {
   
    var obj = {
        fromDate: $('#fromdate').val(),
        toDate: $('#todate').val(),
        //courseId: $('#ddlCourse option:selected').val(),
        userId: punchId,
        subjectId: $('#ddlSubjectss option:selected').val()
    }
    $.ajax({
        //url: baseURL + "subjectWiseAttandanceReport/GetStudentAttandanceList",
        url: baseURL + "AttendanceReport/getAllStudentWiseSubjectAttendance",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=urf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
           
            if (response.status == 1) {
                var val = response.responseValue.attendanceReport[0];
              /*  $('#name').val(val.)*/
                $('#dtStudentAttendanceReport  tbody tr').remove();
                var row = $('#dtStudentAttendanceReport thead tr').clone();
                var srn = 0;
                $.each(response.responseValue.attendanceReport, function (i) {
                    srn++;
                    $('.td_Sr', row).text(srn);
                    $('.td_Date', row).text(this.attendanceDate.slice(0, -9) );
                    /*$('.td_Subject', row).text(this.subject_Name);*/

                    if (this.attendanceStatus == 'D') {
                        attStatus = 'DEBARRED'
                    }
                    else if (this.attendanceStatus == 'A') {
                        attStatus = 'ABSENT'
                    }
                    else if (this.attendanceStatus == 'P') {
                        attStatus = 'PRESENT'
                    }
                    else {
                        attStatus = ''
                    }
                    $('.td_Attendance', row).text(attStatus);
                   
                    $("#dtStudentAttendanceReport tbody").append(row);
                    row = $("#dtStudentAttendanceReport thead tr:last").clone();
                });
            }
            else {
                $("#dtStudentAttendanceReport tbody tr").remove();
            }
        },
        complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}


var resetTable = function () {
    $("#dtStudentAttendanceReport tbody tr").remove();
    $('#fromdate').val('');
    $('#todate').val('');
    $('#ddlSubjectss option:selected').val('0');
}