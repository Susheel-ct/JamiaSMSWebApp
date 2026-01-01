$(document).ready(function () {
    getSessionList();
    getCourseList();
    getBatchList();
});
//---Start Batch List----//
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
//--For Session List--//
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
            $('#ddlSession').append($('<option value="" disabled selected>Session</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND COURSE IN DROPDOWN LIST //
var getCourseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        role: JSON.parse(localStorage.getItem('userDetails')).role
    }
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">Course*</option>'));

            $.each(data.responseValue.courseMaster, function () {

                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--Get Group list--//
var getgroupList = function () {
    $('#group option').remove();
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        //courseId: $('#ddlCourses').val()
        courseId: $('#ddlCourse Option:selected').val(),
    }
    $.ajax({
        url: baseURL + "DailyAttendanceReport/getgroupList",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {

                $('#group option').remove();
                $('#group').append($('<option value="" disabled selected>Group</option>'));

                $.each(response.responseValue.groupList, function () {

                    $('#group').append($('<option value="' + this.groupId + '">' + this.groupName + '</option>'));
                });

            }
            else {

            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getSemList = function () {
    if ($('#ddlCourse option:selected').val() !== 'select' && $('#ddlCourse option:selected').val() !== 0) {
        var semObj = {
            courseId: $('#ddlCourse option:selected').val() || id,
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
                $('#ddlSemester').append($('<option value="">Semester*</option>'));
                $.each(data.responseValue.semesterMaster, function () {
                    $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                });
            }, complete: function () {
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
}
//--For Student List (Dropdown)--//
var getLectureList = function () {
    var obj = {
       /* collegeId: JSON.parse(localStorage.getItem('userDetails')).collegeId,*/
        role: JSON.parse(localStorage.getItem('userDetails')).role,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        batchId: $('#ddlBatch Option:selected').val(),
        sessionId: $('#ddlSession option:selected').val(),
        courseId: $('#ddlCourse Option:selected').val(),
        groupId: $('#group option:selected').val(),
        semesterId: $('#ddlSemester Option:selected').val(),
        fromdate: $('#fromdate').val()
    }
    $.ajax({
        url: baseURL + "ManualAttendance/getLectureList",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddllecture option').remove();
            $('#ddllecture').append($('<option value="" disabled selected>--Select--</option>'));
            $.each(data.responseValue.manualAttendance, function () {
                $('#ddllecture').append($('<option value="' + this.timeTableId + '">' + this.subjectName + '</option>'));

            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--For Reset--//
var clearAllControls = function () {
    window.location.reload();
}

var attendanceDate;
var inTime;
var outTime;
var employeeId;
var timeId;
var getSearchStudentList = function () {
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        timetableId: $('#ddllecture option:selected').val()
    }
    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() == "") {
        alert("Please Provide Semester Detail !!");
        return false;
    }
    if ($('#fromdate').val() == "") {
        alert("Please Provide From Date Detail!!");
        return false;
    }
    if ($('#ddllecture option:selected').val() == "") {
        alert("Please Provide Lecture Name !!");
        return false;
    }
    $.ajax({
        url: baseURL + "ManualAttendance/getAllManualAttendance",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $("#divSubmit").show();
                $('#dtAttendenceList tbody tr').remove();
                var row = $('#dtAttendenceList thead tr').clone();
                $.each(response.responseValue.manualAttendance, function (i) {
                    $('.td_sno', row).html(i + 1);
                    $('.td_studentId', row).html(this.studentId);
                    $('.td_employeeId', row).html(this.employeeId);
                    $('.td_attendanceDate', row).html(this.attendanceDate);
                    $('.td_timetableId', row).html(this.timeTableId);
                    $('.td_studentName', row).html(this.studentname);
                    $('.td_studentCode', row).html(this.studentCode);
                    $('.td_OutTime', row).html('<input type="text" value="' + this.outTime.split("T")[1] + '"  id="txtouttime' + i + '" class="col-md-12 inputFeild"/>');
                    $('.td_InTime', row).html('<input type="text" value="' + this.inTime.split("T")[1] + '"  id="txtintime' + i + '" class="col-md-12 inputFeild"/>');
                    $('.td_status', row).html('<input type="text" class="application col-md-12 inputFeild" id="ddlstatus' + i + '" ></input>');

                    $('.td_status', row).html('<input type="checkbox" class="application col-md-12" id="ddlstatus' + i + '" ></input>');
                    //$('.td_selectAll', row).html('<input style="float:center;margin-left:32px;position: sticky;" type="checkbox" class="checkbox" name="radio"/>');


                    $('#dtAttendenceList tbody').append(row);
                    row = $('#dtAttendenceList tbody tr:last').clone();
                    editindate = this.inTime.split("T")[0];
                    editoutdate = this.inTime.split("T")[0];
                    inTime = this.inTime.split("T")[1]
                    outTime = this.outTime.split("T")[1]
                    employeeId = this.employeeId
                    timeId = this.timeTableId
                });
            }
            else {
                alert("No Record Found!!");
            }
        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var copyAppNo;
var copyApplicationNo = function () {
    if ($('.checkcopyall').is(":checked") == true) {
        $('#dtAttendenceList tbody tr').each(function (i) {
            var applicationNo = $('#ddlstatus' + i + '').val()
            $('.application').val(applicationNo)
        });
    }
    else {
        $('#dtAttendenceList tbody tr').each(function (i) {
            var applicationNo = '';
            $('.application').val(applicationNo)
        });
    }
}
var attendStatus;
var submitAttendance = function () {
    var dtAttendenceList = [];
    var dtteacherList = [];
    var sno = 0;
    dtAttendenceList.push({
        id: 0,
        timeTableId: timeId,
        studentId: employeeId,
        inTime: editindate +' '+inTime,
        outTime: editoutdate +' '+outTime,
        attendanceStatus: 'P'
    });
    $('#dtAttendenceList tbody tr').each(function (i) {
        if ($(this).find('.application').is(":checked") == true) {
            attendStatus = 'P'; // Present
        }
        if ($(this).find('.application').is(":checked") == false) {
            attendStatus = 'A'; // Absent
        }
        dtAttendenceList.push({
            id: i + 1,
            timeTableId: $(this).find('.td_timetableId').text(),
            studentId: $(this).find('.td_studentCode').text(),
            inTime: editindate + ' ' + $('#txtintime' + i + '').val(),
            outTime: editoutdate + ' ' + $('#txtouttime' + i + '').val(),
            attendanceStatus: attendStatus
        });
    })
    //alert(JSON.stringify(dtAttendenceList));
    //return;
    var loginObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        attendanceList: JSON.stringify(dtAttendenceList),
    }
    $.ajax({
        url: baseURL + "ManualAttendance/insertManualAttendance",
        method: "POST",
        data: JSON.stringify(loginObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $("#dtAttendenceList tbody tr").remove();
                $("#btnSubmit").remove();
                alert('Successfully Saved !!');
                clearAllControls();
            }
            else {
                alert('No Data Found!!');
                $("#subjectUpdate tbody tr").remove();
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}