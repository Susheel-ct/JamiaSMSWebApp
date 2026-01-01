

$(document).ready(function () {    
    getFeeReceiptDtails();
});

var getFeeReceiptDtails = function () {  
    var obj = {
        receiptNo: localStorage.getItem('receiptNumber')
    }
    $.ajax({
        url: baseURL + "FeeReceivedDetails/PrintFeeReceipt",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {    
            console.log(response);
            if (response.status == 1) {
		
                //$(".wrapper").remove();
                //var row = $(".wrapper").clone();
                //$.each(response.responseValue.studentFeeMaster, function (i) {
                    var val = response.responseValue.studentFeeMaster[0];
						
                    $('#lblCollegeName').text(val.collegeName);
                    $('#lblCollegeAddress').text(val.collegeAddress);
                    $('#lblFax').text(val.faxNo);
                    $('#lblPhone').text(val.phone);
                    $('#lblTodayDate').text(val.todayDate);
                    $('#lblSessionName').text(val.sessionName);
                    $('#lblCourse').text(val.courseName);
                    $('#lblReceiptNo').text(val.receiptNo1);
                    $('#lblEnrollment').text(val.enrollmentNo);
                    $('#lblName').text(val.studentName);
                    $('#lblCareoff').text(val.fatherName);
                    $('#lblStudentAddress').text(val.studentAddress);
                    $('#lblTotalFeeAmount').text(val.totalFeeAmount);
                    $('#lblTotalPaidAmount').text(val.totalPaidAmount);
					$('#lblPaymentDate').text(val.paymentDate);
                    $('#lblTotalDiscount').text(val.totalDiscount);
                    $('#lblPaidAmount').text(val.paidAmount);
                    $('#lblPenalty').text(val.penaltyAmount);
                    $('#lblTotalBalAmount').text(val.totalBalanceAmount);

                    $('#lblPaidAmountWord').text(val.paidAmountInWord);
                    $('#lblCashAmountWord').text(val.paidAmountInWord);

                    $('#lblPaymentMode').text(val.paymentMode);
                    $('#lblCashMode').text(val.paymentMode);
                    $('#lblChequeNo').text(val.chequeNo);
                    $('#lblChequeName').text(val.chequeName);
                    $('#lblChequeDate').text(val.chequeDate);
                    $('#lblBankBranch').text(val.bankBranch);
                    $('#lblBankName').text(val.bankName);

                //    $(".wrapper").append(row);
                //    row = $(".wrapper").clone();
                //});
            }
            if (val.totalDiscount == 0) {
                $('#trDiscount').hide();
            }
            if (val.penaltyAmount == 0) {
                $('#trPenalty').hide();
            }
            if (val.paymentMode == 'Cash') {
                $('#cheque').hide();
            }
            if (val.paymentMode == 'Cheque') {
                $('#cash').hide();
            }
        }
    });
}

