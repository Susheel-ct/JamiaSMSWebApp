
$(document).ready(function () {		
		getSessionList();
	    getCourseList();
		getStudentIdDetails();  	
});

	
	var url_string = window.location.href;
		var url = new URL(url_string);
		var stuId = url.searchParams.get("stid");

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
            $('#ddlSession').append($('<option value="">-- Session--</option>'));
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
            $('#ddlCourse').append($('<option value="">-- Course--</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
			getStudentIdDetails();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getStudentIdDetails = function (id) {
    $("#dtStudentInfoList tbody tr").remove();
			 var dataObj = {
		sessionId: $('#ddlSession option:selected').val() ||null,
		courseId: $('#ddlCourse option:selected').val() ||null,		
                 semesterId: $('#ddlSemester option:selected').val() || null,		
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }

    $.ajax({
        url: baseURL + "StudentAdmissionMaster/GetStudentDetailsStatus",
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
        }, complete: function () {
        },
        success: function (response) {
		
		$("#dtStudentInfoListValue").hide();
            if (response.status == 1) {  
			$("#dtStudentInfoListValue").show();
              var sno=0;
			  $("#dtStudentInfoList tbody tr").remove();
                var row = $("#dtStudentInfoList thead tr").clone();
			  $.each(response.responseValue.studentDetailsStatus, function (i) {  
					//console.log(response.responseValue.studentDetailsStatus[0]);
					
					sno++;
					$('.sno',row).text(sno);
					$('.studentCode',row).text(this.studentCode);
                    $('.fname',row).text(this.name);
					$('.dob', row).text(this.dob); 
					$('.gender', row).text(this.gender); 
					$('.domicile', row).text(this.domicile); 
					$('.nationality', row).text(this.nationality); 
					$('.preLanguage', row).text(this.preferredLanguage); 
					$('.religion', row).text(this.religion); 
					$('.category', row).text(this.category);  
					$('.bloodGroup', row).text(this.bloodGroup); 
					$('.eyeColor', row).text(this.eyeColor);
					$('.identityMark', row).text(this.identityMark);
					//$('.punch', row).text(this.punchingId);
					$('.mobile', row).text(this.mobileNo);
					
					$('.emailId', row).text(this.emailId);
					$('.sign', row).text(this.signature);					
				
					$('.studentId', row).text(this.studentId);
					$('.enrolId', row).text(this.enrollmentNo);
					$('.session', row).text(this.session);
					$('.course', row).text(this.course);
					$('.semester', row).text(this.semester);
					$('.photo', row).text(this.photo);
					$('.adharNo', row).text(this.adharNo);
					$('.fatherName', row).text(this.fatherName);
					$('.motherName', row).text(this.motherName);
					$('.coresAddress', row).text(this.currentPostal);
					$('.permaAddress', row).text(this.permanentCountry);
					$('.education', row).text(this.educationInfo);
					$('.gaurdian', row).text(this.guardianInfo);
					$('.attachment', row).text(this.attachmentInfo);

					 $("#dtStudentInfoList tbody").append(row);
                    row = $("#dtStudentInfoList thead tr:last").clone();

					});

					findText();
            }
            else {
                if (response.responseValue != null) {
                    alert(response.responseValue);
                }
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
           
   

var getSemList = function () {

    var semObj = {
        courseId: $('#ddlCourse option:selected').val()
    }
    // alert($('#ddlCourse option:selected').val());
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
            $('#ddlSemester').append($('<option value="" disabled selected>Semester*</option>'));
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