$(document).ready(function () {
    getSessionList();
    getCourseList();
    getTeacherList();
});
// Get Course List 
var getCourseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        role: JSON.parse(localStorage.getItem('userDetails')).role
    };
    $.ajax({
        url: baseURL + "CourseMaster/getAllCourse",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="" disabled selected>--Select--</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option  value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
// Get Session List 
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
            $('#ddlSession').append($('<option value="" disabled selected>--Select--</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
// Get Semester List 
var getSemList = function () {
    var semObj = {
        courseId: $('#ddlCourse option:selected').val()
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
            $('#ddlSemester').append($('<option value="" disabled selected>--Select--</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            $('#studentMarksUpdate').hide();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// Get Group List 
var getgroupList = function () {
    $('#group option').remove();
    $('#group').append($('<option value="" disabled selected>Select</option>'));
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourse').val()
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
            if (response.status == 1) {
                $('#group option').remove();
                $('#group').append($('<option value="" disabled selected>--Select--</option>'));
                $.each(response.responseValue.groupMaster, function () {
                    $('#group').append($('<option value="' + this.id + '">' + this.groupName + '</option>'));
                });
            }
            else {
                
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// Get All Time Table
var timetableId;
var proxy;
var getalltimeTable = function () {
    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Details !!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Details !!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() == "") {
        alert("Please Provide Semester Details !!");
        return false;
    }
    if ($('#dateFrom').val() == "") {
        alert("Please Choose From Date!!");
        return false;
    }
    if ($('#dateTo').val() == "") {
        alert("Please Choose To Date!!");
        return false;
    }
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        sessionId: $('#ddlSession option:selected').val(),
        courseId: $('#ddlCourse option:selected').val(),
        groupId: $('#group option:selected').val(),
        semesterId: $('#ddlSemester option:selected').val(),
        fromdate: $('#dateFrom').val(),
        toDate: $('#dateTo').val(),
    }
    $.ajax({
        url: baseURL + "proxyTimeTable/getTimeTable",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtTimeTable').show();
                $('#dtTimeTable tbody tr').remove();
                var row = $('#dtTimeTable thead tr').clone();
                $.each(response.responseValue.timeTableList, function (i) {
                    /*timetableId = this.timetableId;*/
                    $('.td_srno', row).text(i + 1);
                    $('.td_date', row).html(this.scheduleDate)
                    $('.td_time', row).html(this.scheduleTime)
                    $('.td_subject', row).html(this.subjectName)
                    $('.td_isproxcy', row).html(this.isproxy)
                    $('.td_teacherName', row).html(this.teacherName)
          
                    if (this.isproxy == 'NO') {
                        $('.td_action', row).html('<a href="javascript:;" onclick="openModel(' + this.timetableId + ')">Add</a>');
                    }
                    if (this.isproxy == 'YES') {
                        $('.td_action', row).html('<a href="javascript:;" onclick="openModelupdate(' + this.timetableId + ')">Edit</a>');
                    }
                    $('#dtTimeTable tbody').append(row);
                    row = $('#dtTimeTable tbody tr:last').clone();
                });
            }
            else {
                clear();
                alert("No Record Found!!");
                $('#dtTimeTable').hide();
                $('#dtTimeTable tbody tr').remove();
                $('#dtTimeTable thead tr').remove();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// Get Teacher List
var getTeacherList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "TeacherMaster/GetAllTeacher",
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
            $('#ddlTeacher option').remove();
            $('#ddlTeacher').append($('<option value="" disabled selected>Select</option>'));
            $.each(data.responseValue.teacherMaster, function () {
                $('#ddlTeacher').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
// For Reset
var clearControls = function () {
    window.location.reload();
}
var timeId;
var openModel = function (timetableId) {
    timeId = timetableId
    $('#modalStudentInfo').modal('show');
    $('#dtproxcyTimeTable').hide();
}
var openModelupdate = function (timetableId) {
    timeId = timetableId
    var searchObj = {
        userId: 14,
        timetableId: timetableId
    }
    $.ajax({
        url: baseURL + "proxyTimeTable/getProxcyTimeTable",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
               
                $('#dtproxcyTimeTable tbody tr').remove();
                var row = $('#dtproxcyTimeTable thead tr').clone();
                $.each(response.responseValue.procxytimeTableList, function (i) {
                    console.log(response.responseValue.procxytimeTableList)
                    $('.td_srno', row).text(i + 1);
                    $('.id', row).html(this.id)
                    $('.teacherName', row).html(this.teacherName)
                    $('.remark', row).html(this.remark)
                    $('.action', row).html('<a href="javascript:;" onclick="GetproxcyTimeTableById(' + this.id + ')"><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteproxcyTimeTable(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $('#dtproxcyTimeTable tbody').append(row);
                    row = $('#dtproxcyTimeTable tbody tr:last').clone();
                    clear();
                });
                 $('#dtproxcyTimeTable').show();
                $('#modalStudentInfo').modal('show');
            }
            else {
                $('#dtproxcyTimeTable').hide();
                $('#dtproxcyTimeTable tbody tr').remove();
                $('#dtproxcyTimeTable thead tr').remove();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// For Submit Proxy Timetable
var submitProxyTimetable = function () {   
    var securl = '';
    if ($('#ddlTeacher option:selected').val() == "") {
        alert("Please Provide teachers Details!!");
        return false;
    }
    
    if ($('#btnSave').html() == 'Save') {
        securl = "proxyTimeTable/insertProxcyTimeTable"
        var obj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            timetableId: timeId,
            teacherId: $('#ddlTeacher option:selected').val(),
            remark: $('#txtRemark').val()
        }
    }
    else {
        securl = "proxyTimeTable/updateProxcyTimeTable"
        var obj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            timetableId: timeId,
            teacherId: $('#ddlTeacher option:selected').val(),
            remark: $('#txtRemark').val(),
            id: proxcyTimeTableId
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
                window.location.href = "../index.html";
            }
        }, complete: function () {
        },
        success: function (response) {
            if (response.status == 1) {
                id = 0;
                if ($('#btnSave').html() == 'Save') {
                    alert('Information Save Successfully!!');
                    getalltimeTable();
                    openModelupdate(timeId);
                    clear();
                    $('#modalStudentInfo').modal('hide');

                }
                else {
                    alert('Information Update Successfully !!');
                    openModelupdate(timeId);
                    getalltimeTable();
                    clear();
                    $('#modalStudentInfo').modal('hide');

                    $('#btnSave').html('Save');
                }

            }
            else {
                alert(response.message);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log('--failure--');
            console.log(data);
        }
    });


}
// For Clear data
var clear = function () {
    $('#txtRemark').val('');
    getTeacherList();
}
// For Delete Proxy Timetable
var DeleteproxcyTimeTable = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = {
                            id: id,
                            userId: JSON.parse(localStorage.getItem("userDetails")).userId
                        };
                        $.ajax({
                            url: baseURL + "proxyTimeTable/deleteProxcyTimeTable",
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
                                    getalltimeTable();
                                    $('#dtproxcyTimeTable').hide();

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




var DeleteproxcyTimeTableold = function (id) {
    $.confirm({
        title: 'Are you want to delete?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id,
                    userId: JSON.parse(localStorage.getItem("userDetails")).userId
                }
                $.ajax({
                    url: baseURL + "proxyTimeTable/deleteProxcyTimeTable",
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
                            alert("Information Deleted Successfully !!");
                            $('#dtproxcyTimeTable').hide();
                            //openModelupdate();
                            getalltimeTable();
                            clear();
                        }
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
// Get Proxy Timetable By Id
var GetproxcyTimeTableById = function (id) {
    proxcyTimeTableId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "proxyTimeTable/getProxcyTimeTableById",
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
        }, complete: function () {
        },
        success: function (response) {
            if (response.status == 1) {
                var val = response.responseValue.proxcyTimeTable[0];
                $('#hdnId').val(val.id);
                $('#ddlTeacher').val(val.teacherId);
                $('#txtRemark').val(val.remark);
                $('#btnSave').html('Update');
            }
            else {
                alert(response.responseValue);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log('--failure--');
            console.log(data);
        }
    });
}


