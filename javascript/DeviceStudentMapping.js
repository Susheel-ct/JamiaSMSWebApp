
var DeviceStudentMappingById = 0;

$(document).ready(function () {
    //getStudentList();
    getSessionList();
    getDeviceStudentMappingList();
    getAutoCompleteList();
    getCourseList();
    $(".getDeviceStudentMappingList").on("click", getDeviceStudentMappingList);
    $("#txtStudentDetails").on("blur", getStudentDetails);
});
var getSessionList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSession option').remove();
            $('#ddlSession').append($('<option value="" disabled selected>Session</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//var getStudentList = function () {
//    var obj = {
//        userId: JSON.parse(localStorage.getItem('userDetails')).userId
//    }

//    $.ajax({
//        url: baseURL + "StudentMaster/GetAllStudent",
//        method: "POST",
//        data: JSON.stringify(obj),
//        contentType: "application/json; charset=utf-8",
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//        },
//        statusCode: {
//            401: function (response) {
//                window.location.href = "../index.html";
//            }
//        },
//        success: function (response) {
//            if (response.status == 1) {
//                $('#ddlStudent option').remove();
//                $('#ddlStudent').append($('<option value="">--Select Student--</option>'));
//                $.each(response.responseValue.studentMaster, function () {
//                    $('#ddlStudent').append($('<option value="' + this.id + '">' + this.studentDetails + '</option>'));
//                });
//            }
//        }, complete: function () {
//        }, error: function (error) {
//            console.log(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });
//}
var getAutoCompleteList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    var arrAvailableTags = [];
    $.ajax({
        url: baseURL + "StudentMaster/GetAllStudent",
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
                $.each(response.responseValue.studentMaster, function (i) {
                    arrAvailableTags[i] = this.studentDetails;
                });
            }
        }, complete: function () {
            $("#txtStudentDetails").autocomplete({
                source: arrAvailableTags
            });
            if ($("#txtStudentDetails").val() != "") {
            }
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getCourseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseMaster/getAllCourse",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCourseSearch option').remove();
            $('#ddlCourseSearch').append($('<option value="" disabled selected>Course</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourseSearch').append($('<option  value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getStudentDetails = function () {

    var $myForm = $('#frmDeviceStudentMapping');
    var enrollmentNo = '';
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        enrollmentNo = $('#txtStudentDetails').val().split('-')[0]
        var obj = {
            studentCode: enrollmentNo
        }
    }
    //console.log('hello');
    $.ajax({
        url: baseURL + "DeviceStudentMapping/getStudentByStudentCode",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                var val = response.responseValue.studentMaster[0];
                $('#txtStudentName').val(val.name);
                $('#session').val(val.session);
                $('#txtStudentCode').val(val.studentCode);
                $('#txtStudentEnroll').val(val.enrollmentNo);
                $('#hdnStudentId').val(val.studentId); 
                $('#ddlCourse').val(val.course);
                $('#divInfo').show();
                $('#btnSave').html('Save'); 
                $('#txtStudentPunchingId').val('');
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

var saveDeviceStudentMapping = function () {
    var $myForm = $('#frmDeviceStudentMapping1');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    if ($('#txtStudentPunchingId').val() == null || $('#txtStudentPunchingId').val() == "") {
        alert("Enter Punching Id!!");
        return;
    }
    else {
        var obj = {
            studentId: $('#hdnStudentId').val(),
            studentPunchingId: $('#txtStudentPunchingId').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        if ($('#btnSave').html() == 'Save') {
            securl = "DeviceStudentMapping/insertDeviceStudentMapping"

        }
        else {
            securl = "DeviceStudentMapping/updateDeviceStudentMapping";
            var id = "id";
            obj[id] = DeviceStudentMappingById;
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
                window.DeviceStudentMapping.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                if ($('#btnSave').html() == 'Save') {
                    alert('Student successfully mapped with punching id !!');

                }
                else {
                    alert('Student Updated Successfully !!');
                }
                getDeviceStudentMappingList();
                $('#ddlStudent').focus();
                clearAllControls();
                obj = null;
                $('#txtStudentPunchingId').val("");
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

var getDeviceStudentMappingList = function () {
    var sessionId = $("#ddlSession option:selected").val();
    //if ($("#ddlSession option:selected").index() <= 0) {

    //    $("#dtDeviceStudentMappingList tbody tr").remove();
    //    return;
    //}
    var obj = {
        sessionId: $('#ddlSession option:selected').val() || null,
        courseId: $('#ddlCourseSearch option:selected').val() || null,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    console.log(obj);
    $.ajax({
        url: baseURL + "DeviceStudentMapping/getAllDeviceStudentMapping",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.DeviceStudentMapping.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.responseValue != null) {
                if (response.status == 1) {
                    $("#dtDeviceStudentMappingList tbody tr").remove();
                    var row = $("#dtDeviceStudentMappingList thead tr").clone();
                    $.each(response.responseValue.deviceStudentMapping, function (i) {
                        $('.td_Srno', row).text(i + 1);
                        $('.td_Session', row).text(this.sessionName);
                        $('.td_StudentName', row).text(this.studentName);
                        $('.td_StudentCode', row).text(this.studentCode);
                        $('.td_StudentEnrollmentNo', row).text(this.enrollmentNo);
                        $('.td_StudentPunchingId', row).text(this.studentPunchingId);
                        $('.td_Action', row).html('<a href="javascript:;" onclick="getDeviceStudentMappingById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteDeviceStudentMapping(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                        $("#dtDeviceStudentMappingList tbody").append(row);
                        row = $("#dtDeviceStudentMappingList thead tr:last").clone();
                    });
                }
                else {
                    alert(response.responseValue);
                }
            }
            else {
                $('#dtDeviceStudentMappingList tbody').html("<tr><td colspan='7' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getDeviceStudentMappingById = function (id) {
    DeviceStudentMappingById = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "DeviceStudentMapping/getDeviceStudentMappingById",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.DeviceStudentMapping.href = "../index.html";
            }
        },
        success: function (response) {

            if (response.status == 1) {
                var val = response.responseValue.deviceStudentMapping[0];
                $('#txtStudentName').val(val.studentName);
                $('#txtStudentCode').val(val.studentCode);
                $('#txtStudentEnroll').val(val.enrollmentNo);
                $('#hdnStudentId').val(val.studentId);
                $('#txtStudentPunchingId').val(val.studentPunchingId);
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
var DeleteDeviceStudentMapping = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "DeviceStudentMapping/deleteDeviceStudentMapping",
                    method: "POST",
                    data: JSON.stringify(obj),
                    contentType: "application/json; charset=utf-8",
                    headers: {
                        accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                    },
                    statusCode: {
                        401: function (response) {
                            window.DeviceStudentMapping.href = "../index.html";
                        }
                    },
                    success: function (response) {
                        if (response.status == 1) {
                            $.alert('Data Deleted Successfully !!');
                            getDeviceStudentMappingList();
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
    $('#txtStudentDetails').val('');
    $('#txtStudentName').val('');
    $('#txtStudentCode').val('');
    $('#txtStudentEnroll').val('');
    $('#hdnStudentId').val('');
    $('#divInfo').hide();
}
