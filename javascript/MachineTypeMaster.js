
var feeTypeId = 0;

$(document).ready(function () {
    getAllMachineList();
    $('#txtMachineType').focus();
});

// INSERT AND UPDATE FEE TYPE MASTER //
var insertMachineTypeMaster = function () {
    var $myForm = $('#frmUserLogin');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var securl = '';
        if ($('#btnSave').html() == 'Save') {
            securl = "MachineTypeMaster/InsertMachineTypeMaster"
            var obj = {
                machineType: $('#txtMachineType').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            }
        }
        else {
            securl = "MachineTypeMaster/UpdateMachineTypeMaster"
            var obj = {
                machineType: $('#txtMachineType').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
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
                        alert('Machine Type Saved Successfully !!');
                    }
                    else {
                        alert('Machine Type  Updated Successfully !!');
                    }
                    $('#txtMachineType').focus();
                    getAllMachineList();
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

var deleteMachineType = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "MachineTypeMaster/DeleteMachineTypeMaster",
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
                            confirm: function abc() {
                                $.alert('confirmed');
                            }
                            getAllMachineList();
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
            }, cancel: function () {
            }
        }
    });
}

var getMachineTypeById = function (id) {
    feeTypeId = id;
    alert(feeTypeId)
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "MachineTypeMaster/GetMachineTypeMasterById",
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
                var val = response.responseValue.machineTypeMaster[0];
                //$('#hdnId').val(val.id);
                $('#txtMachineType').val(val.machineType);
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

var getAllMachineList = function () {
    $.ajax({
        url: baseURL + "MachineTypeMaster/GetAllMachineTypeMaster",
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
                $("#dtMachineTypeMasterList tbody tr").remove();
                var row = $("#dtMachineTypeMasterList thead tr").clone();
                var sno = 0;
                $.each(response.responseValue.machineTypeMaster, function (i) {
                    sno++
                    //alert(this.machineType)
                    $('.td_srno', row).text(sno);

                   // $('#dtMachineTypeMasterList').append('<tr><td>' + sno+'</td><td>' + this.machineType+'</td><td>'+1+'</td></tr>')
                    $('.td_machineType', row).text(this.machineType);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getMachineTypeById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="deleteMachineType(' + this.id + ')" ><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtMachineTypeMasterList tbody").append(row);
                    row = $("#dtMachineTypeMasterList thead tr:last").clone();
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