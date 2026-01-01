

$(document).ready(function () {
    $('#txtStudentCode').focus();
    getAutoCompleteList();
    //checkUnCheckAll();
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
            }

        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getStudentFeeReport = function () {
    var $myForm = $('#frmStudentFeeReceiptReport');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        $("#dtStudentFeeReport tbody tr").remove();
        var obj = {
            studentCode: $('#txtStudentCode').val().split('-')[0]
            //sessionId: $('#ddlSession option:selected').val()
            //semesterId: $('#ddlSemester option:selected').val()
        }
        $.ajax({
            url: baseURL + "FeeReceivedDetails/GetFeeDetails",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                if (response.status == 1) {
                    var row = $("#dtStudentFeeReport thead tr").clone();
                    $.each(response.responseValue.studentFeeDetails, function (i) {
                        //$('.td_SelctAll', row).html('<input type="checkbox" id="CheckPrint" >');
                        $('.td_FeeAmount', row).text(this.totalPaybleAmount);
                        //$('.td_PenaltyAmount', row).text(this.penaltyAmount);
                        $('.td_ReceiptNo', row).text(this.receiptNo);
                        $('.td_PaymentMode', row).text(this.installment);
                        $('.td_PaymentDate', row).text(this.paymentDate);
                        $('.td_PaidAmount', row).text(this.totalPaidAmount);
                        $('.td_Semester', row).text(this.semester);
                        $('.td_PrintReceipt', row).html('<a href="javascript:" value="' + this.receiptNo + '" id="btn" onclick="PrintFeeReceipt(this)"><img src="../images/print.png"/></a>');
                        $("#dtStudentFeeReport tbody").append(row);
                        row = $("#dtStudentFeeReport thead tr:last").clone();
                        $('#studentFeeReport').show();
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
}


var clearAllControls = function () {
    clearControls();
    $('#studentFeeReport').hide();
    $('#PrintAll').hide();
}

var PrintFeeReceipt = function (button) {
    localStorage.setItem("receiptNumber", (button.getAttribute('value')));
    window.open('../pages/FeeReceiptReport.html', '_blank');
}

var checkUnCheckAll = function () {
    $("#checkAll").change(function () {
        $("input:checkbox").prop('checked', $(this).prop("checked"));
    });
    if ($('#checkAll').is(":checked") == true) {
        $('#PrintAll').show();
    }
    else {
        $('#PrintAll').hide();
    }
}


var PrintAllReceipt = function () {
    var receiptNo = "";
    $("#dtStudentFeeReport tbody tr").each(function () {
        if ($(this).find('#CheckPrint').is(":checked") == true) {
            receiptNo = receiptNo + $(this).find('.td_ReceiptNo').text() + ",";
        }
    });
    localStorage.setItem("receiptNumber", (receiptNo));
    window.open('../pages/FeeReceiptReport.html', '_blank');
   
}

