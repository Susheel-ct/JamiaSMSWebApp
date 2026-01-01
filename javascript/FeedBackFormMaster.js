var FBackFMasterById = 0;
$(document).ready(function () {
    getFeedBackFormList();   
});
//-- ===== For Submit and Update ===== --//
var saveFeedBForm = function () {
    var $myForm = $('#frmFeedBackFormMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var securl = '';
        if ($('#btnSave').html() == 'Save') {
            securl = "FeedbackFormMaster/InsertFeedbackFormMaster"
            var obj = {
                name: $('#txtFeedBackName').val(),
                instruction: $('#txtinstruction').val(),
                ratingBy: $('#ddlRating option:selected').val(),
                ratingType: $('#ddlRatingType option:selected').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            }
        }
        else {
            securl = "FeedbackFormMaster/UpdateFeedbackFormMaster"
            var obj = {
                name: $('#txtFeedBackName').val(),
                instruction: $('#txtinstruction').val(),
                ratingBy: $('#ddlRating option:selected').val(),
                ratingType: $('#ddlRatingType option:selected').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: FBackFMasterById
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
                        alert('Feed Back Form Saved Successfully !!');
                        getFeedBackFormList();
                    }
                    else {
                        alert('Updated Successfully !!');
                        getFeedBackFormList();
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
//-- ===== Get FeedBack Master ===== --//
var getFeedBackFormList = function () {
    $.ajax({
        url: baseURL + "FeedbackFormMaster/GetFeedbackFormMasterById",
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
                $("#dtFeedBAckFormList tbody tr").remove();
                var row = $("#dtFeedBAckFormList thead tr").clone();
                $.each(response.responseValue.feedbackFormMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_FBFN', row).text(this.name);
                    $('.td_RB', row).text(this.ratingBy);
                    $('.td_RT', row).text(this.ratingType);
                    $('.td_instruction', row).text(this.instruction);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getFBackFMasterById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteFbfm(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtFeedBAckFormList tbody").append(row);
                    row = $("#dtFeedBAckFormList thead tr:last").clone();
                });
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//-- ===== Get FeedBack Master By id===== --//
var getFBackFMasterById = function (id) {
    FBackFMasterById = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "FeedbackFormMaster/GetFeedbackFormMasterById",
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
                var val = response.responseValue.feedbackFormMaster[0];
                //$('#hdnId').val(val.id);
                $('#txtFeedBackName').val(val.name);
                $('#txtinstruction').val(val.instruction);
                $('#ddlRating').val(val.ratingBy);
                $('#ddlRatingType').val(val.ratingType);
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
//-- ===== For Delete ===== --//
var DeleteFbfm = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = {
                            id: id,
                            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                        };
                        $.ajax({
                            url: baseURL + "FeedbackFormMaster/DeleteFeedbackFormMaster",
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
                                    resolve(response);
                                    getFeedBackFormList();

                                } else {
                                    reject(response.responseValue);
                                }
                            },
                            error: function (error) {
                                reject('Error deleting item.');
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

