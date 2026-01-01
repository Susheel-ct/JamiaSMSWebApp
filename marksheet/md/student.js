

$(document).ready(function () {

    getSessionList();
    getCourseList();
    
   
});

//var final = url_string.substr(url_string.lastIndexOf('/') + 1);

var getSessionList = function () {
//alert();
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
            $.each(data.responseValue.courseMaster, function (i) {
                if (data.responseValue.courseMaster[i].courseType == 2 || data.responseValue.courseMaster.courseType == 3) {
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


var getStudentMarksReport = function () {
  
    var session = null;
    var course = null;
   
    var examType = null;
  
    if ($('#ddlCourse option:selected').val() != "") {
        course = $('#ddlCourse option:selected').val();
    }
	else {
		alert("Please Provide Course Details!!");
		return false;
	}

	if ($('#ddlSession option:selected').val() != "") {
        session = $('#ddlSession option:selected').val();
    }
	else {
		alert("Please Provide Session Details!!");
		return false;
	}

	if ($('#examType option:selected').val() != "") {
	    examType = $('#examType option:selected').val();
	}
	else {
	    alert("Please Provide ExamType Details!!");
	    return false;
	}
	
		    var obj = {

		        sessionId: session,
		        courseId: course,
		        userId :JSON.parse(localStorage.getItem('userDetails')).userId,
		        examType: examType

		    }
			$.ajax({
			    url: baseURL + "MdExaminationDetails/GetStudentList",
				method: "POST",
				data: JSON.stringify(obj),
				contentType: "application/json; charset=utf-8",
				headers: {
					accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
				},
				success: function (response) {
				console.log(response);
				$("#dtStudentMarksReport tbody tr").remove();
					if (response.status == 1) {
						$("#dtStudentMarksReport tbody tr").remove();
						var row = $("#dtStudentMarksReport thead tr").clone();
						//console.log(response);
						$.each(response.responseValue.studentList, function (i) {
							$('.td_id', row).text(this.id);
							$('.td_EnrollmentNo', row).text(this.enrollmentNo);							

							$('.td_StudentIdText', row).html('<input type="hidden" class="col-md-12 inputFeild" value="'+this.id+'"/>');

							$('.td_fatherName', row).text(this.fatherName);
							$('.td_Name', row).text(this.name);
							$('.td_barcode', row).html('<input class="btn" type="button" onclick="marksheet('+"'"+this.enrollmentNo+"'"+')" value="VIEW">'); 
                      
							$("#dtStudentMarksReport tbody").append(row);
							row = $("#dtStudentMarksReport thead tr:last").clone();
							$('#studentMarksReport').show();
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
		
    //}


 function marksheet (enroll) {

 s = $('#ddlSession option:selected').val();
 c = $('#ddlCourse option:selected').val();
 t = $('#examType option:selected').val();
 
 
 var examType = $('#examType option:selected').val();
 if (examType == 1) {
     window.open("../pgdiploma/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&t=" + t);
}     

}

var clearAllControls = function () {
    clearControls();
    $('#studentMarksReport').hide();
}

