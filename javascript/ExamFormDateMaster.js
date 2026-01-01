var CourseMasterId = 0;
$(document).ready(function () {
    getCollegeList();
    getCourseList();
    getSessionList();
    getCourseList();
    GetAllData();
    //$('#txtCourse').focus();
});

var saveExamFormDetails = function () {
    var securl = '';
    var $myForm = $('#frmExamFormMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        if ($('#btnSave').html() == 'Save') {
            securl = "ExamFormDateMaster/InsertExamFormDate"
            var obj = {
                sessionId: $('#ddlSession').val(),
                courseId: $('#ddlCourse').val(),
                examDateFrom: $('#txtExamDateFrom').val(),
                examDateTo: $('#txtExamDateTo').val(),
                description: $('#txtDescription').val(),
                collegeId:$('#ddlCollege').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId
            }
        }
        else {
            securl = "ExamFormDateMaster/UpdateExamFormDate"
            var obj = {
                sessionId: $('#ddlSession').val(),
                courseId: $('#ddlCourse').val(),
                examDateFrom: $('#txtExamDateFrom').val(),
                examDateTo: $('#txtExamDateTo').val(),
                description: $('#txtDescription').val(),
                collegeId: $('#ddlCollege').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: CourseMasterId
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
                    if ($('#btnSave').html() == 'Save') {
                        alert('Saved Successfully !!');
                    }
                    else {
                        alert('Updated Successfully !!');
                    }
                    $('#txtCourse').focus();
                    GetAllData();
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


// BIND COLLEGE LIST IN DROPDOWN //
var getCollegeList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CollegeMaster/GetAllCollege",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
          
        success: function (data, headers) {
            $('#ddlCollege option').remove();
           // $('#ddlCollege').append($('<option value="">College*</option>'));
            $.each(data.responseValue.collegeMaster, function () {
                $('#ddlCollege').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            SelectCollege();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log('--failure--');
            console.log(data);
        }
    });
}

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
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        complete: function () {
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


var GetAllData = function () {
    $("#dtExamDataList tbody tr").remove();
    var obj = {
        sessionId: $('#ddlSession').val()||null,
        courseId: $('#ddlCourse').val()||null,
        collegeId: $('#ddlCollege').val()||null,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "ExamFormDateMaster/GetExamFormDate",
        method: "POST",
        
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },

        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        success: function (response) {

            if (response.status == 1) {
                
                var row = $("#dtExamDataList thead tr").clone();
                $.each(response.responseValue.masterData, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_Course', row).text(this.course);
                    $('.td_Session', row).text(this.session);
                    $('.td_FromDate', row).text(this.examDateFrom);
                    $('.td_ToDate', row).text(this.examDateTo);
                    $('.td_collegeName', row).text(this.collegeName);
                    $('.td_Description', row).text(this.description);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getCourseById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteDetails(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtExamDataList tbody").append(row);
                    row = $("#dtExamDataList thead tr:last").clone();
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

var getCourseById = function (id) {
    CourseMasterId = id;
    var obj = {
        id: id,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "ExamFormDateMaster/GetExamFormDate",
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
                var val = response.responseValue.masterData[0];
                $('#ddlCollege').val(val.collegeId);
                $('#ddlSession').val(val.sessionId); 
                $('#ddlCourse').val(val.courseId);
                $('#txtExamDateFrom').val(val.examDateFrom);
                $('#txtDescription').val(val.description);
                $('#txtExamDateTo').val(val.examDateTo);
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

var DeleteDetails = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = { id: id };
                        $.ajax({
                            url: baseURL + "ExamFormDateMaster/DeleteExamFormDate",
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
                                    GetAllData();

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






