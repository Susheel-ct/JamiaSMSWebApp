
var studentMasterId = 0;

$(document).ready(function () {
    getSessionList();
    getAutoCompleteList();
    //getCancelAdmissionList();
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

var getCancelAdmissionList = function () {
    var enroll = $('#txtEnrollmentNo').val().split('-')[2];
    var session = $('#ddlSession option:selected').val();
    if ($('#txtEnrollmentNo').val() == '') {
        enroll = null;
    }
    if ($('#ddlSession option:selected').val() == '') {
        session = null;
    }
    var obj = {
        enrollmentNo: enroll,
        sessionId: session
    }
    $.ajax({
        url: baseURL + "CancelAdmission/GetCancelledAdmissionList",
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
                $("#dtCancelAdmissionList tbody tr").remove();
                var row = $("#dtCancelAdmissionList thead tr").clone();
                $.each(response.responseValue.studentFeeMasterCancelled, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_name', row).text(this.studentName);
                    $('.td_studentCode', row).text(this.studentCode);
                    $('.td_enrollmentNo', row).text(this.enrollmentNo);
                    $('.td_session', row).text(this.session);
                    $('.td_receiveType', row).text(this.receiveType);
                    $('.td_cancelDate', row).text(this.cancelledDate);
                    $('.td_cancelReason', row).text(this.cancelReason);
                    $('.td_admissionDate', row).text(this.admissionDate);
                    $('.td_totalFee', row).text(this.totalFeeAmount);
                    $('.td_discount', row).text(this.discount);
                    $('.td_paidAmount', row).text(this.totalPaidAmount);
                    $('.td_balanceAmount', row).text(this.balanceAmount);
                    $('.td_action', row).html('<a href="javascript:;" style="visibility:' + this.visibility+'" onclick="showRefundPayment(' + this.studentFeeMasterId + ')" ><img src="../images/opened-eye.png" title="Refund Payment"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="ShowRefundPaymentList(' + this.studentFeeMasterId + ')"><img src="../images/opened-eye.png" title="Show Refund Payment History"></a>');
                    $("#dtCancelAdmissionList tbody").append(row);
                    row = $("#dtCancelAdmissionList thead tr:last").clone();
                });
            }
            //else {
            //    alert(response.responseValue);
            //}
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var showRefundPayment = function (studentFeeMasterId) {
    studentMasterId = studentFeeMasterId;
    $('#modalRefundPayment').modal('show');
}

var refundPayment = function () {
    if ($('#txtPaidAmount').val() == '') {
        alert('Enter Paid Amount');
        $('#txtPaidAmount').focus();
        return;
    }
    if ($('#txtPaymentDate').val() == '') {
        alert('Enter Payment Date');
        $('#txtPaymentDate').focus();
        return;
    }
    var securl = '';
    if ($('#btnSubmit').html() == 'Submit') {
        securl = "CancelAdmissionReport/RefundCancelledAdmissionPayment"
        var obj = {
            studentFeeMasterId: studentMasterId,
            paidAmount: $('#txtPaidAmount').val(),
            paymentDate: $('#txtPaymentDate').val(),
            paymentMode: $('#ddlPaymentMode option:selected').val(),
            chequeNo: $('#txtChequeNo').val(),
            chequeDate: $('#txtChequeDate').val(),
            chequeName: $('#txtChequeName').val(),
            bankName: $('#txtBankName').val(),
            bankBranch: $('#txtBranchName').val(),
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
                alert('Payment Refund Successfully !!');
                $('#divPaymentMode').modal('hide');
                clearControls();
                getCancelAdmissionList();
                $('#divPaymentMode').hide();
            }
        }, complete: function () {
        }, error: function (error) {                                                                                                                                                                                                                                           
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var showHideDiv = function () {
    if ($("#ddlPaymentMode").val() == 'Cash') {
        $('#divPaymentMode').hide();
    }
    else if ($("#ddlPaymentMode").val() == 'Cheque') {
        $('#divPaymentMode').show();
        $('#chequeNo').html("Cheque No");
        $('#chequeName').html("Cheque Name");
        $('#chequeDate').html("Cheque Date");
    }
    else if ($("#ddlPaymentMode").val() == 'NEFT') {
        $('#chequeNo').html("NEFT Reference No.");
        $('#chequeName').html("Account No.");
        $('#chequeDate').html("NEFT Date");
    }
    else if ($("#ddlPaymentMode").val() == 'RTGS') {
        $('#divPaymentMode').show();
        $('#chequeNo').html("RTGS Reference No.");
        $('#chequeName').html("Account No.");
        $('#chequeDate').html("RTGS Date");
    }
}

var ShowRefundPaymentList = function (studentFeeMasterId) {   
    $('#modalRefundHistory').modal('show');
    var obj = {
        studentFeeMasterId:studentFeeMasterId
    }
    $.ajax({
        url: baseURL + "CancelAdmissionReport/ShowRefundPaymentList",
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
                $("#dtRefundHistory tbody tr").remove();
                var row = $("#dtRefundHistory thead tr").clone();
                $.each(response.responseValue.refundPayment, function (i) {
                    $('.td_paidAmount', row).text(this.paidAmount);
                    $('.td_paymentDate', row).text(this.paymentDate);
                    $('.td_paymentMode', row).text(this.paymentMode);
                    $('.td_chequeNo', row).text(this.chequeNo);
                    $('.td_chequeDate', row).text(this.chequeDate);
                    $('.td_chequeName', row).text(this.chequeName);
                    $('.td_bankName', row).text(this.bankName);
                    $('.td_bankBranch', row).text(this.bankBranch);
                    $("#dtRefundHistory tbody").append(row);
                    row = $("#dtRefundHistory thead tr:last").clone();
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


