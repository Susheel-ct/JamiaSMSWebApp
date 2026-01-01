$(document).ready(function () {
    getFeeReceiptDtails();
});

var getFeeReceiptDtails = function () {
    var obj = {
        receiptNo: localStorage.getItem('id')
    }
    $.ajax({
        url: baseURL + "supplementryExamFee/GetSupplementryFeeReceipt",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            console.log(response);
            if (response.status == 1) {

                var val = response.responseValue.studentDetail[0];
              
                $('#lblCollegeName').text(val.collegeName);
                  $('#lblCollegeAddress').text(val.collegeAddress);
                $('#lblFax').text(val.faxNo);
                $('#lblPhone').text(val.phone);
                $('#lblTodayDate').text(val.todayDate);
                $('#lblSessionName').text(val.sessionName);
                $('#lblCourse').text(val.courseName);
                $('#lblSemesterName').text(val.semester);
                $('#lblReceiptNo').text(val.id);
                $('#lblEnrollment').text(val.enrollmentNo);
                $('#lblName').text(val.studentName);
                $('#lblCareoff').text(val.fatherName);
                $('#lblStudentAddress').text(val.studentAddress);
               /* $('#lblTotalFeeAmount').text(val.totalFee);*/
                $('#lblTotalPaidAmount').text(val.receiveFee);
                $('#lblPaymentDate').text(val.receiveDate);
              /*  $('#lblTotalDiscount').text(val.totalDiscount);*/
                $('#lblnoOfSubject').text(val.noOfSubject);
               // $('#lblPenalty').text(val.penaltyAmount);
               // $('#lblTotalBalAmount').text(val.totalBalanceAmount);

                //$('#lblPaidAmountWord').text(val.paidAmountInWord);
                //$('#lblCashAmountWord').text(val.paidAmountInWord);

                //$('#lblPaymentMode').text(val.paymentMode);
                $('#lblCashMode').text(val.paymentMode);
                //$('#lblChequeNo').text(val.chequeNo);
                //$('#lblChequeName').text(val.chequeName);
                //$('#lblChequeDate').text(val.chequeDate);
                //$('#lblBankBranch').text(val.bankBranch);
                //$('#lblBankName').text(val.bankName);

                //    $(".wrapper").append(row);
                //    row = $(".wrapper").clone();
                //});
                window.print();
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