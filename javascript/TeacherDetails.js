var teacherId = 0;
$(document).ready(function () {
    getAllTeacherList();
    getCountryList();
    getCollegeList();
    getDesignationList();
});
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
            $('#ddlDesignation').append($('<option value="" disabled selected>--Select--</option>'));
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
/*.....Get All Teacher Information......*/
var getAllTeacherList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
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
        }, complete: function () {
        },
        success: function (response) {
            if (response.status == 1) {
                $("#dtTeacherInfoList tbody tr").remove();
                var row = $("#dtTeacherInfoList thead tr").clone();
                $.each(response.responseValue.teacherMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_TeacherId', row).text(this.teacherId);
                    $('.td_EmpId', row).text(this.employeeId);
                    $('.td_Password', row).text(this.password);
                    $('.td_College', row).text(this.collegeName);
                    $('.td_Course', row).text(this.courseNames);
                    $('.td_Designation', row).text(this.designation);
                    $('.td_Name', row).text(this.name);
                    $('.td_DOB', row).text(this.dob);
                    $('.td_MobileNo', row).text(this.mobileNo);
                    $('.td_Email', row).text(this.email);
                    $('.td_action', row).html('<a href="javascript:"; onclick="GetTeacherById(' + this.id + ')" ><img src="../images/opened-eye.png" title="Show Teacher Personal Information"></a> &nbsp; <a href="javascript:"; onclick="GetTeacherEducationalInfoById(' + this.id + ')" ><img src="../images/opened-eye.png" title="Show Teacher Educational Information"></a> &nbsp;<a href="javascript:"; onclick="GetTeacherExperienceInfoById(' + this.id + ')" ><img src="../images/opened-eye.png" title="Show Teacher Experience Information"></a> &nbsp; <a href="javascript:"; onclick="fetchTeacherById(' + this.id + ')"><img src="../images/edit.png" title="Edit Teacher Personal Information"></a>&nbsp; <a href="javascript:"; onclick="DeleteTeacherMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete Teacher Details"></a>');
                    $("#dtTeacherInfoList tbody").append(row);
                    row = $("#dtTeacherInfoList thead tr:last").clone();
                });
            }
            else {
                $("#dtTeacherInfoList tbody tr").remove();
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var DeleteTeacherMaster = function (id) {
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
                            url: baseURL + "TeacherMaster/DeleteTeacherMaster",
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
                                    getAllTeacherList();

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
/*.....Get Teacher By Id......*/
var GetTeacherById = function (id) {
    teacherId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "TeacherMaster/GetTeacherById",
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
                $("#dtPersonalInfoList tbody tr").remove();
                var row = $("#dtPersonalInfoList thead tr").clone();
                $.each(response.responseValue.teacherMaster, function (i) {
                    $('.td_Father', row).text(this.fatherName);
                    $('.td_Mother', row).text(this.motherName);
                    $('.td_Salary', row).text(this.salary);
                    $('.td_Gender', row).text(this.gender);
                    $('.td_Country', row).text(this.country);

                    $('.td_State', row).text(this.state);
                    $('.td_City', row).text(this.city);
                    $('.td_CurrentAdd', row).text(this.currentAddress);
                    $('.td_PermanentAdd', row).text(this.permanantAddress);
                    $("#dtPersonalInfoList tbody").append(row);
                    row = $("#dtPersonalInfoList thead tr:last").clone();
                });
                $('#modalPerosonalInfo').modal('show');
            }
            else {
                alert(response.responseValue);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var courseToSelect = [];
var fetchTeacherById = function (id) {
    teacherId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "TeacherMaster/GetTeacherById",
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
                var val = response.responseValue.teacherMaster[0];
                $('#hdnId').val(val.id);
                $('#ddlCollege').val(val.collegeId);
                $('#txtName').val(val.name);
                $('#txtFather').val(val.fatherName);
                $('#txtMother').val(val.motherName);
                $('#txtDOB').val(val.dob);
                $('#txtMobile').val(val.mobileNo);
                $('#txtEmail').val(val.email);
                $('#ddlCountry').val(val.countryId).change(getStateList(val.stateId, val.cityId));
                $('#txtCurrentAdd').val(val.currentAddress);
                $('#txtPermanentAdd').val(val.permanantAddress);
                $('#txtSalary').val(val.salary);
                $('#ddlGender').val(val.gender);
                $('#ddlDesignation').val(val.designationId);
                var course = val.courseId
                courseToSelect = JSON.parse("[" + course + "]");
                initMultiselect();
                $('#ddlCollege').val(val.collegeId).change(getCourseList());
                console.log(course)
                console.log(courseToSelect)
                initMultiselect();
                $('#modalUpdatePersonalInfo').modal('show');
            }
            else {
                alert(response.responseValue);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var UpdateTeacherMaster = function () {
    //AB
    var dtCourseList = [];
    $('#ddlCourse Option:selected').each(function (i, data) {
        dtCourseList.push({
            sno: i + 1,
            courseId: data.value
        });
    });
    //AB
    var securl = '';
    securl = "TeacherMaster/UpdateTeacherMaster"
    var obj = {
        collegeId: $('#ddlCollege option:selected').val(),
        name: $('#txtName').val(),
        fatherName: $('#txtFather').val(),
        motherName: $('#txtMother').val(),
        dob: $('#txtDOB').val(),
        mobileNo: $('#txtMobile').val(),
        email: $('#txtEmail').val(),
        country: $('#ddlCountry option:selected').val(),
        state: $('#ddlState option:selected').val(),
        city: $('#ddlCity option:selected').val(),
        currentAddress: $('#txtCurrentAdd').val(),
        permanantAddress: $('#txtPermanentAdd').val(),
        salary: $('#txtSalary').val(),
        gender: $('#ddlGender option:selected').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseList: JSON.stringify(dtCourseList),  //AB
        designationId: $('#ddlDesignation option:selected').val(),  //AB
        id: teacherId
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
                alert('Teacher Details Updated Successfully !!');
                window.location.href = "TeacherDetails.html";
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

/*.....Education Information.....*/
var GetTeacherEducationalInfoById = function (id) {
    teacherId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "TeacherMaster/GetTeacherEducationalInfoById",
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
                $("#dtEducationalInfo tbody tr").remove();
                var row = $("#dtEducationalInfo thead tr").clone();
                $.each(response.responseValue.teacherEducationalInfo, function (i) {
                    $('.td_Course', row).text(this.courseName);
                    $('.td_University', row).text(this.university);
                    $('.td_Subject', row).text(this.subject);
                    $('.td_PassingYear', row).text(this.passingYear);
                    $('.td_Percentage', row).text(this.percentage);
                    $('.td_MinMarks', row).text(this.minMarks);
                    $('.td_MaxMarks', row).text(this.maxMarks);
                    $('.td_Action', row).html('<a href="javascript:"; onclick="DeleteTeacherEducationalInfo (' + this.id + ')" ><img src="../images/dustbin.png" title="Delete Teacher Educational Details"></a>');
                    $("#dtEducationalInfo tbody").append(row);
                    row = $("#dtEducationalInfo thead tr:last").clone();
                });
                $('#modalEducationalInfo').modal('show');
            }
            else {
                if (response.responseValue != null) {
                    alert(response.responseValue);
                }
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var DeleteTeacherEducationalInfo = function (id) {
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
                            url: baseURL + "TeacherMaster/DeleteTeacherEducationalInfo",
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
                                    GetTeacherEducationalInfoById(teacherId);
                                    $('#modalEducationalInfo').modal('hide');
                                }
                                else {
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
var addEducationalInfo = function () {
    var $myForm = $('#frmEducationInfo');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var row = $("#dtEducationInfoList thead tr").clone();
        $('.td_course', row).text($('#txtCourse').val());
        $('.td_university', row).text($('#txtUniversity').val());
        $('.td_subject', row).text($('#txtSubject').val());
        $('.td_passingYear', row).text($('#txtPassingYear').val());
        $('.td_per', row).text($('#txtPercentage').val());
        $('.td_minMarks', row).text($('#txtMinMarks').val());
        $('.td_maxMarks', row).text($('#txtMaxMarks').val());
        $('.td_action', row).html('<a href="javascript:"; id="btnDeleteEdu" onclick="deleteRow(this)"><img src="../images/dustbin.png" title="Delete"></a>');
        $("#dtEducationInfoList tbody").append(row);
        clearEducationInfo();
    }
}
var saveEducationInfo = function () {
    var securl = '';
    var arrEducationInfo = [];
    $("#dtEducationInfoList tbody tr").each(function () {
        console.log("12")
        arrEducationInfo.push({
            courseName: $(this).find('.td_course').text(),
            university: $(this).find('.td_university').text(),
            subject: $(this).find('.td_subject').text(),
            passingYear: $(this).find('.td_passingYear').text(),
            percentage: $(this).find('.td_per').text(),
            minMarks: $(this).find('.td_minMarks').text(),
            maxMarks: $(this).find('.td_maxMarks').text(),
        });
    });
    securl = "TeacherMaster/InsertTeacherEducationalInfo"
    var obj = {
        id: teacherId,
        dtTeacherEducationalInfo: JSON.stringify(arrEducationInfo),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    //console.log(obj)
    //alert(JSON.stringify(obj))
    $.ajax({
        url: baseURL + securl,
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
            console.log("2")
            if (response.status == 1) {

                alert('Teacher Educational Information Saved Successfully !!');
                $("#dtEducationInfoList tbody tr").remove();
                GetTeacherEducationalInfoById(teacherId);
            }

            else {
                alert(response.message);
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.message);
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var clearEducationInfo = function () {
    $('#txtCourse').val('');
    $('#txtUniversity').val('');
    $('#txtSubject').val('');
    $('#txtPassingYear').val('');
    $('#txtPercentage').val('');
    $('#txtMinMarks').val('');
    $('#txtMaxMarks').val('');
}

/*.....Experience Information.....*/
var GetTeacherExperienceInfoById = function (id) {
    teacherId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "TeacherMaster/GetTeacherExperienceInfoById",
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
                $("#dtExperienceInfo tbody tr").remove();
                var row = $("#dtExperienceInfo thead tr").clone();
                $.each(response.responseValue.teacherExperienceInfo, function (i) {
                    $('.td_Organization', row).text(this.organization);
                    $('.td_FromDate', row).text(this.fromDate);
                    $('.td_ToDate', row).text(this.toDate);
                    $('.td_CTC', row).text(this.ctc);
                    $('.td_LeavingReason', row).text(this.reasonOfReliving);
                    $('.td_Action', row).html('<a href="javascript:"; onclick="DeleteTeacherExperienceInfo (' + this.id + ')" ><img src="../images/dustbin.png" title="Delete Teacher Experience Details"></a>');
                    $("#dtExperienceInfo tbody").append(row);
                    row = $("#dtExperienceInfo thead tr:last").clone();
                });
                $('#modalExperienceInfo').modal('show');
            }
            else {
                if (response.responseValue != null) {
                    alert(response.responseValue);
                }
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var DeleteTeacherExperienceInfo = function (id) {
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
                            url: baseURL + "TeacherMaster/DeleteTeacherExperienceInfo",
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
                                    /*GetTeacherExperienceInfoById(id);*/
                                    GetTeacherExperienceInfoById(teacherId);
                                    $('#modalExperienceInfo').modal('hide');
                                }
                                else {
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
var addExperienceInfo = function () {
    var $myForm = $('#frmExperienceInfo');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var row = $("#dtExperienceInfoList thead tr").clone();
        $('.td_organization', row).text($('#txtOrganization').val());
        $('.td_fromDate', row).text($('#txtFromDate').val());
        $('.td_toDate', row).text($('#txtToDate').val());
        $('.td_CTC', row).text($('#txtCTC').val());
        $('.td_leavingReason', row).text($('#txtLeavingReason').val());
        $('.td_action', row).html('<a href="javascript:"; id="btnDeleteEdu" onclick="deleteRow(this)"><img src="../images/dustbin.png" title="Delete"></a>');
        $("#dtExperienceInfoList tbody").append(row);
        clearExperienceInfo();
    }
}
var saveExperienceInfo = function () {
    var securl = '';
    var arrExperienceInfo = [];
    $("#dtExperienceInfoList tbody tr").each(function () {
        arrExperienceInfo.push({
            organization: $(this).find('.td_organization').text(),
            fromDate: $(this).find('.td_fromDate').text(),
            toDate: $(this).find('.td_toDate').text(),
            CTC: $(this).find('.td_CTC').text(),
            reasonOfReliving: $(this).find('.td_leavingReason').text(),
        });
    });
    securl = "TeacherMaster/InsertTeacherExperienceInfo"
    var obj = {
        id: teacherId,
        dtTeacherExperienceInfo: JSON.stringify(arrExperienceInfo),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    $.ajax({
        url: baseURL + securl,
        method: "POST",
        data: obj,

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
                alert('Teacher Experience Information Saved Successfully !!');
                $("#dtExperienceInfoList tbody tr").remove();
                GetTeacherExperienceInfoById(teacherId);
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
var clearExperienceInfo = function () {
    $('#txtOrganization').val('');
    $('#txtFromDate').val('');
    $('#txtToDate').val('');
    $('#txtCTC').val('');
    $('#txtLeavingReason').val('');
}

// BIND COLLEGE IN DROPDOWN LIST //
var getCollegeList = function (id) {
    var obj = {
        id: id,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CollegeMaster/GetAllCollege",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
            $('#ddlCollege option').remove();
            $('#ddlCollege').append($('<option value="">--Select College--</option>'));
            $.each(data.responseValue.collegeMaster, function () {
                $('#ddlCollege').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND COUNTRY LIST IN DROPDOWN //
var getCountryList = function () {
    $.ajax({
        url: baseURL + "CountryStateCity/GetAllCountry",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
            $('#ddlCountry option').remove();
            $.each(data.responseValue.countries, function () {
                $('#ddlCountry').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND STATE ON CLICK COUNTRY //
var getStateList = function (stateId, cityId) {
    var obj = {
        id: $('#ddlCountry option:selected').val()
    }
    $.ajax({
        url: baseURL + "CountryStateCity/GetStatesByCountryId",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
            $('#ddlState option').remove();
            $('#ddlState').append($('<option value="">--Select State--</option>'));
            $.each(data.responseValue.states, function () {
                $('#ddlState').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            if (stateId) {
                if (cityId) {
                    $('#ddlState').val(stateId).change(getCityList(stateId, cityId));
                }
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND CITIES ON CLICK STATES //
var getCityList = function (stateId, cityId) {
    var stateid;
    if (stateId) {
        stateid = stateId;
    }
    else {
        stateId = $('#ddlState option:selected').val();
    }
    var obj = {
        id: stateId
    }
    $.ajax({
        url: baseURL + "CountryStateCity/GetCitiesByStateId",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
            $('#ddlCity option').remove();
            $('#ddlCity').append($('<option value="">--Select City--</option>'));
            $.each(data.responseValue.cities, function () {
                $('#ddlCity').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            if (stateId) {
                if (cityId) {
                    $('#ddlCity').val(cityId);
                }
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}





var DeleteTeacherExperienceInfo111 = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "TeacherMaster/DeleteTeacherExperienceInfo",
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
var DeleteTeacherEducationalInfo11 = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "TeacherMaster/DeleteTeacherEducationalInfo",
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
                            GetTeacherEducationalInfoById(id);
                            confirm: function abc() {
                                $.alert('Confirmed!');
                            }
                            $('#modalEducationalInfo').modal('hide');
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


















