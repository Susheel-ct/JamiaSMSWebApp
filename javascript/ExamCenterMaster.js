$(document).ready(function () {
    getSessionList();
    getCourseList();
    GetAllExamCenterMaster();     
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
            $('#ddlExamType').append($('<option value="">--Exam Type--</option>'));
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
var GetAllExamCenterMaster = function () {
    $("#dtExamCenter tbody tr").remove();
var obj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            sessionId: $('#ddlSession').val() || null,
            courseId: $('#ddlCourse').val()||null,
            semesterId: $('#ddlSemester').val() || null,
            examType: $('#ddlExamType').val() || null
    }

	 $.ajax({
         url: baseURL + "ExamCenterMaster/GetExamCenterDetails",
        method: "POST",   
		data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {		
          //  console.log(response);
		 if (response.status == 1) {
             $("#dtExamCenter tbody tr").remove();
             var row = $("#dtExamCenter thead tr").clone();
                    var sno = 0;
             $.each(response.responseValue.examCenterMaster, function (i) {    

                        sno++;
					      $('.td_id', row).html(sno);
						  $('.td_session', row).html(this.session);
						  $('.td_course', row).html(this.course); 
						  $('.td_semester', row).html(this.semester);
                         $('.td_examType', row).html(this.examTypeName); 
                        $('.td_center', row).html(this.examCenter);
                      $('.td_timing', row).html(this.examTime); 
                 $('.td_month', row).html(this.examMonth); 
                    $('.td_action', row).html('<img style="cursor: pointer" title="delete" onclick="deleteDetails(' + this.id + ')" src="../images/dustbin.png"/>' + ' | ' + '<img src="../images/edit.png" style="cursor: pointer" title="update" onclick="getCenterDetailsById(' + this.id + ')"/>');
                 $("#dtExamCenter tbody").append(row);
                 row = $("#dtExamCenter thead tr:last").clone();
                        
                    });
                }
                else {
             $("#dtExamCenter tbody tr").remove();
                  
                }  
            }, error: function (error) {
                console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
	}
var deleteDetails = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = { id: id };
                        $.ajax({
                            url: baseURL + "ExamCenterMaster/DeleteExamCenterDetails",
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
                                    showSnackbar();
                                    resolve(response); // Resolve the promise with the response
                                    GetAllExamCenterMaster();

                                } else {
                                    reject(response.responseValue); // Reject with the error message
                                }
                            },
                            error: function (error) {
                                reject('Error deleting item.'); // Reject with a generic error message
                                console.error(error);
                            }
                        });
                    }
                },
                No: {
                    text: 'No',
                    action: function () {
                        reject('User cancelled'); // Reject with a cancellation message
                    }
                }
            }
        });
    });
};

var getCenterDetailsById = function (id) {		
		//alert('update id='+id);	
		var obj = {
			userId: JSON.parse(localStorage.getItem('userDetails')).userId,
			id : id
			}
		 $.ajax({
             url: baseURL +"ExamCenterMaster/GetExamCenterDetails",
	    data: obj,
		id :id,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (response) {
            $('#ddlId').val(response.responseValue.examCenterMaster[0].id);
            $('#ddlSession option[value="' + response.responseValue.examCenterMaster[0].sessionId+'"]').attr("selected", "selected");
            $('#ddlCourse option[value="' + response.responseValue.examCenterMaster[0].courseId + '"]').attr("selected", "selected");		 
            
            getSemList(response.responseValue.examCenterMaster[0].semesterId);
          
            $('#ddlExamType option[value="' + response.responseValue.examCenterMaster[0].examType+'"]').attr("selected", "selected");
            $('#txtExamCenter').val(response.responseValue.examCenterMaster[0].examCenter);
            $('#txtExamTiming').val(response.responseValue.examCenterMaster[0].examTime);
            $('#txtExamMonth').val(response.responseValue.examCenterMaster[0].examMonth);
		  $('#btnSubmit').hide();
		  $('#btnupdate').show();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });	
		
}	


var updateExamCenterDetails = function () {
    var $myForm = $('#frmExamCenterMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            id: $('#ddlId').val(),
            sessionId: $('#ddlSession').val(),
            courseId: $('#ddlCourse').val(),
            semesterId: $('#ddlSemester').val(),
            examType: $('#ddlExamType').val(),
            examCenter: $('#txtExamCenter').val(),
            examTime: $('#txtExamTiming').val(),
            examMonth: $('#txtExamMonth').val()
        }
        $.ajax({
            url: baseURL + "ExamCenterMaster/UpdateExamCenterDetails",
            data: obj,
            method: "POST",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            }, complete: function () {
            },
            success: function (data) {
                alert("Updated Successfully !!");
                // $('#btnSubmit').show();
                // $('#btnupdate').hide();
                window.location.reload();
                GetAllExamCenterMaster();
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
}

var addExamCenterDetails = function () {

    var $myForm = $('#frmExamCenterMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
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
        if ($('#ddlExamType option:selected').val() == "") {
            alert("Please Provide Exam Type Detail!!");
            return false;
        }
        if ($('#txtExamCenter').val() == "") {
            alert("Please Provide Examination Center Detail!!");
            return false;
        }
        if ($('#txtExamTiming').val() == "") {
            alert("Please Provide Examination Timing Detail!!");
            return false;
        }

        var obj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            sessionId: $('#ddlSession').val(),
            courseId: $('#ddlCourse').val(),
            semesterId: $('#ddlSemester').val(),
            examType: $('#ddlExamType').val(),
            examCenter: $('#txtExamCenter').val(),
            examTime: $('#txtExamTiming').val(),
            examMonth: $('#txtExamMonth').val()
        }

        $.ajax({
            url: baseURL + "ExamCenterMaster/InsertExamCenterDetails",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                alert('Saved Successfully !!');
                clearAllControls();
                //GetAllExamCenterMaster();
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
    window.location.reload();
}
var getSemList = function (semId) {
    if ($('#ddlCourse option:selected').val() !== 'select' && $('#ddlCourse option:selected').val() !== 0) {
        var semObj = {
            courseId: $('#ddlCourse option:selected').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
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
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
}
