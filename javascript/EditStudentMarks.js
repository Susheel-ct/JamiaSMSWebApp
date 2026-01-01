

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
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var UpdateStudentMarks = function () {
    var jsonArr = [];
    $('#dtStudentMarksUpdate tbody tr').each(function () {
        if ($(this).find('#chk').is(":checked") == true)
            jsonArr.push({
             Attendance: $(this).find('#selectedAttribute').val(),
             barcode: $(this).find('.td_id').text(),
             marks: $(this).find('#txtMarks').val()
             
        });
    });
    if (jsonArr.length === 0) {
        alert('check the checkbox for update !! ');
        return;
    }
    var Marks = JSON.stringify(jsonArr);

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        examId: $('#ddlExam').val(),
        dtMarks: Marks
    }
    console.log(obj);
    //return;
    $.ajax({
        url: baseURL + "EditStudentMarks/UpdateMark",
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
                //$('#studentMarksUpdate').hide();
                clearAllControls();

            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
var oncheck = function (e)
{
    var row = $(e).closest('tr');
    if (row.find('#chk').is(":checked") == true) {
        row.find('#txtMarks').removeProp('readonly');
    }
    else
    {
        row.find('#txtMarks').attr('readonly', true);
    }
}
var getStudentMarksReport = function () {
    $("#dtStudentMarksUpdate tbody tr").remove();
    var examType = null;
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
            examId: examType,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        $.ajax({
            url: baseURL + "EditStudentMarks/GetMarksdetails",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                if (response.status == 1) {

                    $("#dtStudentMarksUpdate tbody tr").remove();
                    var row = $("#dtStudentMarksUpdate thead tr").clone();
                    $.each(response.responseValue.markDetails, function (i) {
                        $('.td_sno', row).text(i + 1);
                        $('.td_check', row).html('<input type="checkbox" id="chk" onchange="oncheck(this)">');
                        $('.td_id', row).text(this.id);
                        $('.td_enrollment', row).text(this.enrollmentNo);
                        $('.td_rollNumber', row).text(this.rollNumber);
                        $('.td_Name', row).text(this.studentName);
                        //$('.td_Attendace', row).val(this.Attendance);
                        
                        //$('.td_Attendace', row).html('<select class="col-md-12  inputFeild" id="selectedAttribute" name="absent[]"><option value="P">Present</option><option value="A">Absent</option><option value="D">Detained</option><option value="NH">Not Held</option><option  value="RA" >Result Awaited</option></select>')

                        //$('#selectedAttribute option[value="' + this.Attendance + '"]').prop('selected', true);
                        //$('#selectedAttribute option[value="' + this.Attendance + '"]').attr("selected", "selected");
                       
                        //$(td_Attendace.)('option:selected').text();
                        //$("#selectedAttribute").attr("selected", "selected");
                        if (this.attendance == "P") {
                            
                            $('.td_Attendace', row).html('<select class="col-md-12  inputFeild" id="selectedAttribute" name="absent[]"><option selected value="P">Present</option><option value="A">Absent</option><option value="D">Detained</option><option value="NH">Not Held</option><option  value="RA" >Result Awaited</option></select>');
                        }
                        else if (this.attendance == "A") {
                           
                            $('.td_Attendace', row).html('<select class="col-md-12  inputFeild" id="selectedAttribute" name="absent[]"><option value="P">Present</option><option selected value="A">Absent</option><option value="D">Detained</option><option value="NH">Not Held</option><option  value="RA" >Result Awaited</option></select>');
                        }
                        else if (this.attendance == "D") {
                           
                            $('.td_Attendace', row).html('<select class="col-md-12  inputFeild" id="selectedAttribute" name="absent[]"><option value="P">Present</option><option  value="A">Absent</option><option selected value="D">Detained</option><option value="NH">Not Held</option><option  value="RA" >Result Awaited</option></select>');
                        }
                        else if (this.attendance == "RA") {
                            
                            $('.td_Attendace', row).html('<select class="col-md-12  inputFeild" id="selectedAttribute" name="absent[]"><option value="P">Present</option><option  value="A">Absent</option><option  value="D">Detained</option><option value="NH">Not Held</option><option selected value="RA">Result Awaited</option></select>');
                        }
                        else if (this.attendance == "NH") {
                            
                            $('.td_Attendace', row).html('<select class="col-md-12  inputFeild" id="selectedAttribute" name="absent[]"><option value="P">Present</option><option  value="A">Absent</option><option value="D">Detained</option><option selected value="NH">Not Held</option><option  value="RA" >Result Awaited</option></select>');
                             }
                       
                        
                        $('.td_marks', row).html('<input type="number" id="txtMarks" class="col-md-12 inputFeild " name="marks[]" value="' + this.marks + '" readonly/>');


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
};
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
        examType: $('#ddlExamType option:selected').val(),
    }
    $.ajax({
        url: baseURL + "EditStudentMarks/GetAllExamList",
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