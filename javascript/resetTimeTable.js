

$(document).ready(function () {
    getSessionList();
    getCourseList();
    getTimeTableList();
});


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
            $('#ddlSession').append($('<option value="" disabled selected>Session*</option>'));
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

var getCourseList = function () {

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }

    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourses option').remove();
            $('#ddlCourses').append($('<option value="" disabled selected>Course*</option>'));

            $.each(data.responseValue.courseMaster, function () {


                $('#ddlCourses').append($('<option value="' + this.id + '">' + this.name + '</option>'));

            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}


var getTimeTableList = function (num) {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourses').val(),
        sessionId: $('#ddlSession').val(),
        dateFrom:$('#fromdate').val(),
        dateTo: $('#fromdate').val(),
        groupId: $('#group').val() || null
    };
   // console.log(obj);
    $.ajax({
        url: baseURL + "TimeTable/getAllTimeTable",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.TimeTable.href = "../index.html";
            }
        },
        beforeSend: function () {
            $('#loader').show();
        },
        success: function (response) {
            //$('#loader').hide();
          // console.log(response);
            if (response.responseValue != null) {
                if (response.status == 1) {
                    $("#dtTimeTableList tbody tr").remove();
                    var row = $("#dtTimeTableList thead tr").clone();
                    $.each(response.responseValue.timeTable, function (i) {
                        $('.td_Srno', row).text(i + 1);
                        $('.td_Course', row).text(this.courseName);
                        $('.td_Session', row).text(this.sessionName);
                        $('.td_Subject', row).text(this.subjectName);
                        $('.td_subjectType', row).text(this.subjectType);
                        $('.td_group', row).text(this.groupName);
                        $('.td_topic', row).text(this.topics);

                        $('.td_Location', row).text(this.locationName);
                        $('.td_Teacher', row).text(this.teacherName);
                        $('.td_InDateTime', row).text(this.inDateTime);
                        $('.td_OutDateTime', row).text(this.outDateTime); 
                        $('.td_status', row).text(this.processStatus);
                        $('.td_Action', row).html('<input value="'+this.id+'" type="checkbox" name="reset[]" id="'+this.id+'"/>');

                        $("#dtTimeTableList tbody").append(row);
                        row = $("#dtTimeTableList thead tr:last").clone();
                    });
                }
                else {
                    console.log(response.responseValue);
                }
            }
            else {
                $('#dtTimeTableList tbody').html("<tr><td colspan='" + $("#dtTimeTableList thead tr:last td").length + "' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};


var clearAllControls = function () {
    clearControls();
    $('#studentMarksReport').hide();
}
function convertDate(inputFormat) {
    function pad(s) { return (s < 10) ? '0' + s : s; }
    var d = new Date(inputFormat);
    return [pad(d.getDate()), pad(d.getMonth() + 1), d.getFullYear()].join('/');
}



var deleteTopicById = function (id) {

    var resetId = document.getElementsByName('reset[]');
   // alert(resetId[0].checked);
    var arr = [];
    for (var i = 0; i < resetId.length; i++) {
        if (resetId[i].checked==true) {
            arr.push(
                    resetId[i].value
            );
        }
    }      
    var str = arr.toString();
   // console.log(str);
   
    var obj = {
        dtTimeTable: str,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    console.log(obj);
   
    $.ajax({
        url: baseURL + "TimeTable/resetTimeTableProcessStatus",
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
            //  console.log(response);
             alert("Reset Successfully");
            getTimeTableList();
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
