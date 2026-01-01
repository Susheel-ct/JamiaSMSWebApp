var documentId = 0;
$(document).ready(function () {
    documentTypeList();
    $('#txtDocumentName').focus();
});
// INSERT AND UPDATE DOCUMENT TYPE //
var saveDocumentType = function () {
    if ($('#txtDocumentName').val().trim() == "") {
        alert("Please Provide Document Type Detail!!");
        return false;
    }
    var securl = '';
    var $myForm = $('#frmDocumentTypeMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        if ($('#btnSave').html() == 'Save') {
            securl = "DocumentTypeMaster/InsertDocumentTypeMaster"
            var obj = {
                name: $('#txtDocumentName').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            }
        }
        else {
            securl = "DocumentTypeMaster/UpdateDocumentTypeMaster"
            var obj = {
                name: $('#txtDocumentName').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: documentId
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
                    alert('Document Type Saved Successfully !!');
                }
                else {
                    alert('Document Type Updated Successfully !!');
                }
                clearControls();
                documentTypeList();
                $('#txtDocumentName').focus();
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
// SHOW DOCUMENT LIST IN TABLE //
var documentTypeList = function () {
    $.ajax({
        url: baseURL + "DocumentTypeMaster/GetAllDocumentType",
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
                $("#dtDocumentTypeList tbody tr").remove();
                var row = $("#dtDocumentTypeList thead tr").clone();
                $.each(response.responseValue.documentTypeMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_documentName', row).text(this.name);
                    $('.td_action', row).html('<a href="javascript:;" onclick="GetDocumentTypeById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteDocumentTypeMaster(' + this.id + ')" ><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtDocumentTypeList tbody").append(row);
                    row = $("#dtDocumentTypeList thead tr:last").clone();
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
// GET DOCUMENT BY ID //
var GetDocumentTypeById = function (id) {
    documentId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "DocumentTypeMaster/GetDocumentTypeById",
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
                console.log(response.responseValue.documentTypeMaster[0]);
                var val = response.responseValue.documentTypeMaster[0];
                $('#hdnId').val(val.id);
                $('#txtDocumentName').val(val.name);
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
// DELETE DOCUMENT //
var DeleteDocumentTypeMaster = function (id) {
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
                            url: baseURL + "DocumentTypeMaster/DeleteDocumentTypeMaster",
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
                                    documentTypeList();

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
