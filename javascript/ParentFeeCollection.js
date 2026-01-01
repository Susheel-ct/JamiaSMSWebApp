

$(document).ready(function () {
	
	
	getSessionList();
	getCourseList();
       
});

// BIND ALL STUDENT INFORMATION IN TABLE ON PAGE LOAD //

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
            $('#ddlSession').append($('<option value="">-- Session--</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
		
				
        }, complete: function () {
		
        },
		error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getCourseList = function () {
	var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
		data : obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">-- Course--</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
			
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getSemList = function (semId) {
    var semObj = {
        courseId: $('#ddlCourse option:selected').val()
    }
	//alert($('#ddlCourse option:selected').val());
    $.ajax({
        url: baseURL + "SemesterMaster/GetSemesterById",
        method: "POST",
        data: JSON.stringify(semObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data,headers) {
            $('#ddlSemester option').remove();
            $('#ddlSemester').append($('<option value="">--Please Select--</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });

			
			if (semId) {
                //alert("dfgh");
                    $('#ddlSemester').val(semId);
               
            }
        }, complete: function () {
            
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}


var getCollectionFeeList = function () {
//alert();
    var dataObj = {
		dateFrom:  $('#fromDate').val(),
		dateTo:  $('#toDate').val(),
		paymentMode:  $('#paymentMode option:selected').val()||null,	
		sessionId: $('#ddlSession option:selected').val()||null,
		courseId: $('#ddlCourse option:selected').val()||null,
		semesterId: $('#ddlSemester option:selected').val()||null,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
	console.log(dataObj);
    $.ajax({
        url: baseURL + "FeeReceivedDetails/GetFeeCollectionReport",
        method: "POST",
        data: JSON.stringify(dataObj),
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
		console.log(response);
            if (response.status == 1) {
				
				$('#totalAmount').show();
				$('#totalReceived').html(response.responseValue.feeCollectionReport[0].totalReceivedAmount);

                $("#dtStudentFeeList tbody tr").remove();
                var row = $("#dtStudentFeeList thead tr").clone();
                $.each(response.responseValue.feeCollectionReport, function (i) {
				
                     $('.td_srno', row).text(i + 1); 	
					 $('.td_session', row).text(this.session);
					 $('.td_course', row).text(this.course);
					 $('.td_semester', row).text(this.semester);
					 $('.td_name', row).text(this.studentName);
					 $('.td_studentCode', row).text(this.studentCode); 
					 $('.td_paymentMode', row).text(this.paymentMode);
					 $('.td_paymentDate', row).text(this.paymentDate);
					 $('.td_enroll', row).text(this.enrollmentNo);
                     $('.td_fee', row).text(this.totalPaidAmount).css("background-color","#a2ffe0");
					 $('.td_receiptNo', row).html('<a href="javascript:" value="' + this.receiptNo + '" id="btn" onclick="PrintFeeReceipt(this)">' + this.receiptNo + '</a>');
					 
                   
                    $("#dtStudentFeeList tbody").append(row);
                    row = $("#dtStudentFeeList thead tr:last").clone();
                });
            }
            else {
                $("#dtStudentFeeList tbody tr").remove();
            }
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