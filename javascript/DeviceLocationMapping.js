
var DeviceLocationMappingById = 0;

$(document).ready(function () {
    getLocationList();
    getServerList();
    getDeviceList();
    getDeviceLocationMappingList();
    $('#ddlServer').on("click", getDeviceList);
});

var getLocationList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "LocationMaster/getAllLocationMaster",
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
        success: function (data, headers) {
            $('#ddlLocation option').remove();
            $('#ddlLocation').append($('<option value="" disabled selected>Location*</option>'));
            $.each(data.responseValue.locationMaster, function () {
                $('#ddlLocation').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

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
            $('#ddlServer').append($('<option value="" disabled selected>Server*</option>'));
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



var getDeviceList = function (id) {
    var serverId = $('#ddlServer option:selected').val();
    if (serverId == '') {
        $('#ddlDevice option').remove();
        $('#ddlDevice').append($('<option value="" disabled selected>Device*</option>'));
        return
    }
    var obj = {
        serverId: serverId
    }
    $.ajax({
        url: baseURL + "AttendanceMachineMaster/getAllAttendanceMachineMaster",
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
        success: function (data, headers) {
            $('#ddlDevice option').remove();
            $('#ddlDevice').append($('<option value="" disabled selected>Device</option>'));
            $.each(data.responseValue.attendanceMachineMaster, function () {
                $('#ddlDevice').append($('<option value="' + this.id + '">' + this.attendanceMachineName + '</option>'));
            });
        }, complete: function () {
            if (id.toString() != null && id.toString()!= "[object Object]") {
                $('#ddlDevice').val(id.toString());
            }
            else {
                $('#ddlDevice').val("");
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var saveDeviceLocationMapping = function () {
    var $myForm = $('#frmDeviceLocationMapping');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            locationId: $('#ddlLocation option:selected').val(),
            attendanceMachineId: $('#ddlDevice option:selected').val(),
            serverId : $('#ddlServer option:selected').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        if ($('#btnSave').html() == 'Save') {
           
            securl = "DeviceLocationMapping/insertDeviceLocationMapping"

        }
        else {
            securl = "DeviceLocationMapping/updateDeviceLocationMapping";
            var id = "id";
            obj[id] = DeviceLocationMappingById;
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
                window.DeviceLocationMapping.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                if ($('#btnSave').html() == 'Save') {
                    alert('Saved Successfully!!');

                }
                else {
                    alert('Updated Successfully !!');
                }
                getDeviceLocationMappingList();
                $('#ddlLocation').focus();
                clearControls();
                obj = null;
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

var getDeviceLocationMappingList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "DeviceLocationMapping/getAllDeviceLocationMapping",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.DeviceLocationMapping.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.responseValue != null) {
                if (response.status == 1) {
                    $("#dtDeviceLocationMappingList tbody tr").remove();
                    var row = $("#dtDeviceLocationMappingList thead tr").clone();
                    $.each(response.responseValue.deviceLocationMapping, function (i) {
                        $('.td_Srno', row).text(i + 1);
                        $('.td_LocationName', row).text(this.locationName);
                        $('.td_ServerName', row).text(this.serverName);
                        $('.td_ServerIp', row).text(this.serverIpAddress);
                        $('.td_DeviceName', row).text(this.attendanceMachineName);
                        $('.td_Action', row).html('<a href="javascript:;" onclick="getDeviceLocationMappingById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteDeviceLocationMapping(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                        $("#dtDeviceLocationMappingList tbody").append(row);
                        row = $("#dtDeviceLocationMappingList thead tr:last").clone();
                    });
                }
                else {
                    alert(response.responseValue);
                }
            }
            else {
                $('#dtDeviceLocationMappingList tbody').html("<tr><td colspan='6' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getDeviceLocationMappingById = function (id) {
    DeviceLocationMappingById = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "DeviceLocationMapping/getDeviceLocationMappingById",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.DeviceLocationMapping.href = "../index.html";
            }
        },
        success: function (response) {

            if (response.status == 1) {
                var val = response.responseValue.deviceLocationMapping[0];
                $('#ddlLocation').val(val.locationId);               
                $('#ddlServer').val(val.serverId);
              
                getDeviceList(val.attendanceMachineId);
               // $('#ddlDevice').val(val.attendanceMachineId);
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
var DeleteDeviceLocationMapping = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "DeviceLocationMapping/deleteDeviceLocationMapping",
                    method: "POST",
                    data: JSON.stringify(obj),
                    contentType: "application/json; charset=utf-8",
                    headers: {
                        accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                    },
                    statusCode: {
                        401: function (response) {
                            window.DeviceLocationMapping.href = "../index.html";
                        }
                    },
                    success: function (response) {
                        if (response.status == 1) {
                            $.alert('Deleted Successfully !!');
                            getDeviceLocationMappingList();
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