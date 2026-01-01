var feeTypeId = 0;
$(document).ready(function () {
    feeTypeList();
    $('#txtFeeType').focus();
});
// INSERT AND UPDATE FEE TYPE MASTER //
var isCharges;
var saveFeeType = function () {
    var $myForm = $('#frmFeeType');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        if ($('#isCharges').is(":checked")) {
            isCharges = 1
        }
        else {
            isCharges = 0;
        }
        var securl = '';
        if ($('#btnSave').html() == 'Save') {
            securl = "FeeTypeMaster/InsertFeeTypeMaster"
            var obj = {
                feeType: $('#txtFeeType').val(),
                isCharges: isCharges,
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            }
        }
       
        else {
            securl = "FeeTypeMaster/UpdateFeeTypeMaster"
            var obj = {
                feeType: $('#txtFeeType').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                isCharges: isCharges,
                id: feeTypeId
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
                        alert('Fee Type Saved Successfully !!');
                    }
                    else {
                        alert('Fee Type Updated Successfully !!');
                    }
                    $('#txtFeeType').focus();
                    feeTypeList();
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
var getFeeTypeById = function (id) {
    feeTypeId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "FeeTypeMaster/GetFeeTypeById",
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
                var val = response.responseValue.feeTypeMaster[0];
                var ischargesById = val.isCharges
                if (ischargesById == true) {
                    $('#isCharges').prop("checked",true);
                }
                else {
                    $('#isCharges').prop("checked",false);
                }
                $('#hdnId').val(val.id);
                $('#txtFeeType').val(val.feeType);
                console.log("val.feeType" + val.feeType)
                console.log("val.feeType" + val.isCharges)
                $('#btnSave').html('Update');
            }
            else {
                alert(response.responseValue);
            }
        },
        complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var feeTypeList = function () {
    $.ajax({
        url: baseURL + "FeeTypeMaster/GetAllFeeType",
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
                $("#dtFeeTypeList tbody tr").remove();
                var row = $("#dtFeeTypeList thead tr").clone();
                $.each(response.responseValue.feeTypeMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_feeType', row).text(this.feeType);
                    $('.td_isCharges', row).text(this.isCharges);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getFeeTypeById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="deleteFeeType(' + this.id + ')" ><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtFeeTypeList tbody").append(row);
                    row = $("#dtFeeTypeList thead tr:last").clone();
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
var deleteFeeType = function (id) {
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
                            url: baseURL + "FeeTypeMaster/DeleteFeeTypeMaster",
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
                                    feeTypeList();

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
var clearControls = function () {
    $('#txtFeeType').val('');
    $('#isCharges').prop('checked', false);;
}