var studentId = 0;
$(document).ready(function () {
    getAllStudentList();
    percentageValidation();
    getCountryList();
    getCateoryList();
    getProfessionalList();
    getAdmissionByList();
    getCollegeList();
    getCateoryList();
    getCourseList();
    getSemesterList();
});
// BIND ALL STUDENT INFORMATION IN TABLE ON PAGE LOAD //
var getAllStudentList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "StudentMaster/GetAllStudent",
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
                $("#dtStudentInfoList tbody tr").remove();
                var row = $("#dtStudentInfoList thead tr").clone();
                $.each(response.responseValue.studentMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_enrollment', row).text(this.enrollmentNo);
                    $('.td_session', row).text(this.session);
                    $('.td_course', row).text(this.course);
                    $('.td_semester', row).text(this.semester);
                    $('.td_professional', row).text(this.professional);
                    $('.td_admissionBy', row).text(this.admissionBy);
                    $('.td_name', row).text(this.name);
                    $('.td_studentCode', row).text(this.studentCode);
                    $('.td_password', row).text(this.studentPassword);
                    $('.td_action', row).html('<a href="javascript:"; onclick="GetStudentInfoById(' + this.id + ')" ><img src="../images/opened-eye.png" title="Show Student Personal Details"></a> &nbsp; <a href="javascript:"; onclick="GetStudentEducationInfoById(' + this.id + ')" ><img src="../images/opened-eye.png" title="Show Student Educational Information"></a> &nbsp; <a href="jacascript:"; onclick="GetStudentAttachmentInfoById(' + this.id + ')" ><img src="../images/opened-eye.png" title="Show Student Attachment Information"></a> &nbsp; <a href="javascript:"; onclick="FetchStudentById(' + this.id + ')"><img src="../images/edit.png" title="Edit Student Personal Information"></a>&nbsp; <a href="javascript:"; onclick="DeleteStudentMaster(' + this.id + ')" title="Delete Student Details"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtStudentInfoList tbody").append(row);
                    row = $("#dtStudentInfoList thead tr:last").clone();
                });
            }
            else {
                $("#dtStudentInfoList tbody tr").remove();
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// GET STUDENT PERSONAL DETAILS ON POPUP //
var GetStudentInfoById = function (id) {
    studentId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "StudentMaster/GetStudentById",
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
                $("#dtStudentAllInfoList tbody tr").remove();
                var row = $("#dtStudentAllInfoList thead tr").clone();
                $.each(response.responseValue.studentMaster, function (i) {
                    $('.td_Father', row).text(this.fatherName);
                    $('.td_Mother', row).text(this.motherName);
                    $('.td_Email', row).text(this.emailId);
                    $('.td_Religion', row).text(this.religion);
                    $('.td_Category', row).text(this.category);
                    $('.td_Gender', row).text(this.gender);                    
                    $('.td_Mobile', row).text(this.mobileNo);
                    $('.td_Country', row).text(this.country);
                    $('.td_State', row).text(this.state);
                    $('.td_City', row).text(this.city);
                    $('.td_DOB', row).text(this.dob);
                    $('.td_PermanentAddress', row).text(this.permanantAddress);
                    $("#dtStudentAllInfoList tbody").append(row);
                    row = $("#dtStudentAllInfoList thead tr:last").clone();
                });
                $('#modalStudentInfo').modal('show');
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
// GET SINGLE POPUP //
var GetSingleModel = function (id) {
    studentId = id;
    var obj = {
        id: id
    }
    $('#SingleModal').modal('show');
}
// GET STUDENT EDUCATIONAL INFORMATION //
var GetStudentEducationInfoById = function (id) {
    studentId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "StudentMaster/GetStudentEducationalInfoById",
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
                $.each(response.responseValue.studentEducationInfo, function (i) {
                    $('.td_Degree', row).text(this.nameOfDegree);
                    $('.td_Board', row).text(this.board);
                    $('.td_Subject', row).text(this.subjects);
                    $('.td_PassingYear', row).text(this.passingYear);
                    $('.td_TotalPercentage', row).text(this.totalPercentage);
                    $('.td_MinMarks', row).text(this.minMarks);
                    $('.td_MaxMarks', row).text(this.maxMarks);
                    $('.td_Action', row).html('<a href="javascript:"; onclick="DeleteStudentEducationInfo(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtEducationalInfo tbody").append(row);
                    row = $("#dtEducationalInfo thead tr:last").clone();
                });
                $('#modalStudentEduDetails').modal('show');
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
// DELETE STUDENT EDUCATIONAL INFORMATION //
var DeleteStudentEducationInfo = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "StudentMaster/DeleteStudentEducationInfo",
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
                            GetStudentEducationInfoById(id);
                            confirm: function abc() {
                                $.alert('confirmed');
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
            }
        }
    });
}
// GET STUDENT ATTACHMENT INFORMATION ON POPUP //
var GetStudentAttachmentInfoById = function (id) {
    getAttachmentInfo();
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "StudentMaster/GetStudentAttachmentInfoById",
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
                $("#dtAttachmentInfo tbody tr").remove();
                var row = $("#dtAttachmentInfo thead tr").clone();
                $.each(response.responseValue.studentAttachmentInfo, function (i) {
                    $('.td_DocumentName', row).text(this.documentType);
                    $('.td_Attachment', row).html('<a href="../Attachments/' + this.attachment + '" target="_blank">' + this.attachment + '</a>');
                    $('.td_Action', row).html('<a href="javascript:"; onclick="DeleteStudentAttachmentInfo (' + this.id + ')"><img src="../images/dustbin.png" title="Delete Student Attachment Information"></a>');
                    $("#dtAttachmentInfo tbody").append(row);
                    row = $("#dtAttachmentInfo thead tr:last").clone();
                });
                $('#modalStudentAttachment').modal('show');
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
var DeleteStudentAttachmentInfo = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "StudentMaster/DeleteStudentAttachmentInfo",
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
                                $.alert('confirmed');
                            }
                            getAllStudentList();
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
var DeleteStudentMaster = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id,
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId
                }
                $.ajax({

                    url: baseURL + "StudentMaster/DeleteStudentMaster",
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
                                $.alert('confirmed');
                            }
                            getAllStudentList();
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
var FetchStudentById = function (id) {
    studentId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "StudentMaster/GetStudentById",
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
                var val = response.responseValue.studentMaster[0];
                $('#hdnId').val(val.id);
                $('#ddlAdmissionBy').val(val.admissionById);
                $('#ddlCollege').val(val.collegeId);
                $('#ddlCourse').val(val.courseId);
                if ($('#ddlCourse option:selected').text() == 'MBBS') {
                    $('#divProfessional').show();
                    $('#divSemester').hide();
                    $('#ddlProfessional').val(val.professionalId);
                    $('#ddlSemester').val('');
                }
                else {
                    $('#divProfessional').hide();
                    $('#divSemester').show();
                    $('#ddlSemester').val(val.semesterId);
                    $('#ddlProfessional').val('');
                }
                $('#txtName').val(val.name);
                $('#txtFather').val(val.fatherName);
                $('#txtMother').val(val.motherName);
                $('#txtDOB').val(val.dob);
                $('#txtMobile').val(val.mobileNo);
                $('#txtEmail').val(val.emailId);
                $('#ddlCountry').val(val.countryId).change(getStateList(val.stateId, val.cityId));
                $('#txtCurrentAdd').val(val.currentAddress);
                $('#txtPermanentAdd').val(val.permanantAddress);
                $('#ddlCategory').val(val.categoryId);
                $('#ddlReligion').val(val.religion);
                $('#ddlGender').val(val.gender);                
                $('#btnUpdate').html('Update');
                $('#modalUpdatePersonalInfo').modal('show');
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
var UpdateStudentMaster = function () {
    var timeStamp = new Date().getTime();
    var imageFile = new FormData();
    var document = "";
    if ($('#studentPhoto').val() != "") {
        document = timeStamp + '_' + $('#studentPhoto').prop('files')[0].name.split('\\').pop();
    }

    var signature = "";
    if ($('#studentSign').val() != "") {
        signature = timeStamp + '_' + $('#studentSign').prop('files')[0].name.split('\\').pop();
    }
    var securl = '';
    if ($('#btnUpdate').html() == 'Update') {
        securl = "StudentMaster/UpdateStudentMaster"
        var obj = {
            admissionBy: $('#ddlAdmissionBy').val(),
            collegeId: $('#ddlCollege').val(),
            courseId: $('#ddlCourse').val(),
            semesterId: $('#ddlSemester').val(),
            professionalId: $('#ddlProfessional').val(),
            name: $('#txtName').val(),
            fatherName: $('#txtFather').val(),
            motherName: $('#txtMother').val(),
            dob: $('#txtDOB').val(),
            mobileNo: $('#txtMobile').val(),
            email: $('#txtEmail').val(),
            country: $('#ddlCountry').val(),
            state: $('#ddlState').val(),
            city: $('#ddlCity').val(),
            currentAddress: $('#txtCurrentAdd').val(),
            permanantAddress: $('#txtPermanentAdd').val(),
            photo: document,
            religion: $('#ddlReligion').val(),
            gender: $('#ddlGender').val(),
            categoryId: $('#ddlCategory').val(),
            signature: signature,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            id: studentId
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
                id = 0;
                if ($('#btnUpdate').html() == 'Update') {

                    if ($('#studentPhoto').val() != "") {
                        var files = $('#studentPhoto').get(0).files;
                        var imageFile = new FormData();
                        imageFile.append(files[0].name, files[0]);

                        $.ajax({
                            url: "../FileUploadHandler.ashx?timestamp=" + timeStamp,
                            data: imageFile,
                            processData: false,
                            contentType: false,
                            type: 'POST',
                            success: function (data) {
                            },
                            error: function (errorData) {
                                $('.result-message').html("there was a problem uploading the file.").show();
                            }
                        });
                    }
                    if ($('#studentSign').val() != "") {
                        var files = $('#studentSign').get(0).files;
                        var imageFile = new FormData();
                        imageFile.append(files[0].name, files[0]);
                        $.ajax({
                            url: "../FileUploadHandler.ashx?timestamp=" + timeStamp,
                            data: imageFile,
                            processData: false,
                            contentType: false,
                            type: 'POST',
                            success: function (data) {
                            },
                            error: function (errorData) {
                                $('.result-message').html("there was a problem uploading the file.").show();
                            }
                        });
                    }



                    alert('Student Personal Information Updated Successfully !!');
                    getAllStudentList();                    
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
// BIND ADMISSION BY LIST IN DROPDOWN  //
var getAdmissionByList = function (id) {
    $.ajax({
        url: baseURL + "AdmissionByMaster/GetAllAdmissionBy",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlAdmissionBy option').remove();
            $('#ddlAdmissionBy').append($('<option value="">--Admission By--</option>'));
            $.each(data.responseValue.admissionByMaster, function () {
                $('#ddlAdmissionBy').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            if (id != null) {
                $('#ddlAdmissionBy').val(id);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getCateoryList = function (id) {
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "CategoryMaster/GetAllCategory",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCategory option').remove();
            $('#ddlCategory').append($('<option value="">--Select Category--</option>'));
            $.each(data.responseValue.categoryMaster, function () {
                $('#ddlCategory').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            if (id != null) {
                $('#ddlCategory').val(id);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND COLLEGE IN DROPDOWN LIST //
var getCollegeList = function (id) {
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "CollegeMaster/GetAllCollege",
        method: "POST",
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
// BIND COURSE IN DROPDOWN LIST //
var getCourseList = function (id) {
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">--Select Course--</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND SEMESTER NAME IN DROPDOWN LIST //
var getSemesterList = function (id) {
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "SemesterMaster/GetAllSemester",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
            $('#ddlSemester option').remove();
            $('#ddlSemester').append($('<option value="">--Select Semester--</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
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
            $('#ddlState').val(stateId).change(getCityList(stateId, cityId));
        }, complete: function () {
            //if (sId) {
            //    $('#ddlState').val(sId);
            //}
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND CITIES ON CLICK STATES //
var getCityList = function (stateId, cityId) {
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
        }, complete: function () {
            //if (cId) {
            //    $('#ddlCity').val(cId);
            //}
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var addEducationalInfo = function () {
    var $myForm = $('#frmEducationalInfo');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var row = $("#dtEducationalInfo1 thead tr").clone();
        $('.td_Degree1', row).text($('#txtDegree').val());
        $('.td_Board1', row).text($('#txtBoard').val());
        $('.td_Subject1', row).text($('#txtSubject').val());
        $('.td_passingYear', row).text($('#txtPassingYear').val());
        $('.td_TotalPercentage1', row).text($('#txtTotPer').val());
        $('.td_MinMarks1', row).text($('#txtMinMarks').val());
        $('.td_MaxMarks1', row).text($('#txtMaxMarks').val());
        $('.td_Action1', row).html('<a href="javascript:"; id="btnDeleteEdu" onclick="deleteRow(this)"><img src="../images/dustbin.png" title="Delete"></a>');
        $("#dtEducationalInfo1 tbody").append(row);
        clearEducationInfo();
    }
}
var clearEducationInfo = function () {
    $('#txtDegree').val('');
    $('#txtBoard').val('');
    $('#txtSubject').val('');
    $('#txtPassingYear').val('');
    $('#txtTotPer').val('');
    $('#txtMinMarks').val('');
    $('#txtMaxMarks').val('');
}
// INSERT EDUCATIONAL INFO //
var saveEducationInfo = function () {
    var securl = '';
    var arrEducationInfo = [];
    $("#dtEducationalInfo1 tbody tr").each(function () {
        arrEducationInfo.push({
            nameOfDegree: $(this).find('.td_Degree1').text(),
            board: $(this).find('.td_Board1').text(),
            subjects: $(this).find('.td_Subject1').text(),
            totalPercentage: $(this).find('.td_TotalPercentage1').text(),
            minMarks: $(this).find('.td_MinMarks1').text(),
            maxMarks: $(this).find('.td_MaxMarks1').text(),
            passingYear: $(this).find('.td_passingYear').text()
        });
    });
    if (arrEducationInfo.length == 0) {
        alert('Please Add Educational Information');
        $('#txttd_Degree1').focus();
        return;
    }
    if ($('#btnSave').html() == 'Save') {
        securl = "StudentMaster/InsertStudentEducationInfo"
        var obj = {
            id: studentId,
            studentEducationInfo: arrEducationInfo,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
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
                        alert('Student Educational Information Saved Successfully !!');
                        $("#dtEducationalInfo1 tbody tr").remove();
                        GetStudentEducationInfoById(studentId);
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
var getAttachmentInfo = function () {
    $.ajax({
        url: baseURL + "DocumentTypeMaster/GetAllDocumentType",
        method: "POST",
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $("#dtAttachmentList tbody tr").remove();
                var row = $("#dtAttachmentList thead tr").clone();
                $.each(response.responseValue.documentTypeMaster, function (i) {
                    $('.td_DocumentTypeId', row).text(this.id);
                    $('.td_DocumentType', row).text(this.name);
                    $('.td_Attachment', row).html('<input type="file" class="col-md-12 inputFeild fuAttachment"/>');
                    $("#dtAttachmentList tbody").append(row);
                    row = $("#dtAttachmentList thead tr:last").clone();
                });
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
// SAVE ATTACHMENT INFORMATION //
var saveAttachmentInfo = function () {
    var timeStamp = new Date().getTime();
    var arrAttachmentInfo = [];
    var imageFile = new FormData();
    $("#dtAttachmentList tbody tr").each(function () {
        if ($(this).find('.fuAttachment').val() != "") {
            i = 1;
            arrAttachmentInfo.push({
                ducumentTypeId: $(this).find('.td_DocumentTypeId').text(),
                Attachment: timeStamp + '_' + $(this).find('.fuAttachment').val().split('\\').pop()
            });
            var files = $(this).find('.fuAttachment').get(0).files;
            imageFile.append(files[0].name, files[0]);
        }
    });
    if ($('#btnSaveAttachment').html() == 'Save') {
        securl = "StudentMaster/InsertStudentAttachmentInfo"
        var obj = {
            id: studentId,
            studentAttachmentInfo: arrAttachmentInfo,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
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
                    $.ajax({
                        url: "../FileUploadHandler.ashx?timestamp=" + timeStamp,
                        data: imageFile,
                        processData: false,
                        contentType: false,
                        type: 'POST',
                        success: function (data) {
                        },
                        error: function (errorData) {
                            $('.result-message').html("there was a problem uploading the file.").show();
                        }
                    });
                    alert('Student Attachment Saved Successfully !!');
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
var percentageValidation = function () {
    $('#txtTotPer').on('input', function () {
        this.value = this.value
            .replace(/[^\d.]/g, '')
            .replace(/(^[\d]{2})[\d]/g, '$1')
            .replace(/(\..*)\./g, '$1')
            .replace(/(\.[\d]{4})./g, '$1');
    });
}
// PROFESSIONAL SHOW HIDE ON SELECT 'MBBS' FROM COURSE DROPDOWN //
var getProfessional = function () {
    if ($('#ddlCourse option:selected').text() == 'MBBS') {
        $('#divProfessional').show();
        $('#divSemester').hide();
        getProfessionalList();
    }
    else {
        $('#divProfessional').hide();
        $('#divSemester').show();
        getSemesterList();
    }
}
var getProfessionalList = function () {
    $.ajax({
        url: baseURL + "ProfessionalMaster/GetAllProfessional",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlProfessional option').remove();
            $('#ddlProfessional').append($('<option value="">--Select Professional--</option>'));
            $.each(data.responseValue.professionalMaster, function () {
                $('#ddlProfessional').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}