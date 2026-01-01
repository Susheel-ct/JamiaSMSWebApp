$(document).ready(function () {
    getAbsentstudent();
});
// For Get Data (Search Button) //
var getAbsentstudent = function () {
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    $.ajax({
        url: baseURL + "SendSMS/getAbsentStudentData", 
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
                    $('.td_session', row).html(this.sessionName);
                    $('.td_course', row).html(this.courseName);
                    $('.td_groupName', row).html(this.groupName);
                    $('.td_timeId', row).html(this.timetableId);
                    $('.td_SubjectName', row).html(this.subjectName);
                    $('.td_Subjecttype', row).html(this.subjectSubType);
                    $('.td_location', row).html(this.locationName);
                    $('.td_inTime', row).html(this.intime);
                    //$('.td_action', row).html(this.);
                    $('.td_action', row).html('<a href="javascript:;" onclick="GetStudentSubjectAttendance(' + this.timetableId + ',' +  ')"><img src="../images/opened-eye.png" title="Generate SMS"></a>');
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
//For Absent Student List (IN POPOUP FORM)
var GetStudentSubjectAttendance = function (timetableId) {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        timetableId: timetableId,
    }
    $.ajax({
        url: baseURL + "SendSMS/getStudentList",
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
                $('#dtAbsentAttendenceList tbody tr').remove();
                var row = $('#dtAbsentAttendenceList thead tr').clone();
                $.each(response.responseValue.attendanceList, function (i) {
                    $('.td_sno',row).html(i + 1);
                    $('.td_stdName', row).html(this.studentName);
                    $('.td_AttStatus', row).html(this.attendanceStatus);
                    $('.td_stdMobNo', row).html(this.mobileNo);
                    $('.td_punchingId', row).html(this.punchingId);
                    $('.td_timetableId', row).html(this.timeTableId);
                    $('.td_SubjectId', row).html(this.subjectId);
                    $('.td_groupId', row).html(this.groupId);
                    $('.td_semId', row).html(this.semesterId);
                    $('#attendaneDate').html(this.date.split("T")[0].split("-").reverse().join("-"));
                    $('#td_CourseName').html(this.courseName);
                    $('#intime').html(this.intime);
                    $('#td_Subleacture').html(this.subjectName);
                    $('#td_groupName').html(this.groupName);
                    //timetableID = this.timeTableId;
                    //subjectID = this.subjectId;
                    //groupID = this.groupID;
                    //stdName = this.studentName;
                    $('.td_selectAll', row).html('<input style="float:center;text-align:center" type="checkbox" class="checkbox" name="languages"/>');
                    $('#dtAbsentAttendenceList tbody').append(row);
                    row = $('#dtAbsentAttendenceList tbody tr:last').clone();
                    $('#modalStudentInfo').modal('show');
                });
               
            }
            else {
                alert(response.status);
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// For Reset //
var clearAllControls = function () {
    window.location.reload();
}
//---for send sms--//
var sendMessage = function () {
    var chk = $('#dtAbsentAttendenceList').find('.checkbox').is(":checked");
    if (chk == false) {
        console.log(chk);
        alert(' Please Select checkbox!!')
       
        return;
    }
    var arrStudentData = [];
    var timetableID
    var subjectID
    var groupID
    var stdName
    var semester
    var mobile 
    var punId
    //--insert student punching id and mobile number in array--//
    $('#dtAbsentAttendenceList tbody tr').each(function (i) {
        if ($(this).find('.checkbox').is(':checked') == true) {
            punId = $(this).find('.td_punchingId').text(),
            stdName = $(this).find('.td_stdName').text(),
            timetableID = $(this).find('.td_timetableId').text(),
            subjectID = $(this).find('.td_SubjectId').text(),
            groupID = $(this).find('.td_groupId').text(),
            semester = $(this).find('.td_semId').text(),
            mobile = $(this).find('.td_stdMobNo').text(),
            arrStudentData.push({
                date: $('#attendaneDate').text(),
                time: $('#intime').text(),
                mob: $(this).find('.td_stdMobNo').text(),
                punchingId: $(this).find('.td_punchingId').text(),
                subject: $('#td_Subleacture').text()
            });
        }
    });
    //console.log(arrStudentData);
    //return false;
    var obj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            attendanceList: JSON.stringify(arrStudentData),
             punchingId: punId,
            name: stdName,
            timeTableId: timetableID,
            subjectId: subjectID,
            subjectName: $('#td_Subleacture').text(),
            mobileNo: mobile,
            intime: $('#intime').text(),
            lecturedate: $('#attendaneDate').text(),
            groupId: groupID,
            semesterId: semester,
        }
    console.log(JSON.stringify(arrStudentData));
    console.log(obj);
    $.ajax({
            url: baseURL + "SendSMS/sendSMStoAbsentStudent",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                console.log(response)
                if (response.status == 1) {
                    $("#dtAbsentAttendenceList tbody tr").remove();
                    alert('Successfully Send!!');
                    clearAllControls();
                   // $('#modalStudentInfo').modal('hide');
                }
                else {
                    alert('SMS not Send !!');
                }

            }, complete: function () {
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
}












































//For insert//
//var submitAttendance = function () {
//    var loginObj = {
//        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
//        punchingId: $(this).find('.td_punchingId').text(),
//        name: stdName,
//        attendanceStatus: 'A',
//        timeTableId: timetableID,
//        subjectId: subjectID,
//        subjectName: $('#td_Subleacture').text(),
//        mobileNo: $(this).find('.td_stdMobNo').text(),
//        intime: $('#intime').text(),
//        lecturedate: $('#attendaneDate').text(),
//        groupId: groupID,
//    }
//    $.ajax({
//        url: baseURL + "/",
//        method: "POST",
//        data: JSON.stringify(loginObj),
//        contentType: "application/json; charset=utf-8",
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//        },
//        success: function (response) {
//            if (response.status == 1) {
//                alert('Successfully Saved !!');
//                clearControls();
//            }
//            else {
//                alert('No Data Found!!');
//                $("#subjectUpdate tbody tr").remove();
//            }

//        }, complete: function () {
//        }, error: function (error) {
//            alert(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });
//}
