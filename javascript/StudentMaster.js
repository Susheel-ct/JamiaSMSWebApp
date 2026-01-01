
var studentId = 0;

$(document).ready(function () {
    getAdmissionByList();
    getCollegeList();
    SelectCollege();
    getCourseList();
    getSemesterList();
    getCountryList();
    getSessionList();
    getDocumentList();
    validatePercentage();
    getAttachmentInfo();
    getEnrollmentNo();
    getCategoryList();
    $('#ddlAdmissionBy').focus();
    getProfessionalList();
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
            $('#ddlSession').append($('<option value="">--Select Session--</option>'));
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

var getCategoryList = function () {
    $.ajax({
        url: baseURL + "CategoryMaster/GetAllCategory",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCategory option').remove();
            $('#ddlCategory').append($('<option value="">--Select Catgory--</option>'));
            $.each(data.responseValue.categoryMaster, function () {
                $('#ddlCategory').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

// VALIDATE PERCENTAGE //
var validatePercentage = function () {
    $('#txtTotPer').on('input', function () {
        this.value = this.value
            .replace(/[^\d.]/g, '')
            .replace(/(^[\d]{2})[\d]/g, '$1')
            .replace(/(\..*)\./g, '$1')
            .replace(/(\.[\d]{4})./g, '$1');
    });
}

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


//var save = function () {
//    var isExists = 0;
//    var timeStamp = new Date().getTime();
//    var arrAttachmentInfo = [];
//    var imageFile = new FormData();
//    $("#dtAttachmentList tbody tr").each(function () {
//        if ($(this).find('.fuAttachment').val() != "") {
//            isExists = 1;
//            arrAttachmentInfo.push({
//                ducumentTypeId: $(this).find('.td_DocumentTypeId').text(),
//                Attachment: timeStamp + '_' + $(this).find('.fuAttachment').val().split('\\').pop()
//            });
//            var files = $(this).find('.fuAttachment').get(0).files;
//            imageFile.append(files[0].name, files[0]);
//        }
//    });
//    if (isExists == 0) {
//        alert('Add Attachment!!')
//        return;
//    }

//    if (isExists = 1) {
//        $.ajax({
//            url: "../FileUploadHandler.ashx?timestamp=" + timeStamp,
//            data: imageFile,
//            processData: false,
//            contentType: false,
//            type: 'POST',
//            success: function (data) {
//            },
//            error: function (errorData) {
//                $('.result-message').html("there was a problem uploading the file.").show();
//            }
//        });
//    }


//}

// INSERT STUDENT INFORMATION //
var saveAttachmentFinally = function () {
    var $myForm = $('#frmStudentMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var securl = '';
        var arrEducationInfo = [];
        $("#dtEducationInfoList tbody tr").each(function () {
            arrEducationInfo.push({
                nameOfDegree: $(this).find('.td_degree').text(),
                board: $(this).find('.td_board').text(),
                subjects: $(this).find('.td_subject').text(),
                totalPercentage: $(this).find('.td_totPer').text(),
                minMarks: $(this).find('.td_minMarks').text(),
                maxMarks: $(this).find('.td_maxMarks').text(),
                passingYear: $(this).find('.td_passingYear').text(),
            });
        });
        // ADD MULTIPLE DOCUMENTS //
        var isExists = 0;
        var timeStamp = new Date().getTime();
        var arrAttachmentInfo = [];
        var imageFile = new FormData();
        $("#dtAttachmentList tbody tr").each(function () {
            if ($(this).find('.fuAttachment').val() != "") {
                isExists = 1;
                arrAttachmentInfo.push({
                    ducumentTypeId: $(this).find('.td_DocumentTypeId').text(),
                    Attachment: timeStamp + '_' + $(this).find('.fuAttachment').val().split('\\').pop()
                });
            }
        });
        
        if (arrEducationInfo.length == 0) {
            alert('Please Add Educational Information');
            $('#txtDegree').focus();
            return;
        }
        if (isExists == 0) {
            alert('Add Attachment!!')
            return;
        }
        var document = "";
        if ($('#filePhoto').val() != "") {
            document = timeStamp + '_' + $('#filePhoto').prop('files')[0].name.split('\\').pop();
        }

        var signature = "";
        if ($('#fileSign').val() != "") {
            signature = timeStamp + '_' + $('#fileSign').prop('files')[0].name.split('\\').pop();
        }

        if ($('#btnSave').html() == 'Save') {
            securl = "StudentMaster/InsertStudentMaster"
            if ($('#ddlCourse option:selected').text() == 'MBBS') {
                var obj = {
                    enrollmentNo: $('#txtEnrollNo').val(),
                    sessionId: $('#ddlSession option:selected').val(),
                    admissionBy: $('#ddlAdmissionBy option:selected').val(),
                    collegeId: $('#ddlCollege option:selected').val(),
                    courseId: $('#ddlCourse option:selected').val(),
                    //professionalId: $('#ddlProfessional option:selected').val(),
                    semesterId: $('#ddlSemester option:selected').val(),
                    religion: $('#ddlReligion option:selected').val(),
                    categoryId: $('#ddlCategory option:selected').val(),
                    name: $('#txtName').val(),
                    fatherName: $('#txtFather').val(),
                    motherName: $('#txtMother').val(),
                    dob: $('#txtDOB').val(),
                    mobileNo: $('#txtMobileNo').val(),
                    email: $('#txtEmail').val(),
                    country: $('#ddlCountry option:selected').val(),
                    state: $('#ddlState option:selected').val(),
                    city: $('#ddlCity option:selected').val(),
                    currentAddress: $('#txtCurrentAddress').val(),
                    permanantAddress: $('#txtPermanentAdd').val(),
                    gender: $('#ddlGender option:selected').val(),
                    photo: document,
                    signature: signature,
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                    studentEducationInfo: arrEducationInfo,
                    studentAttachmentInfo: arrAttachmentInfo
                }
            }
            else {
                var obj = {
                    enrollmentNo: $('#txtEnrollNo').val(),
                    sessionId: $('#ddlSession option:selected').val(),
                    admissionBy: $('#ddlAdmissionBy option:selected').val(),
                    collegeId: $('#ddlCollege option:selected').val(),
                    courseId: $('#ddlCourse option:selected').val(),
                    semesterId: $('#ddlSemester option:selected').val(),
                    religion: $('#ddlReligion option:selected').val(),
                    categoryId: $('#ddlCategory option:selected').val(),
                    name: $('#txtName').val(),
                    gender: $('#ddlGender option:selected').val(),
                    fatherName: $('#txtFather').val(),
                    motherName: $('#txtMother').val(),
                    dob: $('#txtDOB').val(),
                    mobileNo: $('#txtMobileNo').val(),
                    email: $('#txtEmail').val(),
                    country: $('#ddlCountry option:selected').val(),
                    state: $('#ddlState option:selected').val(),
                    city: $('#ddlCity option:selected').val(),
                    currentAddress: $('#txtCurrentAddress').val(),
                    permanantAddress: $('#txtPermanentAdd').val(),
                    gender: $('#ddlGender option:selected').val(),
                    photo: document,
                    signature: signature,
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                    studentEducationInfo: arrEducationInfo,
                    studentAttachmentInfo: arrAttachmentInfo
                }
            }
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
                if (isExists = 1) {
                    var imageFile = new FormData();   
                    $("#dtAttachmentList tbody tr").each(function () {
                        if ($(this).find('.fuAttachment').val() != "") {                          
                            var files = $(this).find('.fuAttachment').get(0).files;
                            imageFile.append(files[0].name, files[0]);
                        }
                    });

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
                if ($('#filePhoto').val() != "") {
                    var files = $('#filePhoto').get(0).files;                   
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
                if ($('#fileSign').val() != "") {
                    var files = $('#fileSign').get(0).files;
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
                alert('Student Details Saved Successfully!!');
                resetStudent();
                clearEducationInfo();
                getEnrollmentNo();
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

// GET ENROLLMENT NUMBER ON PAGE LOAD //
var getEnrollmentNo = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "StudentMaster/GetStudentEnrollmentNo",
        method: "POST",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(obj),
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
                var val = response.responseValue.studentMaster[0];
                $('#txtEnrollNo').val(val.enrollmentNo);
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

// ADD STUDENT EDUCATIONAL INFO IN TABLE //
var addEducationInfo = function () {
    var $myForm = $('#frmEducationInfo');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var row = $("#dtEducationInfoList thead tr").clone();
        $('.td_degree', row).text($('#txtDegree').val());
        $('.td_board', row).text($('#txtBoard').val());
        $('.td_subject', row).text($('#txtSubject').val());
        $('.td_passingYear', row).text($('#txtPassingYear').val());
        $('.td_totPer', row).text($('#txtTotPer').val());
        $('.td_minMarks', row).text($('#txtMinMarks').val());
        $('.td_maxMarks', row).text($('#txtMaxMarks').val());
        $('.td_action', row).html('<a href="javascript:"; id="btnDeleteEdu" onclick="deleteRow(this)"><img src="../images/dustbin.png" title="Delete"></a>');
        $("#dtEducationInfoList tbody").append(row);
        clearEducationInfo();
    }
}

// CLEAR ALL CONTROL OF EDUCATION INFO ON CLICK ADD BUTTON //
var clearEducationInfo = function () {
    $('#txtDegree').val('');
    $('#txtBoard').val('');
    $('#txtSubject').val('');
    $('#txtTotPer').val('');
    $('#txtMinMarks').val('');
    $('#txtMaxMarks').val('');
    $('#txtPassingYear').val('');
}

// DELETE ROW //
var deleteRow = function (e) {
    $(e).closest('tr').remove();
}

// BIND DOCUMENT LIST IN DROPDOWN //
var getDocumentList = function () {
    $.ajax({
        url: baseURL + "DocumentTypeMaster/GetAllDocumentType",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
            $('#ddlDocumentType option').remove();
            $('#ddlDocumentType').append($('<option value="">--Select Document--</option>'));
            $.each(data.responseValue.documentTypeMaster, function () {
                $('#ddlDocumentType').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

// BIND ADMISSION BY LIST IN DROPDOWN  //
var getAdmissionByList = function () {
    $.ajax({
        url: baseURL + "AdmissionByMaster/GetAllAdmissionBy",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
            $('#ddlAdmissionBy option').remove();
            $('#ddlAdmissionBy').append($('<option value="">--Admission By--</option>'));
            $.each(data.responseValue.admissionByMaster, function () {
                $('#ddlAdmissionBy').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

// BIND COLLEGE IN DROPDOWN LIST //
var getCollegeList = function () {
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
            SelectCollege();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

// BIND COURSE IN DROPDOWN LIST //
var getCourseList = function () {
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
var getSemesterList = function () {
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
var getStateList = function (sId) {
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

// BIND CITIES ON CLICK STATES //
var getCityList = function (cId) {
    var obj = {
        id: $('#ddlState option:selected').val()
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

// RESET CONTROLS //
var resetStudent = function () {
    studentId = 0;
    $('input').val('');
    $('select').val('');
    $('#btnSave').html('Save');
    $("#dtEducationInfoList tbody tr").remove();
    $('#ddlDocumentType').prop('selectedIndex', 0);
    $('#fuAttachment').val('');
    $('#divProfessional').hide();
    $('#divSemester').show();
}

// SAVE STUDENT ATTCHMENT INFO //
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
            console.log(error);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//------------- File Validation ----
function validatePhoto() {
    var filePhoto = document.getElementById("filePhoto").value;
    var idxDot = filePhoto.lastIndexOf(".") + 1;
    var extFile = filePhoto.substr(idxDot, filePhoto.length).toLowerCase();
    if (extFile == "jpg" || extFile == "jpeg" || extFile == "png" || extFile == "gif") {
        //TO DO
    } else {
        alert("Only jpg/jpeg/png/gif files are allowed!");
        $('#filePhoto').val(null);
    }
}
function validateSign() {
    var fileSign = document.getElementById("fileSign").value;
    var idxDot = fileSign.lastIndexOf(".") + 1;
    var extFile = fileSign.substr(idxDot, fileSign.length).toLowerCase();
    if (extFile == "jpg" || extFile == "jpeg" || extFile == "png" || extFile == "gif") {
        //TO DO
    } else {
        alert("Only jpg/jpeg/png/gif files are allowed!");
        $('#fileSign').val(null);
    }
}


var getSemList = function (semId) {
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
        success: function (data,headers) {
            $('#ddlSemester option').remove();
            $('#ddlSemester').append($('<option value="">--Please Select--</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
			if (semId) {
                //alert("dfgh");
                    $('#ddlSemester').val(semId);
               
            }
        }, complete: function () {
            
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}