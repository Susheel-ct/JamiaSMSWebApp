var activityListById = 0;
var subActivityListById = 0;
$(document).ready(function () {
    getCourseList();
    getallactivity();
    getCourseList1();
    getallsubactivity();
});
//-- MultiSelect (For multiple course select) (Activity Master Page)--//
var initMultiselect = function () {
    $("#ddlCourse").multiselect('destroy');
    $('#ddlCourse').multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: true,
        nonSelectedText: 'Select Course',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300
    });
    $("#ddlCourse").prop('selectedIndex', -1);
    $('#ddlCourse').multiselect('refresh');
};
//-- Course List In Dropdown (Activity Master Page)--//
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
           // $('#ddlCourse').append($('<option value="">--</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            initMultiselect();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--For Insert and Update  (Activity Master Page)--//
var insertActivity = function () {
    var dtcourseActivityList = [];
    $('#ddlCourse Option:selected').each(function (i, data) {
        dtcourseActivityList.push({
            sno: i + 1,
            courseId: data.value
        });
    });
    if (dtcourseActivityList == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    else if ($('#txtactivity').val().trim() == "") {
        alert("Please Provide Activity Detail!!");
        return false;
    }
    var securl = '';
    var $myForm = $('#frmactivityMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
    }
    else {
        if ($('#btnSave').html() == 'Save') {
            securl = "activityMaster/insertactivity"
       
            
            var obj = {
                courseActivityList: JSON.stringify(dtcourseActivityList),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                activityName: $('#txtactivity').val()
            }
        }
        else {
            securl = "activityMaster/updateactivity"
            var obj = {
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                courseId: $('#ddlCourse option:selected').val(),
                activityName: $('#txtactivity').val(),
                id: activityListById,
            }
        }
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
            },
            success: function (response) {
                if (response.status == 1) {
                    if ($('#btnSave').html() == 'Save') {
                        alert('Saved Successfully !!');
                    }
                    else {
                        alert('Updated Successfully !!');
                    }
                    clearAllControls();
                    // getallfacultyAssignedSubject();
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
//--For Getallactivity (Activity Master Page)--//
var getallactivity = function () {
    var searchObj = {
        userId: null,
        courseId: $('#ddlCourse1 Option:selected').val()
    }
    $.ajax({
        url: baseURL + "activityMaster/getallactivity",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtactivityList tbody tr').remove();
                var row = $('#dtactivityList thead tr').clone();
                $.each(response.responseValue.activitylist, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_course', row).html(this.courseName)
                    $('.td_activity', row).html(this.activity)
                    $('.td_action', row).html('<a href="javascript:;" onclick="getbyIdactivity (' + this.id + ')"><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:; " onclick="deleteactivity(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $('#dtactivityList tbody').append(row);
                    row = $('#dtactivityList tbody tr:last').clone();
                });
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//-- For Delete (Activity Master Page)--//
var deleteactivity = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = { id: id };
                        $.ajax({
                            url: baseURL + "activityMaster/deleteactivity",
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
                                    getallactivity();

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
//Get Activity Detail By id (Activity Master Page)//
var getbyIdactivity = function (id) {
    activityListById = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "activityMaster/getbyIdactivity",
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
                var val = response.responseValue.activitylist[0];
                $('#ddlCourse').find("option[value=" + val.courseId + "]").prop("selected", "selected");
                $('#ddlCourse').multiselect('refresh');
                $('#txtactivity').val(val.activity);
                $('#btnSave').html('Update');
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--For Reset--//
var clearAllControls = function () {
    window.location.reload();
}
//-- Course List In Dropdown (Sub Activity Master Page)--//
var getCourseList1 = function () {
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
            $('#ddlCourse1 option').remove();
            $('#ddlCourse1').append($('<option value="">Select Course</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse1').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--Activity List In Dropdown  (Sub Activity Master Page)--//
var getactivityList = function (id) {
    var obj = {
        userId:null,
        courseId: $('#ddlCourse1 Option:selected').val()
    }
    $.ajax({
        url: baseURL + "activityMaster/getallactivity",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, 
        success: function (data) {
            $('#ddlactivity option').remove();
            $('#ddlactivity').append($('<option value="">Select Activity</option>'));
            $.each(data.responseValue.activitylist, function () {
                $('#ddlactivity').append($('<option value="' + this.id + '">' + this.activity + '</option>'));
            });
        }, complete: function () {
            if (id != null) {
                $('#ddlactivity').val(id);
            }
        },error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--For Insert and Update (Sub Activity Master Page)--//
var submitsubactivity = function () {
    if ($('#ddlCourse1 option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlactivity option:selected').val() == "") {
        alert("Please Provide Activity Detail!!");
        return false;
    }
    if ($('#txtSubactivity').val().trim() == "") {
        alert("Please Provide Sub Activity Detail!!");
        return false;
    }
    var securl = '';
    var $myForm = $('#frmSubactivityMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
    }
    else {
        if ($('#btnSave').html() == 'Save') {
            securl = "activityMaster/insertSubactivity"
            var obj = {
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                courseId: $('#ddlCourse1 option:selected').val(),
                activityId: $('#ddlactivity option:selected').val(),
                subActivityName: $('#txtSubactivity').val()
            }
        }
        else {
            securl = "activityMaster/updateSubactivity"
            var obj = {
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                courseId: $('#ddlCourse1 option:selected').val(),
                activityId: $('#ddlactivity option:selected').val(),
                subActivityName: $('#txtSubactivity').val(),
                id: subActivityListById
            }
        }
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
            },
            success: function (response) {
                if (response.status == 1) {
                    if ($('#btnSave').html() == 'Save') {
                        alert('Saved Successfully !!');
                    }
                    else {
                        alert('Updated Successfully !!');
                    }
                    clearAllControls();
                    getallsubactivity();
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
//--For Getallactivity (Sub Activity Master Page) --//
var getallsubactivity = function () {
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    $.ajax({
        url: baseURL + "activityMaster/getallSubactivity",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtSubactivityList tbody tr').remove();
                var row = $('#dtSubactivityList thead tr').clone();
                $.each(response.responseValue.activitylist, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_course', row).html(this.courseName)
                    $('.td_activity', row).html(this.activity)
                    $('.td_SubActivity', row).html(this.subactivity)
                    $('.td_action', row).html('<a href="javascript:;" onclick="getbyIdSubactivity(' + this.id + ')"><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:; " onclick="deleteSubactivity(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $('#dtSubactivityList tbody').append(row);
                    row = $('#dtSubactivityList tbody tr:last').clone();
                });
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//-- For Delete (Sub Activity Master Page)--//
var deleteSubactivity = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = { id: id };
                        $.ajax({
                            url: baseURL + "activityMaster/deleteSubactivity",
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
                                    getallsubactivity();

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
//GET DEVICE DETAILS BY ID//
var getbyIdSubactivity = function (id) {
    subActivityListById = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "activityMaster/getbyIdSubactivity",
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
                var val = response.responseValue.activitylist[0];
                $('#ddlCourse1').val(val.courseId);
                $('#txtSubactivity').val(val.subactivity);
                getactivityList(val.activityId);
                $('#btnSave').html('Update');
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var clearControls = function () {
    initMultiselect();
    $('#txtactivity').val('');
    $('#ddlCourse1').val('');
    $('#ddlactivity').val('');
    $('#txtSubactivity').val('');
}

