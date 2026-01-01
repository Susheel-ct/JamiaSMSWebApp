

$(document).ready(function () {
    getSessionList();
    getCourseList();
    getResultDetail();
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

var getSemesterList = function () {
    $.ajax({
        url: baseURL + "SemesterMaster/GetAllSemester",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
            $('#ddlSemester option').remove();
            $('#ddlSemester').append($('<option value="">Semester*</option>'));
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


var updateStudentMarks = function () {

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
		examMainId 	: $('#ddlExam').val(),	
		dtMarks: Marks
    }
	//console.log(obj);
	
    $.ajax({
        url: baseURL + "MbbsCopyDetails/UpdateMbbsMarks",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {		
            if (response.status == 1) {
				$('#studentMarksUpdate').hide();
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

var submitDetail = function () {

   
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

    if ($('#ddlExam').val() == "") {
        alert("Please Provide Exam Detail !!");
        return false;
    }
    if ($('#examMonth').val() == "") {
        alert("Please Provide Exam Month Detail !!");
        return false;
    }
    
  
   
        var obj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,          
            courseId: $('#ddlCourse').val(),
            sessionId: $('#ddlSession').val(),           
            semesterId: $('#ddlSemester').val(),
            examType: $('#ddlExam').val(),
            examMonthYear: $('#examMonth').val(),
            noticeNo: $('#noticeNo').val(),
            resultDeclarationDate: $('#resultDate').val(),
            remark: $('#remark').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId

        }
        //console.log(obj);
        $.ajax({
            url: baseURL + "ResultDetails/InsertResultDetails",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                //console.log(response);
                if (response.status == 1) {
                    alert("Submitted Successfully!!");
                
                }
                getResultDetail();
            }, complete: function () {
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
   
}

var getResultDetail = function () {
  
        var obj = {    
		 userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        }
		//console.log(obj);
        $.ajax({
            url: baseURL + "ResultDetails/GetResultDetails",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                if (response.status == 1) {
                    $("#dtResultDetails tbody tr").remove();
                    var row = $("#dtResultDetails thead tr").clone();
					
                    $.each(response.responseValue.resultDetails, function (i) {
					
					
                        $('.td_session', row).html(this.session);
                        $('.td_course', row).html(this.courseName);
                        $('.td_semester', row).html(this.semester);
                        $('.td_examtype', row).html(this.examType);
                        $('.td_exammonth', row).html(this.examMonthYear);
                        $('.td_noticeno', row).html(this.noticeNo);
                        $('.td_resultdate', row).html(this.resultDeclarationDate);
                        $('.td_remark', row).html(this.remark);
                        $('.td_action', row).html('<a href="javascript:"; onclick="deleteResultDetail(' + this.id + ')"><img src="../images/dustbin.png" title="Delete Details"></a>');
                     
						   $("#dtResultDetails tbody").append(row);
                        row = $("#dtResultDetails thead tr:last").clone();
                        $('#studentMarksUpdate').show();
                    });
                }
                else {
                    $("#dtStudentMarksUpdate tbody tr").remove();
                    $('#resultDetails').hide();
                }
            }, complete: function () {
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
   
}


var deleteResultDetail = function (id) {
    $.confirm({
        title: 'You want to allow ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "ResultDetails/DeleteResultDetails",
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
                            confirm: function abc() {
                                $.alert('Confirmed!');
                            }
                            getResultDetail();
                        }
                        else {
                            alert(response.responseValue);
                        }
                    }, complete: function () {
                    }, error: function (error) {
                        alert(error.responseJSON);
                    }, failure: function (data) {
                        console.log(data);
                    }
                });
            }, cancel: function () {
            },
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
            $('#ddlSemester').append($('<option value="">Semester*</option>'));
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
    }
    $.ajax({
        url: baseURL + "MbbsCopyDetails/GetAddedExamList",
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