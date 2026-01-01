var teacherId = 0;
$(document).ready(function () {
    getCollegeList();
    getCountryList();
    ctcValidation();
    maxMarksValidation();
    minMarksValidation();
    percentageValidation();
    salaryValidation();
    mobileValidation();
    getDesignationList();
});
var percentageValidation = function () {
    $('#txtPercentage').on('input', function () {
        this.value = this.value
          .replace(/[^\d.]/g, '')
          .replace(/(^[\d]{2})[\d]/g, '$1')
          .replace(/(\..*)\./g, '$1')
          .replace(/(\.[\d]{4})./g, '$1');
    });
}
var salaryValidation = function () {
    $("#txtSalary").keypress(function (e) {
        if (e.which != 8 && e.which != 0 && (e.which < 48 || e.which > 57)) {
            alert('Please Enter Digits Only');
            return false;
        }
    });
}
var ctcValidation = function () {
    $("#txtCTC").keypress(function (e) {
        if (e.which != 8 && e.which != 0 && (e.which < 48 || e.which > 57)) {
            alert('Please Enter Digits Only');
            return false;
        }
    });
}
var mobileValidation = function () {
    $("#txtMobile").keypress(function (e) {
        if (e.which != 8 && e.which != 0 && (e.which < 48 || e.which > 57)) {
            alert('Please Enter Digits Only');
            return false;
        }
    });
}
var maxMarksValidation = function () {
    $("#txtMaxMarks").keypress(function (e) {
        if (e.which != 8 && e.which != 0 && (e.which < 48 || e.which > 57)) {
            alert('Please Enter Digits Only');
            return false;
        }
    });
}
var minMarksValidation = function () {
    $("#txtMinMarks").keypress(function (e) {
        if (e.which != 8 && e.which != 0 && (e.which < 48 || e.which > 57)) {
            alert('Please Enter Digits Only');
            return false;
        }
    });
}
var getCollegeList = function () {
	var obj = {       
		userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
	//console.log(obj);
    $.ajax({
        url: baseURL + "CollegeMaster/GetAllCollege",
        method: "POST",
		data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
		//console.log(data);
            $('#ddlCollege option').remove();
            $('#ddlCollege').append($('<option value="" disabled selected>--Select--</option>'));
          /*  $('#ddlCollege').append($('<option value="" disabled selected>College*</option>'));*/
            $.each(data.responseValue.collegeMaster, function () {
                $('#ddlCollege').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
          /*  SelectCollege();*/
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getCountryList = function () {
	
	var obj = {       
		userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }

    $.ajax({
        url: baseURL + "Masters/GetAllCountry",
        method: "POST",
		data: JSON.stringify(obj),
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCountry option').remove();
            $.each(data.responseValue.countries, function () {
                $('#ddlCountry').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            $('#ddlCountry').val(101);
        }, complete: function () {
            getStateList();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getStateList = function (sId) {
    var obj = {
        id: $('#ddlCountry option:selected').val()
    }
    $.ajax({
        url: baseURL + "Masters/GetStatesByCountryId",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlState option').remove();
            $('#ddlState').append($('<option value="" disabled selected>State*</option>'));
            $.each(data.responseValue.states, function () {
                $('#ddlState').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            if (sId) {
                $('#ddlState').val(sId);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getCityList = function (cId) {
    var obj = {
        id: $('#ddlState option:selected').val()
    }
    $.ajax({
        url: baseURL + "Masters/GetCitiesByStateId",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCity option').remove();
            $('#ddlCity').append($('<option value="" disabled selected>City</option>'));
            $.each(data.responseValue.cities, function () {
                $('#ddlCity').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            if (cId) {
                $('#ddlCity').val(cId);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var saveTeacher = function () {
     //AB
    var dtCourseList = [];
    $('#ddlCourse1 Option:selected').each(function (i, data) {
        dtCourseList.push({
            sno: i + 1,
            courseId: data.value
        });
    });
      //AB
    if ($('#txtName').val().trim() == "") {
        alert("Please Provide Name Detail!!");
        return false;
    }
    if ($('#txtMobile').val().trim() == "") {
        alert("Please Provide Mobile Detail!!");
        return false;
    }
    if ($('#ddlGender option:selected').val() == "") {
        alert("Please Provide Gender Detail!!");
        return false;
    }
    if ($('#empId').val() == "") {
        alert("Please Provide Employee Id Detail!!");
        return false;
    }
    var $myForm = $('#frmTeacherMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var securl = '';
        var arrEducationInfo = []; 
        $("#dtEducationInfoList tbody tr").each(function () {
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
        var arrExperienceInfo = [];
        $("#dtExpInfoList tbody tr").each(function () {
            arrExperienceInfo.push({
                organization: $(this).find('.td_organization').text(),
                fromDate: $(this).find('.td_fromDate').text(),
                toDate: $(this).find('.td_toDate').text(),
                CTC: $(this).find('.td_CTC').text(),
                reasonOfReliving: $(this).find('.td_leavingReason').text()
            });
        });
        //if (arrEducationInfo.length == 0) {
        //    alert('Please fill education details!!');
        //    $('#txtCourse').focus();
        //    return;
        //}
        //if (arrExperienceInfo.length == 0) {
        //    alert('Please Add Attachment details!!');
        //    $('#txtOrganization').focus();
        //    return;
        //}
        //alert((arrEducationInfo).length);
        if ((arrEducationInfo).length == 0) {
            arrEducationInfo = null;
        }
        if ((arrExperienceInfo).length == 0) {
            arrExperienceInfo = null;
        }
        if ($('#btnSave').html() == 'Save') {
            securl = "TeacherMaster/InsertTeacherMaster"
            var obj = {
                collegeId: $('#ddlCollege option:selected').val(),
                name: $('#txtName').val(),
                fatherName: $('#txtFather').val(),
                motherName: $('#txtMother').val(),
                dob: $('#txtDOB').val(),
                mobileNo: $('#txtMobile').val(),
                email: $('#txtEmail').val(),
                country: $('#ddlCountry').val(),
                state: $('#ddlState').val()||0,
                city: $('#ddlCity').val()||0,
                currentAddress: $('#txtCurrAddress').val(),
                permanantAddress: $('#txtPerAddress').val(),
                // salary: $('#txtSalary').val(),
                classPunchId:$('#punchId').val(),
                employeeId:$('#empId').val(),
                gender: $('#ddlGender option:selected').val(),
                dtteacherEducationalInfo: JSON.stringify(arrEducationInfo),
                dtteacherExperienceInfo: JSON.stringify(arrExperienceInfo),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                courseList: JSON.stringify(dtCourseList),  //AB
                designationId: $('#ddlDesignation option:selected').val(),  //AB
            }
        }
        console.log(obj);
       // die();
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
                        alert('Teacher Information Saved Successfully !!');
                        clearAllControls();
                        window.location.reload();
                    }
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
// SAVE EDUCATIONAL INFORMATION IN TABLE //
var saveEduInfo = function () {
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
        $('.td_minMarks', row).text($('#txtMinMarks').val());
        $('.td_maxMarks', row).text($('#txtMaxMarks').val());
        $('.td_per', row).text($('#txtPercentage').val());
        $('.td_action', row).html('<a href="javascript:"; id="btnDeleteEdu" onclick="deleteRow(this)"><img src="../images/dustbin.png" title="Delete"></a>');
        $("#dtEducationInfoList tbody").append(row);
        clearEduInfo();
    }
}
// CLEAR EDUCATION INFORMATION FIELDS //
var clearEduInfo = function () {
    $('#txtCourse').val('');
    $('#txtUniversity').val('');
    $('#txtSubject').val('');
    $('#txtPercentage').val('');
    $('#txtMinMarks').val('');
    $('#txtMaxMarks').val('');
    $('#txtPassingYear').val('');
}
// SAVE EXPERINECE INFORMATION IN TABLE //
var saveExpInfo = function () {
    var $myForm = $('#frmExperienceInfo');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var row = $("#dtExpInfoList thead tr").clone();
        $('.td_organization', row).text($('#txtOrganization').val());
        $('.td_fromDate', row).text($('#txtFromDate').val());
        $('.td_toDate', row).text($('#txtToDate').val());
        $('.td_CTC', row).text($('#txtCTC').val());
        $('.td_leavingReason', row).text($('#txtLeavingReason').val());
        $('.td_action', row).html('<a href="javascript:"; id="btnDelete" onclick="deleteRow(this)"><img src="../images/dustbin.png" title="Delete"></a>');
        $("#dtExpInfoList tbody").append(row);
        row = $("#dtExpInfoList thead tr:last").clone();
        clearExpInfo();
    }
}
// CLEAR EXPERIENCE INFORMATION ALL FIELDS //
var clearExpInfo = function () {
    $('#txtOrganization').val('');
    $('#txtFromDate').val('');
    $('#txtToDate').val('');
    $('#txtCTC').val('');
    $('#txtMinMarks').val('');
    $('#txtLeavingReason').val('');
}
var clearAllControls = function () {
    clearControls();
    $("#dtExpInfoList tbody tr").remove();
    $("#dtEducationInfoList tbody tr").remove();
}
// BIND COURSE LIST IN DROPDOWN  //
var initMultiselect = function () {
    $("#ddlCourse1").prop('selectedIndex', -1);
    $('#ddlCourse1').multiselect('refresh');
    $("#ddlCourse1").multiselect('destroy');
    $('#ddlCourse1').multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: true,
        nonSelectedText: 'Select Course',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300
    });
  /*  $('#ddlCourse').multiselect('select', courseToSelect);*/

};
var getCourseList1 = function (id) {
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
            $('#ddlCourse1 option').remove();
            if (data.responseValue != null && data.responseValue.courseList != null) {
                $.each(data.responseValue.courseList, function () {
                    console.log("Not NULL")
                    $('#ddlCourse1').append($('<option value="' + this.courseId + '">' + this.courseName + '</option>'));
                });
            }
            else {
                console.log("NULL")
                $('#ddlCourse1').append($('<option disabled>No courses available for this college</option>'));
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
    //var obj = {
    //    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    //    collegeId: $('#ddlCollege Option:selected').val(),
    //}
    //$.ajax({
    //    url: baseURL + "facultyAssignedSubject/getCourseList",
    //    method: "POST",
    //    data: obj,
    //    headers: {
    //        accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
    //    },
    //    success: function (data, headers) {
    //        $('#ddlCourse1 option').remove();
    //      /*  $('#ddlCourse1').append($('<option value="">--Select--</option>'));*/
    //        $.each(data.responseValue.courseList, function () {
    //            $('#ddlCourse1').append($('<option value="' + this.courseId + '">' + this.courseName + '</option>'));
    //        });
    //        initMultiselect();
    //    }, complete: function () {
    //        if (id) {
    //            $('#ddlCourse1').val(id);
    //        }
    //    }, error: function (error) {
    //        alert(error.responseJSON);
    //    }, failure: function (data) {
    //        console.log(data);
    //    }
    //});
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



