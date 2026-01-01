$(document).ready(function () {
    getCollegeList();
    getSessionList();
    getBatchList();
    getCourseList();
    getallfacultyAssignedSubject();
});
// BIND COLLEGE LIST IN DROPDOWN / /      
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
            $('#ddlCollege').append($('<option value="">--Select--</option>'));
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
//---START BATCH LIST----//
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
//BIND SESSION LIST IN DROPDOWN//
var getSessionList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
            //if (sessId != null) {
            //    $('#ddlSession').val(sessId);
            //}
        },
        success: function (data) {
            $('#ddlSession option').remove();
            $('#ddlSession').append($('<option value="">--Select--</option>'));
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
// BIND COURSE LIST IN DROPDOWN  //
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
            if (id) {
                $('#ddlCourse1').val(id);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//BIND SEMESTER LIST IN DROPDOWN//
var getSemList = function (semid, id) {
    if (id != undefined) {
        var semObj = {
            courseId: id,
        }
    }
    else {
        var semObj = {
            courseId: $('#ddlCourse1 option:selected').val()
        }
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
                console.log(data.responseValue.semesterMaster)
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
//--For SubjectList--//
var getSubjectList = function (subId, id, semid) {
    if (id != undefined && semid != undefined) {
        var obj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            courseId: id,
            semesterId: semid,
        }}
    else {
        var obj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            courseId: $('#ddlCourse1 Option:selected').val() || id,
            semesterId: $('#ddlSemester option:selected').val() || semid,
        }
    }
    $.ajax({
        url: baseURL + "facultyAssignedSubject/getSubjectList",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlsubject option').remove();
            $('#ddlsubject').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.subjectList, function () {
                $('#ddlsubject').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            if (subId != null) {
                /* alert(id + ', '+semid +', '+subId)*/
                $('#ddlsubject').val(subId);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND PAPER TYPE LIST IN DROPDOWN  //
var getPaperType = function (paperType,id) {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourse1 Option:selected').val() ||id
    }
    $.ajax({
        url: baseURL + "facultyAssignedSubject/getpaperType",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlPaperType option').remove();
            $('#ddlPaperType').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.paperType, function () {
                $('#ddlPaperType').append($('<option value="' + this.id + '">' + this.paperType + '</option>'));
            });
        }, complete: function () {
            if (paperType != null) {
                $('#ddlPaperType').val(paperType);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND TEACHERLIST IN DROPDOWN LIST //
var getTeacherList = function (techId) {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        collegeId: $('#ddlCollege Option:selected').val() || id,
    }
    $.ajax({
        url: baseURL + "facultyAssignedSubject/getTeacherList",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlfaculty option').remove();
            $('#ddlfaculty').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.teacherList, function () {

                $('#ddlfaculty').append($('<option value="' + this.teacherId + '">' + this.teacherName + '</option>'));
            });
        }, complete: function () {
            if (techId != null) {
                $('#ddlfaculty').val(techId);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--FOR SUBMIT ATTENDANCE--//  
var submitAttendance = function () {
    if ($('#ddlCollege option:selected').val() == "") {
        alert("Please Provide College Detail!!");
        return false;
    }
    if ($('#ddlBatch option:selected').val() == "") {
        alert("Please Provide Batch Detail!!");
        return false;
    }
    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlCourse1 option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() == "") {
        alert("Please Provide Semester Detail!!");
        return false;
    }
    if ($('#ddlsubject option:selected').val() == "") {
        alert("Please Provide Subject Detail!!");
        return false;
    }
    if ($('#ddlfaculty option:selected').val() == "") {
        alert("Please Provide Faculty Detail!!");
        return false;
    }
    var securl = '';
    var $myForm = $('#frmStudentMarksUpdate');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
    }
    else {
        if ($('#btnSave').html() == 'Save') {
            securl = "facultyAssignedSubject/insertfacultyAssignedSubject"
            var obj = {
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                collegeId: $('#ddlCollege option:selected').val(),
                courseId:  $('#ddlCourse1 option:selected').val(),
                teacherId: $('#ddlfaculty option:selected').val(),
                subjectId: $('#ddlsubject option:selected').val(),
                subjectSubType: $('#ddlPaperType option:selected').val(),
                sessionId: $('#ddlSession option:selected').val(),
                semesterId: $('#ddlSemester option:selected').val(),
                batchId: $('#ddlBatch option:selected').val(),
                section: $('#ddlsession option:selected').val(),
            }
        }
        else {
            securl = "facultyAssignedSubject/updatefacultyAssignedSubject"
            var obj = {
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                collegeId: $('#ddlCollege option:selected').val(),
                courseId: $('#ddlCourse1 option:selected').val(),
                teacherId: $('#ddlfaculty option:selected').val(),
                subjectId: $('#ddlsubject option:selected').val(),
                subjectSubType: $('#ddlPaperType option:selected').val(),
                sessionId: $('#ddlSession option:selected').val(),
                semesterId: $('#ddlSemester option:selected').val(),
                batchId: $('#ddlBatch option:selected').val(),
                section: $('#ddlsession option:selected').val(),
                id: facultyAssignedSubjectById,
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
                    clearAllControls();
                    getallfacultyAssignedSubject();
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
//--For getallfacultyAssignedSubject--//
var getallfacultyAssignedSubject = function () {
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        collegeId: $('#ddlCollege').val() ,
        courseId: $('#ddlCourse1').val() || null,
        teacherId: $('#ddlfaculty').val() || null,
        subjectId: $('#ddlsubject').val() || null,
        sessionId: $('#ddlSession').val() || null,
        semesterId: $('#ddlSemester').val() || null,
        batchId: $('#ddlBatch option:selected').val() || null,
    }
    $.ajax({
        url: baseURL + "facultyAssignedSubject/getallfacultyAssignedSubject",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtAttendenceList tbody tr').remove();
                var row = $('#dtAttendenceList thead tr').clone();
                $.each(response.responseValue.subjectlist, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_collegeName', row).html(this.collegeName)
                    $('.td_session', row).html(this.session)
                    $('.td_semester', row).html(this.semester)
                    $('.td_courseName', row).html(this.courseName)
                    $('.td_facultyName', row).html(this.teacherName)
                    $('.td_subid', row).html(this.subjectId)
                    $('.td_punchid', row).html(this.punchId)
                    $('.td_subjectName', row).html(this.subjectName)
                    $('.td_subjectCode', row).html(this.subjectCode)
                    $('.td_subjectSubType', row).html(this.subPaperType)
                    $('.td_sectionName', row).html(this.section)
                    $('.td_batch', row).html(this.batch)
                    $('.td_action', row).html('<a href="javascript:;" onclick="getByIdfacultyAssignedSubject (' + this.id + ')"><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:; " onclick="deletefacultyAssignedSubject(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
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

//GET FACULTY DETAILS BY ID//
var getByIdfacultyAssignedSubject = function (id) {
    facultyAssignedSubjectById = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "facultyAssignedSubject/getByIdfacultyAssignedSubject",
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
                $('#ddlCollege').val(val.collegeId);
                $('#ddlSession').val(val.sessionId);
                $('#ddlBatch').val(val.batchId);
                $('#ddlsession').val(val.section);
                getCourseList1(val.courseId);
                console.log(val.semesterId, val.courseId)
                getSemList(val.semesterId,val.courseId);
                getSubjectList(val.subjectId, val.courseId, val.semesterId);
                getPaperType(val.subPaperType,val.courseId);
                getTeacherList(val.teacherId,val.collegeId);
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
//--For Reset--//
var clearAllControls = function () {
    window.location.reload();
}
//For Faculty Assign Subject Report
var getTeacherReport = function () {
    if ($('#ddlCollege option:selected').val() == "") {
        alert("Please Provide College Detail!!");
        return false;
    }
    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlCourse1 option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() == "") {
        alert("Please Provide Semester Detail!!");
        return false;
    }
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        collegeId: $('#ddlCollege Option:selected').val(),
        sessionId: $('#ddlSession option:selected').val() ,
        courseId: $('#ddlCourse1 Option:selected').val() ,
        semesterId: $('#ddlSemester option:selected').val() ,
    }
    $.ajax({
        url: baseURL + "facultyAssignedSubject/getfacultyReport",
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
        }, complete: function () {
        },
        success: function (response) {
            if (response.status == 1) {
                $("#dtTeacherInfoList tbody tr").remove();
                var row = $("#dtTeacherInfoList thead tr:last").clone();
                $.each(response.responseValue.teacherReport, function (i) {
                    var courseName = $('#ddlCourse1 option:selected').text();
                    var collegeName = $('#ddlCollege option:selected').text();
                    var sectionName = $('#ddlSession option:selected').text();
                    var semesterName = $('#ddlSemester option:selected').text();
                    $('#coursename').text(courseName);
                    $('#college').text(collegeName);
                    $('#section').text(sectionName);
                    $('#semester').text(semesterName);
                    $('.td_srno', row).text(i + 1);
                    $('.td_Name', row).text(this.teacherName);
                    $('.td_course', row).text(this.courseName);
                    $('.td_subjectCode', row).text(this.subjectCode);
                    $('.td_subjectSubType', row).text(this.subPaperType);
                    $('.td_subject', row).text(this.subjectName);
                    $('.td_semester', row).text(this.semester);
                    $("#dtTeacherInfoList tbody").append(row);
                    row = $("#dtTeacherInfoList thead tr:last").clone();
                });
            }
            else {
                alert("No record Found!!")
                $("#dtTeacherInfoList tbody tr").remove();
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//FOR Show Particular Teacher Report
var getSingleTeacherReport = function () {
    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() == "") {
        alert("Please Provide Semester Detail!!");
        return false;
    }
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        sessionId: $('#ddlSession option:selected').val(),
        courseId: $('#ddlCourse Option:selected').val(),
        semesterId: $('#ddlSemester option:selected').val(),
    }
    $.ajax({
        url: baseURL + "facultyAssignedSubject/getsinglefacultyReport",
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
        }, complete: function () {
        },
        success: function (response) {
            if (response.status == 1) {
                $("#dtFacultyInfoList tbody tr").remove();
                var row = $("#dtFacultyInfoList thead tr").clone();
                $.each(response.responseValue.teacherReport, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_course', row).text(this.courseName);
                    $('.td_subject', row).text(this.subjectName);
                    $('.td_subjectCode', row).text(this.subjectCode);
                    $('.td_subjectSubType', row).text(this.subPaperType);
                    $('.td_semester', row).text(this.semester);
                    $("#dtFacultyInfoList tbody").append(row);
                    row = $("#dtFacultyInfoList thead tr:last").clone();
                });
            }
            else {
                alert("No record Found!!")
                $("#dtFacultyInfoList tbody tr").remove();
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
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
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">--</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getSemesterList = function () {
    if ($('#ddlCourse option:selected').val() !== 'select' && $('#ddlCourse option:selected').val() !== 0) {
        var semObj = {
            courseId: $('#ddlCourse option:selected').val() ,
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
// FOR DELETE //
var deletefacultyAssignedSubject = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = { id: id };
                        $.ajax({
                            url: baseURL + "facultyAssignedSubject/deletefacultyAssignedSubject",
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
                                    showSnackbar();
                                    resolve(response); // Resolve the promise with the response
                                    getallfacultyAssignedSubject();

                                } else {
                                    reject(response.responseValue); // Reject with the error message
                                }
                            },
                            error: function (error) {
                                reject('Error deleting item.'); // Reject with a generic error message
                                console.error(error);
                            }
                        });
                    }
                },
                No: {
                    text: 'No',
                    action: function () {
                        reject('User cancelled'); // Reject with a cancellation message
                    }
                }
            }
        });
    });
};

// FOR DELETE //
var deletefacultyAssignedSubjectaa = function (id) {
    $.confirm({
        title: 'Are you want to delete?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id,
                    userId: JSON.parse(localStorage.getItem("userDetails")).userId
                }
                $.ajax({
                    url: baseURL + "facultyAssignedSubject/deletefacultyAssignedSubject",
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
                            alert("Information Deleted Successfully !!");
                            getallfacultyAssignedSubject();
                        }
                        getallfacultyAssignedSubject();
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























//--For SubjectList
//var getSubjectList = function (subId, sessId, id, semid) {
//    var obj = {
//        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
//        sessionId: $('#ddlSession option:selected').val() || sessId,
//        courseId: $('#ddlCourse1 Option:selected').val() || id,
//        semesterId: $('#ddlSemester option:selected').val() || semid,
//        collegeId: JSON.parse(localStorage.getItem('userDetails')).collegeId,
//    }
//    $.ajax({
//        url: baseURL + "SubjectPassingMarks/GetAssignedSubjectListBySemSession",
//        method: "POST",
//        data: obj,
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//        },
//        success: function (data, headers) {
//            $('#ddlsubject option').remove();
//            $('#ddlsubject').append($('<option value="">--Select--</option>'));
//            $.each(data.responseValue.subjectMaster, function () {
//                $('#ddlsubject').append($('<option value="' + this.id + '">' + this.name + '</option>'));
//            });
//        }, complete: function () {
//            if (subId != null) {
//                $('#ddlsubject').val(subId);
//            }
//        }, error: function (error) {
//            alert(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });
//}

//var getSemList = function (semid,id) {
//    var semObj = {
//        courseId: $('#ddlCourse1 Option:selected').val() || id,
//    }
//    $.ajax({
//        url: baseURL + "SemesterMaster/GetSemesterById",
//        method: "POST",
//        data: JSON.stringify(semObj),
//        contentType: "application/json; charset=utf-8",
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//        },
//        success: function (data, headers) {
//            $('#ddlSemester option').remove();
//            $('#ddlSemester').append($('<option value="">--Please Select--</option>'));
//            $.each(data.responseValue.semesterMaster, function () {
//                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
//            });

//        }, complete: function () {
//            if (semid) {
//                $('#ddlSemester').val(semid);
//            }
//        }, error: function (error) {
//            alert(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });
//}
// BIND SUBJECTLIST IN DROPDOWN LIST //






//OLD//
//var getSubjectList = function () {
//    var course = null;
//    var session = null;
//    var semester = null;
//    if ($('#ddlCourse option:selected').val() != "") {
//        course = $('#ddlCourse option:selected').val();
//    }
//    if ($('#ddlSession option:selected').val() != "") {
//        session = $('#ddlSession option:selected').val();
//    }
//    if ($('#ddlSemester option:selected').val() != "") {
//        semester = $('#ddlSemester option:selected').val();
//    }
//    var obj = {
//        courseId: course,
//        sessionId: session,
//        semesterId: semester

//    }
//    $.ajax({
//        url: baseURL + "SubjectPassingMarks/GetAssignedSubjectListBySemSession",
//        method: "POST",
//        data: JSON.stringify(obj),
//        contentType: "application/json; charset=utf-8",
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//        }, complete: function () {
//        },
//        success: function (data) {
//            $('#ddlSubjectss option').remove();
//            $('#ddlSubjectss').append($('<option value="">--</option>'));
//            $.each(data.responseValue.subjectMaster, function () {
//                $('#ddlSubjectss').append($('<option value="' + this.id + '">' + this.name + '</option>'));
//            });
//        }, error: function (error) {
//            alert(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });
//}



//var getSemList = function (semid, id) {
//    if ($('#ddlCourse option:selected').val() !== 'select' && $('#ddlCourse option:selected').val() !== 0) {
//        var semObj = {
//            courseId: $('#ddlCourse1 Option:selected').val() || id,
//        }
//        $.ajax({
//            url: baseURL + "SemesterMaster/GetSemesterById",
//            method: "POST",
//            data: JSON.stringify(semObj),
//            contentType: "application/json; charset=utf-8",
//            headers: {
//                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//            },
//            success: function (data, headers) {
//                $('#ddlSemester option').remove();
//                $('#ddlSemester').append($('<option value="select">Semester*</option>'));
//                $.each(data.responseValue.semesterMaster, function () {
//                    $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
//                });
//            }, complete: function () {
//                if (semid) {
//                    $('#ddlSemester').val(semid);
//                }
//                getSubjectByCourseId(subjectId);
//            }, error: function (error) {
//                alert(error.responseJSON);
//            }, failure: function (data) {
//                console.log(data);
//            }
//        });
//    }
//}







// BIND TEACHERLIST IN DROPDOWN LIST //