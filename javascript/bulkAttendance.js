//--For Bulk Attendance --//
$(document).ready(function () {
    getSessionList();
    getCourseList();
});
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
//--Get Course List--//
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
   // BIND SEMESTER LIST IN DROPDOWN// (04-10-2023)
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
//--For Subject List (Dropdown)--//
var getsubjectList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        sessionId: $('#ddlSession option:selected').val(),
        courseId: $('#ddlCourse Option:selected').val() || null,
        semesterId: $('#ddlSemester Option:selected').val() || null,   
        groupId: $('#group option:selected').val(),
        date: $('#fromdate').val()
    }
    $.ajax({
        url: baseURL + "BulkAttendance/getlectureList",
        method: "POST",
        data: JSON.stringify(obj),
        contentType:"application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
            $('#ddlleacture option').remove();
            $('#ddlleacture').append($('<option value="" disabled selected>Select Subject</option>'));
            $.each(data.responseValue.bulkAttendance, function () {
                $('#ddlleacture').append($('<option value="' + this.timetableId + '">' + this.subjectname + '</option>'));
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
// For Get Data (For Searching Button) //
var preintime;
var preoutime;
var preStatus;
var editindate;
var editoutdate;
var status;
var finalintime;
var getSearchBulkAttendance = function () {
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        //sessionId: $('#ddlSession option:selected').val(),
        //courseId: $('#ddlCourse Option:selected ').val(),
        //semesterId: $('#ddlSemester Option:selected').val() || null,  
        //groupId: $('#group option:selected').val() || null,
        //date: $('#fromdate').val(),
        timetableId: $('#ddlleacture option:selected').val()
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
    if ($('#ddlleacture option:selected').val() == "") {
        alert("Please Provide Subject Name !!");
        return false;
    }
    $.ajax({
        url: baseURL + "BulkAttendance/getAllBulkAttendance",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            $("#divSubmit").show();
            if (response.status == 1) {
                $('#dtAttendenceList tbody tr').remove();
                //$('#dtAttendenceList tbody tr td div').remove();
                var row = $('#dtAttendenceList thead tr').clone();
                $.each(response.responseValue.bulkAttendance, function (i) {
                    $('.td_sno', row).html(i + 1);
                    $('.finalintime', row).html(this.finalAttendancetime);
                    $('.td_timetableId', row).html(this.timeTableId);
                    $('.td_TtinTime', row).html(this.ttinTime.split("T")[1]);
                    $('.td_TtoutTime', row).html(this.ttoutTime.split("T")[1]);
                    $('.td_userId', row).html(this.punchingId);
                    $('.td_studentName', row).html(this.studentname);
                    $('.td_OutTime', row).html('<input style="width:125px;text-align:center;margin-left:-20px;" type="text" value="' + this.outTime.split("T")[1] + '"  id="txtouttime' + i +'"/>');
                    $('.td_InTime', row).html('<input style = "width:125px;text-align:center;margin-left:-20px;" type="text" value="' + this.inTime.split("T")[1] + '"  id="txtintime' + i + '"/>');
                    if (this.attStatus == 'Present') {
                        $('.td_status', row).html('<select id="ddlstatus' + i + '" ><option value="">' + this.attStatus + '</option><option value="A">Absent</option></select>');
                    }
                    else {
                        $('.td_status', row).html('<select id="ddlstatus' + i + '" ><option value="">' + this.attStatus + '</option><option value="P">Present</option></select>');
                    }
                    $('.td_applicationNo', row).html('<input type="text" class="application" id="txtApplication' + i + '" ></input>');
                    $('.td_Edited', row).html(this.edited);
                    preintime = this.inTime;
                    preoutime = this.outTime;
                    preStatus = this.attStatus;
                    editindate = this.inTime.split("T")[0];
                    editoutdate = this.inTime.split("T")[0];
                    finalintime = this.finalAttendancetime
                    $('.td_selectAll', row).html('<input style="float:center;margin-left:32px;position: sticky;" type="checkbox" class="checkbox" name="radio"/>');
                    $('#dtAttendenceList tbody').append(row);
                    row = $('#dtAttendenceList tbody tr:last').clone();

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
// For Submit Attendance
var submitAttendance = function () {
    var dtAttendenceList = [];
    let sno = 0;
    var chk = $('#dtAttendenceList').find('.checkbox').is(":checked");
    if (chk == false) {
        alert(' Please select checkbox!!')
        $("#dtAttendenceList tbody tr").show();
        return;
    }
    $('#dtAttendenceList tbody tr').each(function (i) {
        sno++
        if ($(this).find('.checkbox').is(":checked") == true) {
            dtAttendenceList.push({
                id: parseInt($(this).find('.td_id').text()),
                punchingID: $(this).find('.td_userId').text(),
                applicationNo: $('#txtApplication' + i + '').val(),
                timeTableId: $(this).find('.td_timetableId').text(),
                preInTime: preintime,
                preOutTime:  preoutime,
                preStatus: preStatus,
                editedInTime: editindate + ' ' + $('#txtintime' + i + '').val(),
                editedOutTime: editoutdate + ' ' + $('#txtouttime' + i + '').val(),
                editedStatus: $('#ddlstatus'+ i +' Option:selected').text(),
            });
        }
    })
    //console.log(JSON.stringify(dtAttendenceList))
    //return;
    var loginObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        studentListB: JSON.stringify(dtAttendenceList),
    }
    if ($('#txtApplication').val() == "") {
        alert("Please Provide Application No !!")
        return false;
    }
    $.ajax({
        url: baseURL + "BulkAttendance/insertBulkAttendance",
        method: "POST",
        data: JSON.stringify(loginObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
               $("#dtAttendenceList tbody tr").remove();
               //$("#dtAttendenceList thead tr").remove();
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
//For Copy All
var copyAppNo;
var copyApplicationNo = function () {
    if ($('.checkcopyall').is(":checked") == true) {
        $('#dtAttendenceList tbody tr').each(function (i) {
            var applicationNo = $('#txtApplication' + i + '').val()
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
//For Select All//
var checkall = function () {
    $("#checkall").change(function (i) {
        var checked = $(this).is(':checked');
        if (checked) {
            $(".checkbox").each(function () {
                if ($(this).prop("checked", true)) {         
                    $('#dtAttendenceList tbody tr').each(function (i) {
                        var actualEditInTime = $(this).find('#txtintime' + i).val();
                        var actualEditOutTime = $(this).find('#txtouttime' + i).val();
                        if (actualEditInTime == '00:00:00' || actualEditOutTime == '00:00:00') {
                            $(this).find('#txtintime' + i).val($(this).find('.td_TtinTime').text());
                            $(this).find('#txtouttime' + i).val($(this).find('.td_TtoutTime').text())
                        }
                        if ($(this).find('#ddlstatus' + i + ' option:selected').text() == 'Absent') {
                            $(this).find('#ddlstatus' + i + ' option:selected').text('Present');
                        }
                        else if ($(this).find('#ddlstatus' + i + ' option:selected').text() == 'Present') {
                            $(this).find('#ddlstatus' + i + ' option:selected').text('Present');
                        }

                    });
                }
            });
        }
        else {
            $(".checkbox").each(function (i) {
                if ($(this).prop("checked", false)) {
                    getSearchBulkAttendance();
                }
            });
        }
       
    });
}





   