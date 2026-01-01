

$(document).ready(function () {
    getSessionList();
    getCourseList();
    getExamTypeMasterList();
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
            $('#ddlSession').append($('<option value="">--</option>'));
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
            $('#ddlExamType').append($('<option value="">--</option>'));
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


var getPaperType = function () {
    var obj = {
        courseId: $('#ddlCourse option:selected').val()
    }
    $.ajax({
        url: baseURL + "MbbsAssignSubjectAndMarks/GetPaperTypeList",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlPaperType option').remove();
            $('#ddlPaperType').append($('<option value="">--</option>'));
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
		data : obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">--</option>'));			
			
            $.each(data.responseValue.courseMaster, function () {
			
                if (this.name.toUpperCase() == "MBBS" || this.id == "64" || this.id == "65" || this.id == "66" || this.id == "67" || this.id == "68") {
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
            $('#ddlSubjectss').append($('<option value="">--</option>'));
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

var updateStudentBarcode = function () {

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
    

    if ($('#ddlSubjectss option:selected').val() == "") {
        alert("Please Provide Subject Detail!!");
        return false;
    }
    
    if ($('#ddlExamType option:selected').val() == "") {
        alert("Please Provide Exam Type Detail!!");
        return false;
    }
    
    if ($('#ddlPaperType option:selected').val() == "") {
        alert("Please Provide Paper Type Detail!!");
        return false;
    }
    

var stuId = document.getElementsByName("stuId[]"); 
var barcode = document.getElementsByName("barcode[]");
var absent = document.getElementsByName("absent[]");

var jsonArr = [];

if ($("input[name='ddlBarCode']:checked").val()=="1"){

for (var i = 0; i < stuId.length; i++) {
    jsonArr.push({
        studentId: stuId[i].value,
        attendance: absent[i].value,
        barcode: barcode[i].value || null
   });  
 //if (barcode[i].value=='') {
 //    alert("Please Provide Everyone Barcode Details!!");
 //    return false;
    //   }
    if (barcode[i].value == '' && absent[i].value == 'P') {
        alert("Please Provide Everyone Barcode Details OR Assign Absent !!");
        return false;
    }
}
}

  if ($("input[name='ddlBarCode']:checked").val()=="0"){

for (var i = 0; i < stuId.length; i++) {
    jsonArr.push({
        studentId: stuId[i].value,
        attendance: absent[i].value,
	   barcode: null
   });  
}
}

   var barcodeDetails=JSON.stringify(jsonArr);

    var obj = {
          userId: JSON.parse(localStorage.getItem('userDetails')).userId,
		  subjectId: $('#ddlSubjectss').val(),
        courseId: $('#ddlCourse').val(),
		sessionId: $('#ddlSession').val(),
		semesterId: $('#ddlSemester').val(),		
		paperTypeId	 : $('#ddlPaperType').val(),
		examType	: $('#ddlExamType').val(),
		barcodeStatus: $("input[name='ddlBarCode']:checked").val(),			
		dateOfExam: $('#txtExamDate').val(),
		dtBarcodeDetails: barcodeDetails

    }
	console.log(obj);
	//die();
    $.ajax({
        url: baseURL + "MbbsCopyDetails/InsertMbbsCopyDetails",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {

			    $('#studentMarksReport').hide();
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
	    
    if ($('#ddlSubjectss option:selected').val() != "") {
        subject = $('#ddlSubjectss option:selected').val();
    }
	else {
		alert("Please Provide Subject Detail!!");
		return false;
	}
    if ($('#ddlExamType option:selected').val() != "") {
        examType = $('#ddlExamType option:selected').val();
    }
	else {
		alert("Please Provide Exam Type Detail!!");
		return false;
    }
    if ($('#ddlPaperType option:selected').val() != "") {
        paperTypeId = $('#ddlPaperType option:selected').val();
    }
    else {
        alert("Please Provide Paper Type Detail!!");
        return false;
    }

    var $myForm = $('#frmStudentMarksReport');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {          
            sessionId: session,
            courseId: course,
            semesterId: semester,           
            examType: examType,
            paperTypeId: paperTypeId,
            subjectId: subject,
            fromDate: $('#txtFromDate').val() || null,
            toDate: $('#txtToDate').val() || null
        }
        console.log(obj);
        $.ajax({
            url: baseURL + "MbbsCopyDetails/GetAllMbbsStudentList",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
			
			//console.log(response);
                if (response.status == 1) {
                    $("#dtStudentMarksReport tbody tr").remove();
                    var row = $("#dtStudentMarksReport thead tr").clone();
                    //console.log(response);
                    var sno = 0;
                    $.each(response.responseValue.studentList, function (i) {

                        sno++;

                        $('.td_id', row).text(this.id);
                        
                        $('.td_sno', row).text(sno);
                        $('.td_EnrollmentNo', row).text(this.enrollmentNo);
						 $('.td_StudentId', row).text(this.rollNumber);	

						  $('.td_StudentIdText', row).html('<input type="hidden" class="col-md-12 inputFeild" name="stuId[]" value="'+this.id+'"/>');

                        $('.td_Name', row).text(this.name);
                        $('.td_barcode', row).html('<input type="password" class="col-md-12 inputFeild" name="barcode[]" value=""/>');
                        $('.td_absent', row).html('<select class="col-md-12 inputFeild" name="absent[]"><option value="P">Present</option><option value="A">Absent</option><option value="D">Detained</option></select>');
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
