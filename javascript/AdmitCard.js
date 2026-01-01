

$(document).ready(function () {
    getSessionList();
    getCourseList();
    getSemesterList();
    getProfessionalList();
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

var getCourseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken,

        }, complete: function () {
        },
        success: function (data) {
            //console.log(data);
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">--Select Course--</option>'));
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

var getSemesterList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourse option:selected').val()
    }
    $.ajax({
        url: baseURL + "SemesterMaster/GetAllSemester",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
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
    if ($('#ddlCourse option:selected').text() == 'MBBS') {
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

var clearAllControls = function () {
    clearControls();
    $('#admitCard').hide();
    $('#divSemester').show();
    $('#divProfessional').hide();
}

var getAdmitCard = function () {
    var session = $('#ddlSession option:selected').val();
    var course = $('#ddlCourse option:selected').val();
    var semester = $('#ddlSemester option:selected').val();
    var professional = $('#ddlProfessional option:selected').val();
    if ($('#ddlSession option:selected').val() == '') {
        session = null;
    }
    if ($('#ddlCourse option:selected').val() == '') {
        course = null;
    }
    if ($('#ddlSemester option:selected').val() == '') {
        semester = null;
    }
    if ($('#ddlProfessional option:selected').val() == '') {
        professional = null;
    }
    var obj = {
        sessionId: session,
        courseId: course,
        semesterId: semester,
        professionalId: professional
    }

    $.ajax({
        url: baseURL + "AdmitCard/GetAdmitCard",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $("#dtAdmitCardList tbody tr").remove();
                var row = $("#dtAdmitCardList thead tr").clone();
                $.each(response.responseValue.examinationMaster, function (i) {
                    $('.td_SNo', row).text(i + 1);
                    $('.td_Name', row).text(this.studentName);
                    $('.td_StudentCode', row).text(this.studentId1);
                    $('.td_EnrollmentNo', row).text(this.enrollmentNo);
                    $('.td_Course', row).text(this.courseName);
                    $('.td_Semester', row).text(this.semesterName);
                    $('.td_Professional', row).text(this.professionalName);
                    $('.td_RollNo', row).text(this.rollNo);
                    $('.td_ExamType', row).text(this.examType);
                    $('.td_Action', row).html('<a href="javascript:;" type="button" value="' + this.id + '" id="btn" onclick="printAdmitCard(this)" title="Print Admit Card"><img src="../images/print.png"></a>');
                    $("#dtAdmitCardList tbody").append(row);
                    row = $("#dtAdmitCardList thead tr:last").clone();
                    $('#admitCard').show();
                });
            }
            else {
                alert('No data found');
                $('#admitCard').hide();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var printAdmitCard = function (button) {
    //alert('as');
    localStorage.setItem("examinationMasterId", (button.getAttribute('value')));
    window.open('../pages/PrintAdmitCard.html', '_blank');
}