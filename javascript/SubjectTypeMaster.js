$(document).ready(function () {
    getSessionList();
    getCourseList();
   // getAllSubject(); //onchange get data into html table 
    getBatchList();
    getAllSubExamType();
});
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
            $('#subjectSubType option').remove();
            $('#subjectSubType').append($('<option value="">Subject Sub Type*</option>'));
            $.each(data.responseValue.examSubType, function () {
                $('#subjectSubType').append($('<option value="' + this.id + '">' + this.subPaperType + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//get sessionlist from sessionMaster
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
//---END BATCH LIST----
//get courselist from CourseMaster
var getCourseList = function ()
{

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
//onchange show data in table
var getAllSubject = function () {
    $("#subjectUpdate tbody tr").remove();
     var getSubjects = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            sessionId: $('#ddlSession').val() || null,
            courseId: $('#ddlCourse').val()||null,
            semesterId: $('#ddlSemester').val() || null,
            batchId: $('#ddlBatch').val()||null
     }
	 $.ajax({
        url: baseURL + "AssignSubject/GetSubject",
        method: "POST",   
		data: JSON.stringify(getSubjects),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
          success: function (response) {		
          //  console.log(response);
              if (response.status == 1) {
                    $("#subjectUpdate tbody tr").remove();
                    var row = $("#subjectUpdate thead tr").clone();
                    var sno = 0;
                    $.each(response.responseValue.subjectMaster, function (i) {    
                        sno++;
                        $('.td_id', row).html(sno);
                        $('.td_course', row).html(this.course); 
                        $('.td_batch', row).html(this.batch);
                        $('.td_session', row).html(this.session);	
						$('.td_semester', row).html(this.semester);
						$('.td_subject', row).html(this.subject); 
                        $('.td_subtype', row).html(this.subjectType);
                        $('.td_subSubjectType', row).html(this.subPaperType);
                        $('.td_subCode', row).html(this.subjectCode); //AB
						$('.td_passtype', row).html(this.passingType); 
                        $('.td_isPaperType', row).html(this.isPaperType);
                        $('.td_IsNonUniversityExam', row).html(this.isNonUniversitySubject);
                        $('.td_action', row).html('<img style="cursor: pointer" title="delete" onclick="deleteId(' + this.id + ',' + this.subjectCodeId +')" src="../images/dustbin.png"/>' + ' | ' + '<img src="../images/edit.png" style="cursor: pointer" title="update" onclick="updateId(' + this.id + ',' + this.subjectCodeId+')"/>');
                         $("#subjectUpdate tbody").append(row);
                         row = $("#subjectUpdate thead tr:last").clone();
                    });
               }
               else {
                  $("#subjectUpdate tbody tr").remove();
               }  
          }, error: function (error) {
                console.log(error.responseJSON);
          }, failure: function (data) {
            console.log(data);
          }
     });
}
var deleteId = function (id, subjectCodeId) {
	if (confirm('Are you sure you want to delete this?')) {
	   var delId = {
		 userId: JSON.parse(localStorage.getItem('userDetails')).userId,
           id: id,
           subjectCodeId: subjectCodeId
       }
	    $.ajax({
        url: baseURL + "AssignSubject/DeleteSubject",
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
//Get By Id
var updateId = function (id, subjectCodeId) {
    subjectCodeId = subjectCodeId
    $('#hdnSubjectCodeId').attr('value', subjectCodeId);
    
	var updateData = {
	  userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: id,
        subjectCodeId: subjectCodeId
	}
    $.ajax({
         url: baseURL +"AssignSubject/GetSubjectById",
	    data: updateData,
		id :id,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (response) {
            //alert(this.subjectCode) 
            $('#ddlId').val(this.id);
           $('#ddlSession option[value="'+response.responseValue.subjectMaster[0].sessionId+'"]').attr("selected", "selected");
           $('#ddlCourse option[value="' + response.responseValue.subjectMaster[0].courseId + '"]').attr("selected", "selected");	            
            getSemList(response.responseValue.subjectMaster[0].semesterId, response.responseValue.subjectMaster[0].subjectId);         
		   $('#ddlSubjectType option[value="'+response.responseValue.subjectMaster[0].subjectType+'"]').attr("selected", "selected");
           $('#ddlPassType option[value="' + response.responseValue.subjectMaster[0].passingType + '"]').attr("selected", "selected");
           $('#ddlBatch option[value="' + response.responseValue.subjectMaster[0].batchId + '"]').attr("selected", "selected");
           $('#subjectSubType option[value="' + response.responseValue.subjectMaster[0].subjectSubType + '"]').attr("selected", "selected");
            $('#ddlisPaperType option[value="' + response.responseValue.subjectMaster[0].isPaperType + '"]').attr("selected", "selected");
            $('#txtSubjectCode').val(response.responseValue.subjectMaster[0].subjectCode);  //AB
            if (response.responseValue.subjectMaster[0].isNonUniversitySubject == "1") {
               
                $('#isCollegeExam').attr('checked', true);
            }
            else {
                
                $('#isCollegeExam').attr('checked', false);
            }

		   $('#btnSubmit').css('display', 'none');
		   $('#btnupdate').css('display', 'block');
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });	
}
//Update
var subjectCodeId = '';
var updateSubject = function () {
    if ($('#isCollegeExam').is(':checked') == true) {
        var isCollegeExam = 1;
    }
    else {
        var isCollegeExam = 0;
    }

     var updateSubjects = {
			userId: JSON.parse(localStorage.getItem('userDetails')).userId,
			id : $('#ddlId').val(),
            sessionId : $('#ddlSession').val(),
            courseId: $('#ddlCourse').val(),
            batchId: $('#ddlBatch').val(),
            semesterId: $('#ddlSemester').val(),
			subjectId  : $('#ddlSubjectss').val(),
			subjectType : $('#ddlSubjectType').val(),
            passingType: $('#ddlPassType').val(),
            subjectSubType: $('#subjectSubType').val(),
           isPaperType: $('#ddlisPaperType').val(),
         subjectCode: $('#txtSubjectCode').val(),
         subjectCodeId: $('#hdnSubjectCodeId').val(),
         isNonUniversitySubject: isCollegeExam
    }
    //alert(JSON.stringify(updateSubjects));
   /* return;*/
    $.ajax({
        url: baseURL + "AssignSubject/UpdateSubject",
	    data: updateSubjects,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {		
            alert("success");
			$('#ddlSubjectss').prop('selectedIndex', 0);
			$('#ddlSubjectType').prop('selectedIndex', 0);
			$('#ddlPassType').prop('selectedIndex', 0);
            $('#ddlsubjectSubType').prop('selectedIndex', 0);
            $('#subjectSubType').prop('selectedIndex', 0);
            $('#ddlisPaperType').prop('selectedIndex', 0);
            $('#txtSubjectCode').val('');
            $('#isCollegeExam').attr('checked', false);
            $('#btnSubmit').css('display', 'block');
            $('#btnupdate').css('display', 'none');
			//window.location.reload();
			getAllSubject();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//submit data into assignsubject table
var submitSubject = function () {

    if ($('#isCollegeExam').is(':checked')==true) {
        var isCollegeExam = 1;
    }
    else {
        var isCollegeExam = 0;
    }
    
	var loginObj = {
	   userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        sessionId: $('#ddlSession').val(),
        batchId: $('#ddlBatch').val(),
        courseId: $('#ddlCourse').val(),
        semesterId: $('#ddlSemester').val(),
        subjectId: $('#ddlSubjectss').val(),
        subjectType: $('#ddlSubjectType').val(),
        subjectSubType: $('#subjectSubType').val(),
        passingType: $('#ddlPassType').val(),
        isPaperType: $('#ddlisPaperType').val(),
        subjectCode: $('#txtSubjectCode').val().trim(),  //New(14-07-2023)
        isNonUniversitySubject: isCollegeExam
    }
    //alert(JSON.stringify(loginObj));
    //return
    if ($('#ddlSession option:selected').val() == "") {       
		alert("Please Provide Session Detail!!");
		return false;
    }
    if ($('#ddlBatch option:selected').val() == "") {
        alert("Please Provide Batch Detail!!");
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
	if ($('#ddlSubjectss option:selected').val() == "") {       
		alert("Please Provide Subject Detail!!");
		return false;
	}
	//if ($('#ddlSession option:selected').val() == "") {       
	//	alert("Please Provide Session Detail!!");
	//	return false;
	//}
	//if ($('#ddlSession option:selected').val() == "") {       
	//	alert("Please Provide Session Detail!!");
	//	return false;
 //   }
    $.ajax({
        url: baseURL + "AssignSubject/AddSubject",
        method: "POST",
        data: JSON.stringify(loginObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
		alert('success');
        getAllSubject();
            }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var clearAllControls = function () {
    window.location.reload();
    

}
//getsemesterList from SemesterMasst
var getSemList = function (semId, subjectId) {
    $('#divIsPaperType').hide()
    if ($('#ddlCourse option:selected').val() === "58") {
        $('#divIsPaperType').show();
    }
    if ($('#ddlCourse option:selected').val() !== 'select' && $('#ddlCourse option:selected').val() !== 0) {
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
                $('#ddlSemester').append($('<option value="">Semester*</option>'));
                $.each(data.responseValue.semesterMaster, function () {
                    $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                });
            }, complete: function () {
                if (semId) {
                    $('#ddlSemester').val(semId);
                }
                getSubjectByCourseId(subjectId);
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
}
var sem;
var getSubjectByCourseId = function (subjectId) {    
    //NEW CONDITION (03-08-2023) (START HERE)
    if ($('#ddlSession option:selected').val() <= 28) {
        sem='0';
    }
    else if ($('#ddlSession option:selected').val() >= 28) {
        sem= $('#ddlSemester option:selected').val();
    }
    //NEW CONDITION (03-08-2023) (END HERE)
    var semObj = {
        sessionId: $('#ddlSession option:selected').val(),
        courseId: $('#ddlCourse option:selected').val(),
        semesterId: sem,
    }
    $.ajax({
        url: baseURL + "SubjectMaster/GetSubjectByCourseId",
        method: "POST",
        data: JSON.stringify(semObj),
        context: {},
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlSubjectss option').remove();
            $('#ddlSubjectss').append($('<option value="">Subject*</option>'));
            $.each(data.responseValue.subjectMaster, function () {
                $('#ddlSubjectss').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });                 
        }, complete: function () {
            if (subjectId) {
                $('#ddlSubjectss').val(subjectId);
            } 
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//For Hide and Show
var paperType = function () {
    $('#divIsPaperType').hide();
    //$('.brd_outer').css({ "height": "260px", "padding": "8px 8px 8px 8px;" });
    if ($('#ddlCourse option:selected').val() == "58") {
        //$('.brd_outer').css({ "height": "205px", "padding": "15px 20px 0px 20px", "margin-top": "1rem" });
        $('#divIsPaperType').show();
    }
};
