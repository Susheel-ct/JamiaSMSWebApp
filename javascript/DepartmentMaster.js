var DepartmentMasterId = 0;
$(document).ready(function () {
    getDepartmentList();   
});
var saveDepartment = function () {
    if ($('#txtDepartment').val().trim() == "") {
        alert("Please Provide Name Detail!!");
        return false;
    }
    var $myForm = $('#frmDepartmentMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var securl = '';
        if ($('#btnSave').html() == 'Save') {
            securl = "DepartmentMaster/InsertDepartmentMaster"
            var obj = {
                name: $('#txtDepartment').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            }
        }
        else {
            securl = "DepartmentMaster/UpdateDepartmentMaster"
            var obj = {
                name: $('#txtDepartment').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: DepartmentMasterId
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
                        getDepartmentList();
                    }
                    else {
                        alert('Updated Successfully !!');
                        getDepartmentList();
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
var getDepartmentList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "DepartmentMaster/GetAllDepartment",
        method: "POST",
		data :JSON.stringify(obj),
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
                $("#dtDepartmentList tbody tr").remove();
                var row = $("#dtDepartmentList thead tr").clone();
                $.each(response.responseValue.departmentMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_DepartmentName', row).text(this.name);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getDepartmentById(' + this.id + ')"><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteDepartmentMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtDepartmentList tbody").append(row);
                    row = $("#dtDepartmentList thead tr:last").clone();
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
var getDepartmentById = function (id) {
    DepartmentMasterId = id;
    var obj = {
        id: id,
		userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "DepartmentMaster/GetDepartmentById",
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
                var val = response.responseValue.departmentMaster[0];
                $('#txtDepartment').val(val.name);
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
var DeleteDepartmentMaster = function (id) {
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
                            url: baseURL + "DepartmentMaster/DeleteDepartmentMaster",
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
                                    getDepartmentList();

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






