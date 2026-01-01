var currencyId = 0;
$(document).ready(function () {    
    getCurrencyList();
    $('#txtName').focus();
});
var saveCurrency = function () {
    if ($('#txtName').val().trim()== "") {
        alert("Please Provide  Name Detail!!");
        return false;
    }
    if ($('#txtCode').val().trim() == "") {
        alert("Please Provide Code Detail!!");
        return false;
    }
    if ($('#txtSymbol').val().trim() == "") {
        alert("Please Provide Symbol Detail!!");
        return false;
    }
    var securl = '';
    var $myForm = $('#frmCurrencyMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        if ($('#btnSave').html() == 'Save') {
            securl = "CurrencyMaster/InsertCurrencyMaster" 
            var obj = {
                name: $('#txtName').val().trim(),
                code: $('#txtCode').val().trim(),
                symbol: $('#txtSymbol').val().trim(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            }
        }
        else {
            securl = "CurrencyMaster/UpdateCurrencyMaster" 
            var obj = {
                name: $('#txtName').val().trim(),
                code: $('#txtCode').val().trim(),
                symbol: $('#txtSymbol').val().trim(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: currencyId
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
                        alert('Currency Saved Successfully !!');
                        getCurrencyList();
                    }
                    else {
                        alert('Currency Updated Successfully !!');
                        getCurrencyList();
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
// SHOW CURRENCY LIST IN TABLE //
var getCurrencyList = function () {    
    $.ajax({
        url: baseURL + "CurrencyMaster/GetAllCurrency",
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
                $("#dtCurrencyMasterList tbody tr").remove();
                var row = $("#dtCurrencyMasterList thead tr").clone();
                $.each(response.responseValue.currencyMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_name', row).text(this.name);
                    $('.td_code', row).text(this.code);
                    $('.td_symbol', row).text(this.symbol);
                    $('.td_action', row).html('<a href="javascript:;" onclick="GetCurrencyById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteCurrencyMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtCurrencyMasterList tbody").append(row);
                    row = $("#dtCurrencyMasterList thead tr:last").clone();
                });
            }
            else {
                alert(response.responseJSON);
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// DELETE CURRENCY MASTER //
var DeleteCurrencyMaster = function (id) {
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
                            url: baseURL + "CurrencyMaster/DeleteCurrencyMaster",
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
                                    getCurrencyList();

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
var GetCurrencyById = function (id) {
    currencyId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "CurrencyMaster/GetCurrencyById",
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
                var val = response.responseValue.currencyMaster[0];
                $('#hdnId').val(val.id);
                $('#txtName').val(val.name);
                $('#txtCode').val(val.code);
                $('#txtSymbol').val(val.symbol);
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


