var CourseGroupMasterId = 0;
$(document).ready(function () {
    getCourseGroupList();

});

//Save and update ClassGroup//
var saveCourseGroup = function () {
    var $myForm = $('#frmCourseGroupMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var securl = '';
        if ($('#btnSave').html() == 'Save') {
            securl = "CourseGroupMaster/InsertCourseGroupMaster"
            var obj = {
                name: $('#txtCourseGroup').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            }
        }
        else {
            securl = "CourseGroupMaster/UpdateCourseGroupMaster"
            var obj = {
                name: $('#txtCourseGroup').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: CourseGroupMasterId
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
                        getCourseGroupList();
                    }
                    else {
                        alert('Updated Successfully !!');
                        getCourseGroupList();
                    }
                    clearControls();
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

//Bind ClassGroup In Table//
var getCourseGroupList = function () {

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseGroupMaster/GetAllCourseGroup",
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
                $("#dtCourseGroupList tbody tr").remove();
                var row = $("#dtCourseGroupList thead tr").clone();
                $.each(response.responseValue.courseGroupMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_coursegroup', row).text(this.name);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getCourseGroupById(' + this.id + ')"><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteCourseGroupMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtCourseGroupList tbody").append(row);
                    row = $("#dtCourseGroupList thead tr:last").clone();
                });
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

//Get ClassGroup By Id//
var getCourseGroupById = function (id) {
    CourseGroupMasterId = id;
    var obj = {
        id: id,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId

    }
    $.ajax({
        url: baseURL + "CourseGroupMaster/GetCourseGroupById",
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
                var val = response.responseValue.courseGroupMaster[0];
                $('#txtCourseGroup').val(val.name);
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

//Delete ClassGroup //
var DeleteCourseGroupMaster = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id,
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId
                }
                $.ajax({

                    url: baseURL + "CourseGroupMaster/DeleteCourseGroupMaster",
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
                            getCourseGroupList();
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
