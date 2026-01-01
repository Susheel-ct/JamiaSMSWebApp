
$(document).ready(function () {

		getStudentIdDetails();   
		GetStudentEducationInfoById();
		GetStudentGaurdianInfoById();
		GetStudentAttachmentInfoById();
    getStudentScholarshipInfoById();
});

	
	var url_string = window.location.href;
		var url = new URL(url_string);
		var stuId = url.searchParams.get("stid");

        var getStudentIdDetails = function (id) {

			var obj = {
			userId: JSON.parse(localStorage.getItem('userDetails')).userId,
				id: atob(stuId)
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
                var istransfer = "";
			  $.each(response.responseValue.studentPersonalInfo, function (i) {                 
					
					
                  $('#viewColgPhoto').append('<img  src="../images/Eralogonew.png" alt="No Logo Available">');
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
					$('#viewfilePhoto').append('<img style="height:110px;border:1px solid;width:100px" alt="No Photo Available" src="'+this.photo+'"/>');
					$('#adharNo').html(this.adharNo);
					$('#fatherName').html(this.fatherName);
					$('#motherName').html(this.motherName);
					$('#coresAddress').html(this.currentAddress  +' '+ this.curCity +' '+ this.curState +' '+ this.curCountry +' '+ this.currentPostal);
                  $('#permaAddress').html(this.permanantAddress + ' ' + this.permanentCity + ' ' + this.permanentState + ' ' + this.permanentCountry + ' ' + this.permanentPostal);
                  if (this.isTransfer == 1) {
                      istransfer = 'Yes';
                  }
                  else if (this.isTransfer == 2) {
                      istransfer = 'No';
                  }
                  else {
                      istransfer = "";
                  }
                  $('#isTransfer').html(istransfer);
                  $('#remark').html(this.remark);
					
			  });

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
           
    var GetStudentEducationInfoById = function () {
    $("#dtEducationalInfo tbody tr").remove();   
    
    var obj = {
        id: atob(stuId)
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
			 
			   var na= $('.td_Degree', row).html("NA");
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

           
    var GetStudentGaurdianInfoById = function () {
    $("#dtEducationalInfo tbody tr").remove();   
    
    var objGaur = {
        id: atob(stuId)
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
			 
			 var na= $('.td_relation', row).html("NA");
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

var GetStudentAttachmentInfoById = function () {
    $("#dtAttachmentInfo tbody tr").remove();
   
    var obj = {
        id: atob(stuId)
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
                
               
                $.each(response.responseValue.studentAttachmentInfo, function (i) {                  
                    $('.td_Attachment').append('<a href="' + this.attachment + '" target="_blank">' + this.documentType +'&nbsp;&nbsp;  '+ '</a>');                   
                    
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
var getStudentScholarshipInfoById= function () {

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: atob(stuId)
    }

    $.ajax({
        url: baseURL + "studentFeeDetails/GetStudentDetailsById",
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

                //$('#scholarshipType').html('');
                //$('#amount').html('');
                //$('#hostelMonth').html('');

                //$('#hostelFee').html('');
                $("#dtScholarshipInfo tbody tr").remove();
                var row1 = $("#dtScholarshipInfo thead tr").clone();
                if (response.responseValue.studentScholarshipInfo.length > 0) {

                    $.each(response.responseValue.studentScholarshipInfo, function (i) {

                        $('.td_scholarshipType', row1).text(this.scholarshipType);
                        $('.td_amount', row1).text(this.amount);
                        $('.td_Status', row1).text(this.applicationStatus);
                        if (this.applicationStatus == 'Pending') {
                         
                            $('.td_Status', row1).addClass('yellowCell')
                        }
                       else if (this.applicationStatus == 'Rejected') {
                       
                            $('.td_Status', row1).addClass('redCell');
                        }
                        else if (this.applicationStatus == 'Approved') {
                            $('.td_Status', row1).addClass('greenCell');
                        }
                        $("#dtScholarshipInfo tbody").empty().append(row1);

                        row1 = $("#dtScholarshipInfo thead tr:last").clone();
                    });
                }
                else {
                    var na = $('.td_scholarshipType', row1).html("N/A");
                    $("#dtScholarshipInfo tbody").empty().append(na);
                }
                $("#dtHostelInfo tbody tr").remove();
                var row2 = $("#dtHostelInfo thead tr").clone();
                if (response.responseValue.studentHostelInfo.length > 0) {

                    $.each(response.responseValue.studentHostelInfo, function (i) {

                      
                        $('.td_Hostel', row2).text(this.hostelMonth + ' ' + "Months");
                        $('.td_HostelAmt', row2).text(this.hostelFee + ".00" + "Rs");
                        $("#dtHostelInfo tbody").empty().append(row2);

                        row2 = $("#dtHostelInfo thead tr:last").clone();

                    });
                }
                else {
                    var na1 = $('.td_Hostel', row2).html("N/A");
                    $("#dtHostelInfo tbody").empty().append(na1);
                }
                $("#dtInstallmentfo tbody tr").remove();
                var row = $("#dtInstallmentfo thead tr").clone();
                if (response.responseValue.studentInstallmentInfo.length > 0) {

                    $.each(response.responseValue.studentInstallmentInfo, function (i) {
                        $('.td_Year', row).text(this.semester);
                        $('.td_Number', row).text(this.installmentNo);
                        $('.td_Amount', row).text(this.installmentAmount);
                        $('.td_Date', row).text(this.dueDate);


                        $("#dtInstallmentfo tbody").append(row);

                        row = $("#dtInstallmentfo thead tr:last").clone();
                    });


                }
                else {
                    var na = $('.td_Year', row).html("N/A");
                    $("#dtInstallmentfo tbody").empty().append(na);
                }

                $('#feeReceipt').modal('show');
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


