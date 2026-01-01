

$(document).ready(function () {
    getAutoCompleteList();
});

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
            $("#txtEnrollmentNo").autocomplete({
                source: arrAvailableTags
            });
            if ($("#txtEnrollmentNo").val() != "") {
            }
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getStudentInfo = function () {
    var $myForm = $('#frmExaminationForm');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            enrollmentNo: $('#txtEnrollmentNo').val().split('-')[2]
        }
        $.ajax({
            url: baseURL + "ExaminationForms/GetStudentDetails",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                if (response.status == 1) {
                    var val = response.responseValue.studentMaster[0];
                    $('#txtStudentName').val(val.name);
                    $('#txtFatherName').val(val.fatherName);
                    $('#txtMotherName').val(val.motherName);
                    $('#txtMobileNo').val(val.mobileNo);
                    $('#txtDOB').val(val.dob);
                    $('#txtGender').val(val.gender);
                    $('#txtCategory').val(val.category);
                    $('#txtReligion').val(val.religion);
                    $('#txtSession').val(val.currentSession);
                    $('#txtCourse').val(val.course);
                    $('#studentPhoto').html('<img src="' + val.photo + '" style="height:10rem; width:10rem;">');
                    $('#studentSignature').html('<img src="' + val.signature + '" style="height:10rem; width:10rem;">');
                    $('#txtCurrentProfessional').val(val.currentProfessional);
                    $('#txtCurrentSemester').val(val.currentSemester);
                    $('#txtAllotedRollNo').val(val.allotedRollNo);
                    $('#txtExaminationName').val(val.nameOfExamination);
                    $('#txtPassingYear').val(val.passingYear);
                    $('#txtBoardUniversity').val(val.board);
                    $('#txtRollNo').val(val.rollNumber);
                    $('#txtMarksObtained').val(val.marksObtained);
                    $('#txtMaxMarks').val(val.maximumMarks);
                    $('#txtHouseNo').val(val.houseNo);
                    $('#txtStreetVillage').val(val.street);
                    $('#txtPostOffice').val(val.postOffice);
                    $('#txtDistrict').val(val.district);
                    $('#txtState').val(val.state);                    

                    $('#dvCheckBoxListControl tr').remove();
                    var table = $('<table></table>');
					
                    var counter = 0; var cnt =-1;
                    $.each(response.responseValue.subjectList, function () {
					//$("#chklistitem"+counter).prop('required', true);
					cnt++;

					 if (response.responseValue.subjectList[cnt].subjectTypeName=="Mandatory") {
                        table.append($('<tr></tr>').append($('<td></td>').append($('<input>').attr({
                            type: 'checkbox', class: 'checkboxes', style: '.checkboxes { display: block; }', name: 'chklistitem', value: this.id,checked : 'checked',disabled : true ,  id: 'chklistitem' + counter
                        })).append(
                        $('<label>').attr({
                            for: 'chklistitem' + counter++
                        }).text(this.name))));

						}

						 if (response.responseValue.subjectList[cnt].subjectTypeName=="Optional") {
                        table.append($('<tr></tr>').append($('<td></td>').append($('<input>').attr({
                            type: 'checkbox', class: 'checkboxes', style: '.checkboxes { display: block; }', name: 'chklistitem', value: this.id,  id: 'chklistitem' + counter
                        })).append(
                        $('<label>').attr({
                            for: 'chklistitem' + counter++
                        }).text(this.name))));

						}
						
                    });
					
                    $('#dvCheckBoxListControl').append(table);
                    $('#examinationInfo').show();
                }
            }
        });
    }
}

var getAllSubjectList = function () {
    $.ajax({
        url: baseURL + "ExaminationForm/GetStudentDetails",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
           $('#chkSubjectList option').remove();
            $.each(data.responseValue.subjectList, function () {
                $('#chkSubjectList').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var submitExaminationForm = function () {
    var IsExists = false;
    var counter = 0;
    var subjectList="";
    $("#dvCheckBoxListControl table tr").each(function () {
        if ($(this).find('#chklistitem' + counter).is(":checked") == true) {
            IsExists = true;
            subjectList = subjectList + $(this).find('#chklistitem' + counter).val()+',';            
        }
        counter++;
    });
    if (IsExists == false) {
        alert('Select Subject !!')
        return;
    }
    if ($('#txtAllotedRollNo').val() == 0) {
        alert('Please Enter Alloted Roll Number.');
        $('#txtAllotedRollNo').focus();
        return;
    }

    var $myForm = $('#frmExaminationInfo');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var objExam = {
            enrollmentNo: $('#txtEnrollmentNo').val().split('-')[2],
            allotedRollNo: $('#txtAllotedRollNo').val(),
            examType: $('#ddlExamType option:selected').val(),
            nameOfExamination: $('#txtExaminationName').val(),
            passingYear: $('#txtPassingYear').val(),
            board: $('#txtBoardUniversity').val(),
            rollNumber: $('#txtRollNo').val(),
            marksObtained: $('#txtMarksObtained').val(),
            maximumMarks: $('#txtMaxMarks').val(),
            houseNo: $('#txtHouseNo').val(),
            street: $('#txtStreetVillage').val(),
            postOffice: $('#txtPostOffice').val(),
            district: $('#txtDistrict').val(),
            state: $('#txtState').val(),
            subject: subjectList,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
		console.log(objExam);
        $.ajax({
            url: baseURL + "ExaminationForms/InsertExaminationFormDetails",
            method: "POST",
            data: JSON.stringify(objExam),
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
                    alert('Examination Form Submitted Successfully !!');
                    clearAllControls();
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

var clearAllControls = function () {
    clearControls();
    $('#ddlGender').val(0);
    $('#ddlReligion').val(0);
    $('#ddlExamType').val("Main");
    $("#studentPhoto").val('');
    $("#studentSignature").val('');
    $('#examinationInfo').hide();
}