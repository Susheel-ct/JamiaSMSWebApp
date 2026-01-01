//--For Student Approval --//
$(document).ready(function () {
    getApprovalAttendanceReport();
});
// For Get Data (Search Button) //
var getApprovalAttendanceReport = function () {
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    $.ajax({
        url: baseURL + "AddAndSubtractAttendance/getaddAndSubtractAttendanceApprovalReport",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtAttendenceList tbody tr').remove();
                var row = $('#dtAttendenceList thead tr').clone();
                $.each(response.responseValue.attendanceList, function (i) {
                    $('.td_id', row).html(this.id);
                    $('.td_srno', row).html(i + 1);
                    $('.td_course', row).html(this.course);
                    $('.td_semester', row).html(this.semsester);
                    $('.td_stdname', row).html(this.studentName);
                    $('.td_groupName', row).html(this.groupName);
                    $('.td_lecture', row).html(this.subjectname);
                    $('.td_fromdate', row).html(this.fromdate);
                    $('.td_todate', row).html(this.todate);
                    $('.td_Noaddition', row).html(this.noofadd);
                    $('.td_type', row).html(this.addtype);
                    $('.td_applicationNo', row).html(this.applicationNo);
                    $('.td_remark', row).html(this.remark);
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