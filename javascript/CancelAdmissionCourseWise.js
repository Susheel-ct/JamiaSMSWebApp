
var studentFeeMasterId = 0;

$(document).ready(function () {
   getAutoCompleteList();
});


var getAutoCompleteList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    var arrAvailableTags = [];
    $.ajax({
        url: baseURL + "StudentMaster/GetAllStudent",
        method: "POST",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(obj),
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
            $("#txtEnrollmentNo").autocomplete({
                source: arrAvailableTags
            });
            if ($("#txtEnrollmentNo").val() != "") {
            }
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getStudentDetails = function () {
    var $myForm = $('#frmReceiveInstallmentFee');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            enrollmentNo: $('#txtEnrollmentNo').val().split('-')[2],
        }
        $.ajax({
            url: baseURL + "ReceiveCourseWiseFee/GetCourseWiseFee",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                if (response.status == 1) {
                    var val = response.responseValue.courseWiseFeeMaster[0];
                    $('#txtStudentName').val(val.name);
                    $('#txtStudentCode').val(val.studentCode);
                    $('#txtEnrollmentNumber').val(val.enrollmentNo);
                    $('#txtCourse').val(val.course);
                    $('#txtTotalFeeAmount').val(val.totalFeeAmount);
                    $('#txtDiscount').val(val.totalDiscount);
                    $('#txtPaidAmount').val(val.totalPaidAmount);
                    $('#txtBalanceAmount').val(val.totalBalanceAmount);
                    $('#studentInfo').show();
                    $("#dtInstallmentList tbody tr").remove();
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


var btnCancelAdmission = function () {
    if ($('#txtCancelReason').val() == '') {
        alert('Please Enter Admission Cancellation Reason');
        $('#txtCancelReason').focus();
        return false;
    }
    var obj = {
        enrollmentNo: $('#txtEnrollmentNo').val().split('-')[2],
        cancelReason: $('#txtCancelReason').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CancelAdmissionCourseWise/CancelStudentAdmission",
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
                alert('Admission Cancelled Successfully !!');
                $('#studentInfo').hide();
                clearControls();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var clearAllControls = function () {
    clearControls();
    $('#studentInfo').hide();
}
