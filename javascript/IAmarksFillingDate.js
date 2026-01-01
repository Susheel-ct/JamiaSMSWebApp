var getDateById = 0;
$(document).ready(function () {
    getSessionList();
    getBatchList();
    getCourseList();
    getExamTypeMasterList();
    getAllDate();
    getAllDateReport();
});
//---START BATCH LIST----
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
//--START COURSE LIST--
var getCourseList = function (id) {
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
            $('#ddlCourse').append($('<option value="">Course*</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            if (id != null) {
                $('#ddlCourse').val(id);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--START SEMESTERLIST--
var getSemList = function (semId) {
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
            $('#ddlSemester').append($('<option value="">--Please Select--</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            if (semId != null) {
                $('#ddlSemester').val(semId);
            }
            getSubjectList(subId);
        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//Exam Type//
var getExamTypeMasterList = function () {
    $.ajax({
        url: baseURL + "ExamTypeMaster/GetAllExamTypeMaster",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#examType option').remove();
            $('#examType').append($('<option value="">Exam Type*</option>'));
            $.each(data.responseValue.examTypeMaster, function () {
                $('#examType').append($('<option value="' + this.id + '">' + this.examType + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--FOR SUBMIT ATTENDANCE--//
var submitDate = function () {
    if ($('#ddlBatch option:selected').val() == "") {
        alert("Please Provide Batch Detail!!");
        return false;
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
        alert("Please Provide Semester Detail!!");
        return false;
    }
    if ($('#examType option:selected').val() == "") {
        alert("Please Provide Exam Type Detail!!");
        return false;
    }
    if ($('#fromdate').val()== "") {
        alert("Please Provide From Date !!");
        return false;
    }
    if ($('#todate').val() == "") {
        alert("Please Provide To Date !!");
        return false;
    }
    if ($('#percetage').val() == "") {
        alert("Please Provide Percentage !!");
        return false;
    }
    var securl = '';
    var $myForm = $('#frmStudentMarksUpdate');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
    }
    else {
        if ($('#btnSave').html() == 'Save') {
            securl = "IAmarksFillingDate/insertIAmarksFillingDate"
            var obj = {
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                batchId: $('#ddlBatch option:selected').val(),
                sessionId: $('#ddlSession option:selected').val(),
                semesterId: $('#ddlSemester option:selected').val(),
                courseId: $('#ddlCourse option:selected').val(),
                examType: $('#examType option:selected').val(),
                fromdate: $('#fromdate').val(),
                todate: $('#todate').val(),
                percentage: $('#percetage').val(),
            }
        }
        else {
            securl = "IAmarksFillingDate/updateIAmarksFillingDate"
            var obj = {
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                batchId: $('#ddlBatch option:selected').val(),
                sessionId: $('#ddlSession option:selected').val(),
                semesterId: $('#ddlSemester option:selected').val(),
                courseId: $('#ddlCourse option:selected').val(),
                examType: $('#examType option:selected').val(),
                fromdate: $('#fromdate').val(),
                todate: $('#todate').val(),
                percentage: $('#percetage').val(),
                id: getDateById,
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
                    getAllDate();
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
//--For Reset--//
var clearAllControls = function () {
    window.location.reload();
}
//--For getAllDate --//
var getAllDate = function () {
    var searchObj = {
        batchId: $('#ddlBatch option:selected').val(),
        sessionId: $('#ddlSession option:selected').val(),
        semesterId: $('#ddlSemester option:selected').val(),
        courseId: $('#ddlCourse option:selected').val(),
        subjectId: $('#ddlSubject option:selected').val(),
        examType: $('#examType option:selected').val(),
    }
    $.ajax({
        url: baseURL + "IAmarksFillingDate/getallIAmarksFillingDate",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtAttendenceList tbody tr').remove();
                var row = $('#dtAttendenceList thead tr').clone();
                $.each(response.responseValue.marksFillingDate, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_batch', row).html(this.batch);
                    $('.td_session', row).html(this.session);
                    $('.td_courseName', row).html(this.courseName)
                    $('.td_semester', row).html(this.semester)
                    $('.td_fromdate', row).html(this.fromdate)
                    $('.td_todate', row).html(this.todate)
                    $('.td_examType', row).html(this.examType)
                    $('.td_percentage', row).html(this.per)
                    $('.td_action', row).html('<a href="javascript:;" onclick="getAllDateById(' + this.id + ')"><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:; " onclick="deleteIAmarksFillingDate(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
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
//GET DETAILS BY ID//
var getAllDateById = function (id) {
    getDateById = id;
    var obj = {
        id: id
    }
    console.log(obj)
    $.ajax({
        url: baseURL + "IAmarksFillingDate/getByIdIAmarksFillingDate",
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
                var val = response.responseValue.marksFillingDate[0];
                $('#ddlSession').val(val.sessionId);
                $('#percetage').val(val.percentage);
                $('#ddlBatch').val(val.batchId);
                $('#ddlCourse').val(val.courseId);
                getSemList(val.semesterId, val.courseId);
                $('#examType').val(val.examType);
                $('#fromdate').val(val.fromdate.split("T")[0]);
                $('#todate').val(val.todate.split("T")[0]);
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
// FOR DELETE //
var deleteIAmarksFillingDate = function (id) {
    $.confirm({
        title: 'Are you want to delete?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id,
                    userId: JSON.parse(localStorage.getItem("userDetails")).userId
                }
                $.ajax({
                    url: baseURL + "IAmarksFillingDate/deleteIAmarksFillingDate",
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
                            getAllDate();
                        }
                        getAllDate();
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
// For IA filling Date Report //
var getAllDateReport = function () {
    var searchObj = {
        batchId: $('#ddlBatch option:selected').val(),
        sessionId: $('#ddlSession option:selected').val(),
        semesterId: $('#ddlSemester option:selected').val(),
        courseId: $('#ddlCourse option:selected').val(),
        subjectId: $('#ddlSubject option:selected').val(),
        examType: $('#examType option:selected').val(),
        userId: JSON.parse(localStorage.getItem("userDetails")).userId
    }
    $.ajax({
        url: baseURL + "IAmarksFillingDate/getallIAmarksFillingDateReport",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtAttendenceListReport tbody tr').remove();
                var row = $('#dtAttendenceListReport thead tr').clone();
                $.each(response.responseValue.marksFillingDate, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_batch', row).html(this.batch);
                    $('.td_session', row).html(this.session);
                    $('.td_courseName', row).html(this.course)
                    $('.td_semester', row).html(this.semester)
                    $('.td_fromdate', row).html(this.fromdate)
                    $('.td_todate', row).html(this.todate)
                    $('.td_examType', row).html(this.examType)
                    $('#dtAttendenceListReport tbody').append(row);
                    row = $('#dtAttendenceListReport tbody tr:last').clone();
                });
            }
            else {
               
                $('#dtAttendenceListReport tbody tr').remove();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

