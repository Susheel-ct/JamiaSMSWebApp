$(document).ready(function () {
    getCourseList();
    getSubjectType();
});
// Bind Course List In Dropdown  
var getCourseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        collegeId: JSON.parse(localStorage.getItem('userDetails')).collegeId, //AB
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
            $('#ddlCourse').append($('<option value="">Course</option>'));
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
// Bind Subject List In Dropdown 
var getSubjectByCourseId = function () {
    var semObj = {
        courseId: $('#ddlCourse option:selected').val(),
        semesterId: $('#ddlSemester Option:selected').val()
    }
    $.ajax({
        url: baseURL + "SubjectMaster/GetSubjectByCourseId",
        method: "POST",
        data: JSON.stringify(semObj),
        context: {},
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlSubjectss option').remove();
            $('#ddlSubjectss').append($('<option value="">Subject</option>'));
            $.each(data.responseValue.subjectMaster, function () {
                $('#ddlSubjectss').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// Bind Semester List In Dropdown 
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
                $('#ddlSemester').append($('<option value="">Semester</option>'));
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
// Bind SubjectType List In Dropdown 
var getSubjectType = function () {
    var semObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "TimeTable/getAllSubjectType",
        method: "POST",
        data: JSON.stringify(semObj),
        context: {},
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            //console.log(data);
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
var DeleteTimeTable = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = {
                            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                            id: id
                        };
                        $.ajax({
                            url: baseURL + "TimeTable/deleteTimeTable",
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
                                    getAllReport();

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
var getAllReport = function () {
    if ($('#dateFrom').val() == "") {
        alert("Please Choose From Date!!");
        return false;
    }
    if ($('#dateTo').val() == "") {
        alert("Please Choose To Date!!");
        return false;
    }
    var searchObj = {
        courseId: $('#ddlCourse option:selected').val(),
        semesterId: $('#ddlSemester option:selected').val(),
        subjectId: $('#ddlSubjectss option:selected').val(),
        subjectTypeId: $('#subjectType option:selected').val(),
        fromDate: $('#dateFrom').val(),
        toDate: $('#dateTo').val(),
        collegeId: JSON.parse(localStorage.getItem('userDetails')).collegeId, 
    }
    console.log(searchObj)
    $.ajax({
        url: baseURL + "ViewTimeTable/getTimeTableReport",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        beforeSend: function () {
            $('#loader').show();
        },
        success: function (response) {
            $('#loader').hide();
            if (response.status == 1) {
                $('#lectureReport tbody tr').remove();
                var row = $("#lectureReport thead tr:last").clone();
                $.each(response.responseValue.timeTableReport, function (i) {
                    var fromDate = $('#dateFrom').val();
                    var toDate = $('#dateTo').val();
                    $('#fromdate2').html(fromDate.split("-")[2] + '-' + fromDate.split("-")[1] + '-' + fromDate.split("-")[0]);
                    $('#todate2').html(toDate.split("-")[2] + '-' + toDate.split("-")[1] + '-' + toDate.split("-")[0]);
                    $('.td_sno', row).html(i + 1);
                    $('.td_batch', row).html(this.batch);
                    $('.td_sessionId', row).html(this.sessionYear);
                    $('.td_course', row).html(this.courseName);
                    $('.td_semester', row).html(this.semester);
                    $('.td_subject', row).html(this.subjectName);
                    $('.td_teacher', row).html(this.teacherName);
                    $('.lectureHall', row).html(this.locationName);
                    $('.td_date', row).html(this.lectureDate);
                    $('.td_lecturetime', row).html(this.lectureTime);
                    $('.td_action', row).html('<a href="javascript:;" onclick="DeleteTimeTable(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#lectureReport tbody").append(row);
                    row = $("#lectureReport thead tr:last").clone();
                });
            }
            else {
                alert("No Record Found!!");
                $('#lectureReport tbody tr').remove();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// Bind Group List In Dropdown
//var getgroupList = function () {
//    $('#group option').remove();
//    var obj = {
//        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
//        //courseId: $('#ddlCourses').val()
//        courseId: $('#ddlCourse Option:selected').val(),
//    }
//    $.ajax({
//        url: baseURL + "DailyAttendanceReport/getgroupList",
//        method: "POST",
//        data: JSON.stringify(obj),
//        contentType: "application/json; charset=utf-8",
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//        },
//        success: function (response) {
//            if (response.status == 1) {
//                $('#group option').remove();
//                $('#group').append($('<option value="" disabled selected>Group</option>'));
//                $.each(response.responseValue.groupList, function () {
//                    $('#group').append($('<option value="' + this.groupId + '">' + this.groupName + '</option>'));
//                });
//            }
//            else {

//            }
//        }, complete: function () {
//        }, error: function (error) {
//            alert(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });
//}
// For Delete


