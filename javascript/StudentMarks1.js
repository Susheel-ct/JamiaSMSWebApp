

$(document).ready(function () {
    getSessionList();
    getCourseList();
    getSemesterList();
    getProfessionalList();
    getAutoCompleteList();
    getExamTypeMasterList();
	getAllExamType();
	getAllSubExamType();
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
            $('#ddlExamType option').remove();
            $('#ddlExamType').append($('<option value="">--Select Exam Type--</option>'));
            $.each(data.responseValue.examTypeMaster, function () {
                $('#ddlExamType').append($('<option value="' + this.id + '">' + this.examType + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getAllExamType = function () {
    $.ajax({
        url: baseURL + "CopyDetails/GetAllExamType",		
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
		// console.log(data);
            $('#ddlSubjectType option').remove();
            $('#ddlSubjectType').append($('<option value="">--Select Subject Type--</option>'));
            $.each(data.responseValue.examType, function () {
                $('#ddlSubjectType').append($('<option value="' + this.id + '">' + this.paperType + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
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
            $('#ddlSubjectSubType option').remove();
            $('#ddlSubjectSubType').append($('<option value="">--Select Subject Sub Type--</option>'));
            $.each(data.responseValue.examSubType, function () {
                $('#ddlSubjectSubType').append($('<option value="' + this.id + '">' + this.subPaperType + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getCourseList = function () {
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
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
            $('#ddlSubject option').remove();
            $('#ddlSubject').append($('<option value="">--Select Subject--</option>'));
            $.each(data.responseValue.subjectMaster, function () {
                $('#ddlSubject').append($('<option value="' + this.id + '">' + this.name + '</option>'));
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

var updateStudentBarcode = function () {

var stuId = document.getElementsByName("stuId[]"); 
var barcode = document.getElementsByName("barcode[]"); 

var jsonArr = [];

if ($("input[name='ddlBarCode']:checked").val()=="1"){

for (var i = 0; i < stuId.length; i++) {
    jsonArr.push({
       studentId: stuId[i].value,
        barcode: barcode[i].value
   });  
 if (barcode[i].value=='') {
     alert("Please Provide Everyone Barcode Details!!");
     return false;
    }
}
}

  if ($("input[name='ddlBarCode']:checked").val()=="0"){

for (var i = 0; i < stuId.length; i++) {
    jsonArr.push({
       studentId: stuId[i].value ,
	   barcode: null
   });  
}
}

   var barcodeDetails=JSON.stringify(jsonArr);

    var obj = {
          userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourse').val(),
		sessionId: $('#ddlSession').val(),
		semesterId: $('#ddlSemester').val(),
        subjectId: $('#ddlSubject').val(),
		paper	 : $('#txtPaperName').val(),	
		examType	: $('#ddlSubjectType').val(),
		examSubType: $('#ddlSubjectSubType').val(),
		barcodeType: $("input[name='ddlBarCode']:checked").val(),
		nameOfExam: $('#txtExamName').val(),
		maxMarks: $('#txtMarks').val(),
		dateOfExam: $('#txtExamDate').val(),
		dtBarcodeDetails: barcodeDetails

    }
	//console.log(obj);
	
    $.ajax({
        url: baseURL + "CopyDetails/InsertExamDetails",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                alert('Updated Successfully !!');
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getStudentMarksReport = function () {
    var enroll = null;
    var session = null;
    var course = null;
    var semester = null;
    var professional = null;
    var subject = null;
    var examType = null;
    if ($('#txtEnrollmentNo').val().split('-')[2] != undefined) {
        enroll = $('#txtEnrollmentNo').val().split('-')[2];
    }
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
    if ($('#ddlSubject option:selected').val() != "") {
        subject = $('#ddlSubject option:selected').val();
    }
    if ($('#ddlExamType option:selected').val() != "") {
        examType = $('#ddlExamType option:selected').val();
    }

    var $myForm = $('#frmStudentMarksReport');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            enrollmentNo: enroll,
            sessionId: session,
            courseId: course,
            semesterId: semester,
            professionalId: professional,
            examType: examType,
            subjectId: subject
        }
        $.ajax({
            url: baseURL + "CopyDetails/GetAllStudentList",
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
					//console.log(response);
                    $.each(response.responseValue.studentList, function (i) {
                        $('.td_id', row).text(this.id);
                        $('.td_EnrollmentNo', row).text(this.enrollmentNo);
						 $('.td_StudentId', row).text(this.id);	

						  $('.td_StudentIdText', row).html('<input type="hidden" class="col-md-12 inputFeild" name="stuId[]" value="'+this.id+'"/>');

                        $('.td_Name', row).text(this.name);
						  $('.td_barcode', row).html('<input type="password" class="col-md-12 inputFeild" name="barcode[]" value=""/>');
                        $('.td_CourseName', row).text(this.courseName);
                        $('.td_Session', row).text(this.session);
                        
                        $('.td_Subject', row).text(this.subjectName);
                        $('.td_MaxMarks', row).text(this.maxMarks);
                      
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