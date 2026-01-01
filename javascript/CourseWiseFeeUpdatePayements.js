//var baseURL = "http://localhost:59136/API/";
var id = 0;

$(document).ready(function () {
    getAutoCompleteList();
    getSessionList();
    
    getPaymentList();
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
            $("#txtStudentCode").autocomplete({
                source: arrAvailableTags
            });
            if ($("#txtStudentCode").val() != "") {
                getSemesterList($('#txtStudentCode').val().split('-')[0]);
            }
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}




// BIND SESSION IN DROPDOWN LIST //
var getSessionList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlSession option').remove();
            $('#ddlSession').append($('<option value="">--Select Session--</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getPaymentList = function () {
    var enrollNo = null;
    var session = null;
    var chequeNo = null;
    var semseterId = null;
    if ($('#txtStudentCode').val() != "") {
        enrollNo = $('#txtStudentCode').val().split('-')[0];
    }
    if ($('#ddlSession option:selected').val() != "") {
        session = $('#ddlSession option:selected').val();
    }
    if ($('#ddlSemester option:selected').val() != "") {
        semseterId = $('#ddlSemester option:selected').val();
    }
    if ($('#txtChqueNo').val() != "") {
        chequeNo = $('#txtChqueNo').val();
    }
    var obj = {
        studentCode: enrollNo,
        sessionId: session,
        semesterId: semseterId,
        chequeNo: chequeNo,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }

    $.ajax({
        url: baseURL + "CourseWiseFeeUpdatePayments/GetAllCourseWiseFeePayments",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $("#dtPaymentList tbody tr").remove();
                var row = $("#dtPaymentList thead tr").clone();
                $.each(response.responseValue.studentFeeDetails, function (i) {
                    $('.td_checkBox', row).html('<input type="checkbox" class="inputFeild" id="updatePayment" />');
                    $('.td_id', row).text(this.id);
                    $('.td_paymentDate', row).html('<input type="date" class="inputFeild" id="txtPaymentDate" value="' + this.paymentDate + '" />');
                    $('.td_paidAmount', row).html('<input type="text" class="inputFeild" id="txtPaidAmount" value="' + this.totalPaidAmount + '" style="width: 9rem;" />');
                    $('.td_paymentMode', row).html('<select  onchange="disablePaymentMode(this)" value="' + this.paymentMode + '" class="ddlPaymentMode inputFeild"><option value="Cash">Cash</option><option value="Cheque">Cheque</option><option value="NEFT">NEFT</option><option value="RTGS">RTGS</option><option value="DD">DD</option></select>');
                    $('.td_chequeNumber', row).html('<input type="number" class="inputFeild txtChequeNo" id="txtChequeNo" value="' + this.chequeNo + '" style="width:10rem;" />');
                    $('.td_chequeName', row).html('<input type="text" class="inputFeild txtChequeName" id="txtChequeName" value="' + this.chequeName + '" style="width:10rem;" />');
                    $('.td_chequeDate', row).html('<input type="date" class="inputFeild txtChequeDate" id="txtChequeDate" value="' + this.chequeDate + '" />');
                    $('.td_bankName', row).html('<input type="text" class="inputFeild txtBankName" id="txtBankName" value="' + this.bankName + '" style="width:10rem;" />');
                    $('.td_bankBranch', row).html('<input type="text" class="inputFeild txtBankBranch" id="txtBankBranch" value="' + this.branchName + '" style="width:10rem;" />');
                    $("#dtPaymentList tbody").append(row);
                    $("#dtPaymentList tbody tr:last").find('.ddlPaymentMode').val(this.paymentMode);
                    if (this.paymentMode == 'Cash') {
                        $("#dtPaymentList tbody tr:last .txtChequeNo").attr('disabled', 'disabled');
                        $("#dtPaymentList tbody tr:last .txtChequeName").attr('disabled', 'disabled');
                        $("#dtPaymentList tbody tr:last .txtChequeDate").attr('disabled', 'disabled');
                        $("#dtPaymentList tbody tr:last .txtBankName").attr('disabled', 'disabled');
                        $("#dtPaymentList tbody tr:last .txtBankBranch").attr('disabled', 'disabled');
                    }
                    row = $("#dtPaymentList thead tr:last").clone();
                });
                $('#divPaymentInfo').show();
            }
            else {
                $("#dtPaymentList tbody tr").remove();
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var disablePaymentMode = function (e) {
    var row = $(e).closest('tr');
    if ($(e).val() == 'Cash') {
        $(".txtChequeNo", row).attr('disabled', 'disabled').val('');
        $(".txtChequeName", row).attr('disabled', 'disabled').val('');
        $(".txtChequeDate", row).attr('disabled', 'disabled').val('');
        $(".txtBankName", row).attr('disabled', 'disabled').val('');
        $(".txtBankBranch", row).attr('disabled', 'disabled').val('');
    } else {
        $(".txtChequeNo", row).removeAttr('disabled');
        $(".txtChequeName", row).removeAttr('disabled');
        $(".txtChequeDate", row).removeAttr('disabled');
        $(".txtBankName", row).removeAttr('disabled');
        $(".txtBankBranch", row).removeAttr('disabled');
    }
}

var updatePayment = function () {
    if ($("input[type=checkbox]:checked").length === 0) {
        alert('Select atleast one row !!');
        return false;
    }
    var id = "";
    var paymentDate = "";
    var paidAmount = "";
    var paymentMode = "";
    var chequeNo = "";
    var chequeName = "";
    var chequeDate = "";
    var bankName = "";
    var bankBranch = "";
    if ($('#btnUpdate').html() == 'Update') {
        $("#dtPaymentList tbody tr").each(function () {
            if ($(this).find('#updatePayment').is(":checked") == true) {
                id = id + $(this).find('.td_id').text() + ",";
                paymentDate = paymentDate + $(this).find('#txtPaymentDate').val() + ",";
                paidAmount = paidAmount + $(this).find('#txtPaidAmount').val() + ",";
                paymentMode = paymentMode + $(this).find('.ddlPaymentMode').val() + ",";
                chequeNo = chequeNo + $(this).find('#txtChequeNo').val() + ",";
                chequeName = chequeName + $(this).find('#txtChequeName').val() + ",";
                chequeDate = chequeDate + $(this).find('#txtChequeDate').val() + ",";
                bankName = bankName + $(this).find('#txtBankName').val() + ",";
                bankBranch = bankBranch + $(this).find('#txtBankBranch').val() + ",";
            }
        });
        securl = "CourseWiseFeeUpdatePayments/UpdateCourseWiseFeePayments"
        var obj = {
            strId: id,
            paymentDate: paymentDate,
            paidAmount: paidAmount,
            paymentMode: paymentMode,
            chequeNo: chequeNo,
            chequeName: chequeName,
            chequeDate: chequeDate,
            bankName: bankName,
            bankBranch: bankBranch,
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
                alert('Payment Updated Successfully !!');
                getPaymentList();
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

var clearAllControls = function () {
    clearControls();
    $('#divPaymentInfo').hide();
}


var getSemesterList = function (studentCode) {

    var obj = {
        studentCode: studentCode
    }
    $.ajax({
        url: baseURL + "GetSemesterByEnrollment/GetSemesterByEnrollment",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlSemester option').remove();
            $('#ddlSemester').append($('<option value="">--Select Semester--</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

