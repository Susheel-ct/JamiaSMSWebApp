
var profCollectionId = 0;

$(document).ready(function () {
    getCourseList();
    getSessionList();
    getProfessionalList();
    getProfCollectionList();
});

var getCourseList = function () {
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data, headers) {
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

var getSessionList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data, headers) {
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

var getProfessionalList = function () {
    $.ajax({
        url: baseURL + "ProfessionalMaster/GetAllProfessional",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data, headers) {
            $('#ddlProfessional option').remove();
            $('#ddlProfessional').append($('<option value="">--Select Professional--</option>'));
            $.each(data.responseValue.professionalMaster, function () {
                $('#ddlProfessional').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var saveProfessionalCollection = function () {
    var securl = '';
    var $myForm = $('#frmProfessionalCollection');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        if ($('#btnSave').html() == 'Save') {
            securl = "ProfessionalCollectionMaster/InsertProfessionalCollectionMaster"
            var obj = {
                courseId: $('#ddlCourse option:selected').val(),
                sessionId: $('#ddlSession option:selected').val(),
                professionalId: $('#ddlProfessional option:selected').val(),
                feeAmount: $('#txtFeeAmount').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            }
        }
        else {
            securl = "ProfessionalCollectionMaster/UpdateProfessionalCollectionMaster"
            var obj = {
                courseId: $('#ddlCourse option:selected').val(),
                sessionId: $('#ddlSession option:selected').val(),
                professionalId: $('#ddlProfessional option:selected').val(),
                feeAmount: $('#txtFeeAmount').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: profCollectionId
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
                if ($('#btnSave').html() == 'Save') {
                    alert('Professional Collection Saved Successfully !!');
                }
                else {
                    alert('Professional Collection Updated Successfully !!');
                }
                clearControls();
                getProfCollectionList();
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

var getProfCollectionList = function () {
    $.ajax({
        url: baseURL + "ProfessionalCollectionMaster/GetAllProfessionalCollection",
        method: "POST",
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
                $("#dtProfessionalCollectionList tbody tr").remove();
                var row = $("#dtProfessionalCollectionList thead tr").clone();
                $.each(response.responseValue.professionalCollectionMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_course', row).text(this.course);
                    $('.td_session', row).text(this.session);
                    $('.td_professional', row).text(this.professional);
                    $('.td_feeAmount', row).text(this.feeAmount);
                    $('.td_action', row).html('<a href="javascript:;" onclick="GetAllProfessionalCollection(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteProfessionalCollectionMaster(' + this.id + ')" ><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtProfessionalCollectionList tbody").append(row);
                    row = $("#dtProfessionalCollectionList thead tr:last").clone();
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

var GetAllProfessionalCollection = function (id) {
    profCollectionId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "ProfessionalCollectionMaster/GetAllProfessionalCollection",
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
        }, complete: function () {
        },
        success: function (response) {
            if (response.status == 1) {
                var val = response.responseValue.professionalCollectionMaster[0];
                $('#hdnId').val(val.id);
                $('#ddlCourse').val(val.courseId);
                $('#ddlSession').val(val.sessionId);
                $('#ddlProfessional').val(val.professionalId);
                $('#txtFeeAmount').val(val.feeAmount);
                $('#btnSave').html('Update');
            }
            else {
                alert(response.responseValue);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var DeleteProfessionalCollectionMaster = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "ProfessionalCollectionMaster/DeleteProfessionalCollectionMaster",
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
                            getProfCollectionList();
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