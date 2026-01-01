$(document).ready(function () {
    getBatchList();
    getCourseList();
});
/*..... MultiSelect (For select multiple Course) ......*/
var initMultiselect = function () {
    $("#ddlCourse").multiselect('destroy');
    $('#ddlCourse').multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: true,
        nonSelectedText: 'Select Course',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300
    });
    $("#ddlCourse").prop('selectedIndex', -1);
    $('#ddlCourse').multiselect('refresh');
};
/*..... MultiSelect (For select multiple Batch) ......*/
var initMultiselectBatch = function () {
    $("#ddlBatch").multiselect('destroy');
    $('#ddlBatch').multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: true,
        nonSelectedText: 'Select Batch',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300
    });
    $("#ddlBatch").prop('selectedIndex', -1);
    $('#ddlBatch').multiselect('refresh');
};
/*..... Batch List......*/
var getBatchList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            var sessionMaster = splitString(data.responseValue.sessionMaster);
            $('#ddlBatch option').remove();
            /*$('#ddlBatch').append($('<option value="" disabled selected>--Selct--</option>'));*/
            $.each(sessionMaster, function () {
                $('#ddlBatch').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
            initMultiselectBatch();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
function splitString(list) {
    var sessionArr = [];
    $.each(list, function (i) {
        var arr = this.session.split('-');

        sessionArr.push({
            id: this.id,
            session: arr[0]
        });
    });
    /*   console.log(sessionArr);*/
    return sessionArr;
}
/*..... Course List ......*/
var getCourseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "CourseMaster/getAllCourse",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCourse option').remove();
            /*$('#ddlCourse').append($('<option value="" disabled selected>--Select--</option>'));*/
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option  value="' + this.id + '">' + this.name + '</option>'));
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
/*..... Bind Fee Portfolio Report......*/
var getFeePortfolioReport = function () {
    var courseId = null;
    var batchId = null;
    course = $("#ddlCourse").val();
    batch = $("#ddlBatch").val();
    if (course == null) {
        courseId = '';
    }
    else {
        courseId = course.toString();
    }
    if (batch == null) {
        batchId = '';
    }
    else {
        batchId = batch.toString();
    }
    var searchObj = {
        courseId: courseId,
        batchId: batchId,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    console.log(searchObj)
    if (batchId == "") {
        alert("Please Select Batch !!");
        return false;
    }

    $.ajax({
        url: baseURL + "feePortfolioReport/GetFeePortfolioReport",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        beforeSend: function () {
            alert("hii")
            $('#loader').show(); 
        },
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
            $('#loader').hide();
            $('.headData').show();
            $('#tableDiv').show();
            if (response.status == 1) {
                $("#dtFeePortfolioReport tbody tr").remove();
                var tableBody = $('#dtFeePortfolioReport tbody');
                tableBody.empty();
                var grandTotal = 0;
                $.each(response.responseValue.feeMaster, function (index, student) {
                    var batchName = $('#ddlBatch Option:selected').text();
                    var CourseName = $('#ddlCourse Option:selected').text();
                    $('#txtBatch').text(batchName);
                    $('#txtCourse').text(CourseName);
                    var studentName = student.studentName;
                    var enrollmentNo = student.enrollmentNo;
                    var batch = student.batch;
                    var course = student.courseName;
                    var feeDetails = student.feeDetails;
                    if (typeof feeDetails === 'string') {
                        if (feeDetails.length > 0) {
                            feeDetails = JSON.parse(feeDetails);
                        }
                    }
                    if (!Array.isArray(feeDetails)) {
                        feeDetails = [feeDetails];
                    }
                    var totalFeeAmount = 0;
                    var serialNo = 1;
                    $.each(feeDetails, function (i, fee) {
                        var row = $('<tr></tr>');
                        if (i === 0) {
                            row.append('<td rowspan="' + feeDetails.length + '" style="text-align:center;vertical-align:middle;font-weight: 600;">' + batch + ' <br/>' + course + '</td>');
                            row.append('<td rowspan="' + feeDetails.length + '" style="text-align:center;vertical-align:middle;font-weight: 600;">' + enrollmentNo + ' <br/>' + studentName + '</td>');
                            serialNo++;
                        }

                        if (feeDetails.length > 0) {
                            if (fee.feeType !== null && fee.feeType !== "") {
                                if (fee.feeType !== undefined) {
                                    row.append('<td>' + fee.feeType + '</td>');
                                    row.append('<td>' + fee.feeAmount + '</td>');
                                }
                                else {
                                    row.append('<td style="text-align:center;">-</td>');
                                    row.append('<td style="text-align:center;">-</td>');
                                }
                            }
                        }
                        else {
                            row.append('<td>-</td>');
                            row.append('<td>-</td>');
                        }

                        // Ensure feeAmount is a valid number before adding to grandTotal
                        totalFeeAmount += parseFloat(fee.feeAmount) || 0;
                        grandTotal += parseFloat(fee.feeAmount) || 0;
                        tableBody.append(row);
                    });
                });

                // Log grandTotal to see if it's being calculated correctly
                console.log("Grand Total: " + grandTotal);

                // Append the Grand Total row if there's any data
                if (grandTotal > 0) {
                    var grandTotalRow = $('<tr></tr>');
                    grandTotalRow.append('<td colspan="3" style="text-align:right;"><strong>Grand Total:</strong></td>');
                    grandTotalRow.append('<td><strong>' + grandTotal.toFixed(2) + '</strong></td>');
                    tableBody.append(grandTotalRow);
                }

            } else {
                $('.headData').hide();
                $("#dtFeePortfolioReport tbody").html('<tr><td colspan="100%" style="text-align:center;">No data found</td></tr>');
            }
        },
        complete: function () { },
        error: function (error) {
            console.error('Error during request:', error);
            alert(error.responseJSON ? error.responseJSON.message : 'An error occurred');
        },
        failure: function (data) {
            console.log('Request failed:', data);
        }
    });
};
/*..... For Reset......*/
var clearControls = function () {
    window.location.reload();
}

