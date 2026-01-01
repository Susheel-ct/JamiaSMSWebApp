var roleMasterId = 0;
$(document).ready(function () {
    getCategoryList();   
});
var saveCategory = function () {
    if ($('#txtCategory').val().trim() == "") {
        alert("Please Provide Category Detail!!");
        return false;
    }
    var $myForm = $('#frmCategoryMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var securl = '';
        if ($('#btnSave').html() == 'Save') {
            securl = "CategoryMaster/InsertCategoryMaster"
            var obj = {
                name: $('#txtCategory').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            }
        }
        else {
            securl = "CategoryMaster/UpdateCategoryMaster"
            var obj = {
                name: $('#txtCategory').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: categoryMasterId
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
                        alert('Category Saved Successfully !!');
                        getCategoryList();
                    }
                    else {
                        alert('Updated Successfully !!');
                        getCategoryList();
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
var getCategoryList = function () {
    $.ajax({
        url: baseURL + "CategoryMaster/GetAllCategory", 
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
                $("#dtCategoryList tbody tr").remove();
                var row = $("#dtCategoryList thead tr").clone();
                $.each(response.responseValue.categoryMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_Category', row).text(this.name);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getCategoryById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteCategoryMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtCategoryList tbody").append(row);
                    row = $("#dtCategoryList thead tr:last").clone();
                });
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
var getCategoryById = function (id) {
    categoryMasterId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "CategoryMaster/GetCategoryById",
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
                var val = response.responseValue.categoryMaster[0];
                $('#hdnId').val(val.id);
                $('#txtCategory').val(val.name);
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
var DeleteCategoryMaster = function (id) {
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
                            url: baseURL + "CategoryMaster/DeleteCategoryMaster",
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
                                    getCategoryList();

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


