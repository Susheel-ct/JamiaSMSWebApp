

$(document).ready(function () {
    getSessionList();
    getCourseList();    
    getAssessmentList();
    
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
            $('#ddlSession').append($('<option value="" disabled selected>Session*</option>'));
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
		data : obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="" disabled selected>Course*</option>'));
			
            $.each(data.responseValue.courseMaster, function () {
			
			if (this.name.toUpperCase()=="MBBS") {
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
    if ($('#ddlProfessional option:selected').val() != "") {
        professional = $('#ddlProfessional option:selected').val();
    }
    var obj = {
        courseId: course,
        sessionId: session,
        semesterId: semester
      
    }
	//console.log(obj);
    $.ajax({
        url: baseURL + "MbbsCopyDetails/GetMbbsSubjectBySemesterAndCourse",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSubjectss option').remove();
            $('#ddlSubjectss').append($('<option value="" disabled selected>Subject</option>'));
            $.each(data.responseValue.subjectList, function () {
                $('#ddlSubjectss').append($('<option value="' + this.subjectId + '">' + this.subjectName + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getAssessmentList = function () {
var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "InternalAssessmentExamTypeMaster/GetInternalAssessmentType",
        method: "POST",
		data: JSON.stringify(obj),
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#assessment option').remove();
            $('#assessment').append($('<option value="" disabled selected>Assessment*</option>'));
            $.each(data.responseValue.internalAssessment, function () {
                $('#assessment').append($('<option value="' + this.id + '">' + this.assessment + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getExamType = function () {
    var semObj = {
        assessmentid: $('#assessment option:selected').val(),
		userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "InternalAssessmentExamTypeMaster/GetExamTypeByAssessmentId",
        method: "POST",
        data: JSON.stringify(semObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data,headers) {
            $('#ddlExamType option').remove();
            $('#ddlExamType').append($('<option value="" disabled selected>Exam Type</option>'));
            $.each(data.responseValue.examType, function () {
                $('#ddlExamType').append($('<option value="' + this.id + '">' + this.examType + '</option>'));
            });
			
        }, complete: function () {
            
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}


var getStudentList = function () {
   
    var session = null;
    var course = null;
    var semester = null;   
   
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
	if ($('#ddlSubjectss option:selected').val() == "") {
        alert("Please Provide Subject Detail!!");
		return false;
    }
	
    if ($('#ddlExamType option:selected').val() == "") {
        alert("Please Provide Exam Type Detail!!");
		return false;
    }
	
	if ($('#paperType option:selected').val() == "") {
        alert("Please Provide paper Type Detail!!");
		return false;
    }
	    
    
    var $myForm = $('#frmStudentMarksReport');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {          
			 userId: JSON.parse(localStorage.getItem('userDetails')).userId,
			 subjectId: $('#ddlSubjectss').val(),
			 courseId: $('#ddlCourse').val(),
			 sessionId: $('#ddlSession').val(),
			 semesterId: $('#ddlSemester').val(),			
			 examTypeId	: $('#ddlExamType').val(),	
			 paperType	: $('#paperType').val(),
			 assessmentId: $('#assessment').val(),          
        }
        $.ajax({
            url: baseURL + "InternalAssessmentExamDetails/GetAllStudentMarksDetails",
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
					console.log(response);
                    $.each(response.responseValue.studentList, function (i) {                       
                      
						$('.td_StudentId', row).text(this.studentCode);
                        $('.td_Name', row).text(this.studentName);
						$('.td_assessment', row).text(this.assessment);	
						$('.td_examType', row).text(this.examType);
						$('.td_paperType', row).text(this.paperType);                       
                        $('.td_subjectName', row).text(this.subjectName);                        
                        $('.td_examDate', row).text(this.examDate);						
                        $('.td_maxMark', row).text(this.maxMark);
						$('.td_obtainMarks', row).text(this.obtainMarks);
                      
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
        success: function (data,headers) {
            $('#ddlSemester option').remove();
            $('#ddlSemester').append($('<option value="" disabled selected>Semester*</option>'));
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
