var studentId = 0;
$(document).ready(function () {
	getStudentId();
    getCollegeList();
    SelectCollege();
    getCourseList();
    getSemesterList();
    getCountryList();
	getNationalityList();
	getCorrespondenceCountryList();
    getPermanentCountryList();
    getBatchList();
    getSessionList();
    getDocumentList();
    validatePercentage();
    getAttachmentInfo();
   // getEnrollmentNo();
    getCategoryList();   
    getProfessionalList();
});
function toggleTable(radio) {
    var table = document.getElementById("myExamination");
    if (radio.value === "show") {
        table.style.display = "table"; // Show the table
    } else {
        table.style.display = "none"; // Hide the table
    }
}
var addqualification = function () {
    var $myForm = $('#frmqualificationInfo');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var row = $("#dtqualification thead tr").clone();
        $('.td_jamiaQualification', row).text($('#txtjamiaqualification').val());
        $('.td_jamiaYear', row).text($('#txtjamiayear').val());
        $('.td_jamiaRollNo', row).text($('#txtjamiaRollNo').val());
        $('.td_jamiaResult', row).text($('#txtjamiaResult').val());
        $('.td_jamiaSignature', row).text($('#jamiafileSign').val());
        $('.td_action', row).html('<a href="javascript:"; id="btnDeleteEdu" onclick="deleteRow(this)"><img src="../images/dustbin.png" title="Delete"></a>');
        $("#dtqualification tbody").append(row);
        clearJamia();
    }
}
var clearJamia = function () {
    $('#txtjamiaqualification').val('');
    $('#txtjamiayear').val('');
    $('#txtjamiaRollNo').val('');
    $('#txtjamiaResult').val('');
    $('#jamiafileSign').val('');
}
//---START BATCH LIST----  //AB
var getBatchList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {

            var sessionMaster = splitString(data.responseValue.sessionMaster);
            $('#ddlBatch option').remove();
            $('#ddlBatch').append($('<option value="">Batch*</option>'));
            $.each(sessionMaster, function () {
                $('#ddlBatch').append($('<option value="' + this.id + '">' + this.session + '</option>'));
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
            id: this.id,//session id
            session: arr[0]
        });
    });

    console.log(sessionArr);
    return sessionArr;
}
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
            $('#ddlSession').append($('<option value="" disabled selected>Select</option>'));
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
var getStudentId = function () {
	var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "StudentAdmissionMaster/GetStudentId",
        method: "POST",
		 data: JSON.stringify(obj),
        headers: {	
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
				$('#stuId').html(data.responseValue.studentId[0].studentId);
           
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
            $('#ddlProfessional').append($('<option value="" disabled selected>Select</option>'));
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
            $('#ddlCategory').append($('<option value="" disabled selected>Select</option>'));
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
var lateralEntry="";
var hosteller="";
var saveAttachmentFinally = function () {
    if ($('#ddlGender').val() == "") {
        alert("Please Provide Gender Detail!!");
        return false;
    }
    if ($('#fatherName').val() == "") {
        alert("Please Provide Father Name Detail!!");
        return false;
    }
    if ($('#mobileNo').val() == "") {
        alert("Please Provide Mobile No Detail!!");
        return false;
    }
    var $myForm = $('#frmStudentMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var securl = '';
        var arrEducationInfo = []; var arrMCIInfo = [];
        var arrQualification = []; var arrExamination = [];

        $("#dtqualification tbody tr").each(function () {
            arrQualification.push({
                qualification: $(this).find('.td_jamiaQualification').text(),
                year: $(this).find('.td_jamiaYear').text(),
                rollNo: $(this).find('.td_jamiaRollNo').text(),
                result: $(this).find('.td_jamiaResult').text(),
                  signature: $(this).find('.td_jamiaSignature').text()
            });
        });
        if ($('#examInstitution').val() != '' || $('#exemYear').val() != '' || $('#exemRollNo').val() != '' || $('#exemTelephone').val() != '' || $('#exemObtained').val() != '' || $('#exemPercentage').val() != '') {
            arrExamination.push({
                institute: $('#examInstitution').val(),
                year: $('#exemYear').val(),
                rollNo: $('#exemRollNo').val(),
                maxMarks: $('#exemTelephone').val(),
                marksObtained: $('#exemObtained').val(),
                percentage: $('#exemPercentage').val()

            });
        }
     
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
        //AB
        var arrPreviousEducationInfo = []; var arrmbbsEducationInfo = [];
        $("#dtPreviousEducationInfoList tbody tr").each(function () {
            arrPreviousEducationInfo.push({
                examination: $(this).find('.td_examinationpre').text() || null,
                institutionName: $(this).find('.td_institutionpre').text() || null,
                subject: $(this).find('.td_subjectpre').text() || null,
                maximumMarks: $(this).find('.td_maxMarkspre').text() || null,
                obtainedMarks: $(this).find('.td_ObtMarkspre').text() || null,
                percentage: $(this).find('.td_totPerpre').text() || null,
                admissionYear: $(this).find('.td_admissionyearpre').text() || null,
                passingYear: $(this).find('.td_passingYearpre').text() || null
            });
        });
        var insName = $('#mbbinstitutionname').val();
        var affiUniversity = $('#affialitingUniversity').val();
        var joiningDate = $('#jngDate').val();
        var passingDate = $('#psgDate').val()
        $("#dtmbbsEducationInfoList tbody tr").each(function () {
            arrmbbsEducationInfo.push({
                institutionName: insName,
                affiliatingUniversity: affiUniversity,
                joiningDate: joiningDate,
                passingDate: passingDate,
                examination: $(this).find('.mbbs_examination').text(),
                maxMarks: $(this).find('.mbbs_maxMarks').text(),
                obtMarks: $(this).find('.mbbs_ObtMarks').text(),
                percentage: $(this).find('.mbbs_totPer').text(),
                passingYear: $(this).find('.mbbs_year').text(),
            });
        });
         //AB
        $("#dtMCIList tbody tr").each(function () {
            arrMCIInfo.push({
                institution: $(this).find('.td_ins').text(),
                from: $(this).find('.td_from').text(),
                to: $(this).find('.td_to').text(),
                mci: $(this).find('.td_mci').text()                
            });
        });

		if (arrEducationInfo.length=='0'){
		   var arrEducationInfo=null;
		}
		if (arrMCIInfo.length == '0') {
		    var arrMCIInfo = null;
		}

        var arrRelationInfo = []; var timeStamp = new Date().getTime(); var imageFile = new FormData();
        var PhotoFile = new FormData();
        var signFile = new FormData();
        var photo = null;
        var sign = null;
        if ($('#localguardian').is(":checked")) {
            localguardian = 1;
        }
        else {
            localguardian = 0;
        }
        $("#dtRelationInfoList tbody tr").each(function () {
            if ($(this).find('.gaurPhoto').val() != "") {
                photo = timeStamp + '_' + $(this).find('.gaurPhoto').val().split('\\').pop();
                var files = $(this).find('.gaurPhoto').get(0).files;
                PhotoFile.append(files[0].name, files[0]);

				$.ajax({
                        url: "../FileUploadHandler.ashx?timestamp=" + timeStamp,
                        data: PhotoFile,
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
            if ($(this).find('.gaurSign').val() != "") {
                sign = timeStamp + '_' + $(this).find('.gaurSign').val().split('\\').pop();
                var files1 = $(this).find('.gaurSign').get(0).files;
                signFile.append(files1[0].name, files1[0]);

				 $.ajax({
                     url: "../FileUploadHandler.ashx?timestamp=" + timeStamp,
                     data: signFile,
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
            arrRelationInfo.push({
                relation: $(this).find('.td_relation').text(),
                guardianName: $(this).find('.td_name').text(),                
                contactNumber: $(this).find('.td_mobile').text(),
				occupation: $(this).find('.td_occupation').text(),
                email: $(this).find('.td_email').text(),
                income: $(this).find('.td_income').text(),        //AB(06-01-2024)
                isLocalguardian: $(this).find('.td_localguardian').text(),   //AB(16-01-2024)
                photo: photo,
                sign: sign,
                experienceYear:$(this).find('.td_yearOfExperience').text()
            });
        });
		if (arrRelationInfo.length=='0'){
		   var arrRelationInfo=null;
		}
		
        // ADD MULTIPLE DOCUMENTS //
        var isExists = 0;
       
        var arrAttachmentInfo = []; var arrInternship=[];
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
        $("#dtMCIList tbody tr").each(function () {
                arrInternship.push({
                    insritute: $(this).find('.td_ins').text(),
                    startDate: $(this).find('.td_from').text(),
                    endDate : $(this).find('.td_to').text(),
                    isMCIApproved: $(this).find('.td_mci').text()
                });
          
        });

        if (arrAttachmentInfo.length=='0'){
		   var arrAttachmentInfo=null;
        }
        if (arrInternship.length=='0'){
            var arrInternship=null;
        }
        var document = null;
        if ($('#filePhoto').val() != "") {
            document = timeStamp + '_' + $('#filePhoto').prop('files')[0].name.split('\\').pop();
        }

        var signature = null;
        if ($('#fileSign').val() != "") {
            signature = timeStamp + '_' + $('#fileSign').prop('files')[0].name.split('\\').pop();
        }
        //AB (17-01-2024)
        if ($('#islateralErtry').is(":checked")) {
            lateralEntry = 1;
            if ($('#ddlSession option:selected').val() == $('#ddlBatch option:selected').val()) {
                alert("Please select correct batch and session");
                return;
            }
        }
        else {
            lateralEntry = 0;
        }
        if ($('#isHostel').is(":checked")) {
            hosteller = 1;
        }
        else {
            hosteller = 0;
        }
        if ($('#btnSave').html() == 'Save') {
            securl = "StudentAdmissionMaster/InsertStudentMaster"           
           
            var objData = {
                    medicalCondition: $('#medicalCondition').val(),
                    dietaryRestrictions: $('#dietaryRestrictions').val(),
                    socioEconomicBackground: $('#socioEconomicBackground').val(),
                    sessionId: $('#ddlSession option:selected').val(),                   
                    collegeId: $('#ddlCollege option:selected').val(),
                    courseId: $('#ddlCourse option:selected').val(),
                    semesterId: $('#ddlSemester option:selected').val(),
                    punchingId: $('#punchId').val(),
                    religion: $('#ddlReligion option:selected').val(),
                    categoryId: $('#ddlCategory option:selected').val(),
                    firstName: $('#fname').val(),
					middleName: $('#mname').val(),
					lastName: $('#lname').val(),
					fatherName: $('#fatherName').val(),
					motherName: $('#motherName').val(),
                    gender: $('#ddlGender option:selected').val(),                   
                    dob: $('#dob').val(),
					nationality: $('#nationality option:selected').val(),
					adharNo: $('#adharNumber').val(),
                    mobileNo: $('#mobileNo').val(),
					alternateMobile: $('#alterMobileNo').val(),
                    emailId: $('#email').val(),
                    birthCountry: '101',
                    birthState: $('#birthState option:selected').val(),
                    birthCity: $('#birthCity').val(), 
					domicile: $('#domicile').val(),
					preferredLanguage: $('#preLanguage').val(),
					country: $('#coresCountry option:selected').val(),
					state: $('#coresState option:selected').val(),
					city: $('#coresCity option:selected').val(),
					currentPostal: $('#zipCode').val(),
                    currentAddress: $('#coresAddress').val(),
					permanentCountry: $('#permaCountry option:selected').val(),
					permanentState: $('#permaState option:selected').val(),
					permanentCity: $('#permaCity option:selected').val(),
                    permanantAddress: $('#permaAddress').val(),    
					permanentPostal: $('#permazipCode').val(),
					bloodGroup: $('#bloodGroup option:selected').val(),
					eyeColor: $('#eyeColor').val(),
					identityMark: $('#identityMark').val(),
					medicalCouncil: $('#council').val(),
					prize: $('#prize').val(),
					registrationNo: $('#prn').val(),
					neetRollNo: $('#neetRollNo').val(),
					neetCategory: $('#neetCategory').val(),
					neetMark: $('#neetMarks').val(),
					neetRank: $('#neetRanking').val(),
					neetResult: $('#neetResult').val(),
					presentEmployment: $('#presentEmp').val(),
					isMedicated: $('#medication').val(),
					lifeThreatening: $('#lifeThreatening').val(),
                    isAlcoholic: $('#alcohol').val(),
                    maritalStatus: $('#ddlMaritalStatus option:selected').val(),
                    area: $('#ddlarea option:selected').val(),
                    batchId: $('#ddlBatch option:selected').val(),
                    spouseName: $('#spouseName').val(),
                    hobbies: $('#hobbies').val(),
                    talents: $('#talents').val(),
                    neetStateRank: $('#neetstateRanking').val(),
                    neetPercentage: $('#neetPercentage').val(),
                    isHosteller: hosteller,
                    isLateralEntry: lateralEntry,
                    internshipDetails:JSON.stringify(arrInternship),
                    photo: document,
                    signature: signature,
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                    studentEducationInfo:JSON.stringify(arrEducationInfo),
                    studentAttachmentInfo: JSON.stringify(arrAttachmentInfo),
                    studentPreviousEducationInfo: JSON.stringify(arrPreviousEducationInfo), //ab
                    mbbsEducationInfo: JSON.stringify(arrmbbsEducationInfo), //ab
                    addmissionDate: $('#admissionDate').val(),//ab
                    sessionStartDate: $('#sessStartDate').val(),//ab
                    studentGuardianInfo: JSON.stringify(arrRelationInfo),
                    qualificationDetail: JSON.stringify(arrQualification),
                    examinationDetail: JSON.stringify(arrExamination),
                    birthArea: $('#ddAreaBirth option:selected').val(),
                    educationArea: $('#ddlEducationArea option:selected').val(),
                    medium: $('#ddlEducationMedium option:selected').val(),
                    sport: $('#ddlsport option:selected').val(),
                    fatherQualification: $('#ddFtaherEduQualification option:selected').val(),
                    fatherEmploment: $('#ddlFatherEmployement option:selected').val(),
                    motherQualification: $('#ddMotherEduQualification option:selected').val(),
                    motherEmploment: $('#ddlMotherEmploment option:selected').val(),
                    motherIncome : $('#motherIncome').val(),
                    fatherIncome  : $('#fatherIncome').val(),
                    totalMember: $('#familyMembers').val(),
                    emergencyName: $('#emergName').val(),
                    emergencyAddress: $('#emerAddress').val(),
                    emergencyDistrict: $('#emerDistrict').val(),
                    emergencyPinCode: $('#emerzipCode').val(),
                    emergencyNumber: $('#emermobileNumber').val(),
                    debarred: $('#txtbedabrt').val(),
                    arrested: $('#txtArrested').val()
            }
           
        }
    }
    console.log(objData);
    //die();
    $.ajax({
        url: baseURL + securl,
        method: "POST",
        data: JSON.stringify(objData),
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
		 console.log(response);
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
                    console.log(files);
                    var imageFile = new FormData();                    
                    imageFile.append(files[0].name, files[0]);
                    console.log(imageFile);
                   /* die();*/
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
                Window.location.reload();
                resetStudent();
                clearEducationInfo();
              //  getEnrollmentNo();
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
//var getEnrollmentNo = function () {
//    var obj = {
//        userId: JSON.parse(localStorage.getItem('userDetails')).userId
//    }
//    $.ajax({
//        url: baseURL + "StudentMaster/GetStudentEnrollmentNo",
//        method: "POST",
//        contentType: "application/json; charset=utf-8",
//        data: JSON.stringify(obj),
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//        },
//        statusCode: {
//            401: function (response) {
//                window.location.href = "../index.html";
//            }
//        }, complete: function () {
//        },
//        success: function (response) {
//            if (response.status == 1) {
//                var val = response.responseValue.studentMaster[0];
//                $('#txtEnrollNo').val(val.enrollmentNo);
//            }
//            else {
//                alert(response.responseValue);
//            }
//        }, error: function (error) {
//            alert(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });
//}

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
var addMCIInfo = function () {
    var $myForm = $('#frmMCIInfo');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var row = $("#dtMCIList thead tr").clone();
        $('.td_ins', row).text($('#institution').val());
        $('.td_from', row).text($('#from').val());
        $('.td_to', row).text($('#to').val());
        $('.td_mci', row).text($('#recognised').val());
        $('.td_action', row).html('<a href="javascript:"; id="btnDeleteEdu" onclick="deleteRow(this)"><img src="../images/dustbin.png" title="Delete"></a>');
        $("#dtMCIList tbody").append(row);
        clearMCIInfo();
    }
}
var addRelationInfo = function () {
    var $myForm = $('#frmRelationInfo');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
	//var fp = $("#relationphoto");
    //var items = fp[0].files;
	//var fileName = items[0].name;
	//var fp1 = $("#relationSign");
    //var items1 = fp1[0].files;
	//var fileName1 = items1[0].name;
	//alert(fileName);
        var isLocal = "";
        if ($('#localguardian').is(":checked")) {
            localguardian = 1;
            isLocal = "Yes";
        }
        else {
            localguardian = 0;
            isLocal = "No";
        }
        var row = $("#dtRelationInfoList thead tr").clone();
        $('.td_relation', row).text($('#relation').val());
        $('.td_name', row).text($('#relationName').val());
        $('.td_occupation', row).text($('#relationOccupation').val());
        $('.td_yearOfExperience', row).text($('#yearOfExperience').val());
        $('.td_mobile', row).text($('#relationMobile').val());
        $('.td_email', row).text($('#relationEmail').val());
        $('.td_income', row).text($('#income').val());  //AB(15-01-2024)
        $('.td_localguardian', row).text(localguardian);
        $('.td_isLocal', row).text(isLocal);
        $('.td_photo', row).html('<input type="file" style="padding: 10px 0px;" class="col-md-12 gaurPhoto" id="relationphoto" placeholder="Photo" />'); 
		$('.td_sign', row).html('<input type="file" style="padding: 10px 0px;" class="col-md-12 gaurSign" id="relationSign" placeholder="Sign" />'); 
        $('.td_relAction', row).html('<a href="javascript:"; id="btnDeleteRel" onclick="deleteRelRow(this)"><img src="../images/dustbin.png" title="Delete"></a>');
        $("#dtRelationInfoList tbody").append(row);
        clearRelationInfo();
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
var clearMCIInfo = function () {
    $('#institution').val('');
    $('#from').val('');
    $('#to').val('');
    $('#recognised').val('');    
}
var clearRelationInfo = function () {
    $('#relation').val('');
    $('#relationName').val('');
    $('#relationOccupation').val('');
    $('#yearOfExperience').val('');
    $('#relationMobile').val('');
    $('#relationEmail').val('');
    $('#relationphoto').val('');   
    $('#income').val('');
}
// DELETE ROW //
var deleteRow = function (e) {
    $(e).closest('tr').remove();
}
var deleteRelRow = function (e) {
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
            $('#ddlDocumentType').append($('<option value="" disabled selected>Select</option>'));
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

// BIND COLLEGE IN DROPDOWN LIST //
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
        success: function (data) {
            $('#ddlCollege option').remove();
            $('#ddlCollege').append($('<option value="" disabled selected>Select</option>'));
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
var courseType;
// BIND COURSE IN DROPDOWN LIST //
var getCourseList = function () {

	var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }

    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
		data : obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="" disabled selected>Select</option>'));
            $.each(data.responseValue.courseMaster, function () {
                //$('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                $('#ddlCourse').append($('<option value="' + this.id + '" coursetype="' + this.courseType + '">' + this.name + '</option>'));
                courseType = this.courseType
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
            $('#ddlSemester').append($('<option value="" disabled selected>Select</option>'));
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
// BIND NATIONALITY LIST IN DROPDOWN //
var getNationalityList = function () {
    $.ajax({
        url: baseURL + "CountryStateCity/GetAllCountry",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {		
            $('#nationality option').remove();
            $('#nationality').append($('<option value="" disabled selected>Select</option>'));
            $.each(data.responseValue.countries, function () {
                $('#nationality').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });           
        }, complete: function () {
            getStateList();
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
            $('#birthCountry option').remove();
            $.each(data.responseValue.countries, function () {
                $('#birthCountry').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            $('#birthCountry').val(101);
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
        id: 101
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
            $('#birthState option').remove();
            $('#birthState').append($('<option value="" disabled selected>Select</option>'));
            $.each(data.responseValue.states, function () {
                $('#birthState').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            if (sId) {
                $('#birthState').val(sId);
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
        id: $('#birthState option:selected').val()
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
            $('#birthCity option').remove();
            $('#birthCity').append($('<option value="" disabled>Select</option>'));
            $.each(data.responseValue.cities, function () {
                $('#birthCity').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            if (cId) {
                $('#birthCity').val(cId);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND CORRESPONDENCE COUNTRY LIST IN DROPDOWN //
var getCorrespondenceCountryList = function () {
    $.ajax({
        url: baseURL + "CountryStateCity/GetAllCountry",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {		
            $('#coresCountry option').remove();
            $.each(data.responseValue.countries, function () {		
                $('#coresCountry').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            $('#coresCountry').val(101);
        }, complete: function () {
            getCorrespondenceStateList();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND STATE ON CLICK COUNTRY //
var getCorrespondenceStateList = function (sId) {
    var obj = {
        id: $('#coresCountry option:selected').val()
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
            $('#coresState option').remove();
            $('#coresState').append($('<option value="">Select</option>'));
            $.each(data.responseValue.states, function () {
                $('#coresState').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            if (sId) {				
                $('#coresState').val(sId);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND CITIES ON CLICK STATES //
var getCorrespondenceCityList = function (cId) {
    var obj = {
        id: $('#coresState option:selected').val()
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
            $('#coresCity option').remove();
            $('#coresCity').append($('<option value="">Select</option>'));
            $.each(data.responseValue.cities, function () {
                $('#coresCity').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            if (cId) {
                $('#coresCity').val(cId);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND PERMANENT COUNTRY LIST IN DROPDOWN //
var getPermanentCountryList = function () {
    $.ajax({
        url: baseURL + "CountryStateCity/GetAllCountry",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {		
            $('#permaCountry option').remove();
            $.each(data.responseValue.countries, function () {		
                $('#permaCountry').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            $('#permaCountry').val(101);
        }, complete: function () {
            getPermanentStateList();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND STATE ON CLICK COUNTRY //
var getPermanentStateList = function (sId) {
    var obj = {
        id: $('#permaCountry option:selected').val()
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
            $('#permaState option').remove();
            $('#permaState').append($('<option value="">Select</option>'));
            $.each(data.responseValue.states, function () {
                $('#permaState').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            if (sId) {				
                $('#permaState').val(sId);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND CITIES ON CLICK STATES //
var getPermanentCityList = function (cId) {
    var obj = {
        id: $('#permaState option:selected').val()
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
            $('#permaCity option').remove();
            $('#permaCity').append($('<option value="" >Select</option>'));
            $.each(data.responseValue.cities, function () {
                $('#permaCity').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            if (cId) {
                $('#permaCity').val(cId);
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
    $("#dtMCIList tbody tr").remove();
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
            $('#ddlSemester').append($('<option value="" disabled selected>Select</option>'));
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
// ADD STUDENT PREVIOUS EDUCATIONAL INFO IN TABLE //
var addPreviousEducationInfo = function () {
    var $myForm = $('#frmPreviousEducationInfo');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var row = $("#dtPreviousEducationInfoList thead tr").clone();
        $('.td_examinationpre', row).text($('#txtexamination').val());
        $('.td_institutionpre', row).text($('#txtinstitutionPre').val());
        $('.td_subjectpre', row).text($('#txtsubjectsPre').val());
        $('.td_maxMarkspre', row).text($('#txtMaxMarksPre').val());
        $('.td_ObtMarkspre', row).text($('#txtObtainedMarksPre').val());
        $('.td_totPerpre', row).text($('#txtTotPerPre').val());
        $('.td_admissionyearpre', row).text($('#txtadmissionPre').val());
        $('.td_passingYearpre', row).text($('#txtpassingPre').val());
        $('.td_action', row).html('<a href="javascript:"; id="btnDeleteEdu" onclick="deleteRow(this)"><img src="../images/dustbin.png" title="Delete"></a>');
        $("#dtPreviousEducationInfoList tbody").append(row);
        clearpreviousInfo();
    }
}
var clearpreviousInfo = function () {
    $('#txtexamination').val('');
    $('#txtinstitutionPre').val('');
    $('#txtsubjectsPre').val('');
    $('#txtMaxMarksPre').val('');
    $('#txtObtainedMarksPre').val('');
    $('#txtTotPerPre').val('');
    $('#txtadmissionPre').val('');
    $('#txtpassingPre').val('');
}
// ADD STUDENT MBBS EDUCATIONAL INFO IN TABLE //
var addMBBSEducationInfo = function () {
    var $myForm = $('#frmMBBSEducationInfo');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var row = $("#dtmbbsEducationInfoList thead tr").clone();
        $('.mbbs_examination', row).text($('#mbbsexamination').val());
        $('.mbbs_maxMarks', row).text($('#mbbMaxMarks').val());
        $('.mbbs_ObtMarks', row).text($('#mbbObtainedMarks').val());
        $('.mbbs_totPer', row).text($('#mbbsTotPer').val());
        $('.mbbs_year', row).text($('#mbbsyearofpassing').val());
        $('.td_action', row).html('<a href="javascript:"; id="btnDeleteEdu" onclick="deleteRow(this)"><img src="../images/dustbin.png" title="Delete"></a>');
        $("#dtmbbsEducationInfoList tbody").append(row);
        clearmbbsInfo();
    }
}

var clearmbbsInfo = function () {
    $('#mbbsexamination').val('');
    $('#mbbMaxMarks').val('');
    $('#mbbObtainedMarks').val('');
    $('#mbbsTotPer').val('');
    $('#mbbsyearofpassing').val('');
    $('#mbbinstitutionname').val('');
    $('#affialitingUniversity').val(''); 
    $('#jngDate').val('');
    $('#psgDate').val('');
}
//Hide and Show Table
var getcourseType = function () {
    var courseType = $('#ddlCourse option:selected').attr("coursetype")
    if (courseType == 2) {
    
        $('.divinstitution').show();
        $('.divadmission').show();
        $('.divpassing').show();
        $('.td_institutionpre').show();
        $('.td_admissionyearpre').show();
        $('.td_passingYearpre').show();
        $('.pg').show();
        $('.ug').hide();
    }
    else {
        $('.divinstitution').hide();
        $('.divadmission').hide();
        $('.divpassing').hide();
        $('.td_institutionpre').hide();
        $('.td_admissionyearpre').hide();
        $('.td_passingYearpre').hide();
        $('.pg').hide();
        $('.ug').show();
    }

}