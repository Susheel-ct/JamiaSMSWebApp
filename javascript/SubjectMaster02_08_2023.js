var subjectId = 0;

$(document).ready(function () {
    getCourseList();
    subjectList();
    getCollegeList();
    $('#ddlCourse').focus();
    getcourseGroupList();
});
// BIND COURSE IN DROPDOWN LIST //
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
        },
        success: function (data, headers) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">Course*</option>'));

            $.each(data.responseValue.courseMaster, function () {

                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND COLLEGE LIST IN DROPDOWN //
var getCollegeList = function () {

var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CollegeMaster/GetAllCollege",
        method: "POST",
		data : obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCollege option').remove();
            $('#ddlCollege').append($('<option value="">College*</option>'));
            $.each(data.responseValue.collegeMaster, function () {
                $('#ddlCollege').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            SelectCollege();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND SEMESTER IN DROPDOWN LIST //
var getSemesterList = function () {
    $.ajax({
        url: baseURL + "SemesterMaster/GetAllSemester",
        method: "POST",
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
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND SESSION IN DROPDOWN LIST //
var getSessionList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlSession option').remove();
            $('#ddlSession').append($('<option value="">Session*</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// INSERT AND UPDATE SUBJECT //
var saveSubject = function () {
    var $myForm = $('#frmSubjectMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var securl = '';
        if ($('#btnSave').html() == 'Save') {
            securl = "SubjectMaster/InsertSubjectMaster"
            if ($('#ddlCourse option:selected').text() == 'MBBS') {
                var obj = {
                    courseId: $('#ddlCourse option:selected').val(),
                    courseGroupId: $('#ddlcourseGroup option:selected').val(),
                    professionalId: null,//$('#ddlProfessional option:selected').val(),
                    name: $('#txtSubjectName').val(),
                    sessionId: null,//$('#ddlSession option:selected').val(),
                    collegeId: $('#ddlCollege option:selected').val(),
                    description: $('#txtDescription').val(),
                    displayOrder: $('#txtDisplay').val(),
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                }
            }
            else {
                var obj = {
                    courseId: $('#ddlCourse option:selected').val(),
                    courseGroupId: $('#ddlcourseGroup option:selected').val(),
                    semesterId: null,// $('#ddlSemester option:selected').val(),
                    name: $('#txtSubjectName').val(),
                    sessionId: null,// $('#ddlSession option:selected').val(),
                    collegeId: $('#ddlCollege option:selected').val(),
                    description: $('#txtDescription').val(),
                    displayOrder: $('#txtDisplay').val(),
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                }
            }
        }
        else {
            securl = "SubjectMaster/UpdateSubjectMaster"
            if ($('#ddlCourse option:selected').text() == 'MBBS') {
                $('#professionalMaster').show();
                $('#courseMaster').hide();
                var obj = {
                    courseId: $('#ddlCourse option:selected').val(),
                    courseGroupId: $('#ddlcourseGroup option:selected').val(),
                    professionalId: null,// $('#ddlProfessional option:selected').val(),
                    collegeId: $('#ddlCollege option:selected').val(),
                    name: $('#txtSubjectName').val(),
                    sessionId: null,// $('#ddlSession option:selected').val(),
                    description: $('#txtDescription').val(),
                    displayOrder: $('#txtDisplay').val(),
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                    id: subjectId
                }
            }
            else {
               // $('#courseMaster').show();
               // $('#professionalMaster').hide();
                var obj = {
                    courseId: $('#ddlCourse option:selected').val(),
                    courseGroupId: $('#ddlcourseGroup option:selected').val(),
                    semesterId: null,//$('#ddlSemester option:selected').val(),
                    collegeId: $('#ddlCollege option:selected').val(),
                    name: $('#txtSubjectName').val(),
                    sessionId: null,//$('#ddlSession option:selected').val(),
                    description: $('#txtDescription').val(),
                    displayOrder: $('#txtDisplay').val(),
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                    id: subjectId
                }
            }
        }
        $.ajax({
            url: baseURL + securl,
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
                    id = 0;
                    if ($('#btnSave').html() == 'Save') {
                        alert('Subject Saved Successfully !!');
                    }
                    else {
                        alert('Subject Updated Successfully !!');
                    }
                    //$('#professionalMaster').hide();
                    //$('#courseMaster').show();
                    subjectList();
                    $('#ddlCourse').focus();
                    clearControls();
                }
                else {
                    alert(response.message);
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
// BIND SUBJECT IN TABLE //
var subjectList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "SubjectMaster/GetAllSubject",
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
                $("#dtSubjectList tbody tr").remove();
                var row = $("#dtSubjectList thead tr").clone();
                $.each(response.responseValue.subjectMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_College', row).text(this.collegeName);
                    $('.td_course', row).text(this.courseName);
                    $('.td_subject', row).text(this.name);
                    $('.td_description', row).text(this.description);
                    $('.td_courseGroup', row).text(this.courseGroupName);
                    $('.td_displayorder', row).text(this.displayOrder);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getSubjectById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteSubjectMaster(' + this.id + ')" ><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtSubjectList tbody").append(row);
                    row = $("#dtSubjectList thead tr:last").clone();
                });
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
}
// DELETE SUBJECT  //
var DeleteSubjectMaster = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "SubjectMaster/DeleteSubjectMaster",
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
                                $.alert('confirmed');
                            }
                            subjectList();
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
            }
        }
    });
}
// GET SUBJECT BY ID  //
var getSubjectById = function (id) {
    subjectId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "SubjectMaster/GetSubjectById",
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
                var val = response.responseValue.subjectMaster[0];
                $('#hdnId').val(val.id);
                $('#ddlCourse').val(val.courseId);
                if ($('#ddlCourse option:selected').text() != 'MBBS') {
                    $('#courseMaster').show();
                  //  $('#ddlSemester').val(val.semesterId);
                  //  $('#professionalMaster').hide();
                } else {
                    //$('#professionalMaster').show();
                    //$('#ddlProfessional').val(val.professionalId);
                    $('#courseMaster').hide();
                }
                $('#txtSubjectName').val(val.name);
                //$('#ddlSession').val(val.sessionId);
                $('#txtDescription').val(val.description);
                $('#txtDisplay').val(val.displayOrder)
                $('#ddlCollege').val(val.collegeId);
                $('#ddlcourseGroup').val(val.courseGroupId);
               
                $('#btnSave').html('Update');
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
}
var getProfessional = function () {
    if ($('#ddlCourse option:selected').text() == 'MBBS') {
        $('#professionalMaster').show();
        getProfessionalList();
        $('#courseMaster').hide();
    } else {
        $('#professionalMaster').hide();
        $('#courseMaster').show();
        getSemesterList();
    }
}
// BIND SEMESTER LIST IN DROPDOWN LIST //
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
//FOR CLEAR BUTTON//
var clearAllControls = function () {
    $('#professionalMaster').hide();
    $('#courseMaster').show();
}
//BIND COURSE GROUP LIST IN DROPDOWN//
var getcourseGroupList = function () {

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }

    $.ajax({
        url: baseURL + "SubjectMaster/getcourseGroupList",
        //url: baseURL + "SubjectMaster/GetSubjectById",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlcourseGroup option').remove();
            $('#ddlcourseGroup').append($('<option value="">Course Group*</option>'));

            $.each(data.responseValue.courseGroup, function () {

                $('#ddlcourseGroup').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}




