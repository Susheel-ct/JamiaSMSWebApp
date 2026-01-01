$(document).ready(function () {

    getAutoCompleteList();
    getTodayDate();
});


var getAutoCompleteList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        studentCode: $("#txtStudentCodeSearch").val(),

    }
    var arrAvailableTags = [];
    $.ajax({
        url: baseURL + "InternMaster/GetAllStudentByStudentCode",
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

var getInterAttendanceReport = function () {
    $('#printMe').show();
    var obj = {
        fromDate: $('#txtDateFrom').val(),
        toDate: $('#txtDateTo').val(),
        empId:$('#txtStudentCodeSearch').val().split('-')[0]
    }
    $.ajax({
        url: baseURL + "InternAttendanceReport/GetInternAttendance",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json;charset=utf-8",
        headers: {
            accessToken:JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                $("#tblInternReport tbody tr").remove();
                var val = response.responseValue.internAttendance[0];
                $('#lblEmpID').text(val.empid);
                $('#lblEmpName').text(val.empname);
                $('#lblDept').text(val.deptname);
                $('#lblDesig').text(val.designame);
                $('#lblTotalMonthDays').text(val.totalDays);
                $('#lblWorkDays').text(val.totalPresent);
                $('#lblAbsent').text(val.totalAbsent);
                $('#lblWeekOff').text(val.totalWeekOff);
                $('#lblSinglePunch').text(val.totalShortPunch);
           
                var row = $("#tblInternReport thead tr").clone();
                $.each(response.responseValue.internAttendance, function () {
                    $('.td_Date', row).text(this.date);
                    $('.td_Shift', row).text(this.shift);
                    $('.td_Sh', row).text(this.shiftMin);
                    $('.td_InTime', row).text(this.inTime);
                    $('.td_InLE', row).text(this.inLateEarly);
                    $('.td_OutTime', row).text(this.outTime);
                    $('.td_Wh', row).text(this.workedHours);
                    $('.td_OutLE', row).text(this.outLateEarly);
                    if (this.status.toLowerCase() === 'absent' || this.status.toLowerCase() === 'single punch' || this.status.toLowerCase() === 'fh present + sh absent' || this.status.toLowerCase() === 'fh absent + sh present' || this.status.toLowerCase ==='no duty' ) {
                            $('.td_Status', row).addClass('pending-status');
                        } else {
                            $('.td_Status', row).removeClass('pending-status');
                        }		
                    $('.td_Status', row).text(this.status);
                    $("#tblInternReport tbody").append(row);
                    row = $("#tblInternReport thead tr:last").clone();
                });
                getTodayDate();
            }
        },

    });
}

function printDiv(divName) {

    $('#btnPrint').hide();
    var printContents = document.getElementById(divName).innerHTML;
    //alert(printContents);
    var originalContents = document.body.innerHTML;
    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    $('#btnPrint').show();
}

var getTodayDate = function () {
    var now = new Date();
    var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    var day = days[now.getDay()];
    var date = now.getDate();
    var month = months[now.getMonth()];
    var year = now.getFullYear();
    var hours = now.getHours();
    var minutes = now.getMinutes();
    var ampm = hours >= 12 ? 'pm' : 'am';

    hours = hours % 12;
    hours = hours ? hours : 12; // Handle midnight (0 hours)
    minutes = minutes < 10 ? '0' + minutes : minutes;

    var formattedDateTime = day + ', ' + date + ' ' + month + ', ' + year + ' ' + hours + ':' + minutes + ' ' + ampm;

    $('#lblDateTime').text(formattedDateTime)
    console.log(formattedDateTime);

}