

$(document).ready(function () {
	
	
	getSessionList();
	getCourseList();
       
});

// BIND ALL STUDENT INFORMATION IN TABLE ON PAGE LOAD //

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
		
				
        }, complete: function () {
		
        },
		error: function (error) {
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
		data : obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="" disabled selected>Course*</option>'));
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

var getSemList = function (semId) {
    $('#ddlSemester').val("");
    var semObj = {
        courseId: $('#ddlCourse option:selected').val()
    }
	//alert($('#ddlCourse option:selected').val());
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
            $('#ddlSemester').append($('<option value="">--Please Select--</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });

			
			if (semId) {
                //alert("dfgh");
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
            $('#ddlSubjectss').append($('<option value="" disabled selected>Subject*</option>'));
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

var getStudentMarksList = function () {
//alert();
    $("#dtStudentFeeList").hide();
    
   
		if ($('#ddlSession option:selected').val() == "") {
			   $('#dtStudentFeeListValue').hide();
			   $('#ddlSession').css("border-color","red");	
				return false;
			}
		if ($('#ddlCourse option:selected').val() == "") {
			   $('#dtStudentFeeListValue').hide();
			   $('#ddlCourse').css("border-color","red");	
				return false;
			}
		if ($('#ddlSemester option:selected').val() == "") {
			 $('#dtStudentFeeListValue').hide();
				$('#ddlCourse').css("border-color","#ccc");
			   $('#ddlSemester').css("border-color","red");	
				return false;
			}
	$('#ddlSession').css("border-color","#ccc");
	$('#ddlCourse').css("border-color","#ccc");
	$('#ddlSemester').css("border-color","#ccc");

    var dataObj = {
		numFrom:  $('#minMarks').val()||null,
		numTo:  $('#maxMarks').val()||null,
		subjectId:  $('#ddlSubjectss option:selected').val()||null,	
		sessionId: $('#ddlSession option:selected').val()||null,
		courseId: $('#ddlCourse option:selected').val()||null,
		semesterId: $('#ddlSemester option:selected').val(),
		examType: $('#ddlExamType option:selected').val() || null,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
	//console.log(dataObj);
    $('#dtStudentFeeListValue').hide();
    $("#dtStudentFeeList tbody tr").remove();
    $.ajax({
        url: baseURL + "MbbsStudentResultStatusReport/GetMbbsStudentMarksReport",
        method: "POST",
        data: JSON.stringify(dataObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        beforeSend: function () {
            $('#loader').show();
        },
        success: function (response) {
            //console.log(response);
            $('#loader').hide();
            $("#dtStudentFeeList").show();
            if (response.status == 1) {				
				$('#dtStudentFeeListValue').show();		

                $("#dtStudentFeeList tbody tr").remove();
                var row = $("#dtStudentFeeList thead tr").clone();
                $.each(response.responseValue.studentList, function (i) {
				
                     $('.td_srno', row).text(i + 1); 						
                     $('.td_name', row).text(this.studentName);
                     $('.td_enrol', row).text(this.enrollmentNo);
					 $('.td_studentCode', row).text(this.studentCode); 
					 $('.td_marks', row).text(this.obtainedMark);
					 
                    $("#dtStudentFeeList tbody").append(row);
                    row = $("#dtStudentFeeList thead tr:last").clone();
                });
            }
            else {
                $("#dtStudentFeeList tbody tr").remove();
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
