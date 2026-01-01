

$(document).ready(function () { 
	
	getPaperType();
    getCourseList();
    getSemesterList();
	getAllSubject();
    getProfessionalList();
    getAutoCompleteList();  
	
});


var getPaperType = function () {
    $.ajax({
        url: baseURL + "MbbsAssignSubjectAndMarks/GetPaperTypeList",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlPaperType option').remove();
            $('#ddlPaperType').append($('<option value="">--Select Paper Type--</option>'));
            $.each(data.responseValue.paperTypeMaster, function () {
                $('#ddlPaperType').append($('<option value="' + this.id + '">' + this.paperType + '</option>'));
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
            $('#ddlCourse').append($('<option value="">--Select Course--</option>'));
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

var getSemesterList = function () {
    $.ajax({
        url: baseURL + "SemesterMaster/GetAllSemester",
        method: "POST",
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


var getSubjectList = function () {
    var course = null;
    var session = null;
    var semester = null;
    var professional = null;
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
        semesterId: semester,
        professionalId: professional
    }
    $.ajax({
        url: baseURL + "SubjectMaster/GetSubjectById",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSubjectss option').remove();
            $('#ddlSubjectss').append($('<option value="">--Select Subject--</option>'));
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


var getProfessional = function () {
    getSubjectList();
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

var getAutoCompleteList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    var arrAvailableTags = [];
    $.ajax({
        url: baseURL + "StudentMaster/GetAllStudent",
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
        },
        success: function (response) {
            if (response.status == 1) {
                $.each(response.responseValue.studentMaster, function (i) {
                    arrAvailableTags[i] = this.studentDetails;
                });
            }
        }, complete: function () {
            $("#txtEnrollmentNo").autocomplete({
                source: arrAvailableTags
            });
            if ($("#txtEnrollmentNo").val() != "") {
            }
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getAllSubject = function () {

var getSubjects = {
	 userId: JSON.parse(localStorage.getItem('userDetails')).userId           
        };
		
			    $.ajax({
        url: baseURL + "MbbsAssignSubjectAndMarks/GetSubjectAndMarksDetails",
        method: "POST",   
		data: JSON.stringify(getSubjects),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {		

		 if (response.status == 1) {
                    $("#mbbssubjectUpdate tbody tr").remove();
                    var row = $("#mbbssubjectUpdate thead tr").clone();
                    $.each(response.responseValue.subjectMarksMaster, function (i) {    

							 $('.td_id', row).html(this.id);						 
						  $('.td_course', row).html(this.courseName); 
						  $('.td_semester', row).html(this.semesterName);
						  $('.td_subject', row).html(this.subjectName); 
						  $('.td_papertype', row).html(this.paperType);
						  $('.td_max', row).html(this.maxMark); 
						  $('.td_min', row).html(this.minMark); 
						   $('.td_action', row).html('<div style="cursor: pointer" title="delete" onclick="deleteId('+this.id+')" class="glyphicon glyphicon-trash"></div> ' +' | '+ ' <div style="cursor: pointer" title="update" onclick="updateId('+this.id+')" class="glyphicon glyphicon-edit"></div>'); 
                        $("#mbbssubjectUpdate tbody").append(row);
                        row = $("#mbbssubjectUpdate thead tr:last").clone();
                        
                    });
                }
                else {
                    $("#mbbssubjectUpdate tbody tr").remove();
                  
                }  
            }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
	}
	
	var deleteId = function (id) {

	if (confirm('Are you sure you want to delete this?')) {

	 var delId = {
		 userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: id
    }
	$.ajax({
        url: baseURL + "MbbsAssignSubjectAndMarks/DeleteSubjectAndMarksDetails",
        method: "POST",
		data: delId,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, 
        success: function () {
				alert('Deleted Successfully!!');
				getAllSubject();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
	 }

	}

	var updateId = function (id) {		
		//alert('update id='+id);	
		var updateData = {
			userId: JSON.parse(localStorage.getItem('userDetails')).userId,
			id : id

			}
			
		 $.ajax({
        url: "http://192.168.7.13:210/API/MbbsAssignSubjectAndMarks/GetSubjectAndMarksDetails",
	    data: updateData,
		id :id,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (response) {
		//alert(response.responseValue.subjectMaster[0].sessionId);	
		
		   $('#ddlId').val(this.id);         
		  $('#ddlCourse option[value="'+response.responseValue.subjectMarksMaster[0].courseId+'"]').attr("selected", "selected");		 

		 var semObj = {
        courseId: $('#ddlCourse option:selected').val(),
    }
	
		 $.ajax({
        url: baseURL + "SubjectMaster/GetSubjectByCourseId",
        method: "POST",
        data: JSON.stringify(semObj),
		context: {
    
  },
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data,headers) {
            $('#ddlSubjectss option').remove();
            $('#ddlSubjectss').append($('<option value="">--Please Select--</option>'));
            $.each(data.responseValue.subjectMaster, function () {
                $('#ddlSubjectss').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
						
			 $('#ddlSubjectss option[value="'+response.responseValue.subjectMarksMaster[0].subjectId+'"]').attr("selected", "selected");
			
        }, complete: function () {
            
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });

	
		  $('#ddlSemester option[value="'+response.responseValue.subjectMarksMaster[0].semesterId+'"]').attr("selected", "selected");	 
		 
		   $('#ddlPaperType option[value="'+response.responseValue.subjectMarksMaster[0].paperTypeId+'"]').attr("selected", "selected");
		   $('#minMarks').val(response.responseValue.subjectMarksMaster[0].minMark);
		    $('#maxMarks').val(response.responseValue.subjectMarksMaster[0].maxMark);
		  
		  $('#btnSubmit').css('display', 'none');
		  $('#btnupdate').css('display', 'block');
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });	
		
}	
//$("#ddlSession option:selected").text(session);
		//$("#ddlCourse option:selected").text(course);
		//$("#ddlSemester option:selected").text(semester);
		//$("#ddlSubjectss option:selected").text(subject);		
		//$('#ddlPaperType option[value="'+subjectType+'"]').attr("selected", "selected");
		//$('#ddlPassType option[value="'+passingType+'"]').attr("selected", "selected");
		//$('#btnSubmit').css('display', 'none');
		//$('#btnupdate').css('display', 'block');

var updateSubject = function () {

var updateSubjects = {
			userId: JSON.parse(localStorage.getItem('userDetails')).userId,
			id : $('#ddlId').val(),           
            courseId: $('#ddlCourse').val(),
            semesterId: $('#ddlSemester').val(),
			subjectId  : $('#ddlSubjectss').val(),
			paperTypeId : $('#ddlPaperType').val(),
			maxMark : $('#maxMarks').val(),
			minMark : $('#minMarks').val()
        }
		console.log(updateSubjects)	
    $.ajax({
        url: baseURL + "MbbsAssignSubjectAndMarks/UpdateSubjectAndMarksDetails",
	    data: updateSubjects,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {		
            alert("success");
			window.location.reload();
			
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
	}

var submitSubject = function () {

	var loginObj = {
	 userId: JSON.parse(localStorage.getItem('userDetails')).userId,
           
            courseId: $('#ddlCourse').val(),
            semesterId: $('#ddlSemester').val(),
			subjectId  : $('#ddlSubjectss').val(),
			paperTypeId : $('#ddlPaperType').val(),
			minMark : $('#minMarks').val(), 
			maxMark : $('#maxMarks').val()
        }
  
    
	if ($('#ddlCourse option:selected').val() == "") {       
		alert("Please Provide Course Detail!!");
		return false;
	}
	if ($('#ddlSemester option:selected').val() == "") {       
		alert("Please Provide Semester Detail!!");
		return false;
	}
	if ($('#ddlSubjectss option:selected').val() == "") {       
		alert("Please Provide Subject Detail!!");
		return false;
	}
	if ($('#ddlPaperType option:selected').val() == "") {       
		alert("Please Provide Session Detail!!");
		return false;
	}
	if ($('#minMarks option:selected').val() == "") {       
		alert("Please Provide Min Marks Detail!!");
		return false;
	}
	if ($('#maxMarks option:selected').val() == "") {       
		alert("Please Provide Max Marks Detail!!");
		return false;
	}
 
	
    $.ajax({
        url: baseURL + "MbbsAssignSubjectAndMarks/InsertSubjectAndMarksDetails",
        method: "POST",
        data: JSON.stringify(loginObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
		alert('success');
		console.log(response);   

		var getSubject = {
	 userId: JSON.parse(localStorage.getItem('userDetails')).userId           
        }

			    $.ajax({
        url: baseURL + "MbbsAssignSubjectAndMarks/GetSubjectAndMarksDetails",
        method: "POST",   
		data: JSON.stringify(getSubject),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
		//alert('success data get');	

		 if (response.status == 1) {
                    $("#mbbssubjectUpdate tbody tr").remove();
                    var row = $("#mbbssubjectUpdate thead tr").clone();
                    $.each(response.responseValue.subjectMarksMaster, function (i) {    

							 $('.td_id', row).html(this.id);						 
						  $('.td_course', row).html(this.courseName); 
						  $('.td_semester', row).html(this.semesterName);
						  $('.td_subject', row).html(this.subjectName); 
						  $('.td_papertype', row).html(this.paperType);
						  $('.td_max', row).html(this.maxMark); 
						  $('.td_min', row).html(this.minMark); 
						   $('.td_action', row).html('<div style="cursor: pointer" title="delete" onclick="deleteId('+this.id+')" class="glyphicon glyphicon-trash"></div> ' +' | '+ ' <div style="cursor: pointer" title="update" onclick="updateId('+this.id+')" class="glyphicon glyphicon-edit"></div>'); 
                        $("#mbbssubjectUpdate tbody").append(row);
                        row = $("#mbbssubjectUpdate thead tr:last").clone();
                        
                    });
                }
                else {
                    $("#mbbssubjectUpdate tbody tr").remove();
                  
                }  
            }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
	   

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

	 $.ajax({
        url: baseURL + "SubjectMaster/GetSubjectByCourseId",
        method: "POST",
        data: JSON.stringify(semObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data,headers) {
            $('#ddlSubjectss option').remove();
            $('#ddlSubjectss').append($('<option value="">--Please Select--</option>'));
            $.each(data.responseValue.subjectMaster, function () {
                $('#ddlSubjectss').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
			if (semId) {
                //alert("dfgh");
                    $('#ddlSubjectss').val(semId);
               
            }
        }, complete: function () {
            
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

