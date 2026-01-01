var DeviceMasterById = 0;

$(document).ready(function () {
    getServerList();
    getAttendanceType();
    getDeviceList();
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
//GET SERVER LIST//
var getServerList = function () {
    $.ajax({
        url: baseURL + "AttendanceServerMaster/getAllAttendanceServerMaster",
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
        success: function (data, headers) {
            $('#ddlServer option').remove();
            $('#ddlServer').append($('<option value="">--Select Server--</option>'));
            $.each(data.responseValue.attendanceServerMaster, function () {
                $('#ddlServer').append($('<option value="' + this.serverId + '">' + this.serverName + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//GET ATTENDANCE TYPE//
var getAttendanceType = function () {
    $.ajax({
        url: baseURL + "AttendanceMachineMaster/getAttendanceType",
        method: "POST",
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        }, success: function (data, headers) {
            $('#ddlAttndType option').remove();
            $('#ddlAttndType').append($('<option value="">--Select Attendance Type--</option>'));
            $.each(data.responseValue.attendanceType, function () {
                $('#ddlAttndType').append($('<option value="' + this.id + '">' + this.attendanceType + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//INSERT AND UPDATE DEVICE MASTER//
var saveDevice = function () {
   // alert("me")
    //var $myForm = $('#frmDeviceMaster');
    //if (!$myForm[0].checkValidity()) {
    //    $('<input type="submit">').hide().appendTo($myForm).click().remove();
    //    return;
    //}
    //else {
        if ($('#btnSave').html() == 'Save') {
            securl = "AttendanceMachineMaster/insertAttendanceMachineMaster"
            var obj = {
                attendanceServerId: $('#ddlServer option:selected').val(),
                attendanceTypeId: $('#ddlAttndType option:selected').val(),
                nodeId: $('#ddlMachineType option:selected').val(),
                nodeDescription: $('#txtnodeDescription').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId
            }
            console.log(obj);
        }
        else {
            securl = "AttendanceMachineMaster/updateAttendanceMachineMaster"
            obj = {
                attendanceServerId : $('#ddlServer option:selected').val(),
                attendanceTypeId: $('#ddlAttndType option:selected').val(),
                nodeId: $('#txtDevice').val(),
                nodeDescription: $('#txtnodeDescription').val(),
                id: DeviceMasterById,
                userId: JSON.parse(localStorage.getItem('userDetails')).userId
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
                        alert("Device Information Saved Successfully");
                    }
                    else {
                        alert("Device Information Updated Successfully");
                    }
                    getDeviceList();
                    $('#txtDevice').focus();
                    clearControls();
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

//GET DEVICE MASTER DETAILS//
var getDeviceList = function () {
    $.ajax({
        url: baseURL + "AttendanceMachineMaster/getAllAttendanceMachineMaster",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {

            if (response.status == 1) {
                $('#dtDeviceList tbody tr').remove();
                var row = $('#dtDeviceList thead tr').clone();
                $.each(response.responseValue.attendanceMachineMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_serverName', row).text(this.serverName);
                    $('.td_attendance', row).text(this.attendanceType);
                    $('.td_deviceName', row).text(this.nodeId);
                    $('.td_NodeDesc', row).text(this.attendanceMachineName);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getDeviceMasterById(' + this.id + ')"><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:; " onclick="DeleteDeviceMaster (' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtDeviceList tbody").append(row);
                    //$("#dtCurrencyMasterList tbody").append(row);
                    row = $('#dtDeviceList tbody tr:last').clone();
                });
            }
            ////else {
            ////    alert(response.status);
            ////}
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//GET DEVICE DETAILS BY ID//
var getDeviceMasterById = function (id) {
    DeviceMasterById = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "AttendanceMachineMaster/getAttendanceMachineMasterById",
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
                
                var val = response.responseValue.attendanceMachineMaster[0];
                
                $('#ddlServer').val(val.attendanceServerId);
                $('#ddlAttndType').val(val.attendanceTypeId);
                $('#txtDevice').val(val.nodeId);
                $('#txtnodeDescription').val(val.nodeDescription)
                $('#btnSave').html('Update');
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

//DELETE DEVICE DETAILS BY ID//
var DeleteDeviceMaster = function (id) {
    $.confirm({
        title: 'Are you want to delete?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id,
                    userId: JSON.parse(localStorage.getItem("userDetails")).userId
                }
                $.ajax({
                    url: baseURL + "AttendanceMachineMaster/deleteAttendanceMachineMaster",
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
                            alert("Device Information Deleted Successfully !!");
                            getDeviceList();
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
            },
            cancel: function () {
            }
        }
    });
}

