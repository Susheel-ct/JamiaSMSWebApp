$(document).ready(function () {
    getBatchList();
    getCourseList();
    getAutoCompleteList();
    getImportExcelFeeDetailReport();
});
/*..... Get Batch List ......*/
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
            $('#ddlBatch').append($('<option value="">Batch*</option>'));
            $.each(sessionMaster, function () {
                $('#ddlBatch').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
            //$('#btnSearch').attr("disabled", false);
            //$('#dtStudentMarksUpdate').hide();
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
            id: this.id,//session id
            session: arr[0]
        });
    });

    console.log(sessionArr);
    return sessionArr;
}
/*..... Get Course List ......*/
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
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
/*..... Get Import Excel FeeDetail Report  ......*/
var getImportExcelFeeDetailReport = function () {
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        batchId: $('#ddlBatch Option:selected').val() || null,
        courseId: $('#ddlCourse Option:selected').val() || null,
        sessionId: $('#ddlSession Option:selected').val() || null,
        studentId: $('#txtStudentCode').val().split('-')[0],
        isApproved: $('#ddlapprovalStatus Option:selected').val() || null
    }
    console.log(searchObj)
    $.ajax({
        url: baseURL + "importToExcelFeeDetail/getAllImportExcelDataReport",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#hideandShow').show();
                $('#dtFeeTypeList tbody tr').remove();
                var row = $('#dtFeeTypeList thead tr').clone();
                $.each(response.responseValue.coulmnList, function (i) {
                    if (this.isApprovedStatus == 'Approved') {
                        $('.td_isApprovedStatus', row).html('<span style="color:green;font-weight: bolder;"> ' + this.isApprovedStatus + '  </span>')
                    }
                    if (this.isApprovedStatus == 'Reject') {
                        $('.td_isApprovedStatus', row).html('<span style="color:red;font-weight: bolder;"> ' + this.isApprovedStatus + '  </span>')
                    }
                    if (this.isApprovedStatus == 'Pending') {
                        $('.td_isApprovedStatus', row).html('<span style="color:orange;font-weight: bolder;"> ' + this.isApprovedStatus + '  </span>')
                    }
                    $('.td_srno', row).text(i + 1);
                    $('.td_batch', row).text(this.batch);
                    $('.td_amount', row).text(this.amount);
                    $('.td_remark', row).text(this.remark);
                    $('.td_session', row).text(this.session);
                    $('.td_category', row).text(this.category);
                    $('.td_bankName', row).text(this.bankName);
                    $('.td_userName', row).text(this.userName);
                    $('.td_courseName', row).text(this.courseName);
                    $('.td_studentName', row).text(this.studentName);
                    $('.td_mobileNumber', row).text(this.mobileNumber);
                    $('.td_accountNumber', row).text(this.accountNumber);
                    $('.td_isApprovedDate', row).text(this.isApprovedDate);
                    $('.td_UTRRefChequeDD', row).text(this.uTRRefChequeDD);
                    $('.td_enrolmentNumber', row).text(this.enrolmentNumber);
                    $('.td_accountHolderName', row).text(this.accountHolderName);
                    $('.td_dateOfTransfer', row).text(this.dateOfTransfer.split('T')[0]);
                    $('.td_action', row).html('<a href="javascript:;" onclick="deleteImportExcelData(' + this.id + ')" ><img src="../images/dustbin.png" title="Delete"></a>');
                    $('#dtFeeTypeList tbody').append(row);
                    row = $('#dtFeeTypeList tbody tr:last').clone();
                });
            }
            else {
                $('#hideandShow').show();
                $('#dtFeeTypeList tbody').html("<tr><td colspan=19 style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
/*..... Delete Import Excel Data ......*/
var deleteImportExcelData = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = {
                            id: id,
                            userId: JSON.parse(localStorage.getItem('userDetails')).userId
                        };
                        $.ajax({
                            url: baseURL + "importToExcelFeeDetail/deleteImportExcelData",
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
                                    showSnackbar();
                                    resolve(response); // Resolve the promise with the response
                                    getImportExcelFeeDetailReport();

                                } else {
                                    reject(response.responseValue); // Reject with the error message
                                }
                            },
                            error: function (error) {
                                reject('Error deleting item.'); // Reject with a generic error message
                                console.error(error);
                            }
                        });
                    }
                },
                No: {
                    text: 'No',
                    action: function () {
                        reject('User cancelled'); // Reject with a cancellation message
                    }
                }
            }
        });
    });
};
/*..... Clear Controls ......*/
var clearControls = function () {
    $('#txtFeeType').val('');
    $('#isCharges').prop('checked', false);;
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
            $("#txtStudentCode").autocomplete({
                source: arrAvailableTags
            });
            if ($("#txtStudentCode").val() != "") {
            }

        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
