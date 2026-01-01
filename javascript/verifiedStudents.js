

$(document).ready(function () {
    getSessionList();
    getCourseList();
    getExamTypeMasterList();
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

var getExamTypeMasterList = function () {
    $.ajax({
        url: baseURL + "ExamTypeMaster/GetAllExamTypeMaster",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#examType option').remove();
            $('#examType').append($('<option value="">--Select Exam Type--</option>'));
            $.each(data.responseValue.examTypeMaster, function () {
                $('#examType').append($('<option value="' + this.id + '">' + this.examType + '</option>'));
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
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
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

var searchStudents = function () {
    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() == "") {
        alert("Please Provide Semester Detail!!");
        return false;
    }

    if ($('#groupname').val() == "") {
        alert("Please Provide Group Name!!");
        return false;
    }
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourse').val(),
        sessionId: $('#ddlSession').val(),
        semesterId: $('#ddlSemester').val(),
        examType: $('#examType').val(),
        fromDate: $('#txtFromDate').val() || null,
        toDate: $('#txtToDate').val() || null,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    console.log(obj);

    $.ajax({
        url: baseURL + "ExaminationForms/GetVerifiedExaminationFormList",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            console.log(response);
            if (response.status == 1) {
                $("#dtStudentMarksReport tbody tr").remove();
                var row = $("#dtStudentMarksReport thead tr").clone();
                var sno = 0;
                $.each(response.responseValue.verifiedExaminationFormList, function (i) {

                    sno++;
                    $('.td_sno', row).text(sno);
                    $('.td_enroll', row).text(this.enrollmentNo);
                    $('.td_roll', row).text(this.rollNumber);
                    $('.td_name', row).text(this.name);
                    $('.td_examtype', row).text(this.examType);
                    $('.td_mobile', row).text(this.mobileNo);
                    $('.td_image', row).html('<img src="' + this.photo + '" alt="NA" target="_blank" height="30" width="32">');                   
                  
                    $('.td_action', row).html('<a style="float:left;" title="Admit Card" href="javascript:;" onclick="printAdmitCard(' + this.id + ')" ><div style="border-radius: 50%;font-size: 13px;color: hsl(0, 0%, 100%);width: 17px;text-align: center;background-color: #5a7167e6;">A</div></a>&nbsp;<a title="Verification Card" style="float:left;margin-left:5px" href="javascript:;" onclick="printVerificationCard(' + this.id + ')" ><div style="border-radius: 50%;font-size: 13px;color: hsl(0, 0%, 100%);width: 17px;text-align: center;background-color: #5a7167e6;">V</div></a>');
                   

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




var clearAllControls = function () {
    clearControls();
    $('#studentMarksReport').hide();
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

var printVerificationCard = function (id) {

    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() == "") {
        alert("Please Provide Semester Detail!!");
        return false;
    }

   
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,        
        courseId: $('#ddlCourse').val(),
        sessionId: $('#ddlSession').val(),      
        semesterId: $('#ddlSemester').val(),
        examType: $('#examType').val(),
        fromDate: $('#txtFromDate').val() || null,
        toDate: $('#txtToDate').val() || null,
        id:id,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    window.open("verificationCard.html?data=" + encodeURIComponent(JSON.stringify(obj)));

}
var printAdmitCard = function (id) {

    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() == "") {
        alert("Please Provide Semester Detail!!");
        return false;
    }


    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        // $('#ddlCourse').val()
        courseId: $('#ddlCourse').val(),
        sessionId: $('#ddlSession').val(),
        // $('#ddlSemester').val()
        semesterId: $('#ddlSemester').val(),
        examType: $('#examType').val(),
        fromDate: $('#txtFromDate').val() || null,
        toDate: $('#txtToDate').val() || null,
        id: id,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    window.open("admitCard1.html?data=" + encodeURIComponent(JSON.stringify(obj)));

}

