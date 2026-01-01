$(document).ready(function () {
    getCourseList();    
    getTeacherList();
    getSubjectType();
    //getAllReport();
});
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
            $('#ddlCourse').append($('<option value="">--Select--</option>'));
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
var getTeacherList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        collegeId: JSON.parse(localStorage.getItem('userDetails')).collegeId,

    };
    $.ajax({
        url: baseURL + "FeedbackResult/GetTeacherDetailsByCollegeId",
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
        success: function (data, headers) {
            $('#txtTeacherCode option').remove();
            $('#txtTeacherCode').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.teacherList, function () {
                $('#txtTeacherCode').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
//$("#ddlSession option:selected").text(session);
//$("#ddlCourse option:selected").text(course);
//$("#ddlSemester option:selected").text(semester);
//$("#ddlSubjectss option:selected").text(subject);		
//$('#ddlSubjectType option[value="'+subjectType+'"]').attr("selected", "selected");
//$('#ddlPassType option[value="'+passingType+'"]').attr("selected", "selected");
//$('#btnSubmit').css('display', 'none');
//$('#btnupdate').css('display', 'block');
var getSubjectByCourseId = function (subjectId) {
    var semObj = {
        courseId: $('#ddlCourse option:selected').val(),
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
            $('#ddlSubjectss').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.subjectMaster, function () {
                $('#ddlSubjectss').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });

        }, complete: function () {
            if (subjectId) {
                $('#ddlSubjectss').val(subjectId);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getAllReport = function () {
    //alert($("input[type='checkbox']").val());
    if ($('#check_id').is(":checked")) {
        var completed=1;
    }
    else {
        var completed=0;
    }
        if ($('#dateFrom').val() == "") {
            alert("Please Choose From Date!!");
            return false;
          
        }
        if ($('#dateTo').val() == "") {
            alert("Please Choose To Date!!");
            return false;
        }
      

    var getTimeTable = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        subjectId: $('#ddlSubjectss option:selected').val() || null,
        fromDate: $('#dateFrom').val(),
        toDate: $('#dateTo').val(),
        teacherId: $('#txtTeacherCode option:selected').val() || null,
        subjectTypeId: $('#subjectType option:selected').val() || null,
        isLectureDone: completed
    };
    //console.log(getTimeTable);

    $.ajax({
        url: baseURL + "ViewTimeTable/getViewTimeTableReport",
        method: "POST",
        data: JSON.stringify(getTimeTable),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        beforeSend: function () {
            $('#loader').show();
            $('#lectureReport').hide();
        },
        success: function (response) {
            console.log(response);
            $('#totalTimehr').show();
             $('#error').hide();
            $('#loader').hide();
            $('#lectureReport').show(); 
            $('#totalTimehr').show();
           
            if (response.status == 1) {
                // alert("data");
                var count = 0;
                $('#totalTime').html(response.responseValue.timeTableReport[0].totalTimeInHrs); 
                $('#lectureDone').html(response.responseValue.timeTableReport[0].lectureDone);
                $("#lectureReport tbody tr").remove();
                var row = $("#lectureReport thead tr").clone();
                $.each(response.responseValue.timeTableReport, function (i) {
                    count++;
                    $('.td_sno', row).html(count);
                    $('.td_subject', row).html(this.subjectName);
                    $('.td_id', row).html(this.id);
                    $('.td_subjectType', row).html(this.subjectName);
                    $('.td_teacher', row).html(this.teacherName);
                    $('.td_topic', row).html(this.topicName);
                    $('.td_date', row).html(this.date);
                    $('.td_intime', row).html(this.inTime);
                    $('.td_outtime', row).html(this.outTime);
                    $('.td_punchIn', row).html(this.punchIn);
                    $('.td_punchOut', row).html(this.punchOut);
                    $('.td_lecturetime', row).html(this.lectureTime);
                    $('.td_action', row).html('<a href="javascript:;" onclick="DeleteTimeTable(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#lectureReport tbody").append(row);
                    row = $("#lectureReport thead tr:last").clone();

                });
            }
            else {
                $("#lectureReport tbody tr").remove();
               // $('#lectureReport').show();
                $('#error').show();
                $('#totalTimehr').hide();
                             

            }
        }, error: function (error) {
            //alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// Subject Type //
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
//Delete//
var DeleteTimeTable = function (id) {
    $.confirm({      
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {              
                var obj = {
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                    id: id
                };
                $.ajax({
                    url: baseURL + "ViewTimeTable/deleteTimeTable",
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
                            $.alert('Data Deleted Successfully !!');
                            getAllReport();
                        }
                        else {
                            console.log(response.responseValue);
                        }
                    }, complete: function () {
                    }, error: function (error) {
                        console.log(error.responseJSON);
                    }, failure: function (data) {
                        console.log(data);
                    }
                });
            }, cancel: function () {
            }
        }
    });
};
