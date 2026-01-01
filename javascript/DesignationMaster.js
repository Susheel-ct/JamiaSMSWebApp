var DesignationMasterId = 0;
$(document).ready(function () {
    getDesignationList();
    $('#txtDesignation').focus();
});
var saveDesignation = function () {
    if ($('#txtDesignation').val().trim() == "") {
        alert("Please Provide Designation Detail!!");
        return false;
    }
    var $myForm = $('#frmDesignationMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var securl = '';
        if ($('#btnSave').html() == 'Save') {
            securl = "DesignationMaster/InsertDesignationMaster"
            var obj = {
                name: $('#txtDesignation').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            }
        }
        else {
            securl = "DesignationMaster/UpdateDesignationMaster"
            var obj = {
                name: $('#txtDesignation').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: DesignationMasterId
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
                        alert('Designation Saved Successfully !!');
                        getDesignationList();
                    }
                    else {
                        alert('Designation Updated Successfully !!');
                        getDesignationList();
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
var getDesignationList = function () {
    var obj = {       
		userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "DesignationMaster/GetAllDesignation",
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
                $("#dtDesignationList tbody tr").remove();
                var row = $("#dtDesignationList thead tr").clone();
                $.each(response.responseValue.designationMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_DesignationName', row).text(this.name);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getDesignationById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteDesignationMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtDesignationList tbody").append(row);
                    row = $("#dtDesignationList thead tr:last").clone();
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
var getDesignationById = function (id) {
    DesignationMasterId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "DesignationMaster/GetDesignationById",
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
                var val = response.responseValue.designationMaster[0];
                $('#txtDesignation').val(val.name);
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
var DeleteDesignationMaster = function (id) {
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
                            url: baseURL + "DesignationMaster/DeleteDesignationMaster",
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
                                    getDesignationList();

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





