var currencyId = 0;
$(document).ready(function () {    
    getParentMenuList();
    getMenuList();
   // $('#txtName').focus();
});
//=== FOR SUBMIT AND UPDATE ===//
var saveMenu = function () {
    var securl = '';
    var $myForm = $('#frmMenuMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var a = 0;
        securl = "MenuMaster/SaveMenuMaster" 
        var obj = {
            parentID: $('#ddlParentMenu').val(),
            menuName: $('#txtMenuName').val(),
            url: $('#txtUrl').val(),
            imgURL: $('#txtImageUrl').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            id: $('#hdnId').val()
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
                    alert(' Saved Successfully !!');
                    getMenuList();
                    getParentMenuList()
                    clearControls();
                    $('#hdnId').val('0');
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
//=== SHOW Menu LIST IN TABLE ===//
var getParentMenuList = function () {
    $.ajax({
        url: baseURL + "MenuMaster/InitControlsMenuMaster",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            if (data.status === 1) {
                $('#ddlParentMenu option').remove();
                $('#ddlParentMenu').append($('<option value="0">--Select--</option>'));
                $.each(data.responseValue.menuList, function () {
                    $('#ddlParentMenu').append($('<option value="' + this.parentId + '">' + this.menuName + '</option>'));
                });
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getMenuList = function () {  
    $.ajax({
        url: baseURL + "MenuMaster/MenuMasterList",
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
                $("#dtMenuMasterList tbody tr").remove();
                var row = $("#dtMenuMasterList thead tr").clone();
                $.each(response.responseValue.menuMasterList, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_parentMenu', row).text(this.parentMenu);
                    $('.td_menuName', row).text(this.menuName);
                    $('.td_url', row).text(this.url);
                    $('.td_imageUrl', row).text(this.imgURL);
                    $('.td_action', row).html('<a href="javascript:;" onclick="GetMenuById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteMenuMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtMenuMasterList tbody").append(row);
                    row = $("#dtMenuMasterList thead tr:last").clone();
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
//=== DELETE CURRENCY MASTER ===//
var DeleteMenuMaster = function (id) {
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
                            url: baseURL + "MenuMaster/DeleteMenuMaster",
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
                                    getMenuList();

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
//=== GET CURRENCY BY ID ===//
var GetMenuById = function (id) {
    currencyId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "MenuMaster/GetMenuById",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.location.href = "index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                var val = response.responseValue.menuMaster[0];
                $('#hdnId').val(val.id);
                $('#ddlParentMenu').val(val.parentID);
                $('#txtMenuName').val(val.menuName);
                $('#txtUrl').val(val.url);
                $('#txtImageUrl').val(val.imgURL);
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
//=== FOR RESET ===//
var clearAllControls = function () {
    window.location.reload();
}

