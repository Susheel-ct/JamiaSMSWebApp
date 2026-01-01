var userLoginId = 0;
$(document).ready(function () {
    getCollegeList();
    getDepartmentList();
    getRoleList();
    getDesignationList();
    showUserLogin();
   // getCourseList();
});
// BIND COLLEGE LIST IN DROPDOWN //
var getCollegeList = function () {

var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CollegeMaster/GetAllCollege",
        method: "POST",
		data : obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCollege option').remove();
            $('#ddlCollege').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.collegeMaster, function () {
                $('#ddlCollege').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
           
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log('--failure--');
            console.log(data);
        }
    });
}
// BIND DEPARTMENT IN DROPDWON LIST //
var getDepartmentList = function () {
    $.ajax({
        url: baseURL + "DepartmentMaster/GetAllDepartment",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlDepartment option').remove();
            $('#ddlDepartment').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.departmentMaster, function () {
                $('#ddlDepartment').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log('--failure--');
            console.log(data);
        }
    });
}
// BIND ROLE LIST IN DROPDOWN //
var getRoleList = function () {
    var obj = {       
		userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "RoleMaster/GetAllRole",
        method: "POST",
		data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlRole option').remove();
            $('#ddlRole').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.roleMaster, function () {
                $('#ddlRole').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log('--failure--');
            console.log(data);
        }
    });
}
// BIND DESIGNATION IN DROPDOWN LIST //
var getDesignationList = function () {
    $.ajax({
        url: baseURL + "Masters/GetAllDesignation",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlDesignation option').remove();
            $('#ddlDesignation').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.designationMaster, function () {
                $('#ddlDesignation').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log('--failure--');
            console.log(data);
        }
    });
}
// INSERT AND UPDATE USER LOGIN MASTER //
var saveUserLogin = function () {
    var dtCourseList = [];
    $('#ddlCourse Option:selected').each(function (i, data) {
        dtCourseList.push({
            sno: i + 1,
            courseId: data.value
        });
    });
    console.log(dtCourseList)
    if ($('#ddlCollege option:selected').val() == "") {
        alert("Please Provide College Detail!!");
        return false;
    }
    if ($('#txtUserName').val().trim() == "") {
        alert("Please Provide User Name Detail!!");
        return false;
    }
    if ($('#txtPassword').val().trim() == "") {
        alert("Please Provide Password Detail!!");
        return false;
    }
    if ($('#txtName').val().trim() == "") {
        alert("Please Provide Name Detail!!");
        return false;
    }
    if ($('#txtEmail').val().trim() == "") {
        alert("Please Provide Email Detail!!");
        return false;
    }
    if ($('#txtMobileNo').val().trim() == "") {
        alert("Please Provide MobileNo Detail!!");
        return false;
    }
    if ($('#ddlDepartment option:selected').val() == "") {
        alert("Please Provide Department Detail!!");
        return false;
    }
    if ($('#ddlRole option:selected').val() == "") {
        alert("Please Provide Role Detail!!");
        return false;
    }
    if ($('#ddlDesignation option:selected').val() == "") {
        alert("Please Provide Designation Detail!!");
        return false;
    }
    var $myForm = $('#frmUserLogin');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var securl = '';
        if ($('#btnSave').html() == 'Save') {
            securl = "UserLogin/InsertUserLogin"
            var obj = {
                collegeId: $('#ddlCollege option:selected').val(),
                userName: $('#txtUserName').val(),
                password: $('#txtPassword').val(),
                name: $('#txtName').val(),
                email: $('#txtEmail').val(),
                mobileNo: $('#txtMobileNo').val(),
                departmentId: $('#ddlDepartment option:selected').val(),
                role: $('#ddlRole option:selected').val(),
                designation: $('#ddlDesignation option:selected').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                courseList: JSON.stringify(dtCourseList)
            }
        }
        else {
            securl = "UserLogin/UpdateUserLogin"
            var obj = {
                collegeId: $('#ddlCollege option:selected').val(),
                userName: $('#txtUserName').val(),
                password: $('#txtPassword').val(),
                name: $('#txtName').val(),
                email: $('#txtEmail').val(),
                mobileNo: $('#txtMobileNo').val(),
                departmentId: $('#ddlDepartment option:selected').val(),
                role: $('#ddlRole option:selected').val(),
                designation: $('#ddlDesignation option:selected').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                courseList: JSON.stringify(dtCourseList),
                id: userLoginId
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
                        alert('User Login Saved Successfully !!');
                        showUserLogin();
                    }
                    else {
                        alert('User Login Updated Successfully !!');
                        window.location.reload();
                        showUserLogin();
                    }
                    clearControls();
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
}
// CLEAR ALL CONTROLS //
var clearControls = function () {
    getCollegeList();
    getCourseList();
    getDepartmentList();
    getRoleList();
    getDesignationList();
    $('#txtUserName').val('');
    $('#txtPassword').val('');
    $('#txtName').val('');
    $('#txtMobileNo').val('');
    $('#txtEmail').val('');
    $('#ddlCourse').val('');
}
// SHOW USER LOGIN DETAILS IN TABLE //
var showUserLogin = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "UserLogin/GetAllUserLogin",
        method: "POST",
		data :JSON.stringify(obj),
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
                $("#dtUserLogin tbody tr").remove();
                var row = $("#dtUserLogin thead tr").clone();
                $.each(response.responseValue.userLogin, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_college', row).text(this.collegeName);
                    $('.td_course', row).text(this.courseName);
                    $('.td_userName', row).text(this.userName);
                    $('.td_password', row).text(this.password);
                    $('.td_name', row).text(this.name);
                    $('.td_email', row).text(this.email);
                    $('.td_mobileNo', row).text(this.mobileNo);
                    $('.td_department', row).text(this.department);
                    $('.td_role', row).text(this.role);
                    $('.td_designation', row).text(this.designation);
                    $('.td_action', row).html('<a href="javascript:;" onclick="GetUserLoginById(' + this.id + ')"><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteUserLoginMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtUserLogin tbody").append(row);
                    row = $("#dtUserLogin thead tr:last").clone();
                });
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
var DeleteUserLoginMaster = function (id) {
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
                            url: baseURL + "UserLogin/DeleteUserLogin",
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
                                    showUserLogin();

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
// FETCH DATA FOR UPDATE //
var courseToSelect = [];
var GetUserLoginById = function (id) {
    userLoginId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "UserLogin/GetUserLoginById",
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
                var val = response.responseValue.userLogin[0];
                $('#hdnId').val(val.id);
                $('#ddlCollege').val(val.collegeId);
                $('#txtUserName').val(val.userName);
                $('#txtPassword').val(val.password);
                $('#txtName').val(val.name);
                $('#txtEmail').val(val.email);
                $('#txtMobileNo').val(val.mobileNo);
                $('#ddlDepartment').val(val.departmentId);
                $('#ddlRole').val(val.roleId);
                $('#ddlDesignation').val(val.designationId);
                $('#ddlCollege').val(val.collegeId).change(getCourseList());
                var course = val.courseId
                courseToSelect = JSON.parse("[" + course + "]");
                initMultiselect();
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
// BIND COURSE IN DROPDOWN LIST //
var initMultiselect = function () {
    $("#ddlCourse").prop('selectedIndex', -1);
    $('#ddlCourse').multiselect('refresh');
    $("#ddlCourse").multiselect('destroy');
    $('#ddlCourse').multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: true,
        nonSelectedText: 'Select Course',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300
    });
    $('#ddlCourse').multiselect('select', courseToSelect);

};
var getCourseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        collegeId: $('#ddlCollege option:selected').val()
    }
    $.ajax({
        url: baseURL + "facultyAssignedSubject/getCourseList",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCourse option').remove();
            if (data.responseValue != null && data.responseValue.courseList != null) {
                $.each(data.responseValue.courseList, function () {
                    console.log("Not NULL")
                    $('#ddlCourse').append($('<option value="' + this.courseId + '">' + this.courseName + '</option>'));
                });
            }
            else {
                console.log("NULL")
                $('#ddlCourse').append($('<option disabled>No courses available for this college</option>'));
            }
            initMultiselect();
        },
        complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}











