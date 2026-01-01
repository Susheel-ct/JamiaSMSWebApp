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
            $('#ddlSession').append($('<option value="">Session*</option>'));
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
            $('#ddlCourse').append($('<option value="">Course*</option>'));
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
            $('#ddlSemester').append($('<option value="">Semester*</option>'));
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
var getAllStudentFeeList = function () {

    var dataObj = {
		sessionId: $('#ddlSession option:selected').val(),
		courseId: $('#ddlCourse option:selected').val(),
		semesterId: $('#ddlSemester option:selected').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
	//console.log(dataObj);
    $.ajax({
        url: baseURL + "FeeReceivedDetails/GetStudentFeeStatus",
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
            if (response.status == 1) {
                $("#dtStudentFeeList tbody tr").remove();
                var row = $("#dtStudentFeeList thead tr").clone();
                $.each(response.responseValue.studentFeeStatus, function (i) {

				if (this.feePaymentStatus=="Pending"){
					var color="red";
				}
				if (this.feePaymentStatus=="No Dues"){
					var color="green";
				}
				
                     $('.td_srno', row).text(i + 1); 
					
					 $('.td_name', row).text(this.name);
					 $('.td_studentCode', row).text(this.studentCode);
					 $('.td_enroll', row).text(this.enrollmentNo);
                     $('.td_fee', row).text(this.totalFeeAmount);					
                     $('.td_paid', row).text(this.totalPaidAmount);					
					 $('.td_discount', row).text(this.totalDiscount);studentname
					 $('.td_status', row).html('<a style="color:'+color+'" href="javascript:"; onclick="GetStudentFeeById(' + this.studentCode + ')" >'+this.feePaymentStatus+'</a>');
                   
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
var GetStudentFeeById = function (id) {
    //studentCode = id;
    var obj = {
        sessionId: $('#ddlSession option:selected').val(),
		courseId: $('#ddlCourse option:selected').val(),
		semesterId: $('#ddlSemester option:selected').val(),
		studentCode: id,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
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
            if (response.status == 1) {
		
			$('#studentname').text(response.responseValue.studentDetails[0].name);
			$('#totalFee').text(response.responseValue.studentFeeStatus[0].totalFeeAmount);
			$('#totalPaid').text(response.responseValue.studentFeeStatus[0].totalPaidAmount);
			$('#totalDiscount').text(response.responseValue.studentFeeStatus[0].totalDiscountAmount);
			$('#totalPending').text(response.responseValue.studentFeeStatus[0].totalPendingAmount);

                $("#dtStudentAllFeeList tbody tr").remove();
                var row = $("#dtStudentAllFeeList thead tr").clone();
                $.each(response.responseValue.studentFeeStatus, function (i) {
                    $('.td_feeType', row).text(this.feeType);
                    $('.td_feeAmount', row).text(this.feeAmount);
                    $('.td_paidAmount', row).text(this.paidAmount);
                    $('.td_discountInAmount', row).text(this.discountInAmount);
                    $('.td_pendingAmount', row).text(this.pendingAmount);                  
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
}