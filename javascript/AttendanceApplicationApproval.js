//--For Student Approval --//
$(document).ready(function (){
    getApprovalAttendance();
});
// For Get Data (Search Button) //
var punchingId;
var timeTableId;
var getApprovalAttendance = function () {
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    $.ajax({
        url: baseURL + "ManualAttendance/getattendanceForApproval",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        beforeSend: function () {
            $('#loader').show();
        },
        success: function (response) {
            if (response.status == 1) {
                $('#loader').hide();



                $('#dtAttendenceList tbody tr').remove();
                var row = $('#dtAttendenceList thead tr').clone();
                $.each(response.responseValue.manualAttendance, function (i) {
                    $('.td_id', row).html(this.id);
                    $('.td_srno', row).html(i + 1);
                    $('.td_course', row).html(this.course);
                    $('.td_Semester', row).html(this.semester);
                    $('.td_timeId', row).html(this.timeTableID);
                    $('.td_applicationNo', row).html(this.applicationNo);
                    $('.td_stdname', row).html(this.studentName);
                    $('.td_punchingId', row).html(this.punchingID);
                    $('.td_date', row).html(this.date.split("T")[0]);
                    $('.td_lecture', row).html(this.subjectname);
                    $('.td_actualTime', row).html(this.actualInOutTime);
                    $('.td_editedTime', row).html(this.editedInOutTime);
                    $('.td_remark', row).html(this.remark)
                    punchingId = this.punchingID;
                    timeTableId = this.timeTableID
                    /* $('.td_action', row).html('<i class="fa fa-check" class="isApprove" aria-hidden="true" style= "margin:0 0px; padding:7px 13px;color:green;" tittle="Approve" onclick="UpdateAttendance(' + this.id + ',' + 1 + ')" ></i><i class="fa fa-times" aria-hidden="true" tittle="Reject" class="isApprove" style="margin:0 0px;padding:7px 13px;color:red" id ="reject" onclick="UpdateAttendance(' + this.id + ',' + 2 +')"></i>')*/
                    $('.td_action', row).html('<i class="fa fa-check" class="isApprove" aria-hidden="true" style= "margin:0 0px; padding:7px 13px;color:green;" tittle="Approve" onclick="UpdateAttendance(' + this.id + ',' + 1 + ',' + this.punchingID + ',' + this.timeTableID + ')" ></i><i class="fa fa-times" aria-hidden="true" tittle="Reject" class="isApprove" style="margin:0 0px;padding:7px 13px;color:red" id ="reject" onclick="UpdateAttendance(' + this.id + ',' + 2 + ',' + this.punchingID + ',' + this.timeTableID + ')"></i>');
                    $('.td_selectAll', row).html('<input style="float:center;text-align:center" type="checkbox" class="checkbox" name="languages"/>');
                    $('#dtAttendenceList tbody').append(row);
                    row = $('#dtAttendenceList tbody tr:last').clone();
                });
                //$('#checkAll').prop('checked', false);
            }
            else {
                clearControls();
                //alert("No Record Found!!");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
 //For Approve or Reject //
var selectapprove = [];
//For Approve or Reject //
//var UpdateAttendance = function (id, i) {
//    if (i == "1") {
//        var obj = {
//            isApproved: 1,
//            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
//            id: id,
//            timeTableID: timeTableId,
//            punchingID: punchingId,
//        }
//        alert('Attendance Approve!!');

//    }
//    else if (i == "2") {
//        var obj = {
//            isApproved: 0,
//            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
//            id: id,
//            timeTableID: timeTableId,
//            punchingID: punchingId,
//        }
//        alert('Attendance Reject !!')
//    }
//    $.ajax({
//        url: baseURL + "ManualAttendance/updateAttendance",
//        method: "POST",
//        data: JSON.stringify(obj),
//        contentType: "application/json; charset=utf-8",
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//        },
//        success: function (response) {
//            console.log(response)
//            if (response.status == 1) {
//                clearControls();
//                getApprovalAttendance();
//            }
//            else {
//                alert('Not Approve !!');
//            }

//        }, complete: function () {
//        }, error: function (error) {
//            alert(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });

//}
//For Approve or Reject //
var UpdateAttendance = function (id, i, punchingID, timeTableID) {
    if (i == "1") {
        var obj = {
            isApproved: 1,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            id: id,
            timeTableID: timeTableID,
            punchingID: punchingID,
        }
        alert('Attendance Approve!!');
    }
    else if (i == "2") {
        var obj = {
            isApproved: 0,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            id: id,
            timeTableID: timeTableID,
            punchingID: punchingID,
        }
        alert('Attendance Reject !!')
    }
    console.log(obj)
    $.ajax({
        url: baseURL + "ManualAttendance/updateAttendance",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            console.log(response)
            if (response.status == 1) {
                clearControls();
                getApprovalAttendance();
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
var clearAllControls = function () {
    window.location.reload();
}
 //For Approve or Reject in bulk//
var insertAttendanceBulk = function (i) {
    var dtAttendanceList=[];
    var sno = 0;
    var chk = $('#dtAttendenceList').find('.checkbox').is(":checked");
    if (chk == false) {
        console.log(chk);
        alert(' Please Select checkbox!!')
        $("#dtAttendenceList tbody tr").show();
        return;
    }
    if (i == "1") {
        $('#dtAttendenceList tbody tr').each(function () {
            sno++
            if ($(this).find('.checkbox').is(":checked") == true) {
                dtAttendanceList.push({
                    id: parseInt($(this).find('.td_id').text()),
                    isApproved: 1,
                    timeTableID: $(this).find('.td_timeId').text(),
                    punchingID: $(this).find('.td_punchingId').text(),
                });
            }
        })
    }
    else if (i == "2") {
        $('#dtAttendenceList tbody tr').each(function () {
            sno++
            if ($(this).find('.checkbox').is(":checked") == true) {
                dtAttendanceList.push({
                    id: parseInt($(this).find('.td_id').text()),
                    isApproved: 0,
                    timeTableID: $(this).find('.td_timeId').text(),
                    punchingID: $(this).find('.td_punchingId').text(),
                });
            }
        })
       
    }
    var obj = {
        attendanceList: JSON.stringify(dtAttendanceList),
         userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    //alert(JSON.stringify(dtAttendanceList))
    $.ajax({
        url: baseURL + "ManualAttendance/updateInBulk",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            console.log(response)
            if (response.status == 1) {
                getApprovalAttendance();
                $("#dtAttendenceList tbody tr").remove();
                alert('Successfully Saved!!');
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




