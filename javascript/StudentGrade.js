$(document).ready(function () {
    
    getSessionList();
    getCourseList();
    getAllSubExamType();
  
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
            $('#ddlSession').append($('<option value="">Session*</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
            $('#btnSearch').attr("disabled", false);
            $('#dtStudentMarksUpdate').hide();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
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
            // getSupplementryFee();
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
            $('#ddlSemester').append($('<option value="">Semester</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            if (semId) {
                //alert("dfgh");
                $('#ddlSemester').val(semId);

            }
        }, complete: function () {
            $('#studentMarksUpdate').hide();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getSubjectList = function () {
    var course = null;
    var session = null;
    var semester = null;

    if ($('#ddlCourse option:selected').val() != "") {
        course = $('#ddlCourse option:selected').val();
    }
    if ($('#ddlSession option:selected').val() != "") {
        session = $('#ddlSession option:selected').val();
    }
    if ($('#ddlSemester option:selected').val() != "") {
        semester = $('#ddlSemester option:selected').val();
    }

    var obj = {
        courseId: course,
        sessionId: session,
        semesterId: semester

    }
    $.ajax({
        url: baseURL + "SubjectPassingMarks/GetAssignedSubjectListBySemSession",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSubjectss option').remove();
            $('#ddlSubjectss').append($('<option value="">--</option>'));
            $.each(data.responseValue.subjectMaster, function () {
                $('#ddlSubjectss').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getAllSubExamType = function () {
    $.ajax({
        url: baseURL + "CopyDetails/GetAllSubExamType",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            // console.log(data);
            $('#ddlSubjectSubType option').remove();
            $('#ddlSubjectSubType').append($('<option value="">--</option>'));
            $.each(data.responseValue.examSubType, function () {
                $('#ddlSubjectSubType').append($('<option value="' + this.id + '">' + this.subPaperType + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getStudentMarksReport = function () {
    var enroll = null;
    var session = null;
    var course = null;
    var semester = null;
   
    var subject = null;

    if ($('#ddlSession option:selected').val() != "") {
        session = $('#ddlSession option:selected').val();
    }
    else {
        alert("Please Provide Session Detail!!");
        return false;
    }

    if ($('#ddlCourse option:selected').val() != "") {
        course = $('#ddlCourse option:selected').val();
    }
    else {
        alert("Please Provide Course Detail!!");
        return false;
    }

    if ($('#ddlSemester option:selected').val() != "") {
        semester = $('#ddlSemester option:selected').val();
    }
    else {
        alert("Please Provide Semester Detail!!");
        return false;
    }
    if ($('#ddlSubjectss option:selected').val() != "") {
        subject = $('#ddlSubjectss option:selected').val();
    }
    else {
        alert("Please Provide Subject Detail!!");
        return false;
    }


    if ($('#ddlSubjectSubType option:selected').val() != "") {
        examSubType = $('#ddlSubjectSubType option:selected').val();
    }
    else {
        alert("Please Provide Exam Sub Type Detail!!");
        return false;
    }


    var $myForm = $('#frmStudentGradeReport');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            enrollmentNo: enroll,
            sessionId: session,
            courseId: course,
            semesterId: semester,
       
            subjectId: subject,
            examSubType: examSubType
        }
        $.ajax({
            url: baseURL + "StudentGrade/GetAllStudentList",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
           
            success: function (response) {
                if (response.status == 1) {
                    $('#dtStudentGradeReport').show();
                    $("#dtStudentGradeReport tbody tr").remove();
                    var row = $("#dtStudentGradeReport thead tr").clone();
                    //console.log(response);
                    var sno = 0;
                    $.each(response.responseValue.studentList, function (i) {
                        sno++;
                        $('.td_id', row).text(this.id);
                        $('.td_sno', row).text(sno);
                        $('.td_EnrollmentNo', row).text(this.enrollmentNo);
                        $('.td_StudentId', row).text(this.rollNumber);
                        $('.td_StudentIdText', row).html('<input type="hidden" class="col-md-12 inputFeild" name="stuId[]" value="' + this.id + '"/>');
                        $('.td_Name', row).text(this.name);
                        $('.td_creditHour', row).text(this.creditHour);
                        $('.td_Grade', row).html('<input type="text" id="txtGrade" class="col-md-6  inputFeild" name="grade[]" value=""/>');
                     
                        $('.td_CourseName', row).text(this.courseName);
                        $('.td_Session', row).text(this.session);

                        $("#dtStudentGradeReport tbody").append(row);
                        row = $("#dtStudentGradeReport thead tr:last").clone();
                        $('#studentGrade').show();
                    });
                }
                else {
                    $("#dtStudentGradeReport tbody tr").remove();
                    $('#studentGrade').hide();
                }
            }, complete: function () {
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
}
var insertStudentGrade = function () {
    if ($('#txtGrade').val() === "") {
        alert("Please Provide Student Grade!!");
        return false;
    }

    var stuId = document.getElementsByName("stuId[]");
    var grade = document.getElementsByName("grade[]");
    var jsonArr = [];

    for (var i = 0; i < stuId.length; i++) {
        jsonArr.push({
            studentId: stuId[i].value,
            grade: grade[i].value,

        });
    
        console.log(jsonArr);
        if (grade[i].value == '' ) {
            alert("Please Provide Everyone Grade Details !!");
            return false;
        }
    }
        var gradeDetails = JSON.stringify(jsonArr);
        var obj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            subjectId: $('#ddlSubjectss').val(),
            courseId: $('#ddlCourse').val(),
            sessionId: $('#ddlSession').val(),
            semesterId: $('#ddlSemester').val(),
            subjectType: $('#ddlSubjectSubType').val(),
            dtGradeDetails: gradeDetails

          }
    
        $.ajax({
            url: baseURL + "StudentGrade/insertStudentGrade",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                if (response.status == 1) {
                    alert('Submitted Successfully !!');

                    $('#dtStudentGradeReport tbody tr').remove();
                    $('#studentGrade').hide();
                    clearControls();
                }

            }, complete: function () {
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
   
}