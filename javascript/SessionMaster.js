var sessionId = 0;
$(document).ready(function () {
    sessionList();
    $('#txtFromDate').focus();
});
/*...... Save and Update ......*/
var saveSessionMaster = function () {
    var securl = '';
    var $myForm = $('#frmSessionMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        if ($('#btnSave').html() == 'Save') {
            securl = "SessionMaster/InsertSessionMaster"
            var obj = {
                From: $('#txtFromDate').val(),
                to: $('#txtToDate').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            }
        }
        else {
            securl = "SessionMaster/UpdateSessionMaster"
            var obj = {
                From: $('#txtFromDate').val(),
                to: $('#txtToDate').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: sessionId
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
                    alert('Session Saved Successfully !!');
                }
                else {
                    alert('Session Updated Successfully !!');
                }
                clearControls();
                sessionList();
                $('#txtFromDate').focus();
            }
            else {
                alert(response.message);
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON); 
        }, failure: function (data) {
            console.log('Session has been expired !!');
            console.log(data);
        }
    });
}
/*...... Session List ......*/
var sessionList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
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
                $("#dtSessionList tbody tr").remove();
                var row = $("#dtSessionList thead tr").clone();
                $.each(response.responseValue.sessionMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_from', row).text(this.fromDate);
                    $('.td_to', row).text(this.toDate);
                    $('.td_Session', row).text(this.session);
                    $('.td_action', row).html('<a href="javascript:;" onclick="GetSessionById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteSessionMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtSessionList tbody").append(row);
                    row = $("#dtSessionList thead tr:last").clone();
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
/*...... Get Session By Id  ......*/
var GetSessionById = function (id) {
    sessionId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "SessionMaster/GetSessionById",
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
               
                var val = response.responseValue.sessionMaster[0];
                $('#hdnId').val(val.id);
                $('#txtFromDate').val(val.fromDate);
                $('#txtToDate').val(val.toDate);
                $('#btnSave').html('Update');
                console.log(val)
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
/*...... Delete Session Master ......*/
var DeleteSessionMaster = function (id) {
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
                            url: baseURL + "SessionMaster/DeleteSessionMaster",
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
                                    sessionList();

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
