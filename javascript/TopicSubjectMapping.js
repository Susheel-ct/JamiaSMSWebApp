
var TopicSubjectMappingById = 0;

$(document).ready(function () {
    getCourseList();
    getSubjectList();
    getTopicList();
    getTopicSubjectList();
});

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
var getSubjectList = function () {
    var semObj = {
        courseId: $('#ddlCourses option:selected').val(),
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
            $('#ddlSubjectss').append($('<option value="" disabled selected>Subject*</option>'));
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

var getTopicList = function () {
    $.ajax({
        url: baseURL + "TopicMaster/getAllTopicMaster",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlTopic option').remove();
            $('#ddlTopic').append($('<option value="" disabled selected>Topic*</option>'));
            $.each(data.responseValue.topicMaster, function () {
                $('#ddlTopic').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var saveTopicSubject = function () {
    var $myForm = $('#frmTopicSubjectMapping');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        if ($('#btnSave').html() == 'Save') {
            securl = "TopicSubjectMapping/insertTopicSubjectMapping"
            var obj = {
                subjectId: $('#ddlSubjectss option:selected').val(),
                topicId: $('#ddlTopic option:selected').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId
            }
        }
        else {
            securl = "TopicSubjectMapping/updateTopicSubjectMapping"
            obj = {
                subjectId: $('#ddlSubjectss option:selected').val(),
                topicId: $('#ddlTopic option:selected').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: TopicSubjectMappingById
            }
        }
        console.log(obj);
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
                    window.TopicSubject.href = "../index.html";
                }
            },
            success: function (response) {
                if (response.status == 1) {
                    if ($('#btnSave').html() == 'Save') {
                        alert('Topic ' + $('#ddlTopic option:selected').text() + ' is successfully mapped with Subject ' + $('#ddlTopic option:selected').text() + ' !!');
                    }
                    else {
                        alert('TopicSubject Information Updated Successfully !!');
                    }
                    getTopicSubjectList();
                    $('#txtName').focus();
                    clearControls();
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
var getTopicSubjectList = function () {
    $.ajax({
        url: baseURL + "TopicSubjectMapping/getAllTopicSubjectMapping",
        method: "POST",
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.TopicSubject.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.responseValue != null) {
                if (response.status == 1) {
                    $("#dtTopicSubjectList tbody tr").remove();
                    var row = $("#dtTopicSubjectList thead tr").clone();
                    $.each(response.responseValue.topicSubjectMapping, function (i) {
                        $('.td_srno', row).text(i + 1);
                        $('.td_subjectName', row).text(this.subjectName);
                        $('.td_topicName', row).text(this.topicName);
                        $('.td_action', row).html('<a href="javascript:;" onclick="DeleteTopicSubjectMapping(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                        $("#dtTopicSubjectList tbody").append(row);
                        row = $("#dtTopicSubjectList thead tr:last").clone();
                    });
                }
                else {
                    alert(response.responseValue);
                }
            }
            else {
                $('#dtTopicSubjectList tbody').html("<tr><td colspan='4' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getTopicSubjectMappingById = function (id) {
    TopicSubjectMappingById = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "TopicSubjectMapping/getTopicSubjectMappingById",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.TopicSubject.href = "../index.html";
            }
        },
        success: function (response) {

            if (response.status == 1) {
                var val = response.responseValue.TopicSubjectMapping[0];
                $('#ddlSubjectss').val(val.SubjectId);
                $('#txtName').val(val.name);
                $('#btnSave').html('Update');
            }
            else {
                alert(response.responseValue);
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var DeleteTopicSubjectMapping = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "TopicSubjectMapping/deleteTopicSubjectMapping",
                    method: "POST",
                    data: JSON.stringify(obj),
                    contentType: "application/json; charset=utf-8",
                    headers: {
                        accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                    },
                    statusCode: {
                        401: function (response) {
                            window.TopicSubject.href = "../index.html";
                        }
                    },
                    success: function (response) {
                        if (response.status == 1) {
                            $.alert('Topic is successfully unmapped from Subject !!');
                            getTopicSubjectList();
                        }
                        else {
                            alert(response.responseValue);
                        }
                    }, complete: function () {
                    }, error: function (error) {
                        alert(error.responseJSON);
                    }, failure: function (data) {
                        console.log(data);
                    }
                });
            }, cancel: function () {
            }
        }
    });
}