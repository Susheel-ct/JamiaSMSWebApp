

$(document).ready(function () {	
	GetStudentFeeById();	
       
});

// BIND ALL STUDENT INFORMATION IN TABLE ON PAGE LOAD //


var GetStudentFeeById = function () {
    //studentCode = id;
    var obj = {
        
		studentCode: JSON.parse(localStorage.getItem('userDetails')).userName,
		
    }
	//console.log(obj);
    $.ajax({
        url: baseURL + "FeeReceivedDetails/GetStudentFeeDetailsById",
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
		//console.log(response);
            if (response.status == 1) {
		//alert(response.responseValue.studentDetails[0].name);
			$('#stuName').text(response.responseValue.studentDetails[0].name);
			$('#enroll').text(response.responseValue.studentDetails[0].enrollmentNo);
			$('#session').text(response.responseValue.studentFeeStatus[0].session);
			$('#course').text(response.responseValue.studentDetails[0].course);	
			
			$('#totalFee').text(response.responseValue.studentFeeStatus[0].totalFeeAmount);
			$('#totalPaid').text(response.responseValue.studentFeeStatus[0].totalPaidAmount);
			$('#totalDiscount').text(response.responseValue.studentFeeStatus[0].totalDiscountAmount);
			$('#totalPending').text(response.responseValue.studentFeeStatus[0].totalPendingAmount);	

                $("#dtStudentAllFeeList tbody tr").remove();
                var row = $("#dtStudentAllFeeList thead tr").clone();
                $.each(response.responseValue.studentFeeStatus, function (i) {
                    $('.td_semester', row).text(this.semester);
					$('.td_feeType', row).text(this.feeType);
                    $('.td_feeAmount', row).text(this.feeAmount);
                    $('.td_paidAmount', row).text(this.paidAmount);
                    $('.td_discountInAmount', row).text(this.discountInAmount);
                    $('.td_pendingAmount', row).text(this.pendingAmount);   
					$('.td_dueDate', row).text(this.dueDate);
                    $("#dtStudentAllFeeList tbody").append(row);
                    row = $("#dtStudentAllFeeList thead tr:last").clone();
                });
                $('#modalStudentInfo').modal('show');
            }
            else {
                if (response.responseValue != null) {
                    alert(response.responseValue);
                }
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}// JavaScript source code
