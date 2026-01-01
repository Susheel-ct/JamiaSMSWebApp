

$(document).ready(function () {
    $('#mappingdata').hide();
    getSessionList();
    getCourseList(); 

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
            var sessionMaster = splitString(data.responseValue.sessionMaster);
            $('#ddlSession option').remove();
            $('#ddlSession').append($('<option value="" disabled selected>Batch</option>'));
            $.each(sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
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
    //console.log(obj);
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
            //alert();
        },
        success: function (data) {
           // console.log(data);
            $('#ddlCourses option').remove();
            $('#ddlCourses').append($('<option value="" disabled selected>Course</option>'));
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

var getAllGroup = function () {

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourses').val()
        //batchId: $('#ddlSession').val()
    }
   // console.log(obj);
    $.ajax({
        url: baseURL + "GroupMaster/GetAllGroupMaster",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
           // console.log(data);
            $('#groupname option').remove();
            $('#groupname').append($('<option value="" disabled selected>Group</option>'));
            $.each(data.responseValue.groupMaster, function () {
                $('#groupname').append($('<option value="' + this.id + '">' + this.groupName + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getAllStudent = function () {

    if ($('#ddlSession').val() == '') {
        alert('Please select session !');
        return false;
    }
    if ($('#ddlCourses').val() == '') {
        alert('Please select course !');
        return false;
    }
    if ($('#groupname').val() == '') {
        alert('Please select group !');
        return false;
    }
    $('#mappingdata').show();
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourses').val(),
        batchId: $('#ddlSession').val(),
        groupId: $('#groupname').val(),
        semesterId:$('#ddlSemester option:selected').val(),
    }

    //console.log(obj);
    $.ajax({
        url: baseURL + "StudentGroupMapping/GetStudentList",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            console.log(data);
            $('#unmapstudent option').remove();          
            $.each(data.responseValue.unMappedStudent, function () {
                $('#unmapstudent').append($('<option value="' + this.studentId + '">' + this.studentName + ' (' + this.studentCode+')' + '</option>'));
            });
            $('#mapstudent option').remove();
            $.each(data.responseValue.mappedStudent, function () {
                $('#mapstudent').append($('<option value="' + this.studentId + '">' + this.studentName + ' (' + this.studentCode + ')' + '</option>'));
            });


            if (data.status == 1) {
                var i = 0;
                $("#allstudent tbody tr").remove();
                var row = $("#allstudent thead tr").clone();
                $.each(data.responseValue.mappedStudent, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_group', row).text(this.groupName);
                    $('.td_stucode', row).text(this.studentCode);
                    $('.td_stuname', row).text(this.studentName);
                    $('.td_stumobile', row).text(this.mobileNo);
                    $('.td_Action', row).html('<a href="javascript:;" onclick="deleteStudent(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    

                    $("#allstudent tbody").append(row);
                    row = $("#allstudent thead tr:last").clone();
                });
            }
            else {
                $("#allstudent tbody tr").remove();               
            }

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var mapStudent = function () {
    //die();

    if ($('#unmapstudent option:selected').length == 0) {
        alert('Select unmapped students by clicking on name (use CTRL button for multi selection !!!)');
        return false;
    }

    if (confirm('Are you sure you want to map student?')) {

        var arrstudents = [];
        $('#unmapstudent option:selected').each(function () {
            //alert($(this).val());
            arrstudents.push({
                studentId: $(this).val()
            });
            $('#mapstudent').append("<option value='" + $(this).val() + "'>" + $(this).text() + "</option>");

            $(this).remove();
        });
        
      
        var mappingstudents = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            courseId: $('#ddlCourses').val(),
            batchId: $('#ddlSession').val(),
            groupId: $('#groupname').val(),
            studentJson: JSON.stringify(arrstudents)           
        }
        //console.log(mappingstudents);
       // die();
        $.ajax({
            url: baseURL + "StudentGroupMapping/InsertStudentDetails",
            method: "POST",
            data: mappingstudents,
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function () {
                alert('Mapped Successfully!!');
                getAllStudent();
                
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }

}

var unmapStudent = function () {
    // die();

    if ($('#mapstudent option:selected').length == 0) {
        alert('Select mapped students by clicking on name (use CTRL button for multi selection !!!)');
        return false;
    }

    if (confirm('Are you sure you want to unmap student?')) {

        var arrstudents = [];
        $('#mapstudent option:selected').each(function () {
            //alert($(this).val());
            arrstudents.push({
                studentId: $(this).val()
            });
            $('#unmapstudent').append("<option value='" + $(this).val() + "'>" + $(this).text() + "</option>");

            $(this).remove();
        });
        

        var unmappingstudents = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            courseId: $('#ddlCourses').val(),
            batchId: $('#ddlSession').val(),
            groupId: $('#groupname').val(),
            studentJson: JSON.stringify(arrstudents)
        }
       // console.log(unmappingstudents);
       // die();
        $.ajax({
            url: baseURL + "StudentGroupMapping/RemoveStudentDetails",
            method: "POST",
            data: unmappingstudents,
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function () {
                alert('Unmapped Successfully!!');
                getAllStudent();
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }

}


var clearAllControls = function () {
    window.location.reload();
}
var getSemList = function (semId, subjectId) {
    if ($('#ddlCourse option:selected').val() !== 'select' && $('#ddlCourse option:selected').val() !== 0) {
        var semObj = {
            courseId: $('#ddlCourses option:selected').val()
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
                $('#ddlSemester').append($('<option value="select">--Please Select--</option>'));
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
}


var deleteStudent = function (id) {
   // alert();
    //die();
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id,
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                }
                $.ajax({
                    url: baseURL + "StudentGroupMapping/DeleteStudent",
                    method: "POST",
                    data: JSON.stringify(obj),
                    contentType: "application/json; charset=utf-8",
                    headers: {
                        accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                    },
                    statusCode: {
                        401: function (response) {
                            window.PunchingRules.href = "../index.html";
                        }
                    },
                    success: function (response) {
                        if (response.status == 1) {
                            $.alert('Data Deleted Successfully !!');
                            getAllStudent();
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