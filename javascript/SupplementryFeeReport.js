
//var rId = 0;
$(document).ready(function () {
    getAutoCompleteList();
    getSessionList();
    getCourseList();
 /*   getSupplemetryFeeDetail();*/
    getSupplementryFee();
   // getDuplicateFeeReceiptDtails();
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
            $("#txtStudentId").autocomplete({
                source: arrAvailableTags
            });
            if ($("#txtStudentId").val() != "") {
            }

        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getSupplementryFee = function () {
    
  
    var dataObj = {
        fromDate: $('#txtFromDate').val() || null,
        toDate: $('#txtToDate').val() || null,
       // studentId: $('#txtStudentId').val() || null,
        studentId: $('#txtStudentId').val().split('-')[0] || null,
        sessionId: $('#ddlSession option:selected').val() || null,
        courseId: $('#ddlCourse option:selected').val() || null,
        semesterId: $('#ddlSemester option:selected').val() || null,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $('.totalAmount').hide();
   //console.log(dataObj);
    $.ajax({
        url: baseURL + "SupplementryFeeReport/GetSupplementryReport",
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
                $('.totalAmount').show();
               
                $('#totalReceived').html(response.responseValue.supplementryExamFee[0].totalCollection + ".00");
                $("#dtsupplementryFeeReport tbody tr").remove();
                var row = $("#dtsupplementryFeeReport thead tr").clone();
                $.each(response.responseValue.supplementryExamFee, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_id', row).text(this.id);
                    $('.td_Enrollment', row).text(this.enrollmentNo);
                    $('.td_Name', row).text(this.studentName);
                    $('.td_Course', row).text(this.courseName);
                    $('.td_semester', row).text(this.semester);
                    $('.td_session', row).text(this.sessionYear);
                    $('.td_paidAmount', row).text(this.receiveFee);
                    $('.td_paidDate', row).text(this.receiveDate);
                    $('.td_PrintReceipt', row).html('<a href="javascript:"  onclick="getDuplicateFeeReceiptDtails(' + this.id + ')"><img src="../images/print.png"/></a>');
                    $("#dtsupplementryFeeReport tbody").append(row);
                    row = $("#dtsupplementryFeeReport thead tr:last").clone();
                });
               
            }
            else {
                $("#dtsupplementryFeeReport tbody tr").remove();
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getDuplicateFeeReceiptDtails = function (id) {

    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "supplementryExamFee/GetSupplementryFeeReceiptById",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            console.log(response);
            if (response.status == 1) {
                /*window.open('DuplicateSupplimentaryReceipt.html', '_blank', '');*/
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
                $('#lblTotalFeeAmount').text(val.totalFee);
                $('#lblTotalPaidAmount').text(val.receiveFee);
                $('#lblPaymentDate').text(val.receiveDate);
                $('#lblTotalDiscount').text(val.totalDiscount);
                $('#lblPaidAmount').text(val.paidAmount);
                 $('#lblnoOfSubject').text(val.noOfSubject);
                // $('#lblTotalBalAmount').text(val.totalBalanceAmount);

                $('#lblPaidAmountWord').text(val.paidAmountInWord);
                $('#lblCashAmountWord').text(val.paidAmountInWord);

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
                $('#feeReceipt').modal('show');
               // window.print();
            }
            //if (val.totalDiscount == 0) {
            //    $('#trDiscount').hide();
            //}
            //if (val.penaltyAmount == 0) {
            //    $('#trPenalty').hide();
            //}
            //if (val.paymentMode == 'Cash') {
            //    $('#cheque').hide();
            //}
            //if (val.paymentMode == 'Cheque') {
            //    $('#cash').hide();
            //}
        }
    });
}




var getSupplemetryFeeDetail = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "supplementryExamFee/GetSupplementryFeeReport",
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
                $("#dtsupplementryFeeReport tbody tr").remove();
                var row = $("#dtsupplementryFeeReport thead tr").clone();
                $.each(response.responseValue.studentDetail, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_Enrollment', row).text(this.enrollmentNo);
                    $('.td_Name', row).text(this.studentName);
                    $('.td_Course', row).text(this.courseName);
                    $('.td_semester', row).text(this.semester);
                    $('.td_session', row).text(this.sessionYear);
                    $('.td_paidAmount', row).text(this.receiveFee);
                    $('.td_paidDate', row).text(this.receiveDate);
                    $("#dtsupplementryFeeReport tbody").append(row);
                    row = $("#dtsupplementryFeeReport thead tr:last").clone();
                });
            }
            else {
                alert(response.responseValue);
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var printReceipt = function () {

    var divToPrint = document.getElementById('printReceipt');
    var style = "<style>";

    style = style + "table {width: 100%;font: 0.7rem Calibri;}";
    style = style + "thead { font-weight:bold;}";
    style = style + "table, tr, td {border: solid 1px #DDD; border-collapse: collapse;";
    style = style + "padding: 1px 3px;text-align: center;}";
    style = style + "</style>";

    var newWin = window.open('', 'Print-Window');

    newWin.document.open();
    newWin.document.write(style);
    newWin.document.write('<html><body onload="window.print()">' + divToPrint.innerHTML + '</body></html>');
    // newWin.document.write('<table><tr><td>xdfd</td></tr></table>');

    newWin.document.close();


}
var printReport = function () {

    var divToPrint = document.getElementById('printarea');
    var style = "<style>";

    style = style + "table {width: 100%;font: 0.7rem Calibri;}";
    style = style + "thead { font-weight:bold;}";
    style = style + "table, tr, td {border: solid 1px #DDD; border-collapse: collapse;";
    style = style + "padding: 1px 3px;text-align: center;}";
    style = style + "</style>";

    var newWin = window.open('', 'Print-Window');

    newWin.document.open();
    newWin.document.write(style);
    newWin.document.write('<html><body onload="window.print()">' + divToPrint.innerHTML + '</body></html>');
    // newWin.document.write('<table><tr><td>xdfd</td></tr></table>');

    newWin.document.close();

  
}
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
            $('#btnSearch').attr("disabled", false);
            $('#dtStudentMarksUpdate').hide();
        }, error: function (error) {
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
        data: obj,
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
           // getSupplementryFee();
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
    $.ajax({
        url: baseURL + "SemesterMaster/GetSemesterById",
        method: "POST",
        data: JSON.stringify(semObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlSemester option').remove();
            $('#ddlSemester').append($('<option value="">Semester</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            if (semId) {
                //alert("dfgh");
                $('#ddlSemester').val(semId);

            }
        }, complete: function () {
            $('#studentMarksUpdate').hide();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var clearAllControls = function () {
    clearControls();
    $('#studentMarksReport').hide();
}
