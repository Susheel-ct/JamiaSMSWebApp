var admissionId = 0;
$(document).ready(function () {
    admissionList();
    $('#txtAdmissionName').focus();
});
var saveAdmission = function () {
    if ($('#txtAdmissionName').val().trim() == "") {
        alert("Please Provide Admission By Detail!!");
        return false;
    }
    var securl = '';
    var $myForm = $('#frmAdmissionByMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        if ($('#btnSave').html() == 'Save') {
            securl = "AdmissionByMaster/InsertAdmissionByMaster"
            var obj = {
                name: $('#txtAdmissionName').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            }
        }
        else {
            securl = "AdmissionByMaster/UpdateAdmissionByMaster"
            var obj = {
                name: $('#txtAdmissionName').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: admissionId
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
                    alert('Admission By Saved Successfully !!');
                }
                else {
                    alert('Admission By Updated Successfully !!');
                }
                admissionList();
                clearControls();
                $('#txtAdmissionName').focus();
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
// SHOW ADMISSION LIST IN TABLE //
var admissionList = function () {
    $.ajax({
        url: baseURL + "AdmissionByMaster/GetAllAdmissionBy",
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
                $("#dtAdmissionList tbody tr").remove();
                var row = $("#dtAdmissionList thead tr").clone();
                $.each(response.responseValue.admissionByMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_admissionName', row).text(this.name);
                    $('.td_action', row).html('<a href="javascript:;" onclick="GetAdmissionById(' + this.id + ')"><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteAdmissionByMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtAdmissionList tbody").append(row);
                    row = $("#dtAdmissionList thead tr:last").clone();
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
// GET ADMISSION BY ID //
var GetAdmissionById = function (id) {
    admissionId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "AdmissionByMaster/GetAdmissionById",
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
                var val = response.responseValue.admissionByMaster[0];
                $('#hdnId').val(val.id);
                $('#txtAdmissionName').val(val.name);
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
var DeleteAdmissionByMaster = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = {
                            id: id,
                            userId: JSON.parse(localStorage.getItem('userDetails')).userId                        };
                        $.ajax({
                            url: baseURL + "AdmissionByMaster/DeleteAdmissionByMaster",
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
                                    admissionList();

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



