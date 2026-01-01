
var studentId = 0;
var courseId = 0;

$(document).ready(function () {
    getAutoCompleteList();
    getSessionList();
    getFeeReceiveType();
    getAllFeeList();
    getFeeTypeList();
    $('#lblTotalFeeAmount').html(JSON.parse(localStorage.getItem('userDetails')).currency);
});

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
            $("#txtStudentCodeName").autocomplete({
                source: arrAvailableTags
            });
            if ($("#txtStudentCodeName").val() != "") {
            }
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getStudentDetails = function () {
    var $myForm = $('#frmFeeReceive');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            studentCode: $('#txtStudentCodeName').val().split('-')[0]
        }
    }
    $.ajax({
        url: baseURL + "StudentFeeReceive/GetStudentDetailsByEnrollNo",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                var val = response.responseValue.studentMaster[0];
                studentId = val.studentId;
                courseId = val.courseId;
                $('#txtName').val(val.name);
                $('#txtStudentCode').val(val.studentCode);
                $('#txtCourse').val(val.course);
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

var getTotalFeeAmount = function () {
    if ($('#ddlFeeReceiveType option:selected').text() == 'Fee Type Wise') {
        $('#divFeeType').show();
    }
    else {
        $('#divFeeType').hide();
        $('#txtPaidAmount').val(0);
        $('#ddlFeeType').val(0);
    }
    var obj = {
        receiveTypeId: $('#ddlFeeReceiveType option:selected').val(),
        sessionId: $('#ddlSession option:selected').val(),
        courseId: courseId
    }
    $.ajax({
        url: baseURL + "StudentFeeReceive/getTotalFeeAmount",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                var val = response.responseValue.feeCollectionMaster[0];               
                    $('#txtTotalFeeAmount').val(val.feeAmount);
            }
            else {
                $('#txtTotalFeeAmount').val(0);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getPaidAmount = function () {
    var obj = {
        feeTypeId: $('#ddlFeeType option:selected').val(),
        sessionId: $('#ddlSession option:selected').val(),
        courseId: courseId
    }
    $.ajax({
        url: baseURL + "StudentFeeReceive/GetFeeTypeAmount",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                var val = response.responseValue.feeMaster[0];
                $('#txtPaidAmount').val(val.feeAmount);
                $('#txtPaidAmount').attr('disabled', 'disabled');
                getBalanceAmount();
            }
            else {
                $('#txtPaidAmount').val(0);
                $('#txtPaidAmount').removeAttr('disabled');
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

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

var getFeeTypeList = function () {
    $.ajax({
        url: baseURL + "FeeTypeMaster/GetAllFeeType",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlFeeType option').remove();
            $('#ddlFeeType').append($('<option value="">--Select Fee Type--</option>'));
            $.each(data.responseValue.feeTypeMaster, function () {
                $('#ddlFeeType').append($('<option value="' + this.id + '">' + this.feeType + '</option>'));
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
        url: baseURL + "FeeReceiveTypeMaster/GetAllFeeReceiveType",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlFeeReceiveType option').remove();
            $('#ddlFeeReceiveType').append($('<option value="">--Fee Receive Type--</option>'));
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
        $('#divPaymentMode').show();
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

var submitFee = function () {
    var feeTypeId = 0;
    if ($('#ddlFeeReceiveType').val() == '') {
        alert("Select Fee Receive Type !!")
        return;
    }
    if ($('#ddlSession').val() == '') {
        alert("Select Session !!")
        return;
    }
    if ($('#txtPaidAmount').val() == '' || $('#txtPaidAmount').val() == '0') {
        alert("Enter Paid Amount !!")
        return;
    }
    if ($('#ddlPaymentMode').val() == '') {
        alert("Select Payment Mode !!")
        return;
    }
    if ($('#txtPaymentDate').val() == '') {
        alert("Select Payment Date !!")
        return;
    }
    if ($('#ddlFeeReceiveType option:selected').text() == 'Fee Type Wise') {
        if ($('#ddlFeeType').val() == '') {
            alert("Select Fee Type Head !!")
            return;
        }
        else {
            feeTypeId = $('#ddlFeeType').val()
        }
    }
   
    var securl = '';
    if ($('#btnReceiveFee').html() == 'Submit') {
        securl = "StudentFeeReceive/insertStudentFeeDetail"
        var obj = {
            studentId: studentId,
            sessionId: $('#ddlSession option:selected').val(),
            totalFeeAmount: $('#txtTotalFeeAmount').val(),
            discount: $('#txtDiscount').val(),
            paidAmount: $('#txtPaidAmount').val(),
            receiveTypeId: $('#ddlFeeReceiveType option:selected').val(),
            paymentDate: $('#txtPaymentDate').val(),
            paymentMode: $('#ddlPaymentMode option:selected').text(),
            chequeNo: $('#txtChequeNo').val(),
            chequeDate: $('#txtChequeDate').val(),
            chequeName: $('#txtChequeName').val(),
            bankName: $('#txtBankName').val(),
            bankBranch: $('#txtBranchName').val(),
            feeTypeId : feeTypeId,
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
                alert('Fee Submitted Successfully !!');
                $('#divPaymentMode').hide();
                $('#divInfo').hide();
                getAllFeeList();
                $('#divFeeType').hide();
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

var getBalanceAmount = function () {
    $('#txtBalanceAmount').val(parseFloat("0" + $('#txtTotalFeeAmount').val()) - parseFloat("0" + $('#txtDiscount').val()) - parseFloat("0" + $('#txtPaidAmount').val()));
}

var getAllFeeList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "StudentFeeReceive/GetAllFeeList",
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
                $("#dtFeeReceiveList tbody tr").remove();
                var row = $("#dtFeeReceiveList thead tr").clone();
                $.each(response.responseValue.studentFeeMaster, function (i) {
                    $('.td_Sno', row).text(i + 1);
                    $('.td_Name', row).text(this.studentName);
                    $('.td_EnrollmentNo', row).text(this.enrollmentNo);
                    $('.td_Code', row).text(this.studentCode);
                    $('.td_Session', row).text(this.session);
                    $('.td_PaymentDate', row).text(this.paymentDate);
                    $('.td_ReceiveType', row).text(this.receiveType);
                    $('.td_TotalAmount', row).text(this.totalFeeAmount);
                    $('.td_Discount', row).text(this.discount);
                    $('.td_Ledger', row).html('<a href="javascript:;" onclick="GetStudentAllFee(' + this.sessionId + ',' + this.studentId + ')" ><img src="../images/opened-eye.png" title="Show Stdent All Fee Details"></a>');
                    $("#dtFeeReceiveList tbody").append(row);
                    row = $("#dtFeeReceiveList thead tr:last").clone();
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

var GetStudentAllFee = function (sessionId, studentId) {
    var obj = {
        sessionId: sessionId,
        studentId: studentId,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "StudentFeeReceive/GetStudentFeeList",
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
                $("#dtStudentFeeList tbody tr").remove();
                var row = $("#dtStudentFeeList thead tr").clone();
                $.each(response.responseValue.studentFeeDetails, function (i) {
                    $('.td_InstallmentNo', row).text(this.installmentNo);
                    $('.td_DueDate', row).text(this.dueDate);
                    $('.td_PaymentDate', row).text(this.paymentDate);
                    $('.td_FeeAmount', row).text(this.feeAmount);
                    $('.td_PenaltyAmount', row).text(this.penaltyAmount);
                    $('.td_Discount', row).text(this.discount);
                    $('.td_PaidAmount', row).text(this.paidAmount);
                    $('.td_ReceiptNo', row).text(this.receiptNo);
                    $('.td_PaymentMode', row).text(this.paymentMode);
                    //$('.td_PaymentStatus', row).text(this.paymentStatus);
                    $("#dtStudentFeeList tbody").append(row);
                    row = $("#dtStudentFeeList thead tr:last").clone();
                });
                $('#modalStuentFeeList').modal('show');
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

var clearAllControls = function () {
    clearControls();
    $('#divInfo').hide();
}

