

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

var submitTopic = function () {    

    if ($('#topic').val() == "") {
        alert("Please Provide Topic Name!!");
        return false;
    }
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,      
        topicId: $('#topic').val(),
        timeTableId: $('#timetableid').val()
    }
     console.log(obj);
    // die();
    $.ajax({
        url: baseURL + "TimeTableTopicMapping/insertTimeTableTopic",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                alert('Submitted Successfully !!');
                getTimeTableList();
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getgroupList = function () {
    $('#group option').remove();
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourses').val()
    }
    $.ajax({
        url: baseURL + "GroupMaster/GetAllGroupMaster",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {

           // console.log(response);
            if (response.status == 1) {

                $('#group option').remove();
                $('#group').append($('<option value="" disabled selected>Group*</option>'));

                $.each(response.responseValue.groupMaster, function () {
                    // if (this.superGroupId != 0) {
                    $('#group').append($('<option value="' + this.id + '">' + this.groupName + '</option>'));
                    // }

                });

            }
            else {
                //$("#dtStudentMarksReport tbody tr").remove();
                //$('#studentMarksReport').hide();
            }
        }, complete: function () {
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
        dateFrom: $('#fromdate').val(),
        dateTo: $('#todate').val(),
        groupId: $('#group').val() || null,
    };
    console.log(obj);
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
            console.log(response);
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
                      
                        $('.td_Action', row).html('<a href="javascript:;" onclick="DeleteTopic(' + this.id + ')"><img src="../images/dustbin.png" title="Get & Delete Topic"></a>&nbsp;<a href="javascript:;" onclick="getTopic(' + this.subjectId + ',' + this.id + ')" ><img src="../images/edit.png" title="Map Topic To Timetable"></a>&nbsp;&nbsp;');
                        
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

var getTopic = function (subid,timetableid) {

    $('#topicSubmit').show();
    $('#timetableid').val(timetableid);

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        subjectId: subid
    }
   // console.log(obj);
    $.ajax({
        url: baseURL + "TopicSubjectMapping/getAllTopicSubjectMapping",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {

           // console.log(response);
            if (response.status == 1) {

                $('#topic option').remove();
                $('#topic').append($('<option value="" disabled selected>Select</option>'));

                $.each(response.responseValue.topicSubjectMapping, function () {
                    // if (this.superGroupId != 0) {
                    $('#topic').append($('<option value="' + this.topicId + '">' + this.topicName + '</option>'));
                    // }

                });

            }
            else {
                //$("#dtStudentMarksReport tbody tr").remove();
                //$('#studentMarksReport').hide();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });

}

var clearAllControls = function () {
    clearControls();
    $('#studentMarksReport').hide();
}
function convertDate(inputFormat) {
    function pad(s) { return (s < 10) ? '0' + s : s; }
    var d = new Date(inputFormat);
    return [pad(d.getDate()), pad(d.getMonth() + 1), d.getFullYear()].join('/');
}

var editGroupMaster = function (id) {

    var obj = {
        id: id,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $('#editId').val(id);
    $.ajax({
        url: baseURL + "GroupMaster/GetAllGroupMaster",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        beforeSend: function () {
            // $('#loader').show();
        },
        success: function (response) {
            // console.log(response);

            if (response.status == 1) {
                $('#ddlCourses').val(response.responseValue.groupMaster[0].courseId);


                var obj = {
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                    courseId: response.responseValue.groupMaster[0].courseId
                }
                $.ajax({
                    url: baseURL + "GroupMaster/GetAllGroupMaster",
                    method: "POST",
                    data: JSON.stringify(obj),
                    contentType: "application/json; charset=utf-8",
                    headers: {
                        accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                    },
                    success: function (data) {
                        if (data.status == 1) {
                            $('#group option').remove();
                            // $('#group').append($('<option value="">--Select Group--</option>'));
                            $.each(data.responseValue.groupMaster, function () {
                                $('#group').append($('<option value="' + this.id + '">' + this.groupName + '</option>'));
                            });
                            // alert(response.responseValue.groupMaster[0].superGroupId);                     
                            $('#group').val(response.responseValue.groupMaster[0].superGroupId);
                        }
                    }, error: function (error) {
                        alert(error.responseJSON);
                    }, failure: function (data) {
                        console.log(data);
                    }
                });


                $('#groupname').val(response.responseValue.groupMaster[0].groupName);
                $('#updateBtn').show();
                $('#submitBtn').hide();

            }

        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var updateGroup = function () {
    //alert("check");
    if ($('#ddlCourses option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }

    if ($('#groupname').val() == "") {
        alert("Please Provide Group Name!!");
        return false;
    }
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourses').val(),
        superGroupId: $('#group').val() || 0,
        groupName: $('#groupname').val(),
        id: $('#editId').val()
    }
    console.log(obj);

    $.ajax({
        url: baseURL + "GroupMaster/UpdateGroupMaster",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                alert('Updated Successfully !!');
                getGroupMaster();
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var DeleteTopic = function (id) {
    
    var obj = {
        timeTableId: id,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    console.log(obj);
    $.ajax({
        url: baseURL + "TimeTableTopicMapping/getTopicByTimeTableId",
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
        success: function (response) {
           
            console.log(response);
           
            if (response.responseValue != null) {
                if (response.status == 1) {
                    $("#dtSubjectAllTopicList tbody tr").remove();
                    var row = $("#dtSubjectAllTopicList thead tr").clone();
                    $.each(response.responseValue.topicList, function (i) {
                        $('.td_topic', row).text(this.topic);
                        $('.td_delete', row).html('<input type="checkbox" onclick="deleteTopicById('+this.id+')"/>');
                        $("#dtSubjectAllTopicList tbody").append(row);
                        row = $("#dtSubjectAllTopicList thead tr:last").clone();
                    });
                }
                else {
                    console.log(response.responseValue);
                }
            }
            else {
                $('#dtSubjectAllTopicList tbody').html("<tr><td colspan='" + $("#dtSubjectAllTopicList thead tr:last td").length + "' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });

    $('#modalStudentInfo').modal('show');
    
}

var deleteTopicById = function (id) {

                var obj = {
                    id: id,
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId
                }
                $.ajax({
                    url: baseURL + "TimeTableTopicMapping/deleteTimeTableTopicMapping",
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
                       // alert();
                        getTimeTableList();
                    }, complete: function () {
                    }, error: function (error) {
                        alert(error.responseJSON);
                    }, failure: function (data) {
                        console.log(data);
                    }
                });
            }
    