$(document).ready(function () {
    getCollegeList();
    getSessionList();
    getBatchList();
    getAllSubjectSabType();
    getExamTypeMasterList();
    getAllSubjectMarks();
});
// BIND COLLEGE LIST IN DROPDOWN 
var getCollegeList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        collegeId: $('#ddlCollege Option:selected').val(),
    }
    $.ajax({
        url: baseURL + "CollegeMaster/GetAllCollege",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCollege option').remove();
            $('#ddlCollege').append($('<option value="">College*</option>'));
            $.each(data.responseValue.collegeMaster, function () {
                $('#ddlCollege').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log('--failure--');
            console.log(data);
        }
    });
}
// BIND SESSION LIST IN DROPDOWN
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
            $('#ddlSession').append($('<option value="">Session*</option>'));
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
// BIND COURSE LIST IN DROPDOWN  
var getCourseList1 = function (id) {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        collegeId: $('#ddlCollege Option:selected').val(),
    }
    $.ajax({
        url: baseURL + "facultyAssignedSubject/getCourseList",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCourse1 option').remove();
            $('#ddlCourse1').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.courseList, function () {
                $('#ddlCourse1').append($('<option value="' + this.courseId + '">' + this.courseName + '</option>'));
            });
        }, complete: function () {
            if (id != null) {
                $('#ddlCourse1').val(id);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND SEMESTER LIST IN DROPDOWN
var getSemList = function (semid, id) {
    if ($('#ddlCourse1 option:selected').val() !== 'select' && $('#ddlCourse1 option:selected').val() !== 0) {
        var semObj = {
            courseId: $('#ddlCourse1 option:selected').val() || id,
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
// BIND BATCH LIST IN DROPDOWN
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
//  BIND SUBJECT LIST IN DROPDOWN
var getSubjectList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId, //AB
        role: JSON.parse(localStorage.getItem('userDetails')).role,   //AB
        batchId: $('#ddlBatch Option:selected').val(),
        courseId: $('#ddlCourse1 Option:selected').val(),
        semesterId: $('#ddlSemester Option:selected').val(),
        sessionId: $('#ddlSession Option:selected').val(),
    }
    $.ajax({
        url: baseURL + "InternalMarksApproved/getallSubject",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlsubject option').remove();
            $('#ddlsubject').append($('<option value="">--Select--</option>'));
            if (JSON.parse(localStorage.getItem('userDetails')).role == "Teacher") {
                $.each(data.responseValue.subjectlist, function () {
                    $('#ddlsubject').append($('<option value="' + this.id + '">' + this.subjectName + '</option>'));
                });
            }
            else {
                $.each(data.responseValue.subjectlist, function () {
                    $('#ddlsubject').append($('<option value="' + this.id + '">' + this.subjectName + '</option>'));
                });
            }
        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log('--failure--');
            console.log(data);
        }
    });
}
// BIND EXAM TYPE LIST IN DROPDOWN
var getExamTypeMasterList = function () {
    $.ajax({
        url: baseURL + "ExamTypeMaster/GetAllExamTypeMaster",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlExamType option').remove();
            $('#ddlExamType').append($('<option value="">Exam Type*</option>'));
            $.each(data.responseValue.examTypeMaster, function () {
                $('#ddlExamType').append($('<option value="' + this.id + '">' + this.examType + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND SUBJECT SUB TYPE LIST IN DROPDOWN
var getAllSubjectSabType = function () {
    $.ajax({
        url: baseURL + "CopyDetails/GetAllSubExamType",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            // console.log(data);
            $('#subjectSubType option').remove();
            $('#subjectSubType').append($('<option value="">Subject Sub Type*</option>'));
            $.each(data.responseValue.examSubType, function () {
                $('#subjectSubType').append($('<option value="' + this.id + '">' + this.subPaperType + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// Get information for approve and reject
var course;
var getAllSubjectMarks = function () {

    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        role: JSON.parse(localStorage.getItem('userDetails')).role
    }
    $.ajax({
        url: baseURL + "InternalMarksApproved/getAllInternalMarksApproved",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#tblIaApprovalData tbody tr').remove();
                var row = $('#tblIaApprovalData thead tr').clone();
                $.each(response.responseValue.internalMarksApproved, function (i) {
                    course = this.courseId
                    $('.td_Srno', row).text(i + 1);
                    $('.td_college', row).html(this.collegName);
                    $('.td_program', row).html(this.courseName);
                    $('.td_semester', row).html(this.semesterName);
                    $('.td_session', row).html(this.session);
                    $('.td_course', row).html(this.subjectName);
                    $('.td_courseType', row).html(this.subPaperType);
                    $('.td_paperType', row).html(this.paperType);
                    $('.td_examType', row).html(this.examType);
                    $('.td_status', row).html(this.isApprovedStatus);
                    //$('.td_note', row).html('<input type="text" class="application" id="txtApplication' + i + '" ></input>');
                    $('.td_action', row).html('<a href="javascript:;" onclick="GetStudentInfoById(' + this.id + ',\'' + this.courseId + '\')" ><i class="fa fa-eye"></a>')
                        //(' + this.id + ', \'' + this.semesterId + '\')
                    //$('.td_selectAll', row).html('<input style="float:center;text-align:center" type="checkbox" class="checkbox" name="languages"/>');
                    $('#tblIaApprovalData tbody').append(row);
                    row = $('#tblIaApprovalData tbody tr:last').clone();
                });
            }
            else {
                alert("No Record Found!!");
                $('#tblIaApprovalData tbody tr').remove();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var GetStudentInfoById = function (id, courseId) {
    $('#divApproval').show();
    $('#divData').hide();
    var obj = {
        examId: id,
        courseId: courseId,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        role: JSON.parse(localStorage.getItem('userDetails')).role
    }
    $.ajax({
        url: baseURL + "InternalMarksApproved/GetStudentMarksForApproval",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtAttendenceList tbody tr').remove();
                var row = $('#dtAttendenceList thead tr').clone();
                $.each(response.responseValue.internalMarksApproved, function (i) {
                    console.log(courseId)
                    $('.td_id', row).html(this.id);
                    $('.td_courseId', row).html(this.courseId);
                    $('.td_Srno', row).text(i + 1);
                    $('.td_rollNumber', row).html(this.rollNumber);
                    $('.td_enrollmentNo', row).html(this.enrollmentNo);
                    $('.td_name', row).html(this.studentName);
                    $('.marksNo', row).html(this.marksInNumber);
                    $('.marksWords', row).html(this.marksInWord);
                    $('.examId', row).html(this.examId);
                    $('.studentId', row).html(this.studentId);

                    $('#dtAttendenceList tbody').append(row);
                    row = $('#dtAttendenceList tbody tr:last').clone();
                });
            }
            else {
                alert("No Record Found!!");
                $('#dtAttendenceList tbody tr').remove();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var insertAttendanceBulk = function (i) {
    var dtAttendanceList = [];
    var sno = 0;
    var chk = $('#dtAttendenceList').find('.checkbox').is(":checked");
    if (i == "1") {
        $('#dtAttendenceList tbody tr').each(function () {
            sno++
            dtAttendanceList.push({
                id: parseInt($(this).find('.td_id').text()),
                isApproved: 2,
                studentId: parseInt($(this).find('.studentId').text()),
                examId: parseInt($(this).find('.examId').text()),
                marks: parseInt($(this).find('.marksNo').text().trim()),
            });
        })
    }
    else if (i == "2") {
        if ($('#txtApplication').val() == '') {
            alert("Please write note!!");
            return;
        }
        $('#dtAttendenceList tbody tr').each(function (i) {
            sno++
            dtAttendanceList.push({
                id: parseInt($(this).find('.td_id').text()),
                isApproved: 1,
                note: $('#txtApplication').val(),
                examId: parseInt($(this).find('.examId').text()),
                studentId: parseInt($(this).find('.studentId').text()),
            });
        })

    }
    var obj = {
        attendanceList: JSON.stringify(dtAttendanceList),
        courseId: course,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    console.log(obj)

    $.ajax({
        url: baseURL + "InternalMarksApproved/updateInBulk",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            console.log(response)
            if (response.status == 1) {
                //getApprovalAttendance();
                $("#dtAttendenceList tbody tr").remove();
                alert('Successfully Saved!!');

                clearAllControls();
            }
            else {
                alert('Not Approve !!');
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// For Modal Show
var modelShow = function (i) {
    $('#modalStudentInfo').modal('show');
}
//--For Reset--//
var clearAllControls = function () {
    window.location.reload();
}