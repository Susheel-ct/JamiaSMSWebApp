var baseURL = "http://192.168.7.13:210/API/";
var studentFeeMasterId = 0;

$(document).ready(function () {
    getSessionList();
    getAutoCompleteList();
	getSemList();
	getCurrency();
	$('#txtEnrollmentNo').focus()
});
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
            }
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getStudentDetails = function () {
    var $myForm = $('#frmReceiveInstallmentFee');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            enrollmentNo: $('#txtEnrollmentNo').val().split('-')[2],
            sessionId: $('#ddlSession option:selected').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        $.ajax({
            url: baseURL + "ReceiveInstallmentFee/GetStudentDetails",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                if (response.status == 1) {
                    var val = response.responseValue.studentFeeMaster[0];
                    $('#txtStudentName').val(val.name);
                    $('#txtStudentCode').val(val.studentCode);
                    $('#txtEnrollmentNumber').val(val.enrollmentNo);
                    $('#txtCourse').val(val.course);
                    $('#txtTotalFeeAmount').val(val.totalFeeAmount);
                    $('#txtDiscount').val(val.totalDiscount);
                    $('#txtPaidAmount').val(val.totalPaidAmount);
                    $('#txtBalanceAmount').val(val.totalBalanceAmount);
                    $('#studentInfo').show();

                    $("#dtInstallmentList tbody tr").remove();
                    var row = $("#dtInstallmentList thead tr").clone();
                    $.each(response.responseValue.studentFeeDetails, function (i) {
                        studentFeeMasterId = this.studentFeeMasterId
                        $('.td_Check', row).html('<input type="checkbox" id="chkInstallment" onclick="getTotalAmount(' + this.installmentNo + ')" ' + this.visibility + '="true"/>');
                        $('.td_InstallmentNo', row).text(this.installmentNo);
                        $('.td_DueDate', row).text(this.dueDate);
                        $('.td_FeeAmount', row).text(this.feeAmount);
                        $('.td_PenaltyAmount', row).text(this.penaltyAmount);
                        $('.td_ReceiptNo', row).text(this.receiptNo);
                        $('.td_PaymentMode', row).text(this.paymentMode);
                        $('.td_PaymentDate', row).text(this.paymentDate);
                        $('.td_PaidAmount', row).text(this.paidAmount);
                        $('.td_PaymentType', row).text(this.paymentType);
                        $("#dtInstallmentList tbody").append(row);
                        row = $("#dtInstallmentList thead tr:last").clone();
                    });
                }
                else {
                    alert(response.message);
                    $('#divPaymentMode').hide();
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


var getTotalAmount = function () {
    var isChecked = 0;
    var balance = 0;
    $("#dtInstallmentList tbody tr").each(function () {
        if ($(this).find('#chkInstallment').is(":checked") == true) {
            isChecked = 1;
            balance = parseFloat(balance) + parseFloat($(this).find('.td_FeeAmount').html());
        }        
    });
    if (isChecked == 0) {
        $('#txtTotalAmount').val("0");
        $('#txtTotalPaidAmount').val("0");
    }
    $('#txtTotalAmount').val(parseFloat(balance.toFixed(2)));
    $('#txtTotalPaidAmount').val(parseFloat(balance.toFixed(2)));
}



//var getTotalAmount = function (installmentNo) {
//    var isChecked = 0;
//    var balance = 0;
//    var obj = {
//        FeeMasterId: studentFeeMasterId,
//        installmentNo: installmentNo
//    }
//    $.ajax({
//        url: baseURL + "ReceiveInstallmentFee/GetTotalBalanceAmount",
//        method: "POST",
//        data: JSON.stringify(obj),
//        contentType: "application/json; charset=utf-8",
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//        },
//        success: function (response) {
//            if (response.status == 1) {
//                var val = response.responseValue.studentFeeDetails[0];
//                $('#txtTotalAmount').val(parseFloat(val.balanceAmount.toFixed(2)));
//                $('#txtTotalPaidAmount').val(parseFloat(val.balanceAmount.toFixed(2)));
//                $("#dtInstallmentList tbody tr").each(function () {
//                    if ($(this).find('#chkInstallment').is(":checked") == true) {
//                        isChecked = 1;
//                        balance = parseFloat(balance.toFixed(2)) + parseFloat(val.balanceAmount.toFixed(2));
//                    }
//                });
//                if (isChecked == 0) {
//                    $('#txtTotalAmount').val("0");
//                    $('#txtTotalPaidAmount').val("0");
//                }
//                $('#txtTotalAmount').val(parseFloat(balance.toFixed(2)));
//                $('#txtTotalPaidAmount').val(parseFloat(balance.toFixed(2)));
//            }
//            else {
//                alert(response.message);
//            }
//        }, error: function (error) {
//            alert(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });
//}

var getTotalPaidAmount = function () {
    $('#txtTotalPaidAmount').val(parseFloat("0" + $('#txtTotalAmount').val()) + parseFloat("0" + $('#txtPenaltyAmount').val()));
}

var submitInstallment = function () {
    if ($("input[type=checkbox]:checked").length === 0) {
        alert('Select atleast one row !!');
        return false;
    }
    if ($('#txtPaymentDate').val() == '') {
        alert('Select Payment Date');
        return;
    }
    if ($('#txtTotalPaidAmount').val() == '' || $('#txtTotalPaidAmount').val() <= '0') {
        alert("Enter Paid Amount !!")
        return;
    }
    if ((parseFloat($('#txtTotalPaidAmount').val())) < (parseFloat($('#txtTotalAmount').val()) + parseFloat($('#txtPenaltyAmount').val()))) {
        alert("Total paid amount could not less than total amount!!")
        return;
    }
    var securl = '';
    if ($('#btnSubmit').html() == 'Submit') {
        securl = "ReceiveInstallmentFee/InsertInstallmentFee"
        var obj = {
            sessionId: $('#ddlSession').val(),
            enrollmentNo: $('#txtEnrollmentNo').val().split('-')[2],
            FeeMasterId: studentFeeMasterId,
            paymentDate: $('#txtPaymentDate').val(),
            penaltyAmount: $('#txtPenaltyAmount').val(),
            paidAmount: $('#txtTotalPaidAmount').val(),
            paymentMode: $('#ddlPaymentMode option:selected').text(),
            chequeNo: $('#txtChequeNo').val(),
            chequeDate: $('#txtChequeDate').val(),
            chequeName: $('#txtChequeName').val(),
            bankName: $('#txtBankName').val(),
            bankBranch: $('#txtBranchName').val(),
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
                alert('Installment Received Successfully !!');
                $('#txtEnrollmentNo').focus();
                getStudentDetails();
                $('#txtTotalAmount').val("0");
                $('#txtPenaltyAmount').val("0");
                $('#txtTotalPaidAmount').val("0");
                $('#txtPaymentDate').val("");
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


/////////////////////////////////////////////////////////////////////////////////////////////////////////////////


var getSemList = function (semId) {
    var semObj = {
        courseId: $('#txtCourse').val()
    }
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

var getCurrency = function () {
    $.ajax({
        url: baseURL + "CurrencyMaster/GetAllCurrency",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data,headers) {
            $('#ddlCurrency option').remove();
            $('#ddlCurrency').append($('<option value="">--Select Currency--</option>'));
            $.each(data.responseValue.currencyMaster, function () {
                $('#ddlCurrency').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getEnrollNo = function () {
//alert("sdfhj");	
var enroll=$('#txtEnrollmentNo').val().split('-')[2];
//alert(enroll);
var enObj = {
	enrollmentNo: enroll
}
console.log(enObj);
$.ajax({
        url: baseURL + "GetSemesterByEnrollment/GetSemesterByEnrollment",
        method: "POST",
		data:JSON.stringify(enObj),
		contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data,headers) {
			//alert("sdfgs");
			$('#ddlSemester option').remove();
            $('#ddlSemester').append($('<option value="">--Select Semester--</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}


var getCourseFeeDetails = function () {
	
//alert("dfsgd");	
var feeObj = {
enrollmentNo:$('#txtEnrollmentNo').val().split('-')[2],
semesterId:$('#ddlSemester').val(),
currencyId:$('#ddlCurrency').val()	
}

$.ajax({
        url: baseURL + "ReceiveCourseWiseFee/GetCourseWiseFee",
        method: "POST",
		data:JSON.stringify(feeObj),
		contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data,headers) {
			//alert("sdfgs");
			//$('#ddlSemester option').remove();
            //$('#ddlSemester').append($('<option value="">--Select Semester--</option>'));
			
			if (data.status == 1) {
                    var val = data.responseValue.courseWiseFeeMaster[0];
                    $('#txtStudentName').val(val.name);
                    $('#txtStudentCode').val(val.studentCode);
                    $('#txtEnrollmentNumber').val(val.enrollmentNo);
                    $('#txtCourse').val(val.course);
                    $('#txtTotalFeeAmount').val(val.totalFeeAmount);
                    $('#txtDiscount').val(val.totalDiscount);
                    $('#txtPaidAmount').val(val.totalPaidAmount);
                    $('#txtBalanceAmount').val(val.totalBalanceAmount);
					//var fee= data.responseValue.feeTypeMaster[0];
					$('#ddlSem option').remove();
            $('#ddlSem').append($('<option value="">--Select Semester--</option>'));
			$('#feeType option').remove();
            $('#feeType').append($('<option value="">--Select Semester--</option>'));
            $.each(data.responseValue.feeTypeMaster, function () {
                $('#ddlSem').append($('<option value="' + this.id + '">' + this.feeType + '</option>'));
				$('#feeType').append($('<option value="' + this.id + '">' + this.feeType + '</option>'));
            });
                    $('#feeDetail').show();
					
			}
            
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });

}

var feeTypeDetail = function () {
	//alert("table");
//$('#dtTable').show();
if ($('#ddlSem').val()!='') {	
//alert("dfsgd");	
var feeObj = {
enrollmentNo:$('#txtEnrollmentNo').val().split('-')[2],
semesterId:$('#ddlSemester').val(),
currencyId:$('#ddlCurrency').val(),
feeTypeId:$('#ddlSem').val()
}
console.log(feeObj);
$.ajax({
        url: baseURL + "ReceiveCourseWiseFee/GetCourseWiseFeeByFeeType",
        method: "POST",
		data:JSON.stringify(feeObj),
		contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data,headers) {
			//alert("sdfgs");
			//$('#ddlSemester option').remove();
            //$('#ddlSemester').append($('<option value="">--Select Semester--</option>'));
			
			if (data.status == 1) {
                    var val = data.responseValue.courseWiseFeeMaster[0];
					$('#txtFeeDueDate').val(val.dueDate);
                    $('#txtFeeAmount').val(val.feeAmount);
                    $('#txtFeePaidAmount').val(val.paidAmount);
                    $('#txtFeeBalanceAmount').val(val.balanceAmount);
					/*$('#txtFeeBalanceAmountCopy').val(val.balanceAmount);
                    $('#txtFeeAdvanceAmount').val(val.advanceAmount);
					$('#txtFeeAdvanceAmountCopy').val(val.advanceAmount);*/
                    $('#feeTypeDetail').show();
					$('#dtTable').show();
					
			}
            
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
} else {
	$('#feeTypeDetail').hide();
}
}

var feeTypeDetails = function () {
	//alert("table");
//$('#dtTable').show();
if ($('#ddlSem').val()!='') {	
//alert("dfsgd");	
var feeObj = {
enrollmentNo:$('#txtEnrollmentNo').val().split('-')[2],
semesterId:$('#ddlSemester').val(),
currencyId:$('#ddlCurrency').val(),
feeTypeId:$('#feeType').val()
}
console.log(feeObj);
$.ajax({
        url: baseURL + "ReceiveCourseWiseFee/GetCourseWiseFeeByFeeType",
        method: "POST",
		data:JSON.stringify(feeObj),
		contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data,headers) {
			//alert("sdfgs");
			//$('#ddlSemester option').remove();
            //$('#ddlSemester').append($('<option value="">--Select Semester--</option>'));
			
			if (data.status == 1) {
                    var val = data.responseValue.courseWiseFeeMaster[0];
					$('#dueDate').val(val.dueDate);
                    $('#feeAmount').val(val.feeAmount);
                    //$('#txtFeePaidAmount').val(val.paidAmount);
                    $('#feeBlnceAmount').val(val.balanceAmount);
					/*$('#txtFeeBalanceAmountCopy').val(val.balanceAmount);
                    $('#txtFeeAdvanceAmount').val(val.advanceAmount);
					$('#txtFeeAdvanceAmountCopy').val(val.advanceAmount);*/
                    $('#feeTypeDetail').show();
					$('#dtTable').show();
					
			}
            
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
} else {
	$('#feeTypeDetail').hide();
}
}

var calulateAmt = function () {
	
	var calObj ={
	enrollmentNo:$('#txtEnrollmentNumber').val(),
	semesterId:$('#ddlSemester').val(),
	currencyId:$('#ddlCurrency').val(),
	feeTypeId:$('#ddlSem').val(),
	paidAmount:$('#txtFeePaidAmount').val(),
	}
	
	console.log(calObj);
$.ajax({
        url: baseURL + "ReceiveCourseWiseFee/CalculateAmount",
        method: "POST",
		data:JSON.stringify(calObj),
		contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data,headers) {
			
			if (data.status == 1) {
			var val = data.responseValue.studentCRDR[0];	
	     	$('#txtFeeBalanceAmount').val(val.balanceAmount);
			$('#txtFeeAdvanceAmount').val(val.advanceAmount);
	//alert("fdsfb");
	
			}
		}
});
/*	//alert("asghdf");
//alert($('#txtFeePaidAmount').val());
var feePaidAmt=parseFloat($('#txtFeePaidAmount').val());
var feeAmt=	parseFloat($('#txtFeeAmount').val());
var feeBlncAmt=	parseFloat($('#txtFeeBalanceAmountCopy').val());
var feeAdvncAmt=parseFloat($('#txtFeeAdvanceAmountCopy').val());
//var feeAmt=	$('#txtFeeAmount').val();
//alert(feePaidAmt);
//alert(feeAmt);
//alert(feeBlncAmt);
//alert(feeAdvncAmt);

if (feePaidAmt==feeAmt) {
	var txtFeeAdvncAmt=parseFloat(feePaidAmt)-parseFloat(feeAmt);
	var txtFeeBlncAmt=parseFloat(feeAmt)-parseFloat(feePaidAmt);
	parseFloat($('#txtFeeBalanceAmount').val(txtFeeBlncAmt));
	parseFloat($('#txtFeeAdvanceAmount').val(txtFeeAdvncAmt));
}

if (feePaidAmt<feeAmt) {
	//alert("dsgds");
	var txtFeeBlncAmt=parseFloat(feeBlncAmt)-parseFloat(feePaidAmt);
	parseFloat($('#txtFeeBalanceAmount').val(txtFeeBlncAmt));
	parseFloat($('#txtFeeAdvanceAmount').val('0'));
}

if (feePaidAmt>feeAmt) {
	var txtFeeAdvncAmt=parseFloat(feePaidAmt)-parseFloat(feeBlncAmt);
	parseFloat($('#txtFeeBalanceAmount').val('0'));
	parseFloat($('#txtFeeAdvanceAmount').val(txtFeeAdvncAmt));
}*/




}

function calculatePrice() {
	if($('#discountPercentage').val()=='') {
		//$('#discountRs').val('0');
		//$('#discountPercentage').val('0');
		//$('#afterDiscount').val()
	} else {
    var percentage = parseFloat($('input[name=\'percentage\']').val()),
        price = $('input[name=\'price\']').val(),
        calcPricee = (price/100) * percentage,
		calcPrice = price - ( (price/100) * percentage ),
        discountPricee = calcPricee.toFixed(2);
		discountPrice = calcPrice.toFixed(2);
    $('input[name=\'discount\']').val(discountPricee);
	$('input[name=\'afterdiscount\']').val(discountPrice);
	}
}
function calculatePerc() {
	if($('#discountRs').val()=='') {
		//$('#discountRs').val('0');
		//$('#discountPercentage').val('0');
		//$('#afterDiscount').val()
	} else {
    var discountPrice = parseFloat($('#discountRs').val()),
        price = $('input[name=\'price\']').val(),
		pricee = $('input[name=\'discount\']').val(),
		calcPerc = ((discountPrice*100)) / (price),
		calcPerce = price - pricee,
        //calcPerc = (price/100) * (price/discountPrice),
        discountPerc = calcPerc.toFixed(2);
		discountPerce = calcPerce.toFixed(2);
    $('input[name=\'percentage\']').val(discountPerc);
	$('input[name=\'afterdiscount\']').val(discountPerce);
}
}

var submitFee= function() {
	 var arrFeeCourseWise = [];
        $("#dtEducationInfoList tbody tr").each(function (i) {
            arrFeeCourseWise.push({
                /*nameOfDegree: $(this).find('.td_degree').text(),
                board: $(this).find('.td_board').text(),
                subjects: $(this).find('.td_subject').text(),
                totalPercentage: $(this).find('.td_totPer').text(),
                minMarks: $(this).find('.td_minMarks').text(),
                maxMarks: $(this).find('.td_maxMarks').text(),
                passingYear: $(this).find('.td_passingYear').text(),*/
				id:i+1,
				feeTypeId:  $(this.cells[1]).text(),
            dueDate: $(this.cells[2]).text(),
			feeAmount:  $(this.cells[3]).text(),
			discountInAmount:  $(this.cells[6]).text(),
            discountInPercentage: $(this.cells[5]).text()
			
            });
        });
		console.log(arrFeeCourseWise);
	var feeObj = {
	enrollmentNo:$('#txtEnrollmentNumber').val(),
	semesterId:$('#ddlSemester').val(),
	currencyId:$('#ddlCurrency').val(),
	//feeTypeId:$('#ddlSem').val(),
	//penaltyAmount:'',
	//discount:$('#txtDiscount').val(),
	paidAmount:$('#txtFeePaidAmount').val(),
	//balanceAmount:$('#txtFeeBalanceAmount').val(),
	//advanceAmount:$('#txtFeeAdvanceAmount').val(),
	paymentDate:'2018-01-01',
	paymentMode:$('#ddlPaymentMode').val(),
	chequeNo:'',
	chequeDate:'',
	chequeName:'',
	bankName:'',
	bankBranch:'',
	userId:JSON.parse(localStorage.getItem('userDetails')).userId,
	totalPaybleAmount:$('#txtFeePaidAmount').val(),
	dtCourseWiseFee: arrFeeCourseWise
}
console.log(feeObj);
$.ajax({
            url: baseURL + "ReceiveCourseWiseFee/InsertCourseWiseFee",
            method: "POST",
            data: JSON.stringify(feeObj),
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
                    
                        alert('Saved Successfully !!');
                   
                    //clearControls();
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
