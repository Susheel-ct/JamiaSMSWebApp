$(document).ready(function () {
});
// For Get Student Attendance Report
var getStudentAttendanceReport = function () {
    if ($('#txtFromDate ').val() == "") {
        alert("Please Provide From Date Detail!!");
        return false;
    }
    if ($('#txtToDate ').val() == "") {
        alert("Please Provide To Date Detail!!");
        return false;
    }
    var searchObj = {
        FromDate: $('#txtFromDate').val(),
        ToDate: $('#txtToDate').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        collegeId: JSON.parse(localStorage.getItem('userDetails')).collegeId
    }
    console.log(searchObj)
    $.ajax({
        url: baseURL + "studentAttendanceReport/getStudentAttendance",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        beforeSend: function () {
            $('#loader').show();
        },
        success: function (response) {
            console.log('A')
            console.log(response.responseValue.attendanceReport)
            $('#loader').hide();
            if (response.status == 1) {
                $('#tableShow').show();
                $('#dtStudentAttendanceReport tbody tr:last').remove();
                var row = $('#dtStudentAttendanceReport thead tr:last').clone();
                var fromDate = $('#txtFromDate').val();
                var toDate = $('#txtToDate').val();
                $.each(response.responseValue.attendanceReport, function (i) {
                    console.log('B')
                    console.log(response.responseValue.attendanceReport)
                    if (this.status == 'Single Punch' || this.status == 'Absent') {
                        $('.td_status', row).html('<span style="color:red;">' + this.status + '</span>');
                    }
                    else {
                        $('.td_status', row).html(this.status)
                    }
                    $('#spn_fromdate').html(fromDate.split("-")[2] + '-' + fromDate.split("-")[1] + '-' + fromDate.split("-")[0]);
                    $('#spn_today').html(toDate.split("-")[2] + '-' + toDate.split("-")[1] + '-' + toDate.split("-")[0]);
                    $('.td_srno', row).text(i + 1);
                    $('.td_Date', row).html(this.date)
                    $('.td_shift', row).html(this.shift)
                    $('.td_shiftHour', row).html(this.shiftMin)
                    $('.td_InTime', row).html(this.inTime)
                    $('.td_OutTime', row).html(this.outTime)
                    $('.td_workedHours', row).html(this.workedHours)
                    $('#dtStudentAttendanceReport tbody').append(row);
                    row = $('#dtStudentAttendanceReport tbody tr:last').clone();
                });
            }
            else {
                $('#loader').hide();
                $('#tableShow').hide();
                alert("No Record Found!!")
                $('#dtStudentAttendanceReport tbody tr').remove();
            }
        }, complete: function () {
        }, error: function (error) {
            $('#loader').hide();
            $('#tableShow').hide();
            alert(error.responseJSON.exceptionMessage);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// --For Reset--//
var clearAllControls = function () {
    window.location.reload();
}