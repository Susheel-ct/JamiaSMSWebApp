$(document).ready(function () {
    getSessionList();
    getCourseList();
    getSubjectType();
    getSearchAttendanceReport();
});
//--For Session List--//
var getSessionList = function (sessId) {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
            if (sessId) {
                $('#ddlSession').val(sessId);
            }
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
//BIND SEMESTER LIST IN DROPDOWN//
var getSemList = function (semid,courId) {
    if ($('#ddlCourse option:selected').val() !== 'select' && $('#ddlCourse option:selected').val() !== 0) {
        var semObj = {
            courseId: $('#ddlCourse option:selected').val() || courId ,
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
                if (semid) {
                    $('#ddlSemester').val(semid);
                }
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
}
// BIND group IN DROPDOWN LIST //
var getgroupList = function (grpId, courId) {
    $('#group option').remove();
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        //courseId: $('#ddlCourses').val()
        courseId: $('#ddlCourse Option:selected').val() || courId,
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
            if (grpId) {
                $('#group').val(grpId);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--For Student List (Dropdown)--//
var getStudentList = function (stdId, grouptID, semid) {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        semesterId: $('#ddlSemester option:selected').val() || semid,
        sessionId: $('#ddlSession option:selected').val() || sessId,
    }
    $.ajax({
        url: baseURL + "AddAndSubtractAttendance/getStudentList",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
            if (stdId != null) {
                $('#ddlstudentlist').val(stdId);
            }
        },
        success: function (data) {
            $('#ddlstudentlist option').remove();
            $('#ddlstudentlist').append($('<option value="" disabled selected>Student Name</option>'));
            $.each(data.responseValue.attendanceList, function () {
                $('#ddlstudentlist').append($('<option value="' + this.punchingID +  '">' + this.studentName + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--For Subject List (Dropdown)--//
var subjectname;
var getsubjectList = function (subID,grouptID) {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        semesterId: $('#ddlSemester option:selected').val(),
        sessionId: $('#ddlSession option:selected').val()
    }
    $.ajax({
        url: baseURL + "AddAndSubtractAttendance/getlectureList",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
            if (subID != null) {
                $('#ddlleacture').val(subID);
            }
        },
        success: function (data) {
            $('#ddlleacture option').remove();
            $('#ddlleacture').append($('<option value="" disabled selected>Select Subject</option>'));
            $.each(data.responseValue.attendanceList, function () {
                $('#ddlleacture').append($('<option value="' + this.subjectId + '">' + this.subjectName+ '</option>'));
                //alert(this.subjectName)
                //subjectname = this.subjectName
            });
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
            $('#subjectType').append($('<option value="" disabled selected>Select</option>'));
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
//--For getaddAndSubtractAttendance--//
var getSearchAttendanceReport = function () {
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourse Option:selected').val() || null,
    }
    $.ajax({
        url: baseURL + "AddAndSubtractAttendance/getaddAndSubtractAttendance",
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
                    $('.td_srno', row).text(i + 1);
                    $('.td_stdid', row).html(this.studentId);
                    $('.td_Course', row).html(this.course);
                    $('.td_subjectTypeId', row).html(this.subjectTypeId);
                    $('.td_stdName', row).html(this.studentName); 
                    $('.td_subjectname', row).html(this.subType);
                    $('.td_fromdate', row).html(this.fromdate)
                    $('.td_todate', row).html(this.todate)
                    $('.td_Noaddition', row).html(this.noofadd)
                    $('.td_type', row).html(this.addtype)
                    $('.td_applicationNo', row).html(this.applicationNo)
                    $('.td_remark', row).html(this.remark)
                    $('.td_applicationStatus', row).html(this.isApproved)
                    $('.td_action', row).html('<a href="javascript:;" onclick="getAllAddAndSubtractAttendance (' + this.id + ')"><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:; " onclick="deleteAddAndSubtractAttendance (' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $('#dtAttendenceList tbody').append(row);
                    row = $('#dtAttendenceList tbody tr:last').clone();
                });
            }
            //else {
            //    alert("No Record Found!!");
            //}
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//GET DEVICE DETAILS BY ID//
var getAllAddAndSubtractAttendance = function (id) {
    AddAndSubtractById = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "AddAndSubtractAttendance/getAllAddAndSubtractAttendance",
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
                var val = response.responseValue.attendanceList[0];
                $('#ddlSession').val(val.sessionId);
                getgroupList(val.groupId ,val.courseId);
                getSemList(val.semesterId, val.courseId)
                getStudentList(val.punchingID, val.groupId, val.semesterId,val.sessionId);
                getsubjectList(val.subjectId, val.groupId);
                $('#ddlCourse').val(val.courseId)
                $('#subjectType').val(val.subjectTypeId);
                $('#fromdate').val(val.fromdate);
                $('#todate').val(val.todate);
                $('#ddlstatus').val(val.addtype);
                $('#addSubtractCount').val(val.noofadd);
                $('#txtApplicationNo').val(val.applicationNo);
                $('#ddlremark').val(val.remark);
                $('#btnSave').html('Update');   
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--For SubmitAttendance--//
var submitAttendance = function () {
    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() == "") {
        alert("Please Select Student Name!!");
        return false;
    }
    if ($('#ddlleacture option:selected').val() == "") {
        alert("Please Select Subject Name!!");
        return false;
    }
    if ($('#subjectType option:selected').val() == "") {
        alert("Please Select Subject Type!!");
        return false;
    }
    if ($('#fromdate').val() == "") {
        alert("Please Provide From Date Detail!!");
        return false;
    }
    if ($('#ddlstatus option:selected').val() == "") {
        alert("Please Select Status!!");
        return false;
    }
    if ($('#addSubtractCount').val() == "") {
        alert("Please Fill Add and Subtract Count !!");
        return false;
    }
    if ($('#txtApplicationNo').val() == "") {
        alert("Please Fill Applicaton No!!")
    }
    var securl = '';
    var $myForm = $('#frmStudentMarksUpdate');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
    }
    else {
        if ($('#btnSave').html() == 'Save') {
            securl = "AddAndSubtractAttendance/insertAddAndSubtractAttendance"
            var obj = {
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                sessionId: $('#ddlSession option:selected').val(),
                groupId: $('#group option:selected').val(),
                subjectId: $('#ddlleacture option:selected').val(),
                subjectTypeId: $('#subjectType option:selected').val(),
                fromdate: $('#fromdate').val(),
                todate: $('#todate').val(),
                noofadd: $('#addSubtractCount').val(),
                addtype: $('#ddlstatus option:selected').val(),
                applicationNo: $('#txtApplicationNo').val(),
                remark: $('#ddlremark').val(),
                punchingID: $('#ddlstudentlist option:selected').val(),
                semesterId: $('#ddlSemester option:selected').val(),
                courseId: $('#ddlCourse option:selected').val(),
            }
        }
        else {
            securl = "AddAndSubtractAttendance/updateAddAndSubtractAttendance"
            var obj = {
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                sessionId: $('#ddlSession option:selected').val(),
                groupId: $('#group option:selected').val(),
                subjectId: $('#ddlleacture option:selected').val(),
                subjectTypeId: $('#subjectType option:selected').val(),
                fromdate: $('#fromdate').val(),
                todate: $('#todate').val(),
                noofadd: $('#addSubtractCount').val(),
                addtype: $('#ddlstatus option:selected').val(),
                applicationNo: $('#txtApplicationNo').val(),
                remark: $('#ddlremark').val(),
                punchingID: $('#ddlstudentlist option:selected').val(),
                semesterId: $('#ddlSemester option:selected').val(),
                courseId: $('#ddlCourse option:selected').val(),
                id: AddAndSubtractById
            }
        }
        $.ajax({
            url: baseURL + securl,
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
                    if ($('#btnSave').html() == 'Save') {
                        alert('Saved Successfully !!');
                    }
                    else {
                        alert('Updated Successfully !!');
                    }
                    getSearchAttendanceReport();
                    clearAllControls();
                }
                else {
                    alert(response.message);
                }
            }, complete: function () {
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
}
// FOR DELETE //
var deleteAddAndSubtractAttendance = function (id) {
    $.confirm({
        title: 'Are you want to delete?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id,
                    userId: JSON.parse(localStorage.getItem("userDetails")).userId
                }
                $.ajax({
                    url: baseURL + "AddAndSubtractAttendance/deleteAddAndSubtractAttendance",
                    method: "POST",
                    data: JSON.stringify(obj),
                    contentType: "application/json;charset=utf-8",
                    headers: {
                        accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
                    },
                    statusCode: {
                        401: function (response) {
                            window.location.href = "../index.html";
                        }
                    },
                    success: function (response) {
                        if (response.status == 1) {
                            alert(" Information Deleted Successfully !!");
                            getSearchAttendanceReport();
                        }
                        getSearchAttendanceReport();
                    }, complete: function () {
                    }, error: function (error) {
                        alert(error.responseJSON);
                    }, failure: function (data) {
                        console.log(data);
                    }
                });
            },
            cancel: function () {
            }
        }
    });
}
//--For Reset--//
var clearAllControls = function () {
    window.location.reload();
}


















































//var submitAttendance = function () {
//    var loginObj = {
//        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
//        sessionId: $('#ddlSession option:selected').val(),
//        groupId: $('#group option:selected').val(),
//        subjectId: $('#ddlleacture option:selected').val(),
//        fromdate: $('#fromdate').val(),
//        todate: $('#todate').val(),
//        noofadd: $('#addSubtractCount').val(),
//        addtype: $('#ddlstatus option:selected').val(),
//        applicationNo: $('#txtApplicationNo').val(),
//        remark: $('#ddlremark').val(),
//        punchingID: $('#ddlstudentlist option:selected').val(),
//    }
//    $.ajax({
//        url: baseURL + "AddAndSubtractAttendance/insertAddAndSubtractAttendance",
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












//var getAllAddAndSubtractAttendance = function (id) {
//    AddAndSubtractById = id;
//    var obj = {
//        id: id
//    }
//    $.ajax({
//        url: baseURL + "AddAndSubtractAttendance/getAllAddAndSubtractAttendance",
//        method: "POST",
//        data: JSON.stringify(obj),
//        contentType: "application/json; charset=utf-8",
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//        },
//        statusCode: {
//            401: function (response) {
//                window.location.href = "../index.html";
//            }
//        },
//        success: function (response) {
//            if (response.status == 1) {
//                var val = response.responseValue.attendanceList[0];
//                $('#ddlSession').val(val.sessionId);
//                //$('#group').val(val.groupId);
//                getgroupList(val.groupId);
//                // $('#ddlstudentlist').val(val.punchingID);
//                getStudentList(val.punchingID, val.groupId);
//                // $('#ddlleacture').val(val.subjectId);
//                getsubjectList(val.subjectId, val.groupId);
//                //subjectTypeId: $('#subjectType option:selected').val(),
//                $('#subjectType').val(val.subjectTypeId);

//                $('#fromdate').val(val.fromdate);
//                $('#todate').val(val.todate);
//                $('#ddlstatus').val(val.addtype);
//                $('#addSubtractCount').val(val.noofadd);
//                $('#txtApplicationNo').val(val.applicationNo);
//                $('#ddlremark').val(val.remark);
//                $('#btnSave').html('Update');
//            }
//        }, complete: function () {
//        }, error: function (error) {
//            alert(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });
//}