$(document).ready(function () {
    getSessionList();
    getCourseList();
});
var initMultiselect = function () {
    $("#ddlSubjectss").multiselect('destroy');
    $('#ddlSubjectss').multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: true,
        nonSelectedText: 'Select Subject',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300
    });
    $("#ddlSubjectss").prop('selectedIndex', -1);
    $('#ddlSubjectss').multiselect('refresh');
};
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
//--Get Lecture List--//
var getLectureList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        groupId: $('#group Option:selected').val(),
    }
    $.ajax({
        url: baseURL + "DailyAttendanceReport/getSubjectList",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#ddlSubjectss option').remove();
                //$('#ddlSubjectss').append($('<option value="" disabled selected>Subject</option>'));
                $.each(response.responseValue.subjectList, function () {
                    $('#ddlSubjectss').append($('<option value="' + this.subjectId + '">' + this.subjectName + '</option>'));
                });
                initMultiselect();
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
//FOR SUBJECT TYPE //
var getSubjectType = function () {
    var semObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    $.ajax({
        url: baseURL + "AddAndSubtractAttendance/getAllSubjectType",
        method: "POST",
        data: JSON.stringify(semObj),
        context: {},
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {

            $('#subjectType option').remove();
            $('#subjectType').append($('<option value="" disabled selected>All</option>'));
            $.each(data.responseValue.subjectType, function () {
                $('#subjectType').append($('<option value="' + this.id + '">' + this.type + '</option>'));
            });
            
        }, complete: function () {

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
//--For getSearchAttendance--//
var getDateWiseAttendance = function () {
    //--Array for Three subject--//
    var dtSubjectList = [];
    $('#ddlSubjectss Option:selected').each(function (i, data) {
        dtSubjectList.push({
            sno:i+1,
            subjectId: data.value
        });
    });
     if (dtSubjectList.length < 3) {
       alert("Select Atleast Three subject")
     }
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        sessionId: $('#ddlSession Option:selected').val(),
        courseId: $('#ddlCourse Option:selected').val(),
        groupId: $('#group Option:selected').val(),
        subjectId: $('#ddlSubjectss Option:selected').val(),
        //subjectTypeId: $('#subjectType Option:selected').val(),
        subjectSubType: $('#subjectType Option:selected').val(),
        fromdate: $('#dateFrom').val(),
        todate: $('#dateTo').val(),
        subjectListB: JSON.stringify(dtSubjectList),
    }
    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#group option:selected').val() == "") {
        alert("Please Provide Group Detail!!");
        return false;
    }
    if ($('#ddlSubjectss option:selected').val() == "") {
        alert("Please Select Atleast Three Subject !!");
        return false;
    }
    if ($('#dateFrom ').val() == "") {
        alert("Please Provide From Date Detail!!");
        return false;
    }
    if ($('#dateTo ').val() == "") {
        alert("Please Provide To Date Detail!!");
        return false;
    }
    if (dtSubjectList.length > 6) {
        alert("You Can't Select more than Six Subject")
        return false;
    }
    $.ajax({
        url: baseURL + "CombinedAttendanceReportDatewise/getCombinedAttendanceReportDatewise",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
             //--FOR THREE SUBJECT --//
             if (dtSubjectList.length > 2) {
                 if (response.status == 1) {
                    $('#studentAttendendenceReport').show();
                    $('#dtAttendenceList tbody tr').remove();
                    var row = $('#dtAttendenceList thead tr').clone();
                    var nameLeft1 = $('#nameLeft').val();
                    var footerLeft1 = $('#footerLeft').val();
                    var nameRight1 = $('#nameRight').val();
                    var footerRight1 = $('#footerRight').val();
                    $('#nameLeft-ft').text(nameLeft1);
                    $('#footerLeft_ft').text(footerLeft1);
                    $('#nameright_ft').text(nameRight1);
                    $('#footeright_ft').text(footerRight1);
                    $.each(response.responseValue.attendanceReport, function (i) {
                        var fromDate = $('#dateFrom').val();
                        var toDate = $('#dateTo').val();
                        var groupName = $('#group option:selected').text();
                        var sub1 = this.subject1;var sub2 = this.subject2;var sub3 = this.subject3;
                        var courseName = $('#ddlCourse option:selected').text();
                        var subjectType = $('#subjectType option:selected').text();
                        $('#fromdate2').html(fromDate.split("-")[2] + '-' + fromDate.split("-")[1] + '-' + fromDate.split("-")[0]);
                        $('#todate2').html(toDate.split("-")[2] + '-' + toDate.split("-")[1] + '-' + toDate.split("-")[0]);
                        $('#td_groupName').text(groupName);
                        $('#coursename').text(courseName);
                        $('#td_subjectType').text(subjectType);
                        $('.td_subject1').text(sub1);
                        $('.td_subject2').text(sub2);
                        $('.td_subject3').text(sub3);
                        $('.td_subject4').hide();
                        $('.td_subject5').hide();
                        $('.td_subject6').hide();
                        $('.td_totalcount4').hide();
                        $('.td_totalPresent4').hide();
                        $('.td_totalper4').hide();
                        $('.td_requiredclass4').hide();
                        $('.td_totalcount5').hide();
                        $('.td_totalPresent5').hide();
                        $('.td_totalper5').hide();
                        $('.td_requiredclass5').hide();
                        $('.td_totalcount6').hide();
                        $('.td_totalPresent6').hide();
                        $('.td_totalper6').hide();
                        $('.td_requiredclass6').hide();
                        $('#dtAttendenceList tbody').append('<tr style="text-align:center"><td>' + (i + 1) + '</td><td>' + this.studentPunchingId + '</td><td>' + this.studentName + '</td><td  style="text-align:center">' + this.tc1 + '</td><td  style="text-align:center">' + this.tp1 + '</td><td>' + this.per1 + '</td><td>' + this.requiredClass1 + '</td><td  style="text-align:center">' + this.tc2 + '</td><td  style="text-align:center">' + this.tp2 + '</td><td>' + this.per2 + '</td><td>' + this.requiredClass2 + '</td><td  style="text-align:center">' + this.tc3 + '</td><td  style="text-align:center">' + this.tp3 + '</td><td>' + this.per3 + '</td><td>' + this.requiredClass3 + '</td></tr>')
                    });
                }
             }
             //--FOR FOUR SUBJECT --//
             if (dtSubjectList.length > 3) {
                 if (response.status == 1) {
                     $('#studentAttendendenceReport').show();
                     $('.thead_colspan ').attr('colspan', 19);
                        $('#dtAttendenceList tbody tr').remove();
                     var row = $('#dtAttendenceList thead tr').clone();
                     var nameLeft1 = $('#nameLeft').val();
                     var footerLeft1 = $('#footerLeft').val();
                     var nameRight1 = $('#nameRight').val();
                     var footerRight1 = $('#footerRight').val();
                     $('#nameLeft-ft').text(nameLeft1);
                     $('#footerLeft_ft').text(footerLeft1);
                     $('#nameright_ft').text(nameRight1);
                     $('#footeright_ft').text(footerRight1);
                        $.each(response.responseValue.attendanceReport, function (i) {
                            var fromDate = $('#dateFrom').val();
                            var toDate = $('#dateTo').val();
                            var groupName = $('#group option:selected').text();
                            var sub1 = this.subject1;var sub2 = this.subject2;var sub3 = this.subject3;var sub4 = this.subject4;
                            var courseName = $('#ddlCourse option:selected').text();
                            var subjectType = $('#subjectType option:selected').text();
                            $('#fromdate2').html(fromDate.split("-")[2] + '-' + fromDate.split("-")[1] + '-' + fromDate.split("-")[0]);
                            $('#todate2').html(toDate.split("-")[2] + '-' + toDate.split("-")[1] + '-' + toDate.split("-")[0]);
                            $('#td_groupName').text(groupName);
                            $('#coursename').text(courseName)
                            $('#td_subjectType').text(subjectType);
                            $('.td_subject1').text(sub1);
                            $('.td_subject2').text(sub2);
                            $('.td_subject3').text(sub3);
                            $('.td_subject4').text(sub4);
                            $('.td_subject4').show();
                            $('.td_totalcount4').show();
                            $('.td_totalPresent4').show();
                            $('.td_totalper4').show();
                            $('.td_requiredclass4').show();
                            $('.td_subject5').hide();
                            $('.td_subject6').hide();
                            $('.td_totalcount5').hide();
                            $('.td_totalPresent5').hide();
                            $('.td_totalper5').hide();
                            $('.td_requiredclass5').hide();
                            $('#dtAttendenceList tbody').append('<tr style="text-align:center"><td>' + (i + 1) + '</td><td>' + this.studentPunchingId + '</td><td>' + this.studentName + '</td><td  style="text-align:center">' + this.tc1 + '</td><td  style="text-align:center">' + this.tp1 + '</td><td>' + this.per1 + '</td><td>' + this.requiredClass1 + '</td><td  style="text-align:center">' + this.tc2 + '</td><td  style="text-align:center">' + this.tp2 + '</td><td>' + this.per2 + '</td><td>' + this.requiredClass2 + '</td><td  style="text-align:center">' + this.tc3 + '</td><td  style="text-align:center">' + this.tp3 + '</td><td>' + this.per3 + '</td><td>' + this.requiredClass3 + '</td><td  style="text-align:center">' + this.tc4 + '</td><td  style="text-align:center">' + this.tp4 + '</td><td>' + this.per4 + '</td><td>' + this.requiredClass4 + '</td></tr>')
                        });
                    }
             }
             //--FOR FIVE SUBJECT --//
             if (dtSubjectList.length > 4) {
                 if (response.status == 1) {
                     $('#studentAttendendenceReport').show();
                     $('.thead_colspan ').attr('colspan', 23);
                    $('#dtAttendenceList tbody tr').remove();
                    var row = $('#dtAttendenceList thead tr').clone();
                    var nameLeft1 = $('#nameLeft').val();
                    var footerLeft1 = $('#footerLeft').val();
                    var nameRight1 = $('#nameRight').val();
                    var footerRight1 = $('#footerRight').val();
                    $('#nameLeft-ft').text(nameLeft1);
                    $('#footerLeft_ft').text(footerLeft1);
                    $('#nameright_ft').text(nameRight1);
                    $('#footeright_ft').text(footerRight1);
                    $.each(response.responseValue.attendanceReport, function (i) {
                        var fromDate = $('#dateFrom').val();
                        var toDate = $('#dateTo').val();
                        var groupName = $('#group option:selected').text();
                        var sub1 = this.subject1; var sub2 = this.subject2; var sub3 = this.subject3; var sub4 = this.subject4;
                        var sub5 = this.subject5;
                        //var sub6 = this.subject6;
                        var courseName = $('#ddlCourse option:selected').text();
                        var subjectType = $('#subjectType option:selected').text();
                        $('#fromdate2').html(fromDate.split("-")[2] + '-' + fromDate.split("-")[1] + '-' + fromDate.split("-")[0]);
                        $('#todate2').html(toDate.split("-")[2] + '-' + toDate.split("-")[1] + '-' + toDate.split("-")[0]);
                        $('#td_groupName').text(groupName);
                        $('#coursename').text(courseName)
                        $('#td_subjectType').text(subjectType);
                        $('.td_subject1').text(sub1);
                        $('.td_subject2').text(sub2);
                        $('.td_subject3').text(sub3);
                        $('.td_subject4').text(sub4);
                        $('.td_subject5').text(sub5);
                        $('.td_subject4').show();
                        $('.td_subject5').show();
                        $('.td_totalcount4').show();
                        $('.td_totalPresent4').show();
                        $('.td_totalper4').show();
                        $('.td_requiredclass4').show();
                        $('.td_totalcount5').show();
                        $('.td_totalPresent5').show();
                        $('.td_totalper5').show();
                        $('.td_requiredclass5').show();
                        $('.td_subject6').hide();
                        $('.td_totalcount6').hide();
                        $('.td_totalPresent6').hide();
                        $('.td_totalper6').hide();
                        $('.td_requiredclass6').hide();
                        $('#dtAttendenceList tbody').append('<tr style="text-align:center"><td>' + (i + 1) + '</td><td>' + this.studentPunchingId + '</td><td>' + this.studentName + '</td><td  style="text-align:center">' + this.tc1 + '</td><td  style="text-align:center">' + this.tp1 + '</td><td>' + this.per1 + '</td><td>' + this.requiredClass1 + '</td><td  style="text-align:center">' + this.tc2 + '</td><td  style="text-align:center">' + this.tp2 + '</td><td>' + this.per2 + '</td><td>' + this.requiredClass2 + '</td><td  style="text-align:center">' + this.tc3 + '</td><td  style="text-align:center">' + this.tp3 + '</td><td>' + this.per3 + '</td><td>' + this.requiredClass3 + '</td><td  style="text-align:center">' + this.tc4 + '</td><td  style="text-align:center">' + this.tp4 + '</td><td>' + this.per4 + '</td><td>' + this.requiredClass4 + '</td><td  style="text-align:center">' + this.tc5 + '</td><td  style="text-align:center">' + this.tp5 + '</td><td>' + this.per5 + '</td><td>' + this.requiredClass5 + '</td></tr>')
                    });
                }
             }
             //--FOR SIX SUBJECT --//
             if (dtSubjectList.length > 5) {
                 if (response.status == 1) {
                     $('#studentAttendendenceReport').show();
                     $('.thead_colspan ').attr('colspan', 27);
                    $('#dtAttendenceList tbody tr').remove();
                    var row = $('#dtAttendenceList thead tr').clone();
                    var nameLeft1 = $('#nameLeft').val();
                    var footerLeft1 = $('#footerLeft').val();
                    var nameRight1 = $('#nameRight').val();
                    var footerRight1 = $('#footerRight').val();
                    $('#nameLeft-ft').text(nameLeft1);
                    $('#footerLeft_ft').text(footerLeft1);
                    $('#nameright_ft').text(nameRight1);
                    $('#footeright_ft').text(footerRight1);
                    $.each(response.responseValue.attendanceReport, function (i) {
                        var fromDate = $('#dateFrom').val();
                        var toDate = $('#dateTo').val();
                        var groupName = $('#group option:selected').text();
                        var sub1 = this.subject1; var sub2 = this.subject2; var sub3 = this.subject3; var sub4 = this.subject4;
                        var sub5 = this.subject5;var sub6 = this.subject6;
                        var courseName = $('#ddlCourse option:selected').text();
                        var subjectType = $('#subjectType option:selected').text();
                        $('#fromdate2').html(fromDate.split("-")[2] + '-' + fromDate.split("-")[1] + '-' + fromDate.split("-")[0]);
                        $('#todate2').html(toDate.split("-")[2] + '-' + toDate.split("-")[1] + '-' + toDate.split("-")[0]);
                        $('#td_groupName').text(groupName);
                        $('#coursename').text(courseName)
                        $('#td_subjectType').text(subjectType);
                        $('.td_subject1').text(sub1);
                        $('.td_subject2').text(sub2);
                        $('.td_subject3').text(sub3);
                        $('.td_subject4').text(sub4);
                        $('.td_subject5').text(sub5);
                        $('.td_subject6').text(sub6);
                        $('.td_subject4').show();
                        $('.td_subject5').show();
                        $('.td_subject6').show();
                        $('.td_totalcount4').show();
                        $('.td_totalPresent4').show();
                        $('.td_totalper4').show();
                        $('.td_requiredclass4').show();
                        $('.td_totalcount5').show();
                        $('.td_totalPresent5').show();
                        $('.td_totalper5').show();
                        $('.td_requiredclass5').show();
                        $('.td_totalcount6').show();
                        $('.td_totalPresent6').show();
                        $('.td_totalper6').show();
                        $('.td_requiredclass6').show();
                        $('#dtAttendenceList tbody').append('<tr style="text-align:center"><td>' + (i + 1) + '</td><td>' + this.studentPunchingId + '</td><td>' + this.studentName + '</td><td  style="text-align:center">' + this.tc1 + '</td><td  style="text-align:center">' + this.tp1 + '</td><td>' + this.per1 + '</td><td>' + this.requiredClass1 + '</td><td  style="text-align:center">' + this.tc2 + '</td><td  style="text-align:center">' + this.tp2 + '</td><td>' + this.per2 + '</td><td>' + this.requiredClass2 + '</td><td  style="text-align:center">' + this.tc3 + '</td><td  style="text-align:center">' + this.tp3 + '</td><td>' + this.per3 + '</td><td>' + this.requiredClass3 + '</td><td  style="text-align:center">' + this.tc4 + '</td><td  style="text-align:center">' + this.tp4 + '</td><td>' + this.per4 + '</td><td>' + this.requiredClass4 + '</td><td  style="text-align:center">' + this.tc5 + '</td><td  style="text-align:center">' + this.tp5 + '</td><td>' + this.per5 + '</td><td>' + this.requiredClass5 + '</td><td  style="text-align:center">' + this.tc6 + '</td><td  style="text-align:center">' + this.tp6 + '</td><td>' + this.per6 + '</td><td>' + this.requiredClass6 + '</td></tr>')
                    });
                 }
             }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}




































//----old-----
//    $.ajax({
//        url: baseURL + "CombinedAttendanceReportDatewise/getCombinedAttendanceReportDatewise",
//        method: "POST",
//        data: searchObj,
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
//        },
//        success: function (response) {
//            if (response.status == 1) {
//                $('#dtAttendenceList tbody tr').remove();
//                var row = $('#dtAttendenceList thead tr').clone();
//                $.each(response.responseValue.attendanceReport, function (i) {
//                    var fromDate = $('#dateFrom').val();
//                    var toDate = $('#dateTo').val();
//                    var groupName = $('#group option:selected').text();
//                    var sub1 = this.subject1;
//                    var sub2 = this.subject2;
//                    var sub3 = this.subject3;
//                    var sub4 = this.subject4;
//                    var courseName = $('#ddlCourse option:selected').text();
//                    var subjectType = $('#subjectType option:selected').text();
//                    $('#fromdate2').html(fromDate.split("-")[2] + '-' + fromDate.split("-")[1] + '-' + fromDate.split("-")[0]);
//                    $('#todate2').html(toDate.split("-")[2] + '-' + toDate.split("-")[1] + '-' + toDate.split("-")[0]);
//                    $('#td_groupName').text(groupName);
//                    $('#coursename').text(courseName)
//                    $('#td_subjectType').text(subjectType);
//                    $('.td_subject1').text(sub1);
//                    $('.td_subject2').text(sub2);
//                    $('.td_subject3').text(sub3);
//                    $('.td_subject4').text(sub4);
//                    // $('#dtAttendenceList thead').append('<tr><td></td><td></td><td></td><td>' + sub1 + '</td><td>' + this.subject2 + '</td><td>' + this.subject3 + '</td></tr>')
//                    //$('#dtAttendenceList tbody').append('<tr style="text-align:center"><td>' + (i + 1) + '</td><td>' + this.studentPunchingId + '</td><td>' + this.studentName + '</td><td  style="text-align:center">' + this.tc1 + '</td><td  style="text-align:center">' + this.tp1 + '</td><td  style="text-align:center;display:none;">' + this.ta1 + '</td><td>' + this.per1 + '</td><td>' + this.requiredClass1 + '</td><td  style="text-align:center">' + this.tc2 + '</td><td  style="text-align:center">' + this.tp2 + '</td><td  style="text-align:center;display:none;">' + this.ta2 + '</td><td>' + this.per2 + '</td><td>' + this.requiredClass2 + '</td><td  style="text-align:center">' + this.tc3 + '</td><td  style="text-align:center">' + this.tp3 + '</td><td  style="text-align:center;display:none;">' + this.ta3 + '</td><td>' + this.per3 + '</td><td>' + this.requiredClass3 + '</td><td  style="text-align:center">' + this.tc4 + '</td><td  style="text-align:center">' + this.tp4 + '</td><td  style="text-align:center;display:none;">' + this.ta4 + '</td><td>' + this.per4 + '</td><td>' + this.requiredClass4 + '</td></tr>')
//                    $('#dtAttendenceList tbody').append('<tr style="text-align:center"><td>' + (i + 1) + '</td><td>' + this.studentPunchingId + '</td><td>' + this.studentName + '</td><td  style="text-align:center">' + this.tc1 + '</td><td  style="text-align:center">' + this.tp1 + '</td><td>' + this.per1 + '</td><td  style="text-align:center">' + this.tc2 + '</td><td  style="text-align:center">' + this.tp2 + '</td><td>' + this.per2 + '</td><td  style="text-align:center">' + this.tc3 + '</td><td  style="text-align:center">' + this.tp3 + '</td><td>' + this.per3 + '</td><td  style="text-align:center">' + this.tc4 + '</td><td  style="text-align:center">' + this.tp4 + '</td><td>' + this.per4 + '</td></tr>')
//                });
//            }
//            else {
//                alert("No Record Found!!");
//            }
//        }, complete: function () {
//        }, error: function (error) {
//            alert(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });
// ----old----