var currencyId = 0;
$(document).ready(function () {    
    bindUserAndMenu();
    getAssignedMenuList();
    getRoleList();
   // $('#txtName').focus();
});
//=== For Submit ===//
var saveMenu = function () {
    var dtMenuList = [];
    $('#ddlSubMenu Option:selected').each(function (i, data) {
        dtMenuList.push({
            sno: i + 1,
            menuId: data.value
        });
    });
    var securl = '';
    var $myForm = $('#frmAssignMenu');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var a = 0;
        securl = "AssignMenuMaster/SaveAssignMenu" 
        var obj = {
            isRollId: $('#ddlrole').val(),
            menuList: JSON.stringify(dtMenuList),
            roleId: $('#role').val(),
            userID: $('#ddlUser').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            id: $('#hdnId').val()||'0'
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
                    getAssignedMenuList();
                    window.location.reload();
                        //clearControls();
                        $('#hdnId').val('0');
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
//=== Show Menu List In Dropdown ===//
var bindUserAndMenu = function () {
    $.ajax({
        url: baseURL + "AssignMenuMaster/InitControlsAssignMenu",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
           // console.log(data);
            if (data.status === 1) {
                $('#ddlMenu option').remove();
                $('#ddlMenu').append($('<option value="">Parent Menu*</option>'));
                $.each(data.responseValue.menuList, function () {
                    $('#ddlMenu').append($('<option value="' + this.menuId + '">' + this.menuName + '</option>'));
                });
                $('#ddlUser option').remove();
                $('#ddlUser').append($('<option value="">User*</option>'));
                $.each(data.responseValue.userList, function () {
                    $('#ddlUser').append($('<option value="' + this.userId + '">' + this.userName + '</option>'));
                });
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//=== Show Sub Menu List In Dropdown ===//
var initMultiselect = function () {
    $("#ddlSubMenu").multiselect('destroy');
    $('#ddlSubMenu').multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: true,
        nonSelectedText: 'Select Sub Menu',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300
    });
    $("#ddlSubMenu").prop('selectedIndex', -1);
    $('#ddlSubMenu').multiselect('refresh');
};  // For Multi Select
var bindSubMenuByParentId = function () {
    $('#ddlSubMenu option').remove();
   /* $('#ddlSubMenu').append($('<option value="">Sub Menu*</option>'));*/
    if ($('#ddlMenu').val() !== '') {
        var obj = {
            parentID: $('#ddlMenu').val()
        }
        $.ajax({
            url: baseURL + "AssignMenuMaster/GetSubMenuByParentId",
            method: "POST",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            complete: function () {
            },
            success: function (data) {
                if (data.status === 1) {
                    $.each(data.responseValue.subMenu, function () {
                        $('#ddlSubMenu').append($('<option value="' + this.menuId + '">' + this.menuName + '</option>'));
                    });
                    initMultiselect();
                }
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
}
//=== Show Assign Menu List ===//
var getAssignedMenuList = function () {  
    $.ajax({
        url: baseURL + "AssignMenuMaster/AssignedMenuList",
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
                $.each(response.responseValue.assignedMenuList, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_menuId', row).text(this.menuId);
                    $('.td_userId', row).text(this.userId);
                    $('.td_Menu', row).text(this.menuName);
                    $('.td_user', row).text(this.userName);
                    $('.td_action', row).html('<a href="javascript:;" onclick="DeleteAssignedMenu(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtMenuMasterList tbody").append(row);
                    row = $("#dtMenuMasterList thead tr:last").clone();
                });
                //<a href="javascript:;" onclick="GetMenuById(this,' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;
            }
            
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//=== Role List ===// 
var getRoleList = function () {
    $.ajax({
        url: baseURL + "RoleMaster/GetAllRole",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            if (data.status === 1) {
                $('#role option').remove();
                $('#role').append($('<option value="0">--Select--</option>'));
                $.each(data.responseValue.roleMaster, function () {
                    $('#role').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                });
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//=== Delete Assign Menu ===//
var DeleteAssignedMenu = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = {
                            id: id,
                            userId: JSON.parse(localStorage.getItem("userDetails")).userId
                        };
                    
                        $.ajax({
                            url: baseURL + "AssignMenuMaster/DeleteAssignMenu",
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
                                    /* showSnackbar('Item deleted successfully.');*/
                                    showSnackbar();
                                    resolve(response); // Resolve the promise with the response
                                    getAssignedMenuList();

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






















// GET CURRENCY BY ID //
//var GetMenuById = function (e, id) {
//   // alert(id);
//    $('#hdnId').val(id);
//    var row = $(e).closest('tr');
//    //alert(row.find(".td_menuId").text() +'  ' + row.find(".td_userId").text());
    
//    $("#ddlMenu").val(row.find(".td_menuId").text());
//    $("#ddlUser").val(row.find(".td_userId").text());
//}

