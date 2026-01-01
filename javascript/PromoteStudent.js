

$(document).ready(function () {
    getAutoCompleteList();
    getCourseList();
   // getSemesterList();
    getSessionList();
  //  getProfessionalList();
});

var getAutoCompleteList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    var arrAvailableTags = [];
    $.ajax({
        url: baseURL + "StudentMaster/GetAllStudent",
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
                $.each(response.responseValue.studentMaster, function (i) {
                    arrAvailableTags[i] = this.studentDetails;
                });
            }
        }, complete: function () {
            $("#studentCode").autocomplete({
                source: arrAvailableTags
            });
            if ($("#studentCode").val() != "") {
            }
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getSessionList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSession option').remove();
            $('#ddlSession').append($('<option value="">--Select Session--</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
            $('#ddlSessionTo option').remove();
            $('#ddlSessionTo').append($('<option value="">--Select Session--</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSessionTo').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getCourseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        success: function (data, headers) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">Select Course</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            $('#ddlCourseTo option').remove();
            $('#ddlCourseTo').append($('<option value="">Select Course</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourseTo').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getSemesterList = function () {
    if ($('#ddlCourse option:selected').text() !== "Select Course") {
        //alert($('#ddlCourse option:selected').text());
        var obj = {
            courseId: $('#ddlCourse').val() || 0,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        
        $.ajax({
            url: baseURL + "SemesterMaster/GetSemesterById",
            method: "POST",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            success: function (data, headers) {
                $('#ddlSemester option').remove();
                $('#ddlSemester').append($('<option value="">--Select Semester--</option>'));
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
    else {
        $('#ddlSemester option').remove();
    }
};

var getToSemesterList = function () {
    if ($('#ddlCourseTo option:selected').text() !== 'Select Course') {
        var obj = {
            courseId: $('#ddlCourseTo').val() || 0,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        $.ajax({
            url: baseURL + "SemesterMaster/GetSemesterById",
            method: "POST",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            success: function (data, headers) {
                $('#ddlSemesterTo option').remove();
                $('#ddlSemesterTo').append($('<option value="">--Select Semester--</option>'));
                $.each(data.responseValue.semesterMaster, function () {
                    $('#ddlSemesterTo').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                });
            }, complete: function () {
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
    else {
        $('#ddlSemesterTo option').remove();
    }
};
var getPromoteStudentList = function () {
    var $myForm = $('#frmPromoteStudent');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    var studentCode = $('#studentCode').val().split('-')[0];
    var courseId = $('#ddlCourse option:selected').val();
    var sessionId = $('#ddlSession option:selected').val();
    var semesterId = $('#ddlSemester option:selected').val();

    if ($('#studentCode').val() == '') {
        studentCode = null;
    }
    if ($('#ddlCourse option:selected').val() == '') {
        courseId = null;
    }
    if ($('#ddlSession option:selected').val() == '') {
        sessionId = null;
    }
    if ($('#ddlSemester option:selected').val() == '') {
        semesterId = null;
    }

    var obj = {
        studentCode: studentCode,
        courseId: courseId,
        sessionId: sessionId,
        semesterId: semesterId
    }
    $.ajax({
        url: baseURL + "PromoteStudent/GetPromoteStudentList",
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
                $("#dtPromoteStudentList tbody tr").remove();
                var row = $("#dtPromoteStudentList thead tr").clone();
                $.each(response.responseValue.promoteStudent, function (i) {
                    $('.td_checkBox', row).html('<input type="checkbox" id="chkPromoteStudent" />');
                    $('.td_srNo', row).text(i + 1);
                    $('.td_enrollmentNo', row).text(this.enrollmentNo); 
                    $('.td_batch', row).text(this.batch);
                    $('.td_studentName', row).text(this.name);
                    $('.td_mobile', row).text(this.mobileNo);
                    $('.td_studentCode', row).text(this.studentCode);
                    $('.td_course', row).text(this.course);
                    $('.td_session', row).text(this.session);
                    $('.td_studentId', row).text(this.studentId);
                    $('.td_semester', row).text(this.semester);
                    $("#dtPromoteStudentList tbody").append(row);
                    row = $("#dtPromoteStudentList thead tr:last").clone();
                });
                $('#checkAll').prop('checked', false);
            }
            else {
                alert('No Data Found!!');
                $("#dtPromoteStudentList tbody tr").remove();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var savePromoteStudentList = function () {
    var $myForm = $('#frmPromoteStudent1');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    var studentIds = "";
    $('#dtPromoteStudentList tbody tr').each(function () {
        if ($(this).find('#chkPromoteStudent').is(":checked") == true)
            studentIds = studentIds + ',' + $(this).find('.td_studentId').text();
    });
    if (studentIds.length === 0) {
        alert('Select students !! ');
        return;
    }

    //var studentCode = $('#studentCode').val().split('-')[0];
    //var courseId = $('#ddlCourseTo option:selected').val();
    var sessionId = $('#ddlSessionTo option:selected').val();
    var semesterId = $('#ddlSemesterTo option:selected').val();

    if ($('#studentCode').val() == '') {
        studentCode = null;
    }
    if ($('#ddlCourse option:selected').val() == '') {
        courseId = null;
    }
    if ($('#ddlSession option:selected').val() == '') {
        sessionId = null;
    }
    if ($('#ddlSemester option:selected').val() == '') {
        semesterId = null;
    }
    var obj = {
        studentId: studentIds.replace(/^,|,$/g,''),
        sessionId: sessionId,
        semesterId: semesterId,
        courseId: $('#ddlCourseTo option:selected').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "PromoteStudent/InsertPromoteStudentList",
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
                $("#dtPromoteStudentList tbody tr").remove();
                alert('SuccessFully Saved !!');
            }
            else {
                alert('No Data Found!!');
                $("#dtPromoteStudentList tbody tr").remove();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};

