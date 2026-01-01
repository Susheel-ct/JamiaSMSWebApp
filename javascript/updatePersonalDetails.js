var studentId = 0;
$(document).ready(function () {  
    getBatchList(); //AB
    GetPreStudentEducationInfoById();//AB
    GetMBBSStudentEducationInfoById();//AB
    getSessionList();
	getCategoryList(); 
    validatePercentage();
    getCollegeList();  
    getCourseList();
    getCountryList();
	getStateList();
	getNationalityList();
	getCorrespondenceCountryList();
	getPermanentCountryList(); 
	GetStudentEducationInfoById();
	GetStudentGuardianInfoById();
	getAttachmentInfo();
	GetStudentAttachmentInfoById();
	GetMCIInfoById();
    updateStudentPersonalDetails();
    GetExaminationById();
    GetQualificationById();
});
 var url_string = window.location.href; //window.location.href
 var url = new URL(url_string);
var rowId = url.searchParams.get("id");
var GetQualificationById = function () {
    $("#dtqualificationList tbody tr").remove();
    var obj = {
        id: rowId
    }
    $.ajax({
        url: baseURL + "StudentAdmissionMaster/getStudentQualificationByIdJamia",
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
                var row = $("#dtqualificationList thead tr").clone();
                $.each(response.responseValue.studentPersonalInfo, function (i) {
                    $('.jamiaQualification', row).text(this.qualification);
                    $('.jamiaYear', row).text(this.year);
                    $('.jamiaRollNo', row).text(this.rollNo);
                    $('.jamiaResult', row).text(this.result);
                    $('.jamiaSignature', row).text(" ");
                    $('.jamiaAction', row).html('<a href="javascript:"; onclick="DeleteStudentQualifictionInfo(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtqualificationList tbody").append(row);
                    row = $("#dtqualificationList thead tr:last").clone();
                });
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
var DeleteStudentQualifictionInfo = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = { id: id };
                        $.ajax({
                            url: baseURL + "StudentAdmissionMaster/deleteStudentQualification",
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
                                    GetQualificationById(studentId);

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
var addqualification = function () {
    var row = $("#dtqualification thead tr").clone();
    $('.td_jamiaQualification', row).text($('#txtjamiaqualification').val());
    $('.td_jamiaYear', row).text($('#txtjamiayear').val());
    $('.td_jamiaRollNo', row).text($('#txtjamiaRollNo').val());
    $('.td_jamiaResult', row).text($('#txtjamiaResult').val());
    $('.td_jamiaSignature', row).text($('#jamiafileSign').val());
    $('.td_jamiaAction', row).html('<a href="javascript:"; id="btnDeleteEdu" onclick="deleteRow(this)"><img src="../images/dustbin.png" title="Delete"></a>');
    $("#dtqualification tbody").append(row);
}
var GetExaminationById = function (id) {
    var searchObj = {
        id: rowId
    }
    $.ajax({
        url: baseURL + "StudentAdmissionMaster/getStudentExaminationByIdJamia",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#myExamination').show();
                $('#option1').prop("checked", true);
                $.each(response.responseValue.studentPersonalInfo, function (i) {
                    $('#examInstitution').val(this.institute);
                    $('#exemYear').val(this.year);
                    $('#exemRollNo').val(this.rollNo);
                    $('#exemMaxMarks').val(this.maxMarks);
                    $('#exemObtained').val(this.marksObtained);
                    $('#exemPercentage').val(this.percentage);
                });
            }
            else {
                $('#option2').prop("checked", true);
                $('#myExamination').hide();
                //alert("No Record Found!!");

            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
function toggleTable(radio) {
    var table = document.getElementById("myExamination");
    if (radio.value === "show") {
        table.style.display = "table"; // Show the table
    } else {
        table.style.display = "none"; // Hide the table
    }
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
           
            $('#session').append($('<option value="" disabled selected>Select</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#session').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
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
           
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND COURSE IN DROPDOWN LIST //
var courseType;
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
            $('#birthCountry').append($('<option value="" disabled selected>Select</option>'));
            $.each(data.responseValue.countries, function () {
                $('#birthCountry').append($('<option value="' + this.id + '">' + this.name + '</option>'));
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
// BIND STATE ON CLICK COUNTRY //
var getStateList = function () {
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
          
            $.each(data.responseValue.states, function () {
                $('#birthState').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            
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
            $('#birthCity').append($('<option value="" disabled selected>Select</option>'));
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
            $('#coresCountry').append($('<option value="" disabled selected>Select</option>'));
            $('#coresCountry').append($('<option value="" disabled selected>Select</option>'));
            $.each(data.responseValue.countries, function () {		
                $('#coresCountry').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
           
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
           
            $('#coresState').append($('<option value="">Select</option>'));
            $.each(data.responseValue.states, function () {
                $('#coresState').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        },  error: function (error) {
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
            $('#permaCountry').append($('<option value="" >--Select Country--</option>'));
            $.each(data.responseValue.countries, function () {		
                $('#permaCountry').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
           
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
          
            $('#permaState').append($('<option value="">--Select--</option>'));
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
          
            $('#permaCity').append($('<option value="">--Select City--</option>'));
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
    $('#ddlDocumentType').prop('selectedIndex', 0);
    $('#fuAttachment').val('');
    $('#divProfessional').hide();
    $('#divSemester').show();
}
// SAVE STUDENT ATTCHMENT INFO //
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
        success: function (data,headers) {
            $('#ddlSemester option').remove();
            $('#ddlSemester').append($('<option value="">--Please Select--</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
			
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var hosteller;
var lateralEntry;
var updateStudentPersonalDetails = function () {	 
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: rowId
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
        }, 
        success: function (response) {
            console.log(response);
            if (response.status == 1) {               
                $.each(response.responseValue.studentPersonalInfo, function (i) {
                    var marritalStatus = this.maritalStatus
                    console.log(marritalStatus)
                    if (marritalStatus == 'UnMarried') {
                        $('#spouseContainer').hide()

                    }
                    else if (marritalStatus == 'Married') {
                        $('#spouseContainer').show()
                    }
                  
                    $('#socioEconomicBackground').val(this.socioEconomicBackground);
                    $('#dietaryRestrictions').val(this.dietaryRestrictions);
                    $('#medicalCondition').val(this.medicalCondition);
                    $('#sessStartDate').val(this.sessionStartDate); //ab
                    $('#admissionDate').val(this.addmissionDate);  //ab
                    $('#permatehsil').val(this.permanentTehsil);  //ab
                    $('#ddlMaritalStatus option[value="' + this.maritalStatus + '"]').attr("selected", "selected");
                    $('#ddlBatch option[value="' + this.batchId + '"]').attr("selected", "selected");
                    $('#ddlarea option[value="' + this.area + '"]').attr("selected", "selected");
                    $('#spouseName').val(this.spouseName);
                    $('#hobbies').val(this.hobbies);
                    $('#talents').val(this.talents);
                    $('#neetstateRanking').val(this.neetStateRank);
                    $('#neetPercentage').val(this.neetPercentage);
                    hosteller=this.isHosteller;
                    lateralEntry = this.isLateralEntry;
                    console.log(hosteller)
                    if (lateralEntry==true) {
                        $('#islateralErtry').prop("checked", true);
                    }
                    else {
                        $('#islateralErtry').prop("checked", false);
                    }
                    if (hosteller == true) {
                        console.log(hosteller+'1')
                        $('#isHostel').prop("checked", true);
                    }
                    else {
                        $('#isHostel').prop("checked", false);
                    }
                     //AB(15-01-2024)
                    $('#fname').val(this.firstName);
					$('#mname').val(this.middleName);
					$('#lname').val(this.lastName);	
					$('#fatherName').val(this.fatherName);
					$('#motherName').val(this.motherName);	
					$('#stuId').html(this.studentId);
					$('#dob').val(this.dob);
					$('#ddlGender option[value="'+this.genderId+'"]').attr("selected", "selected");		
					$('#domicile').val(this.domicile); 
					$('#birthAddress').html(this.birthCity +' '+ this.birthStateName +' '+ this.birthCountryName);
                    $('#txtPunchingId').val(this.punchingId);
                    $('#abcId').val(this.abcId);
					$('#nationality option[value="'+this.nationalityId+'"]').attr("selected", "selected");	
					$('#preLanguage').val(this.preferredLanguage); 					
					$('#ddlReligion option[value="'+this.religion+'"]').attr("selected", "selected");
					$('#ddlCategory option[value="'+this.categoryId+'"]').attr("selected", "selected");
					$('#bloodGroup option[value="'+this.bloodGroup+'"]').attr("selected", "selected");
					$('#adharNumber').val(this.adharNo);
					$('#eyeColor').val(this.eyeColor);
					$('#identityMark').val(this.identityMark);
					$('#prize').val(this.prize);
					$('#council').val(this.medicalCouncil);
					$('#prn').val(this.registrationNo);
					$('#neetRollNo').val(this.neetRollNo);
					$('#neetCategory').val(this.neetCategory);
					$('#neetMarks').val(this.neetMark);
					$('#neetRanking').val(this.neetRank);
					$('#neetResult').val(this.neetResult);
					$('#presentEmp').val(this.presentEmployment);
					$('#medication').val(this.isMedicated);
					$('#lifeThreatening').val(this.lifeThreatening);
					$('#alcohol').val(this.isAlcoholic);
					$('#session option[value="'+this.sessionId+'"]').attr("selected", "selected");
					$('#ddlCollege option[value="' + response.responseValue.studentPersonalInfo[0].collegeId + '"]').attr("selected", "selected");
                    $('#ddlCourse option[value="' + response.responseValue.studentPersonalInfo[0].courseId + '"]').attr("selected", "selected");
                    getcourseType();
		            var courseObj = {
                    courseId: $('#ddlCourse option:selected').val()
                    }
                    $.ajax({
                        url: baseURL + "SemesterMaster/GetSemesterById",
                        method: "POST",
                        data: JSON.stringify(courseObj),
                        contentType: "application/json; charset=utf-8",
                        headers: {
                            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                        },
                        success: function (data, headers) {
                            //  alert();
                            $.each(data.responseValue.semesterMaster, function () {
                                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                            });
                            $('#ddlSemester option[value="' + response.responseValue.studentPersonalInfo[0].semesterId + '"]').attr("selected", "selected");

                        },
                    });
                    $('#ddlBatch option[value="' + response.responseValue.studentPersonalInfo[0].batchId + '"]').attr("selected", "selected");
					$('#mobileNo').val(this.mobileNo);
					$('#alterMobileNo').val(this.alternateMobile);
					$('#email').val(this.emailId);
					$('#coresAddress').val(this.currentAddress);
					$('#zipCode').val(this.currentPostal);
					$('#permaAddress').val(this.permanantAddress);
					$('#permazipCode').val(this.permanentPostal);
					$('#coresCountry option[value="'+this.crCountryId+'"]').attr("selected", "selected");
					$('#permaCountry option[value="'+this.permanentCountryId+'"]').attr("selected", "selected");
					$('#birthCountry option[value="'+this.birthCountry+'"]').attr("selected", "selected");
					$('#coresState option').remove();
					$('#coresState').append($('<option value="'+this.curStateId+'">'+this.curState+'</option>'));
					getCorrespondenceStateList();
					$('#coresCity').append($('<option value="'+this.curCityId+'">'+this.curCity+'</option>'));
					getCorrespondenceCityList();
					 $('#permaState option').remove();
					 $('#permaState').append($('<option value="'+this.permanentStateId+'">'+this.permanentState+'</option>'));
					getPermanentStateList();
					$('#permaCity').append($('<option value="'+this.permanentCityId+'">'+this.permanentCity+'</option>'));
					getPermanentCityList();
					$('#birthState option').remove();
					 $('#birthState').append($('<option value="'+this.birthState+'">'+this.birthStateName+'</option>'));
					getStateList();					
					$('#birthCity').val(this.birthCity);
					$('#viewfilePhoto').append('<img style="height:100px;" src="'+this.photo+'"/>');
                    $('#viewfileSign').append('<img style="height:100px;" src="' + this.signature + '"/>');
                    //$('#motherIncome').val(this.fatherIncome);
                    //$('#fatherIncome').val(this.motherIncome);
                    $('#motherIncome').val(this.motherIncome);
                    $('#fatherIncome').val(this.fatherIncome);
                    $('#familyMembers').val(this.totalMember);
                    $('#emergName').val(this.emergencyName);
                    $('#emerAddress').val(this.emergencyAddress);
                    $('#emerDistrict').val(this.emergencyDistrict);
                    $('#emerzipCode').val(this.emergencyPinCode);
                    $('#emermobileNumber').val(this.emergencyNumber);
                    $('#txtbedabrt').val(this.debarred);
                    $('#txtArrested').val(this.arrested);
                    $('#ddAreaBirth option[value="' + this.birthArea + '"]').attr("selected", "selected");
                    $('#ddlEducationArea option[value="' + this.educationArea + '"]').attr("selected", "selected");
                    $('#ddlEducationMedium option[value="' + this.medium + '"]').attr("selected", "selected");
                    $('#ddlsport option[value="' + this.sport + '"]').attr("selected", "selected");
                    $('#ddFtaherEduQualification option[value="' + this.fatherQualification + '"]').attr("selected", "selected");
                    $('#ddlFatherEmployement option[value="' + this.fatherEmploment + '"]').attr("selected", "selected");
                    $('#ddMotherEduQualification option[value="' + this.motherQualification + '"]').attr("selected", "selected");
                    $('#ddlMotherEmploment option[value="' + this.motherEmploment + '"]').attr("selected", "selected");
					
					});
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
var localguardian
var saveAttachmentFinally = function () {
    var timeStamp = new Date().getTime();
    var url_string = window.location.href; //window.location.href
    var url = new URL(url_string);
    var rowId = url.searchParams.get("id");
    var $myForm = $('#frmStudentMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var securl = '';
        var arrEducationInfo = []; var imageFile = new FormData();
        var arrPreviousEducationInfo = []; var arrmbbsEducationInfo = [];
        var arrQualification = []; var arrExamination = [];
        $("#dtqualification tbody tr").each(function () {
            arrQualification.push({
                qualification: $(this).find('.td_jamiaQualification').text(),
                year: $(this).find('.td_jamiaYear').text(),
                rollNo: $(this).find('.td_jamiaRollNo').text(),
                result: $(this).find('.td_jamiaResult').text(),
                /*  signature: $(this).find('.td_jamiaSignature').text()*/
            });
        });

        arrExamination.push({
            institute: $('#examInstitution').val(),
            year: $('#exemYear').val(),
            rollNo: $('#exemRollNo').val(),
            maxMarks: $('#exemMaxMarks').val(),
            marksObtained: $('#exemObtained').val(),
            percentage: $('#exemPercentage').val()

        });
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
        var arrAttachmentInfo = []; var isExists = 0; var imageFile = new FormData();
        var imageFile3 = new FormData();
        $("#dtAttachmentList tbody tr").each(function () {
            if ($(this).find('.fuAttachment').val() != "") {
                isExists = 1;
                arrAttachmentInfo.push({
                    ducumentTypeId: $(this).find('.td_DocumentTypeId').text(),
                    Attachment: timeStamp + '_' + $(this).find('.fuAttachment').val().split('\\').pop()
                });
                var files = $(this).find('.fuAttachment').get(0).files;
                imageFile3.append(files[0].name, files[0]);

                $.ajax({
                    url: "../FileUploadHandler.ashx?timestamp=" + timeStamp,
                    data: imageFile3,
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
        });
        var arrStudentGuardianInfo = []; var arrInternship = [];
        var imageFile = new FormData();
        var imageFile1 = new FormData();
        var imageFile2 = new FormData();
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
                imageFile2.append(files[0].name, files[0]);

                $.ajax({
                    url: "../FileUploadHandler.ashx?timestamp=" + timeStamp,
                    data: imageFile2,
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
                imageFile1.append(files1[0].name, files1[0]);
                $.ajax({
                    url: "../FileUploadHandler.ashx?timestamp=" + timeStamp,
                    data: imageFile1,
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
            arrStudentGuardianInfo.push({
                relation: $(this).find('.td_relation').text(),
                guardianName: $(this).find('.td_name').text(),
                contactNumber: $(this).find('.td_mobile').text(),
                occupation: $(this).find('.td_occupation').text(),
                email: $(this).find('.td_email').text(),
                income: $(this).find('.td_income').text(),        //AB(16-01-2024)
                isLocalguardian: $(this).find('.td_localguardian').text(),   //AB(16-01-2024)
                photo: photo,
                sign: sign,
                experienceYear: $(this).find('.td_yearOfExperience').text()
            });
        });
        $("#dtMCIList tbody tr").each(function () {
            arrInternship.push({
                institute: $(this).find('.td_ins').text(),
                startDate: $(this).find('.td_from').text(),
                endDate: $(this).find('.td_to').text(),
                isMCIApproved: $(this).find('.td_mci').text()
            });
        });
        if (arrStudentGuardianInfo.length > 0) {
            arrStudentGuardianInfo = JSON.stringify(arrStudentGuardianInfo);
        }
        else {
            arrStudentGuardianInfo = null;
        }
        if (arrAttachmentInfo.length > 0) {
            arrAttachmentInfo = JSON.stringify(arrAttachmentInfo);
        }
        else {
            arrAttachmentInfo = null;
        }
        if (arrEducationInfo.length > 0) {
            arrEducationInfo = JSON.stringify(arrEducationInfo);
        }
        else {
            arrEducationInfo = null;
        }
        if (arrInternship.length == '0') {
            var arrInternship = null;
        }
        timeStamp = new Date().getTime(); var imageFile = new FormData();
        var document = "";
        if ($('#filePhoto').val() != "") {
            document = timeStamp + '_' + $('#filePhoto').prop('files')[0].name.split('\\').pop();
        }
        var signature = "";
        if ($('#fileSign').val() != "") {
            signature = timeStamp + '_' + $('#fileSign').prop('files')[0].name.split('\\').pop();
        }
        //AB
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
        if ($('#islateralErtry').is(":checked")) {
            lateralEntry = 1;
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
        if ($('#btnSave').html() == 'Update') {
            securl = "StudentAdmissionMaster/UpdateStudentMaster"
            var objData = {
                 //AB(06-01-2025)
                medicalCondition: $('#medicalCondition').val(),
                dietaryRestrictions: $('#dietaryRestrictions').val(),
                socioEconomicBackground: $('#socioEconomicBackground').val(),
                  //AB(06-01-2025)
                addmissionDate: $('#admissionDate').val(),
                sessionStartDate: $('#sessStartDate').val(),
                permanentTehsil: $('#permatehsil').val(),
                //AB(15-01-2024)
                maritalStatus: $('#ddlMaritalStatus option:selected').val(),
                area: $('#ddlarea option:selected').val(),
                spouseName: $('#spouseName').val(),
                hobbies: $('#hobbies').val(),
                talents: $('#talents').val(),
                neetStateRank: $('#neetstateRanking').val(),
                neetPercentage: $('#neetPercentage').val(),
                isHosteller: hosteller,
                isLateralEntry: lateralEntry,
                //AB(15-01-2024)
                sessionId: $('#session option:selected').val() || null,
                collegeId: $('#ddlCollege option:selected').val() || null,
                courseId: $('#ddlCourse option:selected').val() || null,
                semesterId: $('#ddlSemester option:selected').val() || null,
                punchingId: $('#txtPunchingId').val(),
                abcId: $('#abcId').val(),
                religion: $('#ddlReligion option:selected').val(),
                categoryId: $('#ddlCategory option:selected').val(),
                firstName: $('#fname').val() || null,
                middleName: $('#mname').val(),
                lastName: $('#lname').val(),
                fatherName: $('#fatherName').val() || null,
                motherName: $('#motherName').val() || null,
                gender: $('#ddlGender option:selected').val() || null,
                dob: $('#dob').val() || null,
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
                permanentCountry: $('#permaCountry option:selected').val() || null,
                permanentState: $('#permaState option:selected').val() || null,
                permanentCity: $('#permaCity option:selected').val() || null,
                permanantAddress: $('#permaAddress').val() || null,
                permanentPostal: $('#permazipCode').val() || null,
                bloodGroup: $('#bloodGroup option:selected').val() || null,
                eyeColor: $('#eyeColor').val() || null,
                identityMark: $('#identityMark').val() || null,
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
                internshipDetails: JSON.stringify(arrInternship),
                photo: document || null,
                signature: signature || null,
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: rowId,
                studentGuardianInfo: arrStudentGuardianInfo,
                studentEducationInfo: arrEducationInfo,
                studentAttachmentInfo: arrAttachmentInfo,
                studentPreviousEducationInfo: JSON.stringify(arrPreviousEducationInfo), //ab
                mbbsEducationInfo: JSON.stringify(arrmbbsEducationInfo), //ab
                birthArea: $('#ddAreaBirth option:selected').val(),
                educationArea: $('#ddlEducationArea option:selected').val(),
                medium: $('#ddlEducationMedium option:selected').val(),
                sport: $('#ddlsport option:selected').val(),
                fatherQualification: $('#ddFtaherEduQualification option:selected').val(),
                fatherEmploment: $('#ddlFatherEmployement option:selected').val(),
                motherQualification: $('#ddMotherEduQualification option:selected').val(),
                motherEmploment: $('#ddlMotherEmploment option:selected').val(),
                fatherIncome: $('#motherIncome').val(),
                motherIncome: $('#fatherIncome').val(),
                totalMember: $('#familyMembers').val(),
                emergencyName: $('#emergName').val(),
                emergencyAddress: $('#emerAddress').val(),
                emergencyDistrict: $('#emerDistrict').val(),
                emergencyPinCode: $('#emerzipCode').val(),
                emergencyNumber: $('#emermobileNumber').val(),
                debarred: $('#txtbedabrt').val(),
                arrested: $('#txtArrested').val(),
                //--------------AB(01-06-2024)--------------//
                qualificationDetail: JSON.stringify(arrQualification),
                examinationDetail: JSON.stringify(arrExamination),
            }

        }
    }
    console.log(JSON.stringify(arrPreviousEducationInfo))
    console.log(JSON.stringify(arrmbbsEducationInfo))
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
                alert('Student Details Updated Successfully!!');
                resetStudent();
                window.close();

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
var GetPreStudentEducationInfoById = function () {
    $("#dtPreEducationInfoList tbody tr").remove();
    var obj = {
        id: rowId
    }
    $.ajax({
        url: baseURL + "StudentAdmissionMaster/getStudentPreEducationalInfoById",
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
                var row = $("#dtPreEducationInfoList thead tr").clone();
                $.each(response.responseValue.studentEducationInfo, function (i) {
                    $('.td_preexamination', row).text(this.examination);
                    $('.td_presubject', row).text(this.subject);
                    $('.td_premaxMarks', row).text(this.maximumMarks);
                    $('.td_preObtMarks', row).text(this.obtainedMarks);
                    $('.td_pretotPer', row).text(this.percentage);
                    $('.td_preaction', row).html('<a href="javascript:"; onclick="DeleteStudentPreEducationInfo(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtPreEducationInfoList tbody").append(row);
                    row = $("#dtPreEducationInfoList thead tr:last").clone();
                });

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
var GetMBBSStudentEducationInfoById = function () {
    $("#dtMbbsInfoList tbody tr").remove();
    var obj = {
        id: rowId
    }
    $.ajax({
        url: baseURL + "StudentAdmissionMaster/getStudentMBBSEducationalInfoById",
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
                var row = $("#dtMbbsInfoList thead tr").clone();
                $.each(response.responseValue.studentEducationInfo, function (i) {
                    $('.mbbsins', row).text(this.institutionName);
                    $('.mbbsuni', row).text(this.affiliatingUniversity);
                    $('.mbbsjoining', row).text(this.joiningDate);
                    $('.mbbspassing', row).text(this.passingDate);
                    $('.mbbspassYear', row).text(this.passingYear);
                    $('.mbbsexam', row).text(this.examination);
                    $('.mbbssub', row).text(this.subject);
                    $('.mbbsmaxMark', row).text(this.maxMarks);
                    $('.mbbsObtMark', row).text(this.obtMarks);
                    $('.mbbsPer', row).text(this.percentage);
                    $('.mbbsact', row).html('<a href="javascript:"; onclick="DeleteMBBSStudentEducationInfo(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtMbbsInfoList tbody").append(row);
                    row = $("#dtMbbsInfoList thead tr:last").clone();
                });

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
        // clearEducationInfo();
    }
}
// Delete Student Pre Education Information
var DeleteStudentPreEducationInfo = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = { id: id };
                        $.ajax({
                            url: baseURL + "StudentAdmissionMaster/deletePreStudentEducationInfo",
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
                                    GetPreStudentEducationInfoById(id);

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
// Delete MBBSS Student Education Information
var DeleteMBBSStudentEducationInfo = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = { id: id };
                        $.ajax({
                            url: baseURL + "StudentAdmissionMaster/deleteMBBSStudentEducationInfo",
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
                                    GetMBBSStudentEducationInfoById(id);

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
var getcourseType = function () {
    var courseType = $('#ddlCourse option:selected').attr("coursetype")
    if (courseType == 1) {
        $('.divinstitution').hide();
        $('.divadmission').hide();
        $('.divpassing').hide();
        $('.td_institutionpre').hide();
        $('.td_admissionyearpre').hide();
        $('.td_passingYearpre').hide();
        $('.pg').hide();
        $('.ug').show();
    }
    else {
        $('.divinstitution').show();
        $('.divadmission').show();
        $('.divpassing').show();
        $('.td_institutionpre').show();
        $('.td_admissionyearpre').show();
        $('.td_passingYearpre').show();
        $('.pg').show();
        $('.ug').hide();
    }

}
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
        // clearEducationInfo();
    }
}
var addEducationalInfo = function () {
  
	var deg=$('#txtDegree').val();
	var board=$('#txtBoard').val();
	var sub=$('#txtSubject').val();
	var yr=$('#txtPassingYear').val();
	var per=$('#txtTotPer').val();
	var min=$('#txtMinMarks').val();
	var max=$('#txtMaxMarks').val();
	if (deg!='' && board!='' && sub!='' && yr!='' && per!='' && min!='' && max!='') {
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
		else {
			alert("Fill All Required Fields");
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
var GetStudentEducationInfoById = function () {
    $("#dtEducationalInfo tbody tr").remove();
    var obj = {
        id: rowId
    }
    $.ajax({
        url: baseURL + "StudentAdmissionMaster/GetStudentEducationalInfoById",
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
// Delete Student Education Information
var DeleteStudentEducationInfo = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = { id: id };
                        $.ajax({
                            url: baseURL + "StudentAdmissionMaster/DeleteStudentEducationInfo",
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
                                    GetStudentEducationInfoById(id);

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
var GetStudentGuardianInfoById = function () {
    $("#dtGuardianInfo tbody tr").remove();
    $("#dtRelationInfoList tbody tr").remove();  
    var obj = {
        id: rowId
    }
    $.ajax({
        url: baseURL + "StudentAdmissionMaster/GetStudentGuardianInfoById",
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
                var row = $("#dtGuardianInfo thead tr").clone();
                $.each(response.responseValue.studentGuardianInfo, function (i) {
                    $('.td_relation', row).text(this.relation);
                    $('.td_name', row).text(this.guardianName);
                    $('.td_occupation', row).text(this.occupation);
                    $('.td_yearOfExperience', row).text(this.experienceYear);
                    $('.td_mobile', row).text(this.mobile);
                    $('.td_email', row).text(this.email);
                    $('.td_income', row).text(this.income); //ab
                    $('.td_localguardian', row).text(this.isLocalguardian); //ab
                    $('.td_photo', row).html('<img src="' + this.photo + '" target="_blank" height="60" width="60">');
                    $('.td_sign', row).html('<img src="' + this.sign + '" target="_blank" height="60" width="60">');
                    $('.td_relAction', row).html('<a href="javascript:"; onclick="DeleteStudentGuardianInfo (' + this.id + ')"><img src="../images/dustbin.png" title="Delete Student Attachment Information"></a>');
                    $("#dtGuardianInfo tbody").append(row);
                    row = $("#dtGuardianInfo thead tr:last").clone();
                });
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
   
};
var GetMCIInfoById = function () {
    $("#dtMCIListAll tbody tr").remove();
    var obj = {
        id: rowId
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
            console.log(response);
            if (response.status == 1) {
                var row = $("#dtMCIListAll thead tr").clone();
                $.each(response.responseValue.table4, function (i) {
                    $('.td_ins', row).text(this.institute);
                    $('.td_from', row).text(this.startDate);
                    $('.td_to', row).text(this.endDate);
                    $('.td_mci', row).text(this.isMCIApproved);
                    $('.td_action', row).html('<a href="javascript:"; onclick="DeleteStudentMCIInfo (' + this.id + ')"><img src="../images/dustbin.png" title="Delete Student Attachment Information"></a>');
                    $("#dtMCIListAll tbody").append(row);
                    row = $("#dtMCIListAll thead tr:last").clone();
                });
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

};
var addRelationInfo = function () {
	var rel=$('#relation').val();
	var relname=$('#relationName').val();	
	var email=$('#relationEmail').val();
    if (rel != '' && relname != '') {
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
		else {
			alert("Fill All Required Fields");
		}
}
var deleteRelRow = function (e) {
    $(e).closest('tr').remove();
}
// Delete Student Guardian Information
var DeleteStudentGuardianInfo = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = { id: id };
                        $.ajax({
                            url: baseURL + "StudentAdmissionMaster/DeleteStudentGuardianInfo",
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
                                    GetStudentGuardianInfoById(id);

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
// Delete Student MCI Information
var DeleteStudentMCIInfo = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = { id: id };
                        $.ajax({
                            url: baseURL + "StudentAdmissionMaster/DeleteStudentInternshipDetails",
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
                                    GetMCIInfoById(id);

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
var GetStudentAttachmentInfoById = function () {
    $("#dtAttachmentInfo tbody tr").remove();
    getAttachmentInfo();
    var obj = {
        id: rowId
    }
	
    $.ajax({
        url: baseURL + "StudentAdmissionMaster/GetStudentAttachmentInfoById",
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
		//console.log(response);
            if (response.status == 1) {
                
                var row = $("#dtAttachmentInfo thead tr").clone();
                $.each(response.responseValue.studentAttachmentInfo, function (i) {
                    $('.td_DocumentName', row).text(this.documentType);

                    $('.td_Attachment', row).html('<a href="' + this.attachment + '" target="_blank">' + this.documentType + '</a>');

                    $('.td_Action', row).html('<a href="javascript:"; onclick="DeleteStudentAttachmentInfo (' + this.id + ')"><img src="../images/dustbin.png" title="Delete Student Attachment Information"></a>');
                    $("#dtAttachmentInfo tbody").append(row);
                    row = $("#dtAttachmentInfo thead tr:last").clone();
                });
            }
            else {
                if (response.responseValue != null) {
                    alert(response.responseValue);
                }
            }
            $('#modalStudentAttachment').modal('show');
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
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
// Delete Student Attachment Information
var DeleteStudentAttachmentInfo = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = { id: id };
                        $.ajax({
                            url: baseURL + "StudentAdmissionMaster/DeleteStudentAttachmentInfo",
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
                                    GetStudentAttachmentInfoById(studentId);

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
var clearEducationInfo = function () {
    $('#txtDegree').val('');
    $('#txtBoard').val('');
    $('#txtSubject').val('');
    $('#txtPassingYear').val('');
    $('#txtTotPer').val('');
    $('#txtMinMarks').val('');
    $('#txtMaxMarks').val('');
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
    $('#relationMobile').val('');
    $('#relationEmail').val('');
    $('#relationphoto').val('');
}