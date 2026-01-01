
var studentFeeMasterId = 0;

$(document).ready(function () {
    getSessionList();
    getAutoCompleteList();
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

var getStudentDetails = function () {
    var $myForm = $('#frmReceiveInstallmentFee');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            enrollmentNo: $('#txtEnrollmentNo').val().split('-')[2],
            sessionId: $('#ddlSession option:selected').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        $.ajax({
            url: baseURL + "ReceiveInstallmentFee/GetStudentDetails",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                if (response.status == 1) {
                    var val = response.responseValue.studentFeeMaster[0];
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
                    var row = $("#dtInstallmentList thead tr").clone();
                    $.each(response.responseValue.studentFeeDetails, function (i) {
                        studentFeeMasterId = this.studentFeeMasterId
                        $('.td_Check', row).html('<input type="checkbox" id="chkInstallment" onclick="getTotalAmount(' + this.installmentNo + ')" ' + this.visibility + '="true"/>');
                        $('.td_InstallmentNo', row).text(this.installmentNo);
                        $('.td_DueDate', row).text(this.dueDate);
                        $('.td_FeeAmount', row).text(this.feeAmount);
                        $('.td_PenaltyAmount', row).text(this.penaltyAmount);
                        $('.td_ReceiptNo', row).text(this.receiptNo);
                        $('.td_PaymentMode', row).text(this.paymentMode);
                        $('.td_PaymentDate', row).text(this.paymentDate);
                        $('.td_PaidAmount', row).text(this.paidAmount);
                        $('.td_PaymentType', row).text(this.paymentType);
                        $("#dtInstallmentList tbody").append(row);
                        row = $("#dtInstallmentList thead tr:last").clone();
                    });
                }
                else {
                    alert(response.message);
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
}


var getTotalAmount = function () {
    var isChecked = 0;
    var balance = 0;
    $("#dtInstallmentList tbody tr").each(function () {
        if ($(this).find('#chkInstallment').is(":checked") == true) {
            isChecked = 1;
            balance = parseFloat(balance) + parseFloat($(this).find('.td_FeeAmount').html());
        }        
    });
    if (isChecked == 0) {
        $('#txtTotalAmount').val("0");
        $('#txtTotalPaidAmount').val("0");
    }
    $('#txtTotalAmount').val(parseFloat(balance.toFixed(2)));
    $('#txtTotalPaidAmount').val(parseFloat(balance.toFixed(2)));
}



//var getTotalAmount = function (installmentNo) {
//    var isChecked = 0;
//    var balance = 0;
//    var obj = {
//        FeeMasterId: studentFeeMasterId,
//        installmentNo: installmentNo
//    }
//    $.ajax({
//        url: baseURL + "ReceiveInstallmentFee/GetTotalBalanceAmount",
//        method: "POST",
//        data: JSON.stringify(obj),
//        contentType: "application/json; charset=utf-8",
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//        },
//        success: function (response) {
//            if (response.status == 1) {
//                var val = response.responseValue.studentFeeDetails[0];
//                $('#txtTotalAmount').val(parseFloat(val.balanceAmount.toFixed(2)));
//                $('#txtTotalPaidAmount').val(parseFloat(val.balanceAmount.toFixed(2)));
//                $("#dtInstallmentList tbody tr").each(function () {
//                    if ($(this).find('#chkInstallment').is(":checked") == true) {
//                        isChecked = 1;
//                        balance = parseFloat(balance.toFixed(2)) + parseFloat(val.balanceAmount.toFixed(2));
//                    }
//                });
//                if (isChecked == 0) {
//                    $('#txtTotalAmount').val("0");
//                    $('#txtTotalPaidAmount').val("0");
//                }
//                $('#txtTotalAmount').val(parseFloat(balance.toFixed(2)));
//                $('#txtTotalPaidAmount').val(parseFloat(balance.toFixed(2)));
//            }
//            else {
//                alert(response.message);
//            }
//        }, error: function (error) {
//            alert(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });
//}

var getTotalPaidAmount = function () {
    $('#txtTotalPaidAmount').val(parseFloat("0" + $('#txtTotalAmount').val()) + parseFloat("0" + $('#txtPenaltyAmount').val()));
}

var submitInstallment = function () {
    if ($("input[type=checkbox]:checked").length === 0) {
        alert('Select atleast one row !!');
        return false;
    }
    if ($('#txtPaymentDate').val() == '') {
        alert('Select Payment Date');
        return;
    }
    if ($('#txtTotalPaidAmount').val() == '' || $('#txtTotalPaidAmount').val() <= '0') {
        alert("Enter Paid Amount !!")
        return;
    }
    if ((parseFloat($('#txtTotalPaidAmount').val())) < (parseFloat($('#txtTotalAmount').val()) + parseFloat($('#txtPenaltyAmount').val()))) {
        alert("Total paid amount could not less than total amount!!")
        return;
    }
    var securl = '';
    if ($('#btnSubmit').html() == 'Submit') {
        securl = "ReceiveInstallmentFee/InsertInstallmentFee"
        var obj = {
            sessionId: $('#ddlSession').val(),
            enrollmentNo: $('#txtEnrollmentNo').val().split('-')[2],
            FeeMasterId: studentFeeMasterId,
            paymentDate: $('#txtPaymentDate').val(),
            penaltyAmount: $('#txtPenaltyAmount').val(),
            paidAmount: $('#txtTotalPaidAmount').val(),
            paymentMode: $('#ddlPaymentMode option:selected').text(),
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
                alert('Installment Received Successfully !!');
                $('#txtEnrollmentNo').focus();
                getStudentDetails();
                $('#txtTotalAmount').val("0");
                $('#txtPenaltyAmount').val("0");
                $('#txtTotalPaidAmount').val("0");
                $('#txtPaymentDate').val("");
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

var showHideDiv = function () {
    if ($("#ddlPaymentMode").val() == 0) {
        $('#divPaymentMode').hide();
    }
    else if ($("#ddlPaymentMode").val() == 1) {
        $('#divPaymentMode').show();
        $('#chequeNo').html("Cheque No");
        $('#chequeName').html("Cheque Name");
        $('#chequeDate').html("Cheque Date");
    }
    else if ($("#ddlPaymentMode").val() == 2) {
        $('#chequeNo').html("NEFT Reference No.");
        $('#chequeName').html("Account No.");
        $('#chequeDate').html("NEFT Date");
    }
    else if ($("#ddlPaymentMode").val() == 3) {
        $('#divPaymentMode').show();
        $('#chequeNo').html("RTGS Reference No.");
        $('#chequeName').html("Account No.");
        $('#chequeDate').html("RTGS Date");
    }
}
