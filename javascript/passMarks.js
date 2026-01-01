
$(document).ready(function () {
    getSessionList();
    getCourseList();
    getBatchList();	
   //getSemesterList();
   //getAllSubjectMarks();
   //getProfessionalList();
   //getAutoCompleteList();   
	getAllExamType();
	getAllSubExamType();
	
});

//START SESSION LIST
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
//--END SESSION LIST--

//--START COURSE LIST--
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
//--END COURSE LIST---

//---START BATCH LIST----
var getBatchList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {

            var sessionMaster = splitString(data.responseValue.sessionMaster);
            $('#ddlBatch option').remove();
            $('#ddlBatch').append($('<option value="">Batch*</option>'));
            $.each(sessionMaster, function () {
                $('#ddlBatch').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
            //$('#btnSearch').attr("disabled", false);
            //$('#dtStudentMarksUpdate').hide();
          
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
function splitString(list) {
    var sessionArr = [];
    $.each(list, function (i) {
        var arr = this.session.split('-');

        sessionArr.push({
            id: this.id,//session id
            session: arr[0]
        });      
    });   
    console.log(sessionArr);
    return sessionArr;
}
//---END BATCH LIST-----


//--START SUBJECT LIST ---
var getSubjectList = function (subId) {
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
    $.ajax({
        url: baseURL + "SubjectPassingMarks/GetAssignedSubjectListBySemSession",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },        
        success: function (data) {
            $('#ddlSubjectss option').remove();
            $('#ddlSubjectss').append($('<option value="">Subject*</option>'));
            $.each(data.responseValue.subjectMaster, function () {
                $('#ddlSubjectss').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            if (subId) {
                $('#ddlSubjectss').val(subId);
                //console.log(subId);
            }
        },  
           complete: function () {           
        },     
        error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//---END SUBJECT LIST--

//-START SUBJECT TYPE(individual/combined)--
var getSubjectType = function () {
    var course = null;
    var session = null;
    var semester = null;
    var subject = null;
    if ($('#ddlCourse option:selected').val() != "") {
        course = $('#ddlCourse option:selected').val();
    }
    if ($('#ddlSession option:selected').val() != "") {
        session = $('#ddlSession option:selected').val();
    }
    if ($('#ddlSemester option:selected').val() != "") {
        semester = $('#ddlSemester option:selected').val();
    }
    if ($('#ddlSubjectss option:selected').val() != "") {
        subject = $('#ddlSubjectss option:selected').val();
    }
    var subObj = {
        courseId: course,
        sessionId: session,
        semesterId: semester,
        subjectId: subject
    }
    $.ajax({
        url: baseURL + "SubjectPassingMarks/GetSubjectPassingType",
        method: "POST",
        data: JSON.stringify(subObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            
            //$('#ddlSubjectss option').remove();
            console.log(data.responseValue.subjectMaster[0].passingType);
			if (data.responseValue.subjectMaster[0].passingType=='1'){
				$('#combined').show();
                $('#individual').hide();
                //alert('combined');
			}
			if (data.responseValue.subjectMaster[0].passingType=='0'){
				$('#combined').hide();
				$('#individual').show();
			}
           
        }, error: function (error) {
            alert(error.responseJSON);
        }
    });
}
//---END SUBJECT TYPE--

//--START EXAM TYPE --
var getAllExamType = function () {
    $.ajax({
        url: baseURL + "CopyDetails/GetAllExamType",		
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
		 $('#paperType option').remove();
            $('#paperType').append($('<option value="">Subject Type*</option>'));
            $.each(data.responseValue.examType, function () {
                $('#paperType').append($('<option value="' + this.id + '">' + this.paperType + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--END EXAM TYPE--

//---START SUB PAPER TYPE--
var getAllSubExamType = function () {
    $.ajax({
        url: baseURL + "CopyDetails/GetAllSubExamType",		
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
		// console.log(data);
            $('#subPaperType option').remove();
            $('#subPaperType').append($('<option value="">Subject Sub Type*</option>'));
            $.each(data.responseValue.examSubType, function () {
            $('#subPaperType').append($('<option value="' + this.id + '">' + this.subPaperType + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//---END SUB PAPER TYPE--

//onchange get all subjectMarks in html table
var getAllSubjectMarks = function () {  
var getSubjects = {
    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    sessionId: $('#ddlSession').val()||null,
    courseId: $('#ddlCourse').val() || null,
    semesterId: $('#ddlSemester').val() || null,
    batchId: $('#ddlBatch').val()||null//FZ

        };
		
	    $.ajax({
        url: baseURL + "SubjectPassingMarks/GetSubjectPassingMarks",
        method: "POST",   
		data: JSON.stringify(getSubjects),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {		

		 if (response.status == 1) {
                    $("#subjectUpdateMarks tbody tr").remove();
             var row = $("#subjectUpdateMarks thead tr").clone();           
                    $.each(response.responseValue.subjectMaster, function (i) {    
					
                          $('.td_id', row).html(this.id);
                          $('.td_course', row).html(this.course);
                          $('.td_batch', row).html(this.batch); 
						  $('.td_session', row).html(this.session);
						  $('.td_semester', row).html(this.semester);
						  $('.td_subject', row).html(this.subject); 
						  $('.td_papertype', row).html(this.paperType);
						  $('.td_paperSubtype', row).html(this.subPaperType); 
						  $('.td_minmarks', row).html(this.minMarks); 
						  $('.td_maxmarks', row).html(this.maxMarks);
						  $('.td_commarks', row).html(this.combinedMinMarks); 
                        $('.td_action', row).html('<img style="cursor: pointer" title="delete" onclick="deleteId(' + this.id + ')" src="../images/dustbin.png"/>' + ' | ' + '<img src="../images/edit.png" style="cursor: pointer" title="update" onclick="updateId(' + this.id + ')"/>');
                          $("#subjectUpdateMarks tbody").append(row);
                          row = $("#subjectUpdateMarks thead tr:last").clone();
                        
                    });
                }
                else {
                    $("#subjectUpdateMarks tbody tr").remove();
                  
                }  
            }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
	}
	//---end --

//--START DELETE ---
	var deleteId = function (id) {

	if (confirm('Are you sure you want to delete this?')) {

	 var delId = {
		 userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: id
    }
	$.ajax({
        url: baseURL + "SubjectPassingMarks/DeleteSubjectPassingMarks",
        method: "POST",
		data: delId,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, 
        success: function () {
				alert('Deleted Successfully!!');
				getAllSubjectMarks();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
	 }

	}//--END DELETE--

//---GET DATA FROM TABLE INTO DDLS FOR UPDATION
    var updateId = function (id) {
        //alert('update id='+id);
        var updateData = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            id: id
        }
        $.ajax({
            url: baseURL + "SubjectPassingMarks/GetSubjectPassingMarksById",
            data: updateData,
            id: id,
            method: "POST",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            }, complete: function () {
            },
            success: function (response) {
            $('#ddlId').val(this.id);
            $('#ddlSession option[value="' + response.responseValue.subjectMaster[0].sessionId + '"]').attr("selected", "selected");
                $('#ddlCourse option[value="' + response.responseValue.subjectMaster[0].courseId + '"]').attr("selected", "selected");
                $('#ddlBatch option[value="' + response.responseValue.subjectMaster[0].batchId + '"]').attr("selected", "selected");
                getSemList(response.responseValue.subjectMaster[0].semesterId, response.responseValue.subjectMaster[0].subjectId);    
                $('#maxMarks').val(response.responseValue.subjectMaster[0].maxMarks);  
                $('#paperType option[value="' + response.responseValue.subjectMaster[0].paperType + '"]').attr("selected", "selected");
                $('#subPaperType option[value="' + response.responseValue.subjectMaster[0].subPaperType + '"]').attr("selected", "selected");
                $('#btnSubmit').css('display', 'none');
                $('#btnupdate').css('display', 'block');
                if (response.responseValue.subjectMaster[0].minMarks == '0')
                {
                    $('#combined').show();
                    $('#individual').hide();
                    
                    $('#combinedMarks').val(response.responseValue.subjectMaster[0].combinedMinMarks);
                }
                if (response.responseValue.subjectMaster[0].minMarks != '0')
                {
                    $('#combined').hide();
                    $('#individual').show(); 
                   // alert('individual');
                    $('#minMarks').val(response.responseValue.subjectMaster[0].minMarks);
                }          
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });	              
}
//---END--

//--START UPDATE
var updateSubject = function () {

    var updateSubjects = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: $('#ddlId').val(),
        sessionId: $('#ddlSession').val(),
        courseId: $('#ddlCourse').val(),
        batchId: $('#ddlBatch').val(),
        semesterId: $('#ddlSemester').val(),
        subjectId: $('#ddlSubjectss').val(),
        paperType: $('#paperType').val(),
        subPaperType: $('#subPaperType').val(),
        minMarks: $('#minMarks').val(),
        combinedMinMarks: $('#combinedMarks').val(),
        maxMarks: $('#maxMarks').val()
    }
    $.ajax({
        url: baseURL + "SubjectPassingMarks/UpdateSubjectPassingMarks",
        data: updateSubjects,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            alert("success");
            $('#ddlSubjectss').prop('selectedIndex', 0);
            $('#paperType').prop('selectedIndex', 0);
            $('#subPaperType').prop('selectedIndex', 0);
            window.location.reload();
            getAllSubjectMarks();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--END UPDATE--

//--NSERT DATA INTO ASSIGNSUBJECTMARKS--
var submitSubjectMark = function () {

	var marksObj = {
	 userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            sessionId : $('#ddlSession').val(),
            courseId: $('#ddlCourse').val(),
            semesterId: $('#ddlSemester').val(),
            batchId: $('#ddlBatch').val(),
			subjectId  : $('#ddlSubjectss').val(),
			paperType : $('#paperType').val(),
			subPaperType : $('#subPaperType').val(),
			minMarks : $('#minMarks').val(),
			maxMarks : $('#maxMarks').val(),
			combinedMinMarks : $('#combinedMarks').val()
        }
  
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
    //if ($('#ddlBatch option:selected').val() == "") {
    //    alert("Please Provide Batch Detail!!");
    //    return false;
    //}
	if ($('#ddlSubjectss option:selected').val() == "") {       
		alert("Please Provide Subject Detail!!");
		return false;
	}
	if ($('#ddlSession option:selected').val() == "") {       
		alert("Please Provide Session Detail!!");
		return false;
	}
	
	if ($('#combinedMarks').val() == "" && $('#minMarks').val() == "") {       
		alert("Please Provide Min Marks Detail!!");
		return false;
	}
	if ($('#maxMarks').val() == "") {       
		alert("Please Provide Max Marks Detail!!");
		return false;
	}
 
	
    $.ajax({
        url: baseURL + "SubjectPassingMarks/AddSubjectPassingMarks",
        method: "POST",
        data: JSON.stringify(marksObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            alert('success');
            //clearAllControls();
            }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}//---END--
var clearAllControls = function () {
    window.location.reload();
}

//--START SEMESTERLIST--
var getSemList = function (semId,subId) {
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
            $('#ddlSemester').append($('<option value="">--Please Select--</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            if (semId) {
                $('#ddlSemester').val(semId);
            } 
            getSubjectList(subId);
        }, complete: function () {
            
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//---END SEMESTERLIST---