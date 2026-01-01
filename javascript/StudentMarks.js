$(document).ready(function () {
    getSessionList();
    getCourseList();
   // getSemesterList();
    //getProfessionalList();
    //getAutoCompleteList();
    getExamTypeMasterList();
	getAllExamType();
    getAllSubExamType();
    
    //AB
    if (JSON.parse(localStorage.getItem('userDetails')).role == "Teacher") {
      //  alert("me")
        document.getElementById("yes").checked = false;
        document.getElementById("no").checked = true;
        $('.examTime').show();
        $('.td_barcode').hide();
        $('.td_selectAll').show();
        //$('.td_percentage').show();
    }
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
            $('#ddlSubjectType').append($('<option value="">--</option>'));
            //AB
            if (JSON.parse(localStorage.getItem('userDetails')).role == "Teacher") {
                $.each(data.responseValue.examType, function () {
                    if (this.id == "1") {
                        $('#ddlSubjectType').append($('<option value="' + this.id + '">' + this.paperType + '</option>'));
                    }
                });
            }
            else {
                $.each(data.responseValue.examType, function () {
                    $('#ddlSubjectType').append($('<option value="' + this.id + '">' + this.paperType + '</option>'));
                });
            }
            //$.each(data.responseValue.examType, function () {
            //    $('#ddlSubjectType').append($('<option value="' + this.id + '">' + this.paperType + '</option>'));
            //});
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
            $('#ddlSubjectSubType').append($('<option value="">--</option>'));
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
            $('#ddlCourse').append($('<option value="">--</option>'));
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

    var obj = {
        courseId: course,
        sessionId: session,
        semesterId: semester,
        collegeId: JSON.parse(localStorage.getItem('userDetails')).collegeId, //AB
        userId: JSON.parse(localStorage.getItem('userDetails')).userId, //AB
        role: JSON.parse(localStorage.getItem('userDetails')).role    //AB

    }
    $.ajax({
        url: baseURL + "SubjectPassingMarks/GetAssignedSubjectListBySemSession",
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
            //AB
            if (JSON.parse(localStorage.getItem('userDetails')).role == "Teacher") {
                $.each(data.responseValue.subjectMaster, function () {
                    $('#ddlSubjectss').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                });
            }
            else {
                $.each(data.responseValue.subjectMaster, function () {
                    $('#ddlSubjectss').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                });
            }   
            //$.each(data.responseValue.subjectMaster, function () {
            //    $('#ddlSubjectss').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            //});
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var updateStudentBarcode = function () {

    if ($('#txtExamDate').val() === "") {
        alert("Please Provide Exam Date Detail!!");
        return false;
    }
    if ($('#ddlSubjectType option:selected').val() === "") {
        alert("Please Provide Subject Type Detail!!");
         return false;
    }
    if ($('#ddlSubjectSubType option:selected').val() === "") {
        alert("Please Provide Subject Sub Type Detail!!");
         return false;
    }
    if ($('.required').val() === "") {
        alert("Please Provide Everyone Percentage Details !!");
        return false;
    }  //AB
    var stuId = document.getElementsByName("stuId[]");
    var barcode = document.getElementsByName("barcode[]");
    var absent = document.getElementsByName("absent[]");

    var jsonArr = [];

    if (JSON.parse(localStorage.getItem('userDetails')).role == "Teacher") {
        if ($("input[name='ddlBarCode']:checked").val() == "1") {

            for (var i = 0; i < stuId.length; i++) {

                if ($('#dtStudentMarksReport tbody tr').find('#txtSelectAll' + i + '').is(":checked") == true) {
                    jsonArr.push({
                        studentId: stuId[i].value,
                        attendance: absent[i].value,
                        barcode: barcode[i].value || null,
                        isEligible: 1

                    });
                }
                if ($('#dtStudentMarksReport tbody tr').find('#txtSelectAll' + i + '').is(":checked") == false) {
                    jsonArr.push({
                        studentId: stuId[i].value,
                        attendance: absent[i].value,
                        barcode: barcode[i].value || null,
                        isEligible: 0

                    });
                }
                console.log(jsonArr);
                if (barcode[i].value == '' && absent[i].value == 'P') {
                    alert("Please Provide Everyone Barcode Details OR Assign Absent OR Assign Not Held !!");
                    return false;
                }

            }
        }

        if ($("input[name='ddlBarCode']:checked").val() == "0") {

            for (var i = 0; i < stuId.length; i++) {
                if ($('#dtStudentMarksReport tbody tr').find('#txtSelectAll' + i + '').is(":checked") == true) {
                    jsonArr.push({
                        studentId: stuId[i].value,
                        attendance: absent[i].value,
                        barcode: null,
                        isEligible: 1
                    });
                }
                if ($('#dtStudentMarksReport tbody tr').find('#txtSelectAll' + i + '').is(":checked") == false) {
                    jsonArr.push({
                        studentId: stuId[i].value,
                        attendance: absent[i].value,
                        barcode: null,
                        isEligible: 0
                    });
                }
            }
        }
    }
    else {
        if ($("input[name='ddlBarCode']:checked").val() == "1") {

            for (var i = 0; i < stuId.length; i++) {
                jsonArr.push({
                    studentId: stuId[i].value,
                    attendance: absent[i].value,
                    barcode: barcode[i].value,
                    isEligible:null
                });
                //if (barcode[i].value == '') {
                //    alert("Please Provide Everyone Barcode Details!!");
                //    return false;
                //}
                if (barcode[i].value == '' && absent[i].value == 'P') {
                    alert("Please Provide Everyone Barcode Details OR Assign Absent OR Assign Not Held !!");
                    return false;
                }
            }
        }

        if ($("input[name='ddlBarCode']:checked").val() == "0") {

            for (var i = 0; i < stuId.length; i++) {
                jsonArr.push({
                    studentId: stuId[i].value,
                    attendance: absent[i].value,
                    barcode: null,
                    isEligible: null
                });
            }
        }
    }
    var barcodeDetails = JSON.stringify(jsonArr);

    //AB
    $.confirm({
        title: 'Once you submit you can not update ',
        buttons: {
            confirm: function () {
               var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        subjectId: $('#ddlSubjectss').val(),
        courseId: $('#ddlCourse').val(),
        sessionId: $('#ddlSession').val(),
        semesterId: $('#ddlSemester').val(),
        examStatus: $('#ddlExamType').val(),
        paper: $('#txtPaperName').val(),
        examType: $('#ddlSubjectType').val(),
        examSubType: $('#ddlSubjectSubType').val(),
        barcodeType: $("input[name='ddlBarCode']:checked").val(),
        nameOfExam: $('#txtExamName').val(),
        maxMarks: $('#txtMarks').val(),
        dateOfExam: $('#txtExamDate').val(),
        examInTime: $('#txtInTime').val(), //AB (21-11-2023)
        examOutTime: $('#txtoutTime').val(), //AB (21-11-2023)
        dtBarcodeDetails: barcodeDetails,
        role: JSON.parse(localStorage.getItem('userDetails')).role,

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

                $('#dtStudentMarksReport tbody tr').remove();
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
            },
            cancel: function () {
            }
        }
    });
}

var attendancePercentage; //AB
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
	     examStatus = $('#ddlExamType option:selected').val();
    }
	else {
		alert("Please Provide Exam Type Detail!!");
		return false;
	 }
	 if ($('#ddlSubjectSubType option:selected').val() != "") {
	     examSubType = $('#ddlSubjectSubType option:selected').val();
	 }
	 else {
	     alert("Please Provide Exam Sub Type Detail!!");
	     return false;
	 } 
	 if ($('#ddlSubjectType option:selected').val() != "") {
	     examType = $('#ddlSubjectType option:selected').val();
	 }
	 else {
	     alert("Please Provide Subject Exam Type Detail!!");
	     return false;
	 }
    if ($('#ddlProfessional option:selected').val() != "") {
        professional = $('#ddlProfessional option:selected').val();
    }
  
   
    var $myForm = $('#frmStudentMarksReport');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            role: JSON.parse(localStorage.getItem('userDetails')).role, //AB
            enrollmentNo: enroll,
            sessionId: session,
            courseId: course,
            semesterId: semester,
            professionalId: professional,
            examStatus: examStatus,
            examType: examType,            
            subjectId: subject,
            examSubType: examSubType,
            fromDate:$('#txtFromDate').val()||null,
            toDate: $('#txtToDate').val() || null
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
                    $('#StudentMarksReport').show();
                    $("#dtStudentMarksReport tbody tr").remove();
                    var row = $("#dtStudentMarksReport thead tr").clone();
                    //console.log(response);
                    var sno = 0;
                    attendancePercentage = response.responseValue.studentList[0].per; //AB
                    $('#txtper').text(attendancePercentage); //AB
                    $.each(response.responseValue.studentList, function (i) {
                        sno++;
                        $('.td_id', row).text(this.id);
                        $('.td_sno', row).text(sno);
                        $('.td_EnrollmentNo', row).text(this.enrollmentNo);
                        $('.td_StudentId', row).text(this.rollNumber);

						  $('.td_StudentIdText', row).html('<input type="hidden" class="col-md-12 inputFeild" name="stuId[]" value="'+this.id+'"/>');

                        $('.td_Name', row).text(this.name);
                        $('.td_barcode', row).html('<input type="password" class="col-md-12 inputFeild" name="barcode[]" value=""/>');
                        //$('.td_percentage', row).html('<input type="number" class="col-md-12 inputFeild required" id="td_per' + i + '" onchange="getStudentpercentage(' + i + ');" />'); //AB
                        /*$('.td_absent', row).html('<select class="col-md-12 inputFeild" name="absent[]"><option value="P">Present</option><option value="A">Absent</option><option value="D">Detained</option><option value="NH">Not Held</option><option value="NA">Not Applicable</option><option value="RA">Result Awaited</option></select>');*/
                        $('.td_absent', row).html('<select class="col-md-12 inputFeild" name="absent[]" id="ddlStatus' + i + '"><option value="P">Present</option><option value="A">Absent</option><option value="D">Detained</option><option value="NH">Not Held</option><option value="NA">Not Applicable</option><option value="RA">Result Awaited</option></select>');

                        $('.td_CourseName', row).text(this.courseName);
                        $('.td_pera', row).text(this.per); //AB`
                        $('.td_Session', row).text(this.session);
                        $('.td_selectAll', row).html('<input style="float:center;margin-left:32px;position: sticky;" type="checkbox" class="checkbox" name="radio" id="txtSelectAll' + i + '" />');
                        //$('.td_Subject', row).text(this.subjectName);
                        //$('.td_MaxMarks', row).text(this.maxMarks);
                      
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

// Check or Uncheck All checkboxes AB (21-12-2023)//
var checkall = function () {
    $("#checkall").change(function (i) {
        var checked = $(this).is(':checked');
        if (checked) {
            $(".checkbox").each(function () {
                $(this).prop("checked", true);
            });
        } else {
            $(".checkbox").each(function () {
                $(this).prop("checked", false);
            });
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


//AB(18-09-2023)
var getStudentpercentage = function (id) {
   // alert("Percentage")
    var txtPer = $('#td_per' + id + '').val();
    if (txtPer < attendancePercentage) {
        $('#ddlStatus' + id + ' option[value="D"]').attr("selected", "selected");
        $('#ddlStatus' + id + ' option[value="D"]').attr("readonly", "readonly");
    }
    else {
        $('#ddlStatus' + id + ' option[value="P"]').attr("selected", "selected");
    }
}