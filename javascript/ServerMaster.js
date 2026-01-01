var ServerMasterById = 0;
$(document).ready(function () {
    getServerList();
    getMachineType();
});

//BIND MACHINE TYPE IN DDL//
var getMachineType = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }

    $.ajax({
        url: baseURL + "AttendanceServerMaster/getMachineTypeList",
        method: "POST",
        data: JSON.stringify(obj),
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (data) {
            $('#ddlMachineType option').remove();
            $('#ddlMachineType').append($('<option value="">--Select Machine Type--</option>'));
            $.each(data.responseValue.machineTypeList, function () {
                $('#ddlMachineType').append($('<option value="' + this.id + '">' + this.machineType + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//INSERT SERVER DETAILS//
var saveServer = function () {
    //alert("me")
    var $myForm = $('#frmServerMaster');
    //if (!$myForm[0].checkValidity()) {
    //    $('<input type="submit">').hide().appendTo($myForm).click().remove();
    //    return;
    //}
        if ($('#btnSave').html() == 'Save') {
            securl = "AttendanceServerMaster/insertAttendanceServerMaster"
            var obj = {
                servername: $('#txtServerName').val(),
                serverIpAddress: $('#txtServerIP').val(),
                machineTypeId: $('#ddlMachineType option:selected').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId
            }
        }
        else {
            securl = "AttendanceServerMaster/updateAttendanceServerMaster"
            obj = {
                serverName: $('#txtServerName').val(),
                serverIpAddress: $('#txtServerIP').val(),
                machineTypeId: $('#ddlMachineType option:selected').val(),
                //serverId: ServerMasterById,
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                 id : ServerMasterById
                 //ServerMasterById
                //attendanceTypeId: $('#ddlAttndType option:selected').val(),
                //    nodeId: $('#txtDevice').val(),
                //    userId: JSON.parse(localStorage.getItem('userDetails')).userId
            }
            console.log(obj);
    }

    //alert(JSON.stringify(obj));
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
                        alert("Server Information Saved Successfully");
                    }
                    else {
                        alert("Server Information Updated Successfully");
                    }
                    getServerList();
                    $('#txtServerName').focus();
                    clearControls();
                }
                else {
                    alert(response.status);
                }
            }, complete: function () {
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
//GET SERVER LIST
var getServerList = function () {
    $.ajax({
        url: baseURL + "AttendanceServerMaster/getAllAttendanceServerMaster",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtServerList tbody tr').remove();
                var row = $('#dtServerList thead tr').clone();
                $.each(response.responseValue.attendanceServerMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_serverName', row).text(this.serverName.split('-')[0]);
                    $('.td_serverIP', row).text(this.serverIpAddress);
                    $('.td_machineType', row).text(this.machineTypeId);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getServerMasterById(' + this.serverId + ')"><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:; " onclick="DeleteServerMaster(' + this.serverId + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $('#dtServerList tbody').append(row);
                    row = $('#dtServerList tbody tr:last').clone();
                });
            }
            //else {
            //    alert(response.status);
            //}
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//GET SERVER DETAILS BY ID FOR UPDATION
//ServerMasterById = id;
var getServerMasterById = function (id) {
    ServerMasterById = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "AttendanceServerMaster/getAttendanceServerMasterById",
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
                var val = response.responseValue.attendanceServerMaster[0];
                $('#txtServerName').val(val.serverName);
                $('#txtServerIP').val(val.serverIpAddress);
                $('#ddlMachineType').val(val.machineTypeId);
                $('#btnSave').html('Update');
            }
            else {
                alert(response.status);
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//DELETE SERVER DETAILS
var DeleteServerMaster = function (id) {
    $.confirm({
        title: 'Are you want to delete?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id,
                    userId: JSON.parse(localStorage.getItem("userDetails")).userId
                }
                $.ajax({
                    url: baseURL + "AttendanceServerMaster/deleteAttendanceServerMaster",
                    method: "POST",
                    data: JSON.stringify(obj),
                    contentType: "application/json;charset=utf-8",
                    headers: {
                        accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
                    },
                    statusCode: {
                        401: function (response) {
                            window.location.href = "../index.html";
                        }
                    },
                    success: function (response) {
                        if (response.status == 1) {
                            alert("Server Information Deleted Successfully !!");
                            getServerList();
                        }
                        else {
                            alert(response.status);
                        }
                    }, complete: function () {
                    }, error: function (error) {
                        alert(error.responseJSON);
                    }, failure: function (data) {
                        console.log(data);
                    }
                });
            },
            cancel: function () {
            }
        }
    });
}