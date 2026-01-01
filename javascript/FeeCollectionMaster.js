
var feeCollectionId = 0;

$(document).ready(function () {
    $('#txtFeeCollection').focus();
    feeCollectionList();
    getCourseList();
    getSessionList();
    getFeeReceiveType();
    $('#lblCurrency').text(JSON.parse(localStorage.getItem('userDetails')).currency);
});

var getCourseList = function () {
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data, headers) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">--Select Course--</option>'));
            $.each(data.responseValue.courseMaster, function () {
                if (this.name !== 'MBBS') {
                    $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                }
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};

var getSessionList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data, headers) {
            $('#ddlSession option').remove();
            $('#ddlSession').append($('<option value="">--Select Session--</option>'));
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

var getFeeReceiveType = function () {
    $.ajax({
        url: baseURL + "FeeCollectionMaster/GetAllFeeReceiveType",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data, headers) {
            $('#ddlFeeReceiveType option').remove();
            $('#ddlFeeReceiveType').append($('<option value="">--Select Fee Receive Type--</option>'));
            $.each(data.responseValue.feeReceiveTypeMaster, function () {
                $('#ddlFeeReceiveType').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var saveFeeCollection = function () {
    var securl = '';
    var $myForm = $('#frmFeeCollectionMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        if ($('#btnSave').html() == 'Save') {
            securl = "FeeCollectionMaster/InsertFeeCollectionMaster"
            var obj = {
                courseId: $('#ddlCourse option:selected').val(),
                sessionId: $('#ddlSession option:selected').val(),
                feeReceiveTypeId: $('#ddlFeeReceiveType option:selected').val(),
                feeAmount: $('#txtFeeAmount').val(),
                duration: $('#txtDuration').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            }
        }
        else {
            securl = "FeeCollectionMaster/UpdateFeeCollectionMaster"
            var obj = {
                courseId: $('#ddlCourse option:selected').val(),
                sessionId: $('#ddlSession option:selected').val(),
                feeReceiveTypeId: $('#ddlFeeReceiveType option:selected').val(),
                feeAmount: $('#txtFeeAmount').val(),
                duration: $('#txtDuration').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: feeCollectionId
            }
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
                    alert('Fee Collection Saved Successfully !!');
                }
                else {
                    alert('Fee Collection Updated Successfully !!');
                }
                clearControls();
                feeCollectionList();
                $('#txtFeeCollection').focus();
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

var feeCollectionList = function () {
    $.ajax({
        url: baseURL + "FeeCollectionMaster/GetAllFeeCollection",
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
                $("#dtFeeCollectionList tbody tr").remove();
                var row = $("#dtFeeCollectionList thead tr").clone();
                $.each(response.responseValue.feeCollectionMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_Course', row).text(this.course);
                    $('.td_Session', row).text(this.session);
                    $('.td_FeeReceiveType', row).text(this.feeReceiveType);
                    $('.td_FeeAmount', row).text(this.feeAmount);
                    $('.td_Duration', row).text(this.duration);
                    $('.td_action', row).html('<a href="javascript:;" onclick="GetAllFeeCollection(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteFeeCollectionMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtFeeCollectionList tbody").append(row);
                    row = $("#dtFeeCollectionList thead tr:last").clone();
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

// GET ALL FEE COLLECTION BY ID //
var GetAllFeeCollection = function (id) {
    feeCollectionId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "FeeCollectionMaster/GetAllFeeCollection",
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
        }, complete: function () {
        },
        success: function (response) {
            if (response.status == 1) {
                var val = response.responseValue.feeCollectionMaster[0];
                $('#hdnId').val(val.id);
                $('#ddlCourse').val(val.courseId);
                $('#ddlSession').val(val.sessionId);
                $('#ddlFeeReceiveType').val(val.feeReceiveTypeId);
                $('#txtFeeAmount').val(val.feeAmount);
                $('#txtDuration').val(val.duration);
                $('#btnSave').html('Update');
            }
            else {
                alert(response.responseValue);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var DeleteFeeCollectionMaster = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "FeeCollectionMaster/DeleteFeeCollectionMaster",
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
                            feeCollectionList();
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
