var studentId = 0;
$(document).ready(function () {
	getSessionList();
	getCollegeList()
    //getAllStudentList();
    getAutoCompleteList();
});
// BIND ALL STUDENT INFORMATION IN TABLE ON PAGE LOAD //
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
            $('#ddlSession').append($('<option value="" disabled selected> Session*</option>'));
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
var getCollegeList = function () {


    var obj = {
        /* collegeId: $('#ddlCollege option:selected').val(),*/
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CollegeMaster/GetAllCollege",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCollege option').remove();

            $('#ddlCollege').append($('<option value="">College*</option>'));
            $.each(data.responseValue.collegeMaster, function () {
                $('#ddlCollege').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            //  alert();


        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getCourseList = function () {
    var obj = {
        collegeId: $('#ddlCollege option:selected').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
   /*     url: baseURL + "feePortfolio/GetCourseById",*/
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();

            $('#ddlCourse').append($('<option value="">Course*</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            //  alert();


        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getSemList = function (semId) {
   
    var semObj = {
        courseId: $('#ddlCourse option:selected').val()
    }
   // alert($('#ddlCourse option:selected').val());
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
            $('#ddlSemester').append($('<option value="" disabled selected>Semester*</option>'));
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
var getAutoCompleteList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    var arrAvailableTags = [];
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
        },
        success: function (response) {
            if (response.status == 1) {
                $.each(response.responseValue.studentMaster, function (i) {
                    arrAvailableTags[i] = this.studentDetails;
                });
            }
        }, complete: function () {
            $("#txtStudentCode").autocomplete({
                source: arrAvailableTags
            });
            if ($("#txtStudentCode").val() != "") {
            }

        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getAllStudentList = function () {
    $('#dtStudentInfoList tr').find('td:eq(11),td:eq(11)').show();
    //if ($('#ddlSession').val() === '' || $('#ddlCourse').val() === '' || $('#ddlSemester').val() === '' || $('#txtStudentCode').val()==='')  {
    //    alert("Select all filters !!");
    //    return;
    //}
    var obj = {
        sessionId: $('#ddlSession').val()||null,
        courseId: $('#ddlCourse').val() ||null,
        semesterId: $('#ddlSemester').val()||null,
        studentId: $('#txtStudentCode').val().split('-')[0] ||null,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    //console.log(obj);
    
    $("#dtStudentInfoList tbody tr").remove();
    $.ajax({
        url: baseURL + "StudentAdmissionMaster/GetAllStudentList",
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
            console.log(response);
            if (response.status == 1) {
               // $("#dtStudentInfoListValue").show();
                $("#dtStudentInfoList tbody tr").remove();
                var row = $("#dtStudentInfoList thead tr").clone();
                $.each(response.responseValue.studentList, function (i) {
                    $('.td_srno', row).text(i + 1); 
                    $('.td_session', row).text(this.session);
                    $('.td_enrol', row).text(this.enrollmentNo);
                    $('.td_Password', row).text(this.password);
					 $('.td_name', row).text(this.name);
					  $('.td_studentCode', row).text(this.studentCode);
					  $('.td_email', row).text(this.email);
                    $('.td_fathername', row).text(this.fatherName);					
                   $('.td_age', row).text(this.age+'/'+this.gender);
					
					$('.td_mobile', row).text(this.mobileNo);
									
					//$('.td_gauremail', row).text(this.email);
					
					 $('.td_course', row).text(this.course);
                    $('.td_semester', row).text(this.semester); 
                 
                    $('.td_action', row).html('<div ><a href="#"; onclick="UpdatetudentInfoById(' + this.id + ')" ><img src="../images/edit.png" title="Update Student Personal Details"></a> &nbsp;<a href="javascript:;" onclick="GetStudentInfoById(' + this.id + ')" ><img src="../images/print.png" title="Show Student Details"></a>&nbsp;<a href="javascript:;" onclick="ViewStudentIDById(' + this.id + ')" ><img src="../images/card.png" title="View Student ID card"></a>&nbsp;<a href="javascript:;" onclick="ViewStudentLibraryById(' + this.id + ')" ><img src="../images/card1.png" title="View Library card"></a> &nbsp;<a href="javascript:"; onclick="DeleteStudentMaster(' + this.id + ')" title="Delete Student Details"><img src="../images/dustbin.png" title="Delete"></a> &nbsp;<a href="#"; onclick="studentFilePerforma(' + this.id + ')" ><img src="../images/card1.png" title="Student File Performa"></a> </div>');
                    $("#dtStudentInfoList tbody").append(row);
                    row = $("#dtStudentInfoList thead tr:last").clone();
                });
            }
            else {
                $("#dtStudentInfoList tbody tr").remove();
                alert("No Record Found");
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var studentFilePerforma = function (id) {
    id = id;
    window.open("studentFilePerforma.html?id=" + id);
}
var GetStudentDetailsById = function (id) {
    
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "StudentAdmissionMaster/GetStudentDetailsById",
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
                
				alert("wait for this page!!");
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
var DeleteStudentMaster = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = {
                            id: id,
                            userId: JSON.parse(localStorage.getItem('userDetails')).userId
                        };
                        $.ajax({
                            url: baseURL + "StudentAdmissionMaster/DeleteStudentMaster",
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
                                    getAllStudentList();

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


var UpdateStudentInfoById = function () {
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
        securl = "StudentMaster/UpdateStudntMaster"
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
var UpdatetudentInfoById = function (id) {
    id = id;
    window.open("updatePersonalDetails.html?id=" + id);
}
var GetStudentInfoById = function (id) {
    id = id;
   window.open("hamdard.html?id=" + id);
}
var ViewStudentIDById = function (id) {
    id = id;
    window.open("idcard.html?stid=" + btoa(id));
}
var ViewStudentLibraryById = function (id) {
    id = id;
    window.open("libraryCard.html?stid=" + btoa(id));
}
var gender;
var category;
var religion;
var placeBirth;
var placeEducation;
var educationMedium;
var sport;
var fatherEducation;
var fatherEmployement;
var motherEducation;
var motherEmployement;
var showpersonalDetailJamia = function (id) {
    var searchObj = {
        id: id
    }
    $.ajax({
        url: baseURL + "StudentAdmissionMaster/getStudentDetailsByIdJamia",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {

            if (response.status == 1) {
                console.log(response.responseValue.studentExaminationInfo.length)
                if (response.responseValue.studentExaminationInfo.length == 0) {
                    $('#Spnexamination').text('No');
                }
                $.each(response.responseValue.studentPersonalInfo, function (i) {
                    gender = this.gender;
                    category = this.category;
                    religion = this.religion;
                    placeBirth = this.birthArea
                    placeEducation = this.educationArea
                    educationMedium = this.medium
                    sport = this.sport
                    fatherEducation = this.fatherQualification
                    fatherEmployement = this.fatherEmploment
                    motherEducation = this.motherQualification
                    motherEmployement = this.motherEmploment
                    //Gender// 
                    if (gender == 'MALE') {
                        $('#male').prop("checked", true);
                        //document.getElementById('male').checked = true;
                    }
                    if (gender == 'FEMALE') {
                        $('#female').prop("checked", true);
                    }
                    //Category// 
                    if (category == 'General') {
                        $('#general').prop("checked", true);
                    }
                    if (category == 'SC') {
                        $('#sc').prop("checked", true);
                    }
                    if (category == 'ST') {
                        $('#st').prop("checked", true);
                    }
                    if (category == 'OBC') {
                        $('#obc').prop("checked", true);
                    }
                    if (category == 'Other') {
                        $('#orther').prop("checked", true);
                    }
                    //Religion// 
                    if (religion == 'Islam') {
                        $('#muslim').prop("checked", true);
                    }
                    if (religion == 'Hinduism') {
                        $('#hindu').prop("checked", true);
                    }
                    if (religion == 'Christianity') {
                        $('#christian').prop("checked", true);
                    }
                    if (religion == 'Sikhism') {
                        $('#sikh').prop("checked", true);
                    }
                    if (religion == 'Jainism') {
                        $('#others').prop("checked", true);
                    }
                    //Birth Place// 
                    if (placeBirth == 'Rural') {
                        $('#rural').prop("checked", true);
                    }
                    if (placeBirth == 'Urban') {
                        $('#urban').prop("checked", true);
                    }
                    //Education Place// 
                    if (placeEducation == 'Rural') {
                        $('#educationrural').prop("checked", true);
                    }
                    if (placeEducation == 'Urban') {
                        $('#educationurban').prop("checked", true);
                    }
                    //Education Medium// 
                    if (educationMedium == 'English') {
                        $('#english').prop("checked", true);
                    }
                    if (educationMedium == 'Hindi') {
                        $('#hindi').prop("checked", true);
                    }
                    if (educationMedium == 'Urdu') {
                        $('#urdu').prop("checked", true);
                    }
                    if (educationMedium == 'Orther') {
                        $('#orther').prop("checked", true);
                    }
                    //Sport// 
                    if (sport == 'University') {
                        $('#university').prop("checked", true);
                    }
                    if (sport == 'District') {
                        $('#district').prop("checked", true);
                    }
                    if (sport == 'State') {
                        $('#state').prop("checked", true);
                    }
                    if (sport == 'National') {
                        $('#national').prop("checked", true);
                    }
                    if (sport == 'InterNational') {
                        $('#interNational').prop("checked", true);
                    }
                    //Father Education// 
                    if (fatherEducation == 'Illiterate') {
                        $('#fatilliterate').prop("checked", true);
                    }
                    if (fatherEducation == 'High School') {
                        $('#fathighSchool').prop("checked", true);
                    }
                    if (fatherEducation == 'Intermediate') {
                        $('#fatintermediate').prop("checked", true);
                    }
                    if (fatherEducation == 'Graduate') {
                        $('#fatgraduate').prop("checked", true);
                    }
                    if (fatherEducation == 'Post Graduate') {
                        $('#fatpostGraduate').prop("checked", true);
                    }
                    //Father Employement//
                    if (fatherEmployement == 'Govt. Service') {
                        $('#fatGovtService').prop("checked", true);
                    }
                    if (fatherEmployement == 'Pvt.Service') {
                        $('#fatPvtService').prop("checked", true);
                    }
                    if (fatherEmployement == 'Bussiness') {
                        $('#fatBussiness').prop("checked", true);
                    }
                    if (fatherEmployement == 'Agriculture') {
                        $('#fatAgriculture').prop("checked", true);
                    }
                    if (fatherEmployement == 'Teaching') {
                        $('#fatTeaching').prop("checked", true);
                    }
                    if (fatherEmployement == 'Orther') {
                        $('#fatOrther').prop("checked", true);
                    }
                    //Father Education// 
                    if (motherEducation == 'Illiterate') {
                        $('#motherilliterate').prop("checked", true);
                    }
                    if (motherEducation == 'High School') {
                        $('#motherhighSchool').prop("checked", true);
                    }
                    if (motherEducation == 'Intermediate') {
                        $('#motherintermediate').prop("checked", true);
                    }
                    if (motherEducation == 'Graduate') {
                        $('#mothergraduate').prop("checked", true);
                    }
                    if (motherEducation == 'Post Graduate') {
                        $('#motherpostGraduate').prop("checked", true);
                    }
                    //Father Employement//
                    if (motherEmployement == 'Govt. Service') {
                        $('#motherGovtService').prop("checked", true);
                    }
                    if (motherEmployement == 'Pvt.Service') {
                        $('#motherPvtService').prop("checked", true);
                    }
                    if (motherEmployement == 'Bussiness') {
                        $('#motherBussiness').prop("checked", true);
                    }
                    if (motherEmployement == 'Agriculture') {
                        $('#motherAgriculture').prop("checked", true);
                    }
                    if (motherEmployement == 'Teaching') {
                        $('#motherTeaching').prop("checked", true);
                    }
                    if (motherEmployement == 'Orther') {
                        $('#motherOrther').prop("checked", true);
                    }
                    /*    $('#viewfilePhoto').append('<img style="height:110px;border:1px solid;width:100px" alt="No Photo Available" src="' + this.photo + '"/>');*/
                    $('#viewfilePhoto').append('<img alt="No Photo Available" src="' + this.photo + '"/>');
                     $('#viewfileSign').append('<img style="height:100px;" src="' + this.signature + '"/>');
                    $('#courseName').text(this.course);
                    $('#enrollmentNo').text(this.enrollmentNo);
                    $('#fullName').text(this.firstName);
                    $('#dobFigure').text(this.dob);
                    $('#dobword').text(this.dob_in_words);
                    $('#nationality').text(this.nationality);
                    $('#fathersname').text(this.fatherName);
                    $('#motherName').text(this.motherName);
                    $('#permanentAddress').text(this.permanantAddress);
                    $('#addresspincode').text(this.pincode);
                    $('#addressmobile').text(this.mobileNo);
                    $('#email').text(this.emailId);
                    $('#debbared').text(this.debarred);
                    $('#arrested').text(this.arrested);
                    $('#motherIncome').text(this.motherIncome);
                    $('#fatherIncome').text(this.fatherIncome);
                    $('#emerName').text(this.emergencyName + '     ' + this.emergencyAddress);
                    $('#totalMember').text(this.totalMember);
                    $('#emerDistrict').text(this.emergencyDistrict);
                    $('#emerpincode').text(this.emergencyPinCode);
                    $('#emertelNo').text(this.emergencyNumber);
                    $('#domicile').text(this.domicile);
                });
                $.each(response.responseValue.studentExaminationInfo, function (i) {
                    $('#Spnexamination').text('Yes');
                    $('#examInstitution').text(this.institute);
                    $('#exemYear').text(this.year);
                    $('#exemRollNo').text(this.rollNo);
                    $('#exemMaxMarks').text(this.maxMarks);
                    $('#exemObtained').text(this.marksObtained);
                    $('#exemPercentage').text(this.percentage);
                });
                var row = $("#dtqualificationList thead tr").clone();
                $.each(response.responseValue.studentQualificationInfo, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.jamiaQualification', row).text(this.qualification);
                    $('.jamiaYear', row).text(this.year);
                    $('.jamiaRollNo', row).text(this.rollNo);
                    $('.jamiaResult', row).text(this.result);
                    $('.jamiaSignature', row).text(" ");
                    $("#dtqualificationList tbody").append(row);
                    row = $("#dtqualificationList thead tr:last").clone();
                });
            }
            else {

                alert("No Record Found!!");

            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

