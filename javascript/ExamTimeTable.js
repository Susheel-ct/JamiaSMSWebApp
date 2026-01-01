
$(document).ready(function () {
    getCourseList();
    getSessionList();
    getAllSubject();
});
var getSubjectByCourseId = function (subjectId) {
    var semObj = {
        courseId: $('#ddlCourse option:selected').val(),
    }
    $.ajax({
        url: baseURL + "SubjectMaster/GetSubjectByCourseId",
        method: "POST",
        data: JSON.stringify(semObj),
        context: {},
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlSubjectss option').remove();
            $('#ddlSubjectss').append($('<option value="select">Subject*</option>'));
            $.each(data.responseValue.subjectMaster, function () {
                $('#ddlSubjectss').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            if (subjectId) {
                $('#ddlSubjectss').val(subjectId);
                // console.log(subjectId);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//get sessionlist from sessionMaster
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
            $('#ddlSession').append($('<option value="">Session*</option>'));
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

var getSemList = function (semId, subjectId) {
    if ($('#ddlCourse option:selected').val() !== 'select' && $('#ddlCourse option:selected').val() !== 0) {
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
                $('#ddlSemester').append($('<option value="select">Semester*</option>'));
                $.each(data.responseValue.semesterMaster, function () {
                    $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                });
            }, complete: function () {
                if (semId) {
                    $('#ddlSemester').val(semId);
                }
                getSubjectByCourseId(subjectId);
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
}
//get courselist from CourseMaster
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
//submit data into assignsubject table
var submitSubject = function () {

    var loginObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        sessionId: $('#ddlSession').val(),
        timeDetails: $('#ddlBatch').val(),
        courseId: $('#ddlCourse').val(),
        semesterId: $('#ddlSemester').val(),
        subjectId: $('#ddlSubjectss').val(),
       
        timeDetails: $('#txtTimeDetails').val(),
      
    }
  
    $.ajax({
        url: baseURL + "ExamTimeTable/InsertExamTimeTable",
        method: "POST",
        data: JSON.stringify(loginObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            alert('success');
            getAllSubject();
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getAllSubject = function () {
    $("#subjectUpdate tbody tr").remove();
    var getSubjects = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    //console.log(getSubjects);
    $.ajax({
        url: baseURL + "ExamTimeTable/GetExamTimeTable",
        method: "POST",
        data: JSON.stringify(getSubjects),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            //  console.log(response);
            if (response.status == 1) {
                $("#subjectUpdate tbody tr").remove();
                var row = $("#subjectUpdate thead tr").clone();
                var sno = 0;
                $.each(response.responseValue.examTimeTable, function (i) {

                    sno++;
                    $('.td_id', row).html(sno);
                    $('.td_course', row).html(this.course);
            
                    $('.td_session', row).html(this.session);
                    $('.td_semester', row).html(this.semester);
                    $('.td_subject', row).html(this.subject);
                
                    $('.td_subSubjectType', row).html(this.timeDetails);

                    
                    $('.td_action', row).html('');
                    $("#subjectUpdate tbody").append(row);
                    row = $("#subjectUpdate thead tr:last").clone();

                });
            }
            else {
                $("#subjectUpdate tbody tr").remove();

            }
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}