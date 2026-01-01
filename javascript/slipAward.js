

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
   
    if ($('#ddlExam option:selected').val() == "") {       
        alert("Please Provide Exam Details!!");
        return false;
    }
    var formtype = $("input[name='formtype']:checked").val();
   // console.log(formtype);
    if (formtype == undefined) {
        alert("Please Provide Form Type Details!!");
        return false;
    }
       
        var obj = {
            courseId:$('#ddlCourse option:selected').val(),
            examId: $('#ddlExam option:selected').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }

        if (formtype == "award") {
            
            $('#studentMarksUpdate1').hide();
            $("#headerTop").html($('#ddlExam option:selected').text());
            $.ajax({
                url: baseURL + "FeedStudentMarks/GetAwardSheet",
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
                        $.each(response.responseValue.awardSheet, function (i) {
                            $('.td_sno', row).text(i + 1);
                            $('.td_enrollment', row).text(this.enrollmentNo);
                            $('.td_roll', row).text(this.rollNumber);
                            $('.td_barcode', row).text(this.barcode);
                            $('.td_marks', row).html(this.marks);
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


        if (formtype == "slip") {
           // $('#studentMarksUpdate').hide();
            $.ajax({
                url: baseURL + "FeedStudentMarks/GetMarkSlip",
                method: "POST",
                data: JSON.stringify(obj),
                contentType: "application/json; charset=utf-8",
                headers: {
                    accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                },
                success: function (response) {
                   // console.log(response);
                    if (response.status == 1) {
                        console.log(response);
                       // $("#dtStudentMarksUpdate1 tbody tr").remove();
                        var row = $("#dtStudentMarksUpdate1 thead tr").clone();
                        $.each(response.responseValue.markSlip, function (i) {
                           // alert(this.barcode);
                            $('.td_sno1', row).text(i + 1);                           
                            $('.td_barcode1', row).html(this.barcode);
                            $('.td_marks1', row).html(this.marks);
                            $("#dtStudentMarksUpdate1 tbody").append(row);
                            row = $("#dtStudentMarksUpdate1 thead tr:last").clone();
                            $('#studentMarksUpdate1').show();
                        });

                    }
                    else {
                        $("#dtStudentMarksUpdate1 tbody tr").remove();
                        $('#studentMarksUpdate1').hide();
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