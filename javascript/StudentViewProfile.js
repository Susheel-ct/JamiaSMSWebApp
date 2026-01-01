$(document).ready(function () {
    getStudentIdDetails(JSON.parse(localStorage.getItem('userDetails')).userId);
    GetStudentEducationInfoById(JSON.parse(localStorage.getItem('userDetails')).userId);
    GetStudentGaurdianInfoById(JSON.parse(localStorage.getItem('userDetails')).userId);
    GetStudentAttachmentInfoById(JSON.parse(localStorage.getItem('userDetails')).userId);
});
//..... Get Student Details .....//
var getStudentIdDetails = function (id) {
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
              
                $.each(response.responseValue.studentPersonalInfo, function (i) {
                    // ..... Student Personal Details ..... //
                    $('#socioEconomicBackground').html(this.socioEconomicBackground);
                    $('#dietaryRestrictions').html(this.dietaryRestrictions);
                    $('#medicalCondition').html(this.medicalCondition);
                    $('#viewColgPhoto').append('<img style="width:90px;" src="../images/HIMSRLogo1.png" alt="No Logo Available">');
                    $('#fname').html(this.firstName +' '+ this.middleName +' '+ this.lastName);
					$('#dob').html(this.dob); 
					$('#gender').html(this.gender); 
					$('#domicile').html(this.domicile); 
					$('#birthAddress').html(this.birthCity +' '+ this.birthStateName +' '+ this.birthCountryName);
					$('#punchId').html(this.punchingId); 
					$('#nationality').html(this.nationality); 
					$('#preLanguage').html(this.preferredLanguage); 
					$('#religion').html(this.religion); 
					$('#category').html(this.category);  
					$('#bloodGroup').html(this.bloodGroup); 
					$('#eyeColor').html(this.eyeColor);
					$('#identityMark').html(this.identityMark);
					$('#punch').html(this.punchingId);
					$('#mobile').html(this.mobileNo);
					$('#alterMobile').html(this.alternateMobile);
					$('#emailId').html(this.emailId);
					$('#sign').append('<img style="height:40px;width:80px" alt="No Sign Available" src="'+this.signature+'"/>');
					$('#college').html(this.college);
					$('#collegeAddress').html(this.collegeAddress);
					$('#studentId').html(this.studentId);
					$('#enrolId').html(this.enrollmentNo);
					$('#session').html(this.session);
					$('#course').html(this.course);
					$('#semester').html(this.semester);
                    $('#viewfilePhoto').append('<img style="height:110px;border:1px solid;width:100px" alt="No Photo Available" src="' + this.photo + '"/>');
					$('#adharNo').html(this.adharNo);
					$('#fatherName').html(this.fatherName);
					$('#motherName').html(this.motherName);
					$('#coresAddress').html(this.currentAddress  +' '+ this.curCity +' '+ this.curState +' '+ this.curCountry +' '+ this.currentPostal);
					$('#permaAddress').html(this.permanantAddress  +' '+ this.permanentCity +' '+ this.permanentState +' '+ this.permanentCountry +' '+ this.permanentPostal);
                });
                 // ..... Student Internship Details ..... //
			    var row = $("#dtInternshipInfo thead tr").clone();
			    if (response.responseValue.table4.length > 0) {
                    $('#intern').show();
                    $.each(response.responseValue.table4, function (i) {
                        $('.td_institute', row).text(this.institute);
                        $('.td_from', row).text(this.startDate);
                        $('.td_to', row).text(this.endDate);
                        $('.td_mci', row).text(this.isMCIApproved);

                        $("#dtInternshipInfo tbody").append(row);

                        row = $("#dtInternshipInfo thead tr:last").clone();
                    });
			      
                }
                // ..... Student NEET Details ..... //
                if (response.responseValue.studentPersonalInfo[0].neetRollNo != '') {
                    $('#neet').show();
                    var row = $("#dtNEETInfo thead tr").clone();
                    $('.td_neetRoll', row).html(response.responseValue.studentPersonalInfo[0].neetRollNo);
                    $('.td_category', row).text(response.responseValue.studentPersonalInfo[0].neetCategory);
                    $('.td_marks', row).text(response.responseValue.studentPersonalInfo[0].neetMark);
                    $('.td_rank', row).text(response.responseValue.studentPersonalInfo[0].neetRank);
                    $('.td_result', row).text(response.responseValue.studentPersonalInfo[0].neetResult);
                    $("#dtNEETInfo tbody").append(row);

                }
                // ..... Student Emergency Contract Details ..... //
                if (response.responseValue.studentPersonalInfo[0].emergencyName != '') {
                    var row = $("#dtEmergencyDetails thead tr").clone();
                    $('.td_emergName', row).html(response.responseValue.studentPersonalInfo[0].emergencyName);
                    $('.td_emerAddress', row).text(response.responseValue.studentPersonalInfo[0].emergencyAddress);
                    $('.td_emerDistrict', row).text(response.responseValue.studentPersonalInfo[0].emergencyDistrict);
                    $('.td_emerzipCode', row).text(response.responseValue.studentPersonalInfo[0].emergencyPinCode);
                    $('.td_emermobileNumber', row).text(response.responseValue.studentPersonalInfo[0].emergencyNumber);
                    $("#dtEmergencyDetails tbody").append(row);
                }
                else {
                    var na = $('<tr><td colspan="5" class="td_emergName" style="text-align:center;font-weight:bold;">No Data Found!!</td></tr>');
                    $("#dtEmergencyDetails tbody").append(na);
                }
                if (response.responseValue.studentPersonalInfo[0].presentEmployment != '') {
                    $('#empDiv').show();
                    $('#employment').html(response.responseValue.studentPersonalInfo[0].presentEmployment);
                }
                if (response.responseValue.studentPersonalInfo[0].isMedicated != '') {
                    $('#medicationDiv').show();
                    $('#medication').html(response.responseValue.studentPersonalInfo[0].isMedicated);
                }
                if (response.responseValue.studentPersonalInfo[0].lifeThreatening != '') {
                    $('#threatDiv').show();
                    $('#threat').html(response.responseValue.studentPersonalInfo[0].lifeThreatening);
                }
                if (response.responseValue.studentPersonalInfo[0].isAlcoholic != '') {
                    $('#alcoholDiv').show();
                    $('#alcohol').html(response.responseValue.studentPersonalInfo[0].isAlcoholic);
                }
                if (response.responseValue.studentPersonalInfo[0].prize != '') {
                    $('#prizeDiv').show();
                    $('#prize').html(response.responseValue.studentPersonalInfo[0].prize);
                }
                if (response.responseValue.studentPersonalInfo[0].debarred != '') {
                    $('#txtbedabrtDiv').show();
                    $('#txtbedabrt').html(response.responseValue.studentPersonalInfo[0].debarred);
                }
                if (response.responseValue.studentPersonalInfo[0].arrested != '') {
                    $('#txtArrestedDiv').show();
                    $('#txtArrested').html(response.responseValue.studentPersonalInfo[0].arrested);
                }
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
//..... Get Student Education Details .....//
var GetStudentEducationInfoById = function (id) {
    $("#dtEducationalInfo tbody tr").remove();   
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
                var row = $("#dtEducationalInfo thead tr").clone();
				if (response.responseValue.studentEducationInfo.length >0) {
                    $.each(response.responseValue.studentEducationInfo, function (i) {
                        $('.td_Degree', row).text(this.nameOfDegree);
                        $('.td_Board', row).text(this.board);
                        $('.td_Subject', row).text(this.subjects);
                        $('.td_PassingYear', row).text(this.passingYear);
                        $('.td_TotalPercentage', row).text(this.totalPercentage);
                        $('.td_MinMarks', row).text(this.minMarks);
                        $('.td_MaxMarks', row).text(this.maxMarks);
                        $("#dtEducationalInfo tbody").append(row);
                        row = $("#dtEducationalInfo thead tr:last").clone();
                    });
                }
                else {
                    var na = $('<tr><td colspan="7" class="td_Degree" style="text-align:center;font-weight:bold;">No Data Found!!</td></tr>');
			       /* var na= $('.td_Degree', row).html("NA");*/
			        $("#dtEducationalInfo tbody").append(na);
			    }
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
//..... Get Student Gaurdian Details .....//
var GetStudentGaurdianInfoById = function (id) {
    $("#dtEducationalInfo tbody tr").remove();   
    var objGaur = {
        id: id
    }
    $.ajax({
        url: baseURL + "StudentAdmissionMaster/GetStudentDetailsById",
        method: "POST",
        data: JSON.stringify(objGaur),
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
                var row = $("#dtGuardianInfos thead tr").clone();
				if (response.responseValue.studentGaurdianInfo.length >0) {	
                    $.each(response.responseValue.studentGaurdianInfo, function (i) {
                        $('.td_relation', row).text(this.relation);
                        $('.td_name', row).text(this.guardianName);
                        $('.td_occupation', row).text(this.occupation);
                        $('.td_mobile', row).text(this.mobile);
                        $('.td_email', row).text(this.email);
                        //$('.td_photo', row).html('<img src="../Attachments/' + this.photo + '" alt="NA" target="_blank" height="40" width="40">');
                        //$('.td_sign', row).html('<img src="../Attachments/' + this.sign + '" alt="NA" target="_blank" height="40" width="40">');
                        $("#dtGuardianInfos tbody").append(row);
                        row = $("#dtGuardianInfos thead tr:last").clone();
                    });
                }
			    else {			  
                    var na = $('<tr><td colspan="5" class="td_relation" style="text-align:center;font-weight:bold;">No Data Found!!</td></tr>');
			       $("#dtGuardianInfos tbody").append(na);
			    }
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
//..... Get Student Document Details .....//
var GetStudentAttachmentInfoById = function (id) {
    $("#dtAttachmentInfo tbody tr").remove();
    var obj = {
        id: id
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

                var attachment = ''
                $.each(response.responseValue.studentAttachmentInfo, function (i) {

                    var filetype = openFile(this.attachment);
                    var imagename = '';
                    if (filetype == 'png' || filetype == 'jpg' || filetype == 'jpeg') {

                        imagename = '../images/image-icon.svg';
                    }
                    if (filetype == 'pdf') {
                        imagename = '../images/pdf-icon.svg';
                    }
                //    $('#dtStuAttachment').append(`<li class="itemlist" style="width: 150px;">
                //        <div class="file-section">
                //        <a href="` + this.attachment + `" target="_blank"> <img src="` + imagename + `"></a>
                //        </div>
                //        <span class="doctitle">`+ this.documentType + `</span>
                //</li>`);

                    attachment += '<li class="itemlist" style="width: 150px;">';
                    attachment += '<div class="file-section">';
                    attachment += ' <a href="' + this.attachment + '" target="_blank"> <img src="' + imagename + '"></a>';
                    attachment += ' </div>';
                    attachment += '<span class="doctitle">' + this.documentType + '</span>';
                    attachment += '</li>';
                    
                });
                $('#dtStuAttachment').append(attachment);

               
                $.each(response.responseValue.studentAttachmentInfo, function (i) {                  
                    $('.td_Attachment').append('<a href="' + this.attachment + '" target="_blank">' + this.documentType + '&nbsp;&nbsp;  ' + '</a>');
                    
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
function printDiv(divName){
    var printContents = document.getElementById(divName).innerHTML;
    //alert(printContents);
    var originalContents = document.body.innerHTML;
    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
}

function openFile(file) {
    var extension = file.substr((file.lastIndexOf('.') + 1));
    return extension;
};
//shortcut.add("ctrl+p", function() {
//    //alert();
//    var printContents = document.getElementById("printMe").innerHTML;
//    var originalContents = document.body.innerHTML;
//    document.body.innerHTML = printContents;
//    window.print();
//    return false;
//    document.body.innerHTML = originalContents;
//});


