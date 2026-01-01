

$(document).ready(function () {	
	
	getSessionList();
	getCourseList();
    //getAllStudentResult();
   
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
			//getAllStudentResult();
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
            $('#ddlSemester').append($('<option value="" disabled selected>Select*</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });

			getAllStudentResult();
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


var getAllStudentResult = function () {
    $("#dtStudentResult tbody tr").remove();
    if ($('#ddlSession option:selected').val() == '' || $('#ddlCourse option:selected').val() == '' || $('#ddlSemester option:selected').val() == '') {
        return false;
    }

   
    var dataObj = {
		sessionId: $('#ddlSession option:selected').val() ||null,
		courseId: $('#ddlCourse option:selected').val() ||null,
		semesterId: $('#ddlSemester option:selected').val() || null,
		examType: $('#ddlExamType option:selected').val() || null,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    //console.log(dataObj);
    if ($('#ddlCourse option:selected').text().toUpperCase() == "MBBS") {
        var url = "MbbsStudentResultStatusReport/GetMbbsStudentResultReport";
    } else {
        var url = "MbbsStudentResultStatusReport/GetOthersCoursesStudentResultReport";
    }
    $.ajax({
        url: baseURL + url,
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
		console.log(response);
		$('#loader').hide();
            if (response.status == 1) {
                $("#dtStudentResult tbody tr").remove();
                var row = $("#dtStudentResult thead tr").clone();
                $.each(response.responseValue.studentList, function (i) {
                    $('.td_srno', row).text(i + 1); 					
					 $('.td_name', row).text(this.studentName);
					  $('.td_studentCode', row).text(this.studentCode);
					 $('.td_result', row).text(this.result);
                  
                    $('.td_enrol', row).text(this.enrollmentNo); 
                    $("#dtStudentResult tbody").append(row);
                    row = $("#dtStudentResult thead tr:last").clone();
                });
            }
            else {
                $("#dtStudentInfoList tbody tr").remove();
            }
        }, error: function (error) {
           // alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

