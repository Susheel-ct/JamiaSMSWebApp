

$(document).ready(function () {
    getExamTypeMasterList();
    getProfessional();
});





var getExamTypeMasterList = function () {
    $.ajax({
        url: baseURL + "ExamTypeMaster/GetAllExamTypeMaster",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlExamType option').remove();
            $('#ddlExamType').append($('<option value="">--Select Exam Type--</option>'));
            $.each(data.responseValue.examTypeMaster, function () {
                $('#ddlExamType').append($('<option value="' + this.id + '">' + this.examType + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}



var getSemesterList = function () {
    var obj = {
        courseId: JSON.parse(localStorage.getItem('userDetails')).courseId
    }
    $.ajax({
        url: baseURL + "SemesterMaster/GetAllSemester",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $('#ddlSemester option').remove();
            $('#ddlSemester').append($('<option value="">--Select Semester--</option>'));
            if (data.status === 1) {
                $.each(data.responseValue.semesterMaster, function () {
                    $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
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

var getProfessionalList = function () {
    $.ajax({
        url: baseURL + "ProfessionalMaster/GetAllProfessional",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlProfessional option').remove();
            $('#ddlProfessional').append($('<option value="">--Select Professional--</option>'));
            $.each(data.responseValue.professionalMaster, function () {
                $('#ddlProfessional').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}





var getProfessional = function () {
    if (JSON.parse(localStorage.getItem('userDetails')).courseId === 8) {
        $('#divProfessional').show();
        $('#divSemester').hide();
        getProfessionalList();
    }
    else {
        $('#divProfessional').hide();
        $('#divSemester').show();
        getSemesterList();
    }
}
var getStudentMarksReport = function () {
    var stdId = null;
    var semester = null;
    var professional = null;
    var examType = null;
    stdId = JSON.parse(localStorage.getItem('userDetails')).userId;
    if ($('#ddlCourse option:selected').val() != "") {
        course = $('#ddlCourse option:selected').val();
    }
   
    if ($('#ddlSemester option:selected').val() != "") {
        semester = $('#ddlSemester option:selected').val();
    }

    if ($('#ddlProfessional option:selected').val() != "") {
        professional = $('#ddlProfessional option:selected').val();
    }
    if ($('#ddlExamType option:selected').val() != "") {
        examType = $('#ddlExamType option:selected').val();
    }

    var $myForm = $('#frmStudentMarks');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            stdId: stdId,
            semesterId: semester,
            professionalId: professional,
            examType: examType
        }
        $.ajax({
            url: baseURL + "StudentMarks/GetStudentMarksByStudentId",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                if (response.status == 1) {
                    $("#dtStudentMarksReport tbody tr").remove();
                    var row = $("#dtStudentMarksReport thead tr").clone();
                    $.each(response.responseValue.examinationMaster, function (i) {
                        $('.td_id', row).text(this.id);
                        $('.td_EnrollmentNo', row).text(this.enrollmentNo);
                        $('.td_Name', row).text(this.name);
                        $('.td_CourseName', row).text(this.courseName);
                        $('.td_Session', row).text(this.session);
                        $('.td_SemProff', row).text(this.semProff);
                        $('.td_Subject', row).text(this.subjectName);
                        $('.td_MaxMarks', row).text(this.maxMarks);
                        $('.td_ObtainedMarks', row).text(this.marksObtained);
                        $("#dtStudentMarksReport tbody").append(row);
                        row = $("#dtStudentMarksReport thead tr:last").clone();
                        $('#studentMarksReport').show();
                    });
                }
                else {
                    $("#dtStudentMarksReport tbody tr").remove();
                    $('#studentMarksReport').hide();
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

var clearAllControls = function () {
    clearControls();
    $('#studentMarksReport').hide();
}