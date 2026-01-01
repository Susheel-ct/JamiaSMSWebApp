var scholarshipId = 0;
$(document).ready(function () {
    getscholarshipMaster();
});
var getscholarshipMaster = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "scholarshipType/getAllscholarshipType",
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
                $("#dtRoleList tbody tr").remove();
                var row = $("#dtRoleList thead tr").clone();
                $.each(response.responseValue.schlorshipType, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_scholarShipType', row).text(this.name);
                    $('.td_remark', row).text(this.remark);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getScholarshipTypeById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteScholarshipTypeMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtRoleList tbody").append(row);
                    row = $("#dtRoleList thead tr:last").clone();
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
var saveScholarshipType = function () {
    if ($('#txtscholarshipType').val().trim() == "") {
        alert("Please Provide Scholarship Type Detail!!");
        return false;
    }
    var $myForm = $('#frmScholarshipTypeMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var securl = '';
        if ($('#btnSave').html() == 'Save') {
            securl = "scholarshipType/insertscholarshipType"
            var obj = {
                name: $('#txtscholarshipType').val(),
                remark: $('#txtremark').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            }
        }
        else {
            securl = "scholarshipType/updatescholarshipType"
            var obj = {
                name: $('#txtscholarshipType').val(),
                remark: $('#txtremark').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: scholarshipId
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
                        alert('Scholarship Type Saved Successfully !!');
                        getscholarshipMaster();
                    }
                    else {
                        alert('Updated Successfully !!');
                        getscholarshipMaster();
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
var getScholarshipTypeById = function (id) {
    scholarshipId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "scholarshipType/getscholarshipTypeById",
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
                var val = response.responseValue.schlorshipType[0];
                $('#hdnId').val(val.id);
                $('#txtscholarshipType').val(val.name);
                $('#txtremark').val(val.remark);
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
var DeleteScholarshipTypeMaster = function (id) {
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
                            url: baseURL + "scholarshipType/deletescholarshipType",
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
                                    getscholarshipMaster();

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
