$(document).ready(function () {
    getBatchList();
    getCourseList();
    getStudentDataForApproval();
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
/*..... Get Import Excel Fee Detail Report  ......*/
var getStudentDataForApproval = function () {
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        batchId: $('#ddlBatch Option:selected').val() || null,
        courseId: $('#ddlCourse Option:selected').val() || null
    }
    console.log(searchObj)
    $.ajax({
        url: baseURL + "importToExcelFeeDetail/getAllImportExcelDataForApproval",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        beforeSend: function () {
            $('#loader').show(); 
        },
        success: function (response) {
            $('#loader').hide(); 
            if (response.status == 1) {
                $('.approvalButton').show();
                $('#dtStudentList tbody tr').remove();
                var row = $('#dtStudentList thead tr').clone();
                $.each(response.responseValue.coulmnList, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_id', row).html(this.id);
                    $('.td_batch', row).text(this.batch);
                    $('.td_amount', row).text(this.amount);
                    $('.td_session', row).text(this.session);
                    $('.td_category', row).text(this.category);
                    $('.td_bankName', row).text(this.bankName);
                    $('.td_courseName', row).text(this.courseName);
                    $('.td_studentName', row).text(this.studentName);
                    $('.td_mobileNumber', row).text(this.mobileNumber);
                    $('.td_accountNumber', row).text(this.accountNumber);
                    $('.td_UTRRefChequeDD', row).text(this.uTRRefChequeDD);
                    $('.td_enrolmentNumber', row).text(this.enrolmentNumber);
                    $('.td_accountHolderName', row).text(this.accountHolderName);
                    $('.td_dateOfTransfer', row).text(this.dateOfTransfer.split('T')[0]);
                    $('.td_remark', row).html('<input type="text" class="remark inputFeild" id="txtremark' + i + '" ></input>');
                    $('.td_selectAll', row).html('<input style="float:center;text-align:center;" type="checkbox" class="checkbox" name="languages"/>');
                    $('#dtStudentList tbody').append(row);
                    row = $('#dtStudentList tbody tr:last').clone();
                });
            }
            else {
                $('.approvalButton').hide();
                $('#dtStudentList').show();
                $('#dtStudentList tbody').html("<tr><td colspan=16 style='text-align:center;color:red;font-weight: bold;'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
/*.....For Submit Approve and Reject Student Fee Status .....*/
var approveAndRejectStudentList = function (i) {
    var dtStudentList = [];
    var sno = 0;
    var chk = $('#dtStudentList').find('.checkbox').is(":checked");
    if (chk == false) {
        console.log(chk);
        alert(' Please Select checkbox!!')
        $("#dtStudentList tbody tr").show();
        return;
    }
    if (i == "1") {
        $('#dtStudentList tbody tr').each(function (i) {
            sno++
            if ($(this).find('.checkbox').is(":checked") == true) {
                dtStudentList.push({
                    id: parseInt($(this).find('.td_id').text()),
                    isApproved: 1,
                    isApprovedBy: JSON.parse(localStorage.getItem('userDetails')).userId,
                    remark: $(this).find('#txtremark' + i + '').val()
                });
            }
        })
    }
    else if (i == "2") {
        $('#dtStudentList tbody tr').each(function (i) {
            sno++
            if ($(this).find('.checkbox').is(":checked") == true) {
                dtStudentList.push({
                    id: parseInt($(this).find('.td_id').text()),
                    isApproved: 2,
                    isApprovedBy: JSON.parse(localStorage.getItem('userDetails')).userId,
                    remark: $(this).find('#txtremark' + i + '').val()
                });
            }
        })
    }
    var obj = {
        dtStudentList: JSON.stringify(dtStudentList),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    console.log(JSON.stringify(dtStudentList))

    $.ajax({
        url: baseURL + "importToExcelFeeDetail/updateApprovalDetail",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            console.log(response)
            if (response.status == 1) {
               
                alert('Successfully Saved!!');
                approveAndRejectStudentList();
              
                clearAllControls();
            }
            else {
                alert('Not Approve !!');
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
/*..... For Clear Controls ......*/
var clearAllControls = function () {
    window.location.reload();
}
