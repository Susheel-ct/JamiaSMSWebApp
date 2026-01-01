

$(document).ready(function () {  
    getCourseList();
    getGroupMaster();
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

var saveGroup = function () {
  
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
        groupName: $('#groupname').val()
    }
   // console.log(obj);

    $.ajax({
        url: baseURL + "GroupMaster/InsertGroupMaster",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {               
                alert('Submitted Successfully !!');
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
                $('#group').append($('<option value="" disabled selected>Group</option>'));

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

var getGroupMaster = function () {
    $('#submitBtn').show();
    $('#updateBtn').hide();
        var obj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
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

                //console.log(response);
                if (response.status == 1) {
                    $("#dtStudentMarksReport tbody tr").remove();
                    var row = $("#dtStudentMarksReport thead tr").clone();
                   
                    $.each(response.responseValue.groupMaster, function (i) {
                                                                
                        $('.td_course', row).text(this.courseName);                       
                        $('.td_supergroup', row).text(this.supperGroup);
                        $('.td_subgroup', row).text(this.groupName);
                        $('.td_action', row).html('<a href="javascript:"; onclick="DeleteGroupMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>&nbsp;<a href="javascript:"; onclick="editGroupMaster(' + this.id + ')"><img src="../images/edit.png" title="Update"></a>');

                        $("#dtStudentMarksReport tbody").append(row);
                        row = $("#dtStudentMarksReport thead tr:last").clone();
                        $('#studentMarksReport').show();
                    });
                }
                else {
                    $("#dtStudentMarksReport tbody tr").remove();
                    $('#studentMarksReport').hide();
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

var DeleteGroupMaster = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "GroupMaster/DeleteGroupMaster",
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
                            confirm: function abc() {
                                $.alert('Confirmed!');
                            }
                            getGroupMaster();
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
            },
        }
    });
}