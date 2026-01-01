var DailyAttendanceReportById = 0;
$(document).ready(function () {
    getLocationList();
});
var getLocationList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "LocationMaster/getAllLocationMaster",
        method: "POST",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(obj),
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        success: function (data, headers) {
            $('#ddlLocation option').remove();
            $('#ddlLocation').append($('<option value="">All</option>'));
            $.each(data.responseValue.locationMaster, function () {
                $('#ddlLocation').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
var getAllTimeTable = function () {
    var $myForm = $('#frmDailyAttendanceReport');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        if ($('#isextra').is(":checked")) {
            var isExtra = 1;
        }
        else {
            var isExtra = null;
        }
        var obj = {
            role: JSON.parse(localStorage.getItem('userDetails')).role,
            locationId: $('#ddlLocation option:selected').val(), //locationId == '0' ? null : locationId,
            fromdate: $('#txtFromDate').val(),
            todate: $('#txtToDate').val(),
            isExtraClass: isExtra,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        };
       
        $.ajax({
            /* url: baseURL + "AttendanceReport/getAllTimeTable",*/
            url: baseURL + "DailyAttendanceReport/getAllTimeTable",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            statusCode: {
                401: function (response) {
                    window.DailyAttendanceReport.href = "../index.html";
                }
            },
            success: function (response) {
                if (response.responseValue != null) {
                    if (response.status == 1) {
                        $("#dtTimeTableList tbody tr").remove();
                        var row = $("#dtTimeTableList thead tr").clone();
                        $.each(response.responseValue.attendanceList, function (i) {
                            $('.td_Srno', row).text(i + 1);
                            $('.td_Date', row).text(this.date);
                            $('.td_timetableId', row).text(this.timeTableId);
                            $('.td_classgroupName', row).text(this.groupName);
                            $('.td_Subject', row).text(this.subjectName);
                            $('.td_Course', row).text(this.courseName);
                            $('.td_Session', row).text(this.session);
                            $('.td_InTime', row).text(this.inTime);
                            $('.td_OutTime', row).text(this.outTime);
                            $('.td_teachereName', row).text(this.teacherName);
                            $('.td_extraClass', row).text(this.extraClassRemark);
                            $('.td_Location', row).text(this.locationName);
                            $('.td_ProcessStatus', row).text(this.processStatus);
                            /* $('.td_Action', row).html('<a href="javascript:"; onclick="viewDailyAttendance(' + this.timeTableId + ')" ><img src="../images/opened-eye.png" title="View Daily Attandance"></a> ');*/
                            // AB (20-12-2024)
                            $('.td_Action', row).html('<a href="javascript:"; onclick="dailyAttendanceReportModal(' + this.timeTableId + ')" ><img src="../images/opened-eye.png" title="View Daily Attandance"></a> ');
                            // AB (20-12-2024)
                            $("#dtTimeTableList tbody").append(row);
                            row = $("#dtTimeTableList thead tr:last").clone();
                        });
                    }
                    else {
                        alert(response.responseValue);
                    }
                }
                else {
                    $('#dtTimeTableList tbody').html("<tr><td colspan='" + $("#dtTimeTableList thead tr:first td").length + "' style='text-align:center;color:red'>No Record Found</td></tr>");
                }
            }, complete: function () {
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }

};
var dailyAttendanceReportModal = function (timeTableId) {
    var obj = {
        timeTableId: timeTableId,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        studentId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "DailyAttendanceReport/getAllStudentWiseSubjectAttendance",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.DailyAttendanceReport.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.responseValue != null) {
                if (response.status == 1) {
                    $("#dtDailyAttendanceReportList tbody tr").remove();
                    var row = $("#dtDailyAttendanceReportList thead tr").clone();
                    var collegeLogo = JSON.parse(localStorage.getItem('userDetails')).collegeLogo;
                    var collegeName = JSON.parse(localStorage.getItem('userDetails')).collegeName;
                    var groupname = response.responseValue.attendanceList[0].groupName;
                    var courseName = response.responseValue.attendanceList[0].courseName;
                    var session = response.responseValue.attendanceList[0].session;
                    //$('#viewColgPhoto').html('<img style="width: 70px;" src="' + collegeLogo+'" alt="No Logo Available">');
                    $('#college').text(collegeName);
                    $('.td_groupName ').text(groupname);
                    $('.td_Course').text(courseName);
                    $('#td_SubjectName').text(response.responseValue.attendanceList[0].subjectName);
                    $('.td_Session').text(session);
                    var teacherDetails = '';
                    if (response.responseValue.attendanceList[0].teacherDetails != '') {
                        teacherDetails = JSON.parse(response.responseValue.attendanceList[0].teacherDetails);
                        $('#spn_Teacher').text(teacherDetails[0].teacherName + '(' + teacherDetails[0].punchingId + ')' + ':' + ' ' + teacherDetails[0].attstatus)
                    }
                    else {
                        $('#spn_Teacher').text('--');
                    }
                    $.each(response.responseValue.attendanceList, function (i) {
                        if (this.isExtraClass == 1) {
                            $('.spnExtraClass').show();
                        }
                        else {
                            $('.spnExtraClass').hide();
                        }
                        $('.td_Srno', row).text(i + 1);
                        $('.td_PuchingId', row).text(this.punchingId);
                        $('.td_Name', row).text(this.studentname);
                        $('.td_EnrollmentNo', row).text(this.studentId);
                        $('.td_Date', row).text(this.date);

                        $('.td_InTime', row).text(this.inTime);
                        $('.td_OutTime', row).text(this.outTime);
                        $('.td_Status', row).text(this.attstatus);
                        $("#dtDailyAttendanceReportList tbody").append(row);
                        row = $("#dtDailyAttendanceReportList thead tr:last").clone();
                    });
                    $('#mdlDailyAttendanceReport').modal('show');
                }
                else {
                    alert(response.responseValue);
                }
            }
            else {
                $('#dtDailyAttendanceReportList tbody').html("<tr><td colspan='" + $("#dtDailyAttendanceReportList thead tr:first td").length + "' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
            $('#divDailyAttendance').show();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
var viewDailyAttendance = function (timeTableId) {
    window.open("AttendanceReport.html?id=" + timeTableId);
};
var dailyAttendanceReport = function (timeTableId) {
    var obj = {
        timeTableId: timeTableId,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        studentId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "DailyAttendanceReport/getAllStudentWiseSubjectAttendance",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.DailyAttendanceReport.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.responseValue != null) {
                if (response.status == 1) {
                    $("#dtDailyAttendanceReportList tbody tr").remove();
                    var row = $("#dtDailyAttendanceReportList thead tr").clone();
                    var collegeLogo = JSON.parse(localStorage.getItem('userDetails')).collegeLogo;
                    var collegeName = JSON.parse(localStorage.getItem('userDetails')).collegeName;
                    var groupname = response.responseValue.attendanceList[0].groupName;
                    var courseName = response.responseValue.attendanceList[0].courseName;
                    var session = response.responseValue.attendanceList[0].session;
                    //$('#viewColgPhoto').html('<img style="width: 70px;" src="' + collegeLogo+'" alt="No Logo Available">');
                    $('#college').text(collegeName);
                    $('.td_groupName ').text(groupname);
                    $('.td_Course').text(courseName);
                    $('#td_SubjectName').text(response.responseValue.attendanceList[0].subjectName);
                    $('.td_Session').text(session);
                    var teacherDetails = '';
                    if (response.responseValue.attendanceList[0].teacherDetails != '') {
                        teacherDetails = JSON.parse(response.responseValue.attendanceList[0].teacherDetails);
                        $('#spn_Teacher').text(teacherDetails[0].teacherName + '(' + teacherDetails[0].punchingId + ')' + ':'+' ' + teacherDetails[0].attstatus)
                    }
                    else {
                        $('#spn_Teacher').text('--');
                    }
                    $.each(response.responseValue.attendanceList, function (i) {
                        if (this.isExtraClass == 1) {
                            $('.spnExtraClass').show();
                        }
                        else {
                            $('.spnExtraClass').hide();
                        }
                        $('.td_Srno', row).text(i + 1);
                        $('.td_PuchingId', row).text(this.punchingId);
                        $('.td_Name', row).text(this.studentname);
                        $('.td_EnrollmentNo', row).text(this.studentId);
                        $('.td_Date', row).text(this.date);
                        
                        $('.td_InTime', row).text(this.inTime);
                        $('.td_OutTime', row).text(this.outTime);
                        $('.td_Status', row).text(this.attstatus);
                        $("#dtDailyAttendanceReportList tbody").append(row);
                        row = $("#dtDailyAttendanceReportList thead tr:last").clone();
                    });
                }
                else {
                    alert(response.responseValue);
                }
            }
            else {
                $('#dtDailyAttendanceReportList tbody').html("<tr><td colspan='" + $("#dtDailyAttendanceReportList thead tr:first td").length + "' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
            //$('#modalDailyAttendanceReport').modal('show');
            $('#divDailyAttendance').show();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
var emptyControls = function () {
    $("select#ddlLocation").val('');
    $('input').val('');
    $("#dtDailyAttendanceReportList tbody tr").remove();
};
function printReport() {
    var panel = document.getElementById("dtDailyAttendanceReportList");
    var printWindow = window.open();
    //printWindow.document.write('<div class="row" id="divv" style="text-align: center; font-size: x-large;margin-bottom:1%;font-weight: bold;">Thesis Progress Report</div>');
    printWindow.document.write('<html><head><title></title>');
    printWindow.document.write('</head><body><img src="../images/eraLogo.png" width="42" height="42"><h1 style="text-align: center; font-size: x-large;margin-bottom:1%;font-weight: bold;">Daily Attendance Report</h1>');
    printWindow.document.write(panel.outerHTML);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
}
function convertDate(inputFormat) {
    function pad(s) { return (s < 10) ? '0' + s : s; }
    var d = new Date(inputFormat);
    return [pad(d.getDate()), pad(d.getMonth() + 1), d.getFullYear()].join('/');
}
//--For Reset--//
var clearAllControls = function () {
    window.location.reload();
}
