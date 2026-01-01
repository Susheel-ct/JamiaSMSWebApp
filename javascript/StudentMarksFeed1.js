

$(document).ready(function () {
    getSessionList();
    getCourseList();
   // getSemesterList();
   // getProfessionalList();
   // getAutoCompleteList();
   // getExamTypeMasterList();
	//getAllExamType();
	//getAllSubExamType();
	//getExamLists();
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
udentMarks = function () {

var marks = document.getElementsByName("marks[]"); 
var barcode = document.getElementsByName("barcode[]"); 

var jsonArr = [];

for (var i = 0; i < marks.length; i++) {
    jsonArr.push({
	barcode: barcode[i].value,
       marks: marks[i].value
        
   });  
 if (barcode[i].value=='') {
     alert("Please Provide Everyone Barcode Details!!");
     return false;
    }
}
   var Marks=JSON.stringify(jsonArr);

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,  			
		examId	: $('#ddlExam').val(),	
		dtMarks: Marks
    }
	console.log(obj);
	
    $.ajax({
        url: baseURL + "FeedStudentMarks/UpdateMarks",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
		console.log(response);
        if (response.status == 1) {
            $("#dtStudentMarksUpdate tbody tr").remove();
            alert('Updated Successfully !!');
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
var getStudentMarksReport = function () {
    $("#dtStudentMarksUpdate tbody tr").remove();
    var enroll = null;
    var session = null;
    var course = null;
    var semester = null;
    var professional = null;
    var subject = null;
    var examType = null;
  
    
    if ($('#ddlSession').val() == "") {
        alert("Please Provide Session!!");
        return false;
    }
    if ($('#ddlCourse').val() == "") {
        alert("Please Provide Course!!");
        return false;
    }
    if ($('#ddlSemester').val() == "") {
        alert("Please Provide Semester!!");
        return false;
    }
    if ($('#examType').val() == "") {
        alert("Please Provide Exam Type!!");
        return false;
    }
    if ($('#ddlExam option:selected').val() != "") {
        examType = $('#ddlExam option:selected').val();
    }
    else {
        alert("Please Provide Exam Details!!");
        return false;
    }
   

    var $myForm = $('#frmStudentMarksUpdate');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {           
            examId: examType
        }
		//console.log(obj);
        $.ajax({
            url: baseURL + "FeedStudentMarks/GetCopyDetailsByExamId",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                console.log(response);
                if (response.status == 1) {
                    var barcodeType = response.responseValue.examDetails[0].barcodeType;
                    if (barcodeType === 0)
                    {
                        $("#dtStudentMarksUpdate thead tr td").removeClass('hidden');
                        //$("#dtStudentMarksUpdate thead tr td .td_enrollment").addClass('hidden');
                    }
                    //else
                    //{
                    //    alert();
                    //    $("#dtStudentMarksUpdate thead tr td").removeClass('hidden');
                    //}
                    $("#dtStudentMarksUpdate tbody tr").remove();
                    var row = $("#dtStudentMarksUpdate thead tr").clone();
                    $.each(response.responseValue.copyDetails, function (i) {                      
                        $('.td_sno', row).text(i + 1).css("text-align", "left");
                         
					if (response.responseValue.examDetails[0].barcodeType == 1)
                    {
                       // $("#dtStudentMarksUpdate thead tr td .td_enrollment").addClass('hidden');
					    //$('.td_enrollment', row).addClass('hidden');
					    $(".td_name").hide();
					    $(".td_enroll").hide();
					    $(".td_roll").hide();
					    $("#barcodeHeading").show();

					    $("#barcodeHeading").text('BARCODE');
					    $('.td_barcode', row).html('<input type="text" style="background-color: hsl(0, 3%, 93%);font-size: 13px;font-weight: bold;" readonly class="col-md-12 inputFeild" name="barcode[]" value="' + this.barcode + '"/>');
					    $('.td_marks', row).html('<input type="number" style="font-size: 13px;font-weight: bold;" class="col-md-12 inputFeild" name="marks[]" value=""/>');
                    }
					
					else if (response.responseValue.examDetails[0].barcodeType == 0) 
                    {
                        //$("#dtStudentMarksUpdate thead tr td .td_enrollment").removeClass('hidden');
                       // $('.td_enrollment', row).text(this.enrollmentNo);
					    // $('.td_enrollment', row).removeClass('hidden');
					    $(".td_name").show();
					    $(".td_enroll").show();
					    $(".td_roll").show();
					    $(".td_barcode").hide();
					    $("#barcodeHeading").text('STUDENT ID');
					    $('.td_name', row).html('<p style="font-size: 12px;text-align:left">' + this.studentName + '</p>');
					    
					    $('.td_enroll', row).html('<p style="font-size: 12px;text-align:left">' + this.enrollmentNo + '</p>');
					    
					    $('.td_roll', row).html('<p style="font-size: 12px;text-align:left">' + this.rollNumber + '</p>');

					    $('.td_barcode', row).html('<input type="text" style="background-color: hsl(0, 3%, 93%);font-size: 12px;font-weight: bold;" readonly class="col-md-12 inputFeild" name="barcode[]" value="' + this.studentId + '"/>');
					    $('.td_marks', row).html('<input type="number" style="font-size: 12px;font-weight: bold;" class="col-md-12 inputFeild" name="marks[]" value=""/>');
                      }

                        $("#dtStudentMarksUpdate tbody").append(row);
                        row = $("#dtStudentMarksUpdate thead tr:last").clone();
                        $('#studentMarksUpdate').show();
                    });
                }
                else {
                    $("#dtStudentMarksUpdate tbody tr").remove();
                    $('#studentMarksUpdate').hide();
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
    $('#studentMarksUpdate').hide();
    $('#dtStudentMarksUpdate tbody tr').remove();
    $('#dtStudentMarksUpdate tbody tr').remove();
    clearControls();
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
var getExamLists = function () {

    var semObjs = {
	 userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourse option:selected').val(),
		sessionId: $('#ddlSession option:selected').val(),
		semesterId: $('#ddlSemester option:selected').val(),
		examType: $('#examType option:selected').val(),
    }
    $.ajax({
        url: baseURL + "EditStudentMarks/GetAllExamList", //FeedStudentMarks/GetAllExamList
        method: "POST",
        data: JSON.stringify(semObjs),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data,headers) {
            $('#ddlExam option').remove();			
            $('#ddlExam').append($('<option value="">--Please Select--</option>'));
            $.each(data.responseValue.examList, function () {
                $('#ddlExam').append($('<option value="' + this.id + '">' + this.examName + '</option>'));
            });
			
        }, complete: function () {
            
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}