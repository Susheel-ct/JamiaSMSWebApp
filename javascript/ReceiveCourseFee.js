$(document).ready(function () {
    getSessionList();
    getCurrencyList();
    getPaymentModeList();
    getAutoCompleteList();
});
var initMultiselect = function () {
    $("#ddlPayMode").multiselect('destroy');
    $('#ddlPayMode').multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: true,
        nonSelectedText: 'Select Payment Mode',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300
    });
    $("#ddlPayMode").prop('selectedIndex', -1);
    $('#ddlPayMode').multiselect('refresh');
};
/*..... Auto Complete List .....*/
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
        },
        complete: function () {
            $("#txtStudentCodeSearch").autocomplete({
                source: arrAvailableTags
            });

            if ($("#txtStudentCodeSearch").val() != "") {
            }
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getStudentDetails = function () {
    $('#div_StudentDetails').show();
}
/*..... Currency List.....*/
var getCurrencyList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "CurrencyMaster/GetAllCurrency",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlcurrency option').remove();
            $('#ddlcurrency').append($('<option value="" disabled selected>--Selct--</option>'));
            $.each(data.responseValue.currencyMaster, function () {
                $('#ddlcurrency').append($('<option  value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
/*..... Session List ......*/
var getSessionList = function (i) {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSession option').remove();
            $('#ddlSession' ).append($('<option value="" disabled selected>--Select--</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession' ).append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
/*..... Installment List .....*/
var getInstallmentNo = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        sessionId: $('#ddlSession option:selected').val(),
        studentCode: $('#txtStudentCodeSearch').val().split('-')[0]
    };
    console.log(obj)
    $.ajax({
        url: baseURL + "ReceiveCourseWiseFee/getIstallmentNo",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            if (data.status == 1) {
                $('#installmentDiv').show();
                $('#ddlInstallmentNo option').remove();
                $('#ddlInstallmentNo').append($('<option value=""  selected>--Selct--</option>'));
                $.each(data.responseValue.installMentNo, function () {
                    $('#ddlInstallmentNo').append($('<option  value="' + this.id + '">' + this.installmentName + '</option>'));
                });

            }
            else {
                $('#installmentDiv').hide();
            }
            console.log(data.status)
           
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
/*..... Bind Total Course Fees ......*/
var getTotalFee = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        currencyId: $('#ddlcurrency option:selected').val(),
        studentCode: $('#txtStudentCodeSearch').val().split('-')[0]
    }
    $.ajax({
        url: baseURL + "ReceiveCourseWiseFee/getTotalFee",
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
                var val = response.responseValue.totalCourseFee[0].totalCourseFee;
                $('#txttotalCourseFees').val(val);
            }
            else {
                $('#txttotalCourseFees').val('');
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });

}
/*..... Payment mode List .....*/
var getPaymentModeList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    };
    console.log(obj)
    $.ajax({
        url: baseURL + "ReceiveCourseWiseFee/getFeePaymentMode",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlPayMode option').remove();
          /*  $('#ddlPayMode').append($('<option value="" disabled selected>--Selct--</option>'));*/
            $.each(data.responseValue.feePaymentMode, function () {
                $('#ddlPayMode').append($('<option  value="' + this.id + '">' + this.name + '</option>'));
            });
            initMultiselect();
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
/*..... Installment List Table  ......*/
var getStudentInstallmentFeeList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        studentCode: $('#txtStudentCodeSearch').val().split('-')[0],
        installmentId: $('#ddlInstallmentNo option:selected').val() || null,
        currencyId: $('#ddlcurrency option:selected').val()
    }
    $.ajax({
        url: baseURL + "ReceiveCourseWiseFee/getStudentInstallmentFeeDetails",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                var insDetails = $('#ddlInstallmentNo option:selected').text();
                $('#insDetails').text(insDetails)
                $("#dtInstallmentDetails tbody tr").remove();
                var row = $("#dtInstallmentDetails thead tr").clone();
                var totalAmount = 0; 
                $.each(response.responseValue.installmentFeeDetails, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_feeTypeId', row).text(this.feeTypeId);
                    $('.td_feeType', row).text(this.feeType);
                    $('.td_Installment', row).text(this.installmentName);
                    $('.td_InstallmentAmount', row).text(this.totalFees);
                    totalAmount += parseFloat(this.totalFees);  
                    $("#dtInstallmentDetails tbody").append(row);
                    row = $("#dtInstallmentDetails thead tr:last").clone();
                });

                // Add a row for the total amount
                var totalRow = $("<tr>");
                totalRow.append('<td colspan="3" style="text-align:right;"><strong>Total</strong></td>');
                totalRow.append('<td><strong>' + totalAmount.toFixed(2) + '</strong></td>');
                $("#dtInstallmentDetails tbody").append(totalRow);
            } else {
                alert('No Record Found');
            }
        },
        complete: function () {
        },
        error: function (error) {
            alert(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        }
    });
}
/*..... Payment Mode Table ......*/
var getAllPaymentModeDetaile = function () {
    var paymentMode = "";
    $("#ddlPayMode :selected").each(function () {
        paymentMode += $(this).val() + ",";
    });
    if (paymentMode == '') {
        $('#divPaymentMode').hide();
    }
    else {
        $('#divPaymentMode').show();
    }
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        feePaymentModeId: paymentMode
    }
    $.ajax({
        url: baseURL + "ReceiveCourseWiseFee/getFeePaymentModeInBulk",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                $("#tblPaymentModeDetaile tbody tr").remove();
                var row = $("#tblPaymentModeDetaile thead tr").clone();
                $.each(response.responseValue.feePaymentMode, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_PaymentMode', row).text(this.name);
                    $('.td_PaymentModeId', row).text(this.id);
                    /* $('.td_PaymentAmount', row).html('<input type="text" class="feeAmountDetails id="txtPaymentAmount' + i + '" inputFeild"></input>');*/
                    $('.td_PaymentAmount', row).html('<input type="number" min="0" class="feeAmountDetails inputFeild" id="txtPaymentAmount' + i + '" inputFeild">');
                    $('.td_Remark', row).html('<input type="text" class="feeRemarkDetails inputFeild" id="txtPaymentRemark' + i + '" inputFeild">');

                    $("#tblPaymentModeDetaile tbody").append(row);
                    row = $("#tblPaymentModeDetaile thead tr:last").clone();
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
/*..... Payment Mode Table ......*/
var showDetails = function () {
    $('.div_StudentFeeDetails').show();
    $('#feeDetails').show();
}
var saveStudentFee = function () {
    // Array for Fee Details
    var feeDetailsInfo = [];
    console.log($("#dtInstallmentDetails tbody tr").length)
    $("#dtInstallmentDetails tbody tr").each(function (index, element) {
       
        var totalRows = $("#dtInstallmentDetails tbody tr").length;
  
        if (index < totalRows - 1) {
            feeDetailsInfo.push({
                feeTypeId: $(this).find('.td_feeTypeId').text(),
                amount: $(this).find('.td_InstallmentAmount').text(),
            });
        }
    });
    //$("#dtInstallmentDetails tbody tr").each(function () {
    //    $("#dtInstallmentDetails tbody tr").length
    //    feeDetailsInfo.push({
    //        feeTypeId: $(this).find('.td_feeTypeId').text(),
    //        amount: $(this).find('.td_InstallmentAmount').text(),
    //    });
    //});
    // Array for Payment Mode Details
    var paymentModeInfo = [];
    $("#tblPaymentModeDetaile tbody tr").each(function (i) {
        paymentModeInfo.push({
            paymentModeId: $(this).find('.td_PaymentModeId').text(),
            amount: $('#txtPaymentAmount' + i).val(),
            remark: $('#txtPaymentRemark' + i).val()
        });
    });

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        sessionId: $('#ddlSession option:selected').val(),
        studentCode: $('#txtStudentCodeSearch').val().split('-')[0],
        totalFee: $('#txttotalCourseFees').val(),
        paidAmount: $('#txtPaidAmount').val(),
        installmentId: $('#ddlInstallmentNo option:selected').val(),
        paymentDate: $('#txtpaymentDate').val(),
        feeJsonList: JSON.stringify(feeDetailsInfo),
        paymentModeList: JSON.stringify(paymentModeInfo)
    }
    console.log(JSON.stringify(feeDetailsInfo))
    console.log(JSON.stringify(paymentModeInfo))
    console.log(obj)
/*    return;*/
    $.ajax({
        url: baseURL + "ReceiveCourseWiseFee/InsertCourseWiseFee",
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
                if ($('#btnSave').html() == 'Save') {
                    alert('Saved Successfully !!');
                    window.location.reload();
                }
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



























/*..... Year List ......*/
var getYearList = function () {
    $.ajax({
        url: baseURL + "StudentMarksheet/GetYearList",
        method: "POST",
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlyear option').remove();
            $('#ddlyear').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.yearMaster, function () {
                $('#ddlyear').append($('<option value="' + this.id + '">' + this.yearName + '</option>'));
            });
        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
/*..... Get Istallment List ......*/
var getIstallmentList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "CourseWiseFeeInstallment/getFeeInstallmentfeeList",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlInstallment option').remove();
            $('#ddlInstallment').append($('<option value="" disabled selected>--Selct--</option>'));
            $.each(data.responseValue.courseWiseFeeInstallment, function () {
                $('#ddlInstallment').append($('<option  value="' + this.id + '">' + this.installmentName + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};





