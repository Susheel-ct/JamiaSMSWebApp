
var studentId = 0;

$(document).ready(function () {
	
	
	getSessionList();
	getCourseList()
   
   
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


var getAllStudentList = function () {

	if ($('#ddlCourse option:selected').val()=="" || $('#ddlSession option:selected').val()=="") {
	
	$('#ddlStudents option').remove();
	 $('#ddlStudents').append($('<option value="">-- Student--</option>'));
	return false;

	}
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
		courseId : $('#ddlCourse option:selected').val(),
		sessionId : $('#ddlSession option:selected').val()
    }
    $.ajax({
        url: baseURL + "StudentAdmissionMaster/GetAllStudentList",
        method: "POST",
        data: JSON.stringify(obj),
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
        success: function (data) {
            if (data.status == 1) {
                 $('#ddlStudents option').remove();
            $('#ddlStudents').append($('<option value="">Student*</option>'));
            $.each(data.responseValue.studentList, function () {
                $('#ddlStudents').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            }
            else {
                $("#dtStudentInfoList tbody tr").remove();
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}



var GetStudentGaurdianInfoById = function () {
    $("#dtGuardianInfos tbody tr").remove();   
    
    var objGaur = {
		 userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: $('#ddlStudents option:selected').val()
    }
    $.ajax({
        url: baseURL + "StudentAdmissionMaster/GetStudentDetailsById",
        method: "POST",
        data: JSON.stringify(objGaur),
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
		
            if (response.status == 1) {
                var row = $("#dtGuardianInfos thead tr").clone();
				if (response.responseValue.studentGaurdianInfo.length >0) {	
                $.each(response.responseValue.studentGaurdianInfo, function (i) {
				
                    $('.td_relation', row).text(this.relation);
                    $('.td_name', row).text(this.guardianName);
                    $('.td_occupation', row).text(this.occupation);
                    $('.td_mobile', row).text(this.mobile);
                    $('.td_email', row).text(this.email);
                    $('.td_photo', row).html('<img src="../Attachments/' + this.photo + '" alt="NA" target="_blank" height="40" width="40">');
                    //$('.td_sign', row).html('<img src="../Attachments/' + this.sign + '" alt="NA" target="_blank" height="40" width="40">');
                   
				   $("#dtGuardianInfos tbody").append(row);
                    row = $("#dtGuardianInfos thead tr:last").clone();
                });
              }

			  else {			  
			 
			 var na= $('.td_relation', row).html("NA");
			   $("#dtGuardianInfos tbody").html(na);
			  }
			 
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


