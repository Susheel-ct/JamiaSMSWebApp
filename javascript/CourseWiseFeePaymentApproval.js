
var id = 0;

$(document).ready(function () {
    getSessionList();
    getAutoCompleteList();
    getPendingApproval();
});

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
                getSemesterList($('#txtEnrollmentNo').val().split('-')[0]);
            }
            
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
    
}

var getPendingApproval = function () {
    var studentCode = null;
    var session = null;
    var semesetr = null;

    if ($('#txtEnrollmentNo').val() != "") {
        studentCode = $('#txtEnrollmentNo').val().split('-')[0];
    }
    if ($('#ddlSession option:selected').val() != "") {
        session = $('#ddlSession option:selected').val();
    }
   if ($('#ddlSemester option:selected').val() != "") {
       semesetr = $('#ddlSemester option:selected').val();
    }
    if ($('#ddlPaymentStatus option:selected').val() == 'Pending') {
        $("#chkPaymentApproval").attr('disabled', 'disabled');
    } else {
        $("#chkPaymentApproval").removeAttr('disabled');
    }
    var obj = {
        paymentStatus: $('#ddlPaymentStatus option:selected').val(),
        studentCode: studentCode,
        sessionId: session,
        semesterId: semesetr,
        paymentMode: $('#ddlPaymentMode option:selected').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseWiseFeePaymentApproval/getCourseWiseFeePaymentApprovalList",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
		//console.log(response);
            if (response.status == 1) {
                $("#dtPaymentApprovalList tbody tr").remove();
                var row = $("#dtPaymentApprovalList thead tr").clone();
                $.each(response.responseValue.studentFeeDetails, function (i) {
                    $('.td_checkBox', row).html('<input type="checkbox" id="chkPaymentApproval" class="chkPaymentApproval" />');
                    $('.td_id', row).text(this.id);
                    $('.td_paymentDate', row).text(this.paymentDate);
                    $('.td_feeAmount', row).text(this.totalPaybleAmount);
                    $('.td_paidAmt', row).text(this.totalPaidAmount);
                    $('.td_receiptNo', row).text(this.receiptNo);
					$('.td_studentName', row).text(this.studentName);
                    $('.td_paymentMode', row).text(this.paymentMode);
                    $('.td_paymentStatus', row).text(this.paymentStatus);
                    $("#dtPaymentApprovalList tbody").append(row);
                    row = $("#dtPaymentApprovalList thead tr:last").clone();
                });
            }
            else {
                $("#dtPaymentApprovalList tbody tr").remove();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var clearAllConrols = function () {
    clearControls();
    $('#ddlPaymentStatus').val("Pending");
    $('#ddlPaymentMode').val("Cash");
    getPendingApproval();
}

var savePendingApproval = function () {
    var id = "";
    if ($("input[type=checkbox]:checked").length === 0) {
        alert('Select atleast one row !!');
        return false;
    }
    if ($('#btnSubmit').html() == 'Submit') {
        $("#dtPaymentApprovalList tbody tr").each(function () {
            if ($(this).find('#chkPaymentApproval').is(":checked") == true) {
                id = id + $(this).find('.td_id').text() + ",";
            }
        });
        securl = "CourseWiseFeePaymentApproval/approveCourseWiseFeePendingPayment"
        var obj = {
            strId: id,
            paymentStatus: $('input[name=paymentStatus]:checked').val(),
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
                if ($('input[name=paymentStatus]:checked').val() == 'Approved') {
                    alert('Payment Approved Successfully !!');
                }
                else if ($('input[name=paymentStatus]:checked').val() == 'Declined') {
                    alert('Payment Declined Successfully !!');
                }
                getPendingApproval();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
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
