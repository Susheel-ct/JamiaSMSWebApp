var SubjectCodeMasterId = 0;
$(document).ready(function () {
    getBatchList();
    getCourseList();
    getAllSubExamType();
    getSubjectCodeList();
});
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
            $('#btnSearch').attr("disabled", false);
            $('#dtStudentMarksUpdate').hide();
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
            id: this.id,
            session: arr[0]
        });
    });
    console.log(sessionArr);
    return sessionArr;
}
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
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="" disabled selected>Course*</option>'));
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
var getSemList = function (semId) {
    var semObj = {
        courseId: $('#ddlCourse option:selected').val()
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
            $('#ddlSemester').append($('<option value="">--Please Select--</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            if (semId) {
                $('#ddlSemester').val(semId);
            }
        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getSubjectList = function (subId) {
    var course;
    var session;
    var batch;
    var semester ;
    var subpaperType 
    if ($('#ddlCourse option:selected').val() != "") {
        course = $('#ddlCourse option:selected').val();
    }
    if ($('#ddlSession option:selected').val() != "") {
        session = $('#ddlSession option:selected').val();
    }
    if ($('#ddlBatch option:selected').val() != "") {
        batch = $('#ddlBatch option:selected').val();
    }

    if ($('#ddlSemester option:selected').val() != "") {
        semester = $('#ddlSemester option:selected').val();
    }
    if ($('#subPaperType option:selected').val() != "") {
        subpaperType = $('#subPaperType option:selected').val();
    }
    var obj = {
        courseId: course,
        sessionId: session,
        batchId: batch,
        semesterId: semester,
        PaperType: subpaperType,
    }
    $.ajax({
        url: baseURL + "SubjectPassingMarks/GetAssignedSubjectListBySemSession",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSubjectss option').remove();
            $('#ddlSubjectss').append($('<option value="">Subject*</option>'));
            $.each(data.responseValue.subjectMaster, function () {
                $('#ddlSubjectss').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            if (subId) {
                $('#ddlSubjectss').val(subId);
            }
            
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getAllSubExamType = function () {
    $.ajax({
        url: baseURL + "CopyDetails/GetAllSubExamType",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#subPaperType option').remove();
            $('#subPaperType').append($('<option value="">Subject Sub Type*</option>'));
            $.each(data.responseValue.examSubType, function () {
                $('#subPaperType').append($('<option value="' + this.id + '">' + this.subPaperType + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var updateSubject = function () {
    var updateSubjects = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: $('#ddlId').val(),
        courseId: $('#ddlCourse').val(),
        subjectId: $('#ddlSubjectss').val(),
        batchId: $('#ddlBatch').val(),
        semesterId: $('#ddlSemester').val(),
        paperType: $('#subPaperType').val(),
        subjectCode: $('#txtSubjectCode').val(),
    }
    $.ajax({
        url: baseURL + "SubjectCodeMaster/UpdateSubjectCode",
        data: updateSubjects,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            alert("Update Succesfully");
            $('#ddlSubjectss').prop('selectedIndex', 0);
            $('#ddlSubjectType').prop('selectedIndex', 0);
            window.location.reload();
            getSubjectCodeList();
            clearAllControls();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var submitSubject = function () {
    var loginObj = {
        courseId: $('#ddlCourse').val(),
        subjectId: $('#ddlSubjectss').val(),
        batchId: $('#ddlBatch').val(),
        semesterId: $('#ddlSemester').val(),
        paperType: $('#subPaperType').val(),
        subjectCode: $('#txtSubjectCode').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() == "") {
        alert("Please Provide Semester Detail!!");
        return false;
    }
    if ($('#ddlSubjectss option:selected').val() == "") {
        alert("Please Provide Subject Detail!!");
        return false;
    }
    if ($('#subPaperType option:selected').val() == "") {
        alert("Please Provide Paper Type Detail!!");
        return false;
    }
    if ($('#txtSubjectCode').val().trim() == "") {
        alert("Please Provide Subject Code Detail!!");
        return false;
    }
    $.ajax({
        url: baseURL + "SubjectCodeMaster/AddSubjectCode",
        method: "POST",
        data: JSON.stringify(loginObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            alert('Save Successfully');
            getSubjectCodeList();
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getSubjectCodeList = function () {
    var course = null;
    var session = null;
    var batch = null;
    var semester = null;
    var subpaperType = null
    if ($('#ddlCourse option:selected').val() != "") {
        course = $('#ddlCourse option:selected').val();
    }
    if ($('#ddlSession option:selected').val() != "") {
        session = $('#ddlSession option:selected').val();
    }
    if ($('#ddlBatch option:selected').val() != "") {
        batch = $('#ddlBatch option:selected').val();
    }
    if ($('#ddlSemester option:selected').val() != "") {
        semester = $('#ddlSemester option:selected').val();
    }
    if ($('#subPaperType option:selected').val() != "") {
        subpaperType = $('#subPaperType option:selected').val();
    }
    var obj = {
        courseId: course,
        sessionId: session,
        batchId: batch,
        semesterId: semester,
        PaperType: subpaperType,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "SubjectCodeMaster/GetSubjectCode",
        method: "POST",

        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                $("#dtSubjectCodeList tbody tr").remove();
                var row = $("#dtSubjectCodeList thead tr").clone();
                $.each(response.responseValue.subjectCodeMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_batch', row).text(this.batch);
                    $('.td_course', row).text(this.course);
                    $('.td_semester', row).text(this.semester);
                    $('.td_subject', row).text(this.subject);
                    $('.td_subjectSubType', row).text(this.paperType);
                    $('.td_subjectCode', row).text(this.subjectCode );
                    $('.td_action', row).html('<img style="cursor: pointer" title="delete" onclick="DeleteSubjectCode(' + this.id + ')" src="../images/dustbin.png"/>' + ' | ' + '<img src="../images/edit.png" style="cursor: pointer" title="update" onclick="getSubjectCodeById (' + this.id + ')"/>');
                    $("#dtSubjectCodeList tbody").append(row);
                    row = $("#dtSubjectCodeList thead tr:last").clone();
                });
            }
            else {
                 alert('No Record Found!!');
                $("#dtSubjectCodeList tbody tr").remove();
            
              
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getSubjectCodeById = function (id) {
    var updateData = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: id
    }
    $.ajax({
        url: baseURL + "SubjectCodeMaster/GetSubjectCodeById",
        data: updateData,

        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (response) {                       
            $('#ddlId').val(id);
            $('#ddlCourse option[value="' + response.responseValue.subjectCodeMaster[0].courseId + '"]').attr("selected", "selected");
            $('#ddlBatch option[value="' + response.responseValue.subjectCodeMaster[0].batchId + '"]').attr("selected", "selected");
            getSemList(response.responseValue.subjectCodeMaster[0].semesterId);
            getSubjectList(response.responseValue.subjectCodeMaster[0].subjectId);
                $('#subPaperType option[value="' + response.responseValue.subjectCodeMaster[0].paperType + '"]').attr("selected", "selected");
            $('#txtSubjectCode ').val(response.responseValue.subjectCodeMaster[0].subjectCode);
            $('#btnSubmit').css('display', 'none');
            $('#btnupdate').css('display', 'block');
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}	
var clearAllControls = function () {
    window.location.reload();
}
var DeleteSubjectCode = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = { id: id };
                        $.ajax({
                            url: baseURL + "SubjectCodeMaster/DeleteSubjectCode",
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
                                    getSubjectCodeList();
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





























