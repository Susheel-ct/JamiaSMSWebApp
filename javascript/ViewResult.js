var courseId = 0;
var sessionId = 0;
$(document).ready(function () {
    getSession();
    getExamTypeMasterList();
    getCourseList();
    getSemList(this.value);
});
var getSession = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        //data: JSON.stringify(obj),
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSession option').remove();
            $('#ddlSession').append($('<option value="">--Select Session--</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                if (this.id > 27) {
                    $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
                }

            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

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
            $('#examType').append($('<option value="">--Select Exam Type--</option>'));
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

//get courselist from CourseMaster
var getCourseList = function () {

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: JSON.parse(localStorage.getItem('userDetails')).userId
    }

    $.ajax({
        url: baseURL + "StudentAdmissionMaster/GetStudentDetailsById",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            /*  $('#ddlCourse').append($('<option value="">Course*</option>'));*/
            $.each(data.responseValue.studentPersonalInfo, function () {
                $('#ddlCourse').append($('<option value="' + this.courseId + '">' + this.course + '</option>'));

            });
            //   courseId = this.courseId;
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getSemList = function (semId) {

    var semObj = {
        courseId: JSON.parse(localStorage.getItem('userDetails')).courseId,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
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
            $('#ddlSemester').append($('<option value="select">Semester*</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            if (semId) {
                $('#ddlSemester').val(semId);
            }

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });

}

var getOnlineResult = function (enroll) {
    s = $('#ddlSession option:selected').val();
    c = $('#ddlCourse option:selected').val();
    sid = JSON.parse(localStorage.getItem('userDetails')).userId
    //  var batch = $('#ddlBatch option:selected').val();
    se = $('#ddlSemester option:selected').val();
    // yr = $('#ddlYear option:selected').val();
    //   var courseType = $('#courseType').val();
    eT = $('#examType option:selected').text();
    var examType = $('#examType option:selected').val();
    if (examType == 1) {
        window.open("onlineMarksheet.html?sid=" + sid + "&&s=" + s + "&&c=" + c + "&&se=" + se);
    }
    else if (examType != 1) {
        window.open("onlineMarksheetSuppli.html?sid=" + sid + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&eT=" + eT);
    }


}

//var getSession = function () {
//    $('#ddlSession').append($('<option value="' + JSON.parse(localStorage.getItem('userDetails')).currentSessionid + '">' + JSON.parse(localStorage.getItem('userDetails')).currentSession + '</option>'));
//}
//var getStudentDetailsById = function () {
//    alert(JSON.parse(localStorage.getItem('userDetails')).userId);
//    var obj = {
//        id: JSON.parse(localStorage.getItem('userDetails')).userId
//    }

//    $.ajax({
//        url: baseURL + "onlineResultRelease/GetStudentSessionDetailsById",
//        method: "POST",
//        data: JSON.stringify(obj),
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//        }, complete: function () {
//        },
//        success: function (data) {
//            if (data.status == 1) {
//                alert("session"+data.responseValue.studentDetails[0].sessionId)
//                courseId = data.responseValue.studentDetails[0].courseId;
//                sessionId = data.responseValue.studentDetails[0].sessionId;
//            }
//        }, error: function (error) {
//            alert(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });
//}
