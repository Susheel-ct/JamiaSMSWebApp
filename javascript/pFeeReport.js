

$(document).ready(function () {   
   
    getStudentFeeReport();
});


var getStudentFeeReport = function () {   

   var obj = {
        studentId: JSON.parse(localStorage.getItem('userDetails')).userId,
		userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
	       
     $.ajax({
            url: baseURL + "FeeReceivedDetails/GetFeeDetailsReportByStudent",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
			//console.log(response);
                if (response.status == 1) {

				$('#stuName').text(response.responseValue.feeReport[0].studentName);
				$('#enroll').text(response.responseValue.feeReport[0].enrollmentNo);
				$('#course').text(response.responseValue.feeReport[0].course);
				$('#session').text(response.responseValue.feeReport[0].session);

                    var row = $("#dtStudentFeeReport thead tr").clone();
                    $.each(response.responseValue.feeReport, function (i) {
						
						
                        $('.td_semester', row).text(this.semester);
                        //$('.td_FeeAmount', row).text(this.totalPaybleAmount);						
                        //$('.td_PenaltyAmount', row).text(this.penaltyAmount);
                        $('.td_ReceiptNo', row).text(this.receiptNo);
                        $('.td_PaymentMode', row).text(this.paymentMode);
                        $('.td_PaymentDate', row).text(this.paymentDate);
                        $('.td_PaidAmount', row).text(this.totalPaidAmount);
                       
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


var PrintFeeReceipt = function (button) {
    localStorage.setItem("receiptNumber", (button.getAttribute('value')));
    window.open('../pages/FeeReceiptReport.html', '_blank');
}





