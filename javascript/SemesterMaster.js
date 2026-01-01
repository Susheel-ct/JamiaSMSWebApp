var SemesterMasterId = 0;
$(document).ready(function () {
   // getPriorityHod();
    getSemesterList();
    getCourseList();
    getYearList();
    $('#txtSemester').focus();
});
var saveSemester = function () {
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlYear').val().trim() == "") {
        alert("Please Provide Year Detail!!");
        return false;
    }
    if ($('#txtSemester').val().trim() == "") {
        alert("Please Provide Semester Detail!!");
        return false;
    }
    if ($('#txtDuration').val().trim() == "") {
        alert("Please Provide Duration Detail!!");
        return false;
    }
    var $myForm = $('#frmSemesterMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var securl = '';
        if ($('#btnSave').html() == 'Save') {
            securl = "SemesterMaster/InsertSemesterMaster"
            obj = {
                name: $('#txtSemester').val(),
                semesterInNumber: 0,
                courseId: $('#ddlCourse option:selected').val(),
                yearId: $('#ddlYear').val(),
                duration: $('#txtDuration').val(),
                description: $('#txtDescription').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId
            }
        }
        else {
            securl = "SemesterMaster/UpdateSemesterMaster"
            obj = {
                name: $('#txtSemester').val(),
                semesterInNumber: 0,
                courseId: $('#ddlCourse option:selected').val(),
                yearId: $('#ddlYear option:selected').val(),
                duration: $('#txtDuration').val(),
                description: $('#txtDescription').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: SemesterMasterId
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
                        alert('Semester Saved Successfully !!');
                        getSemesterList();
                        $('#txtSemester').focus();
                    }
                    else {
                        alert('Semester Updated Successfully !!');
                        getSemesterList();
                        $('#txtSemester').focus();
                    }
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
var getSemesterList = function () {
    obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "SemesterMaster/GetAllSemester",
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
            if (response.status === 1) {
                $("#dtSemesterList tbody tr").remove();
                var row = $("#dtSemesterList thead tr").clone();
                $.each(response.responseValue.semesterMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_SemesterName', row).text(this.name);
                    $('.td_CourseName', row).text(this.courseName);
                    $('.td_yearName', row).text(this.yearName);
                    $('.td_Duration', row).text(this.duration);
                    $('.td_Description', row).text(this.description);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getSemesterById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteSemesterMaster(' + this.id + ')" ><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtSemesterList tbody").append(row);
                    row = $("#dtSemesterList thead tr:last").clone();
                });
            }
            else {
               // alert(response.responseValue);
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getSemesterById = function (id) {
    SemesterMasterId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "SemesterMaster/GetSemesterById",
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
            console.log(response);
            if (response.status == 1) {
                var val = response.responseValue.semesterMaster[0];
                $('#txtSemester').val(val.name);
                $('#ddlCourse').val(val.courseId);
                $('#ddlYear').val(val.yearId);
                $('#txtDuration').val(val.duration);                 
                $('#txtDescription').val(val.description);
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
var getYearList = function () {
var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "SemesterMaster/GetYearList",
        method: "POST",
		data: JSON.stringify(obj),
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlYear option').remove();
            $('#ddlYear').append($('<option value="">Year*</option>'));
            $.each(data.responseValue.yearMaster, function () {
                $('#ddlYear').append($('<option value="' + this.id + '">' + this.yearName + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var DeleteSemesterMaster = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = {
                            id: id,
                            userId: JSON.parse(localStorage.getItem('userDetails')).userId
                        };
                        $.ajax({
                            url: baseURL + "SemesterMaster/DeleteSemesterMaster",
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
                                    getSemesterList();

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


