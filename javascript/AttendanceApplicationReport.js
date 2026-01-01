//--For Student Approval --//
$(document).ready(function () {
    getApprovalAttendance();
});
// For Get Data (Search Button) //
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
        success: function (response) {
            if (response.status == 1) {

                $('#dtAttendenceList tbody tr').remove();
                var row = $('#dtAttendenceList thead tr:last').clone();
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
                    $('#dtAttendenceList tbody').append(row);
                    row = $('#dtAttendenceList tbody tr:last').clone();
                });
            }
            else {
                clearControls();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}


//select CAST(a.inTime as date) as Time_Date
//from timeTable a
//inner join subjectMaster