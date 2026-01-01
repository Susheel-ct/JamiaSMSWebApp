
var DeviceTeacherMappingById = 0;

$(document).ready(function () {
    getDeviceTeacherMappingList();
    getAutoCompleteList();
    $("#txtTeacherDetails").on("blur", getTeacherDetails);
});

var getAutoCompleteList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    var arrAvailableTags = [];
    $.ajax({
        url: baseURL + "TeacherMaster/GetAllTeacher",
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
                $.each(response.responseValue.teacherMaster, function (i) {
                    arrAvailableTags[i] = this.teacherId + '-' + this.name;
                });
            }
        }, complete: function () {
            $("#txtTeacherDetails").autocomplete({
                source: arrAvailableTags
            });
            if ($("#txtTeacherDetails").val() != "") {
            }
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getTeacherDetails = function () {

    var $myForm = $('#frmDeviceTeacherMapping');
    var name = '';
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        name = $('#txtTeacherDetails').val().split('-')[0]
        var obj = {
            name: name,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
    }
    $.ajax({
        url: baseURL + "TeacherMaster/GetAllTeacher",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                var val = response.responseValue.teacherMaster[0];
                $('#txtTeacherName').val(val.name);
                $('#txtTeacherCode').val(val.teacherId);
                $('#hdnTeacherId').val(val.id);
                $('#divInfo').show();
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

var saveDeviceTeacherMapping = function () {
    var $myForm = $('#frmDeviceTeacherMapping1');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    if ($('#txtTeacherPunchingId').val() == null || $('#txtTeacherPunchingId').val() == "") {
        alert("Enter Punching Id!!");
        return;
    }
    else {
        var obj = {
            teacherId: $('#hdnTeacherId').val(),
            teacherPunchingId: $('#txtTeacherPunchingId').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        if ($('#btnSave').html() == 'Save') {
            securl = "DeviceTeacherMapping/insertDeviceTeacherMapping"

        }
        else {
            securl = "DeviceTeacherMapping/updateDeviceTeacherMapping";
            var id = "id";
            obj[id] = DeviceTeacherMappingById;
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
                window.DeviceTeacherMapping.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                if ($('#btnSave').html() == 'Save') {
                    alert('Teacher successfully mapped with punching id !!');

                }
                else {
                    alert('Teacher Updated Successfully !!');
                }
                getDeviceTeacherMappingList();
                $('#ddlTeacher').focus();
                clearAllControls();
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

var getDeviceTeacherMappingList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "DeviceTeacherMapping/getAllDeviceTeacherMapping",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.DeviceTeacherMapping.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.responseValue != null) {
                if (response.status == 1) {
                    $("#dtDeviceTeacherMappingList tbody tr").remove();
                    var row = $("#dtDeviceTeacherMappingList thead tr").clone();
                    $.each(response.responseValue.deviceTeacherMapping, function (i) {
                        $('.td_Srno', row).text(i + 1);
                        $('.td_Session', row).text(this.sessionName);
                        $('.td_TeacherName', row).text(this.teacherName);
                        $('.td_TeacherCode', row).text(this.teacherCode);
                        $('.td_TeacherPunchingId', row).text(this.teacherPunchingId);
                        $('.td_Action', row).html('<a href="javascript:;" onclick="getDeviceTeacherMappingById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteDeviceTeacherMapping(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                        $("#dtDeviceTeacherMappingList tbody").append(row);
                        row = $("#dtDeviceTeacherMappingList thead tr:last").clone();
                    });
                }
                else {
                    alert(response.responseValue);
                }
            }
            else {
                $('#dtDeviceTeacherMappingList tbody').html("<tr><td colspan='" + $("#dtDeviceTeacherMappingList thead tr:first td").length + "' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getDeviceTeacherMappingById = function (id) {
    DeviceTeacherMappingById = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "DeviceTeacherMapping/getDeviceTeacherMappingById",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.DeviceTeacherMapping.href = "../index.html";
            }
        },
        success: function (response) {

            if (response.status == 1) {
                var val = response.responseValue.deviceTeacherMapping[0];
                $('#txtTeacherName').val(val.teacherName);
                $('#txtTeacherCode').val(val.teacherCode);
                $('#hdnTeacherId').val(val.teacherId);
                $('#txtTeacherPunchingId').val(val.teacherPunchingId);
                $('#divInfo').show();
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
var DeleteDeviceTeacherMapping = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "DeviceTeacherMapping/deleteDeviceTeacherMapping",
                    method: "POST",
                    data: JSON.stringify(obj),
                    contentType: "application/json; charset=utf-8",
                    headers: {
                        accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                    },
                    statusCode: {
                        401: function (response) {
                            window.DeviceTeacherMapping.href = "../index.html";
                        }
                    },
                    success: function (response) {
                        if (response.status == 1) {
                            $.alert('Data Deleted Successfully !!');
                            getDeviceTeacherMappingList();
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
var clearAllControls = function () {
    $('#txtTeacherDetails').val('');
    $('#txtTeacherName').val('');
    $('#txtTeacherCode').val('');
    $('#txtTeacherPunchingId').val('');
    $('#hdnTeacherId').val('');
    $('#btnSave').html('Save');
    $('#divInfo').hide();
}
