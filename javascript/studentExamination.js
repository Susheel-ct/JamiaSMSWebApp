$(document).ready(function () {
    getSessionList();
    getExamTypeList();
    getStudentInfo();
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
            $('#ddlSession').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.sessionMaster, function () {
             if ( this.id>=29 ) {//|| this.id == 5
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            }
            });
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
var getExamTypeList = function () {
    obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId

    }
    $.ajax({
        url: baseURL + "ExaminationForms/GetAllExamType",
        method: "POST",
        data: JSON.stringify(obj),
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlExamType option').remove();
            $('#ddlExamType').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.examType, function () {

		 if (JSON.parse(localStorage.getItem('userDetails')).courseId == "46") {
                    if (this.id == 1 || this.id == 2) {
                        $('#ddlExamType').append($('<option value="' + this.id + '">' + this.examType + '</option>'));
                    }
                }
                else {
                    $('#ddlExamType').append($('<option value="' + this.id + '">' + this.examType + '</option>'));
                }
               
              //  $('#ddlExamType').append($('<option value="' + this.id + '">' + this.examType + '</option>'));
            });
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
function validatePhoto() {
    var filePhoto = document.getElementById("filePhoto").value;
    var idxDot = filePhoto.lastIndexOf(".") + 1;
    var extFile = filePhoto.substr(idxDot, filePhoto.length).toLowerCase();
    if (extFile == "jpg" || extFile == "jpeg" || extFile == "png" || extFile == "gif" || extFile == "pdf") {
        //TO DO
    } else {
        alert("Only jpg/jpeg/png/gif files are allowed!");
        $('#filePhoto').val(null);
    }
}
var getStudentInfo = function () {
    var $myForm = $('#frmExaminationForm');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            studentCode: JSON.parse(localStorage.getItem('userDetails')).studentCode
        }
        console.log(obj);
        $.ajax({
            url: baseURL + "ExaminationForms/GetStudentDetails",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                console.log(response);
                if (response.status == 1) {
                    var val = response.responseValue.studentMaster[0];
                    $('#ddlExamType').val(1);
                    examType(1);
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
                    $('#txtCourse1').val(val.courseId);
                    $('#txtSession1').val(val.sessionId);
                    $('#txtSemester1').val(val.semesterId);
                    $('#studentPhoto').html('<img src="' + val.photo + '" style="height:13rem; width:13rem;">');
                    $('#studentSignature').html('<img src="' + val.signature + '" style="height:13rem; width:13rem;">');
                    $('#txtCurrentProfessional').val(val.currentProfessional);
                    $('#txtCurrentSemester').val(val.currentSemester);
                    $('#txtAllotedRollNo').val(val.allotedRollNumber);
                    $('#txtBatch').val(val.batch);    //AB  28-10-2023
                    $('#txtBatchId').val(val.batchId);  //AB  28-10-2023
                    //$('#txtExaminationName').val(val.nameOfExamination);
                    //$('#txtPassingYear').val(val.passingYear);
                    //$('#txtBoardUniversity').val(val.board);
                    //$('#txtRollNo').val(val.rollNumber);
                   // $('#txtMarksObtained').val(val.marksObtained);
                   // $('#txtMaxMarks').val(val.maximumMarks);
                    //$('#txtHouseNo').val(val.houseNo);
                   // $('#txtStreetVillage').val(val.street);
                   // $('#txtPostOffice').val(val.postOffice);
                  //  $('#txtDistrict').val(val.district);
                   // $('#txtState').val(val.state);

                    $('#dvCheckBoxListControl tr').remove();
                    $('#supplesubjects').css('display', 'none');
                    var table = $('<table></table>');

                    var counter = 0; var cnt = -1;
                    $.each(response.responseValue.subjectList, function () {
                        //$("#chklistitem"+counter).prop('required', true);
                        cnt++;

                        if (response.responseValue.subjectList[cnt].subjectTypeName == "Mandatory") {
                            table.append($('<tr></tr>').append($('<td></td>').append($('<input>').attr({
                                type: 'checkbox', class: 'checkboxes', style: '.checkboxes { display: block; }', name: 'chklistitem', value: this.id + ',' + this.subSubjectId, checked: 'checked', disabled: true, id: 'chklistitem' + counter
                            })).append(
                            $('<span>').attr({
                                for: 'chklistitem' + counter++
                            }).text(this.name))));

                        }

                        if (response.responseValue.subjectList[cnt].subjectTypeName == "Optional") {
                            table.append($('<tr></tr>').append($('<td></td>').append($('<input>').attr({
                                type: 'checkbox', class: 'checkboxes', style: '.checkboxes { display: block; }', name: 'chklistitem', value: this.id + ',' + this.subSubjectId, id: 'chklistitem' + counter
                            })).append(
                            $('<span>').attr({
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
var getSemList = function (semId) {

    var semObj = {
        courseId: $('#txtCourse1').val()
    }
    $.ajax({
        url: baseURL + "SemesterMaster/GetSemesterById",
        method: "POST",
        data: JSON.stringify(semObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#txtCurrentSemester').css('display', 'none');
            $('#txtSession').css('display', 'none');
            $('#ddlSemester').css('display', 'block');
            $('#ddlSession').css('display', 'block');

            $('#ddlSemester option').remove();
            $('#ddlSemester').append($('<option value="">--Please Select--</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            if (semId) {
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
function examType(exam) {
    // alert(exam);
    if (exam == 1) {
        $('#dvCheckBoxListControl').css('display', 'block');
        $('#txtCurrentSemester').css('display', 'block');
        $('#txtSession').css('display', 'block');
        $('#ddlSemester').css('display', 'none');
        $('#ddlSession').css('display', 'none');
        // getStudentInfo();
        $('#supplesubjects tr').remove();
        $('#supplesubjects').css('display', 'none');

    } else {
        getSemList();
        $(".checkboxes").prop('disabled', false);
        $('.checkboxes').prop('checked', false);
        getSemList();
        getSessionList();
        //getSubjectList();
        $('#dvCheckBoxListControl tr').remove();
        $('#dvCheckBoxListControl').css('display', 'none');


        $('#txtCurrentSemester').css('display', 'none');
        $('#txtSession').css('display', 'none');
        $('#ddlSemester').css('display', 'block');
        $('#ddlSession').css('display', 'block');
        $('#dvCheckBoxListControl').css('display', 'none');
    }
}
var getSubjectList = function () {
    // alert("getsubject of suppli");
    $('#supplesubjects').html('');
    obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        //sessionId: $('#ddlSession').val(),
        courseId: $('#txtCourse1').val(),
        semesterId: $('#ddlSemester').val(),
        batchId: $('#txtBatchId').val()
    }
    //alert();
    //console.log(obj);
    $.ajax({
        url: baseURL + "ExaminationForms/GetExaminationSubjectList",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            // console.log(data);
            $('#supplesubjects').css('display', 'block');
            $('#dvCheckBoxListControl').css('display', 'none');
            var table1 = $('<table></table>');
            var counter = 0; var cnt = -1;

            $.each(data.responseValue.subjectList, function () {

                cnt++;

                //if (data.responseValue.subjectList[cnt].subjectTypeName == "Mandatory") {
                //    table1.append($('<tr></tr>').append($('<td></td>').append($('<input>').attr({
                //        type: 'checkbox', class: 'checkboxes', style: '.checkboxes { display: block; }', name: 'chklistitemsuppli', value: this.id, checked: 'checked', disabled: true, id: 'chklistitemsuppli' + counter
                //    })).append(
                //    $('<label>').attr({
                //        for: 'chklistitemsuppli' + counter++
                //    }).text(this.name))));

                //}


                table1.append($('<tr></tr>').append($('<td></td>').append($('<input>').attr({
                    type: 'checkbox', class: 'checkboxes', style: '.checkboxes { display: block; }', name: 'chklistitemsuppli', value: this.id + ',' + this.subSubjectId, id: 'chklistitemsuppli' + counter
                })).append(
                $('<span>').attr({
                    for: 'chklistitemsuppli' + counter++
                }).text(this.name))));



            });

            $('#supplesubjects').html(table1);
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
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
    if ($('#ddlExamType').find(":selected").val() == '') {
        alert("Please select exam type");
        return false;
    }
    
    if ($('#txtExaminationName').val() == "") {
        alert("Please Provide Previous Exam Detail!!");
        return false;
    }
    if ($('#txtRollNo').val() == "") {
        alert("Please Provide Previous Roll Number!!");
        return false;
    }
    if ($('#txtPassingYear').val() == "") {
        alert("Please Provide Previous Pass Year!!");
        return false;
    }
    if ($('#txtMaxMarks').val() == "") {
        alert("Please Provide Previous Max Marks!!");
        return false;
    }
    if ($('#txtMarksObtained').val() == "") {
        alert("Please Provide Previous Obtained Marks!!");
        return false;
    }
    if ($('#payMode').val() == "") {
        alert("Please Provide Payment Mode!!");
        return false;
    }
    if ($('#payDate').val() == "") {
        alert("Please Provide Payment Date!!");
        return false;
    }
    if ($('#paidAmount').val() == "") {
        alert("Please Provide Paid Amount!!");
        return false;
    }
    if ($('#transactNo').val() == "") {
        alert("Please Provide Transaction Number!!");
        return false;
    }
    if ($('#filePhoto').val() == "") {
        alert("Please Provide Payment Receipt!!");
        return false;
    }

    var IsExists = false;
    var counter = 0;
    var subjectList = [];

    var timeStamp = new Date().getTime();
    var filePhoto = "";
    if ($('#filePhoto').val() != "") {
        filePhoto = timeStamp + '_' + $('#filePhoto').prop('files')[0].name.split('\\').pop();
    }
    else {
        alert('Please Provide Payment Receipt !!')
        return;
    }
    $("#dvCheckBoxListControl table tr").each(function () {
        if ($(this).find('#chklistitem' + counter).is(":checked") == true) {
            IsExists = true;
            subjectList.push({
                subjectId: $(this).find('#chklistitem' + counter).val().split(',')[0],
                subSubjectId: $(this).find('#chklistitem' + counter).val().split(',')[1]
            });
        }
        counter++;
    });
   // console.log(subjectList);


    if ($("#supplesubjects table tr").length != 0) {
        // alert("submit in suppli");
        $("#supplesubjects table tr").each(function () {
            if ($(this).find('#chklistitemsuppli' + counter).is(":checked") == true) {
                IsExists = true;
                subjectList.push({
                    subjectId: $(this).find('#chklistitemsuppli' + counter).val().split(',')[0],
                    subSubjectId: $(this).find('#chklistitemsuppli' + counter).val().split(',')[1]
                });

            }
            counter++;
        });
    }
    if (IsExists == false) {
        alert('Select Subject !!')
        return;
    }
    //timeStamp = new Date().getTime(); var imageFile = new FormData();
    //var document = "";
    //if ($('#filePhoto').val() != "") {
    //    document = timeStamp + '_' + $('#filePhoto').prop('files')[0].name.split('\\').pop();
    //}
    //else {

    //    return;
    //}
    //if ($('#txtAllotedRollNo').val() == 0) {
    //    alert('Please Enter Alloted Roll Number.');
    //    $('#txtAllotedRollNo').focus();
    //    return;
    //}
   
    if ($('#ddlExamType').find(":selected").val() == '1') {
        var objExam = {

            sessionId: $('#txtSession1').val(),
            courseId: $('#txtCourse1').val(),
            semesterId: $('#txtSemester1').val(),
            studentCode: JSON.parse(localStorage.getItem('userDetails')).studentCode,
            allotedRollNo: $('#txtAllotedRollNo').val(),
            examType: $('#ddlExamType option:selected').val(),
            nameOfExamination: $('#txtExaminationName').val(),
            passingYear: $('#txtPassingYear').val(),
            board: $('#txtBoardUniversity').val(),
            rollNumber: $('#txtRollNo').val(),
            marksObtained: $('#txtMarksObtained').val(),
            maximumMarks: $('#txtMaxMarks').val(),
            // houseNo: $('#txtHouseNo').val(),
            // street: $('#txtStreetVillage').val(),
            //postOffice: $('#txtPostOffice').val(),
            // district: $('#txtDistrict').val(),
            // state: $('#txtState').val(),
            paymentMode: $('#payMode').val(),
            paymentDate: $('#payDate').val(),
            paidAmount: $('#paidAmount').val(),
           // accountNo: $('#accountNo').val(),
            transactionNo: $('#transactNo').val(),
            bankName: $('#bankName').val(),
            branchName: $('#branchName').val(),
           // remark: $('#remark').val(),
            feeReceipt: filePhoto,
            subject: JSON.stringify(subjectList),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
    }
   
    else {
        if ($('#ddlSession').find(":selected").val() == '') {
            alert("Please select session");
            return false;
        }
        var objExam = {

            sessionId: $('#ddlSession').val(),
            courseId: $('#txtCourse1').val(),
            semesterId: $('#ddlSemester').val(),
            studentCode: JSON.parse(localStorage.getItem('userDetails')).studentCode,
            allotedRollNo: $('#txtAllotedRollNo').val(),
            examType: $('#ddlExamType option:selected').val(),
            nameOfExamination: $('#txtExaminationName').val(),
            passingYear: $('#txtPassingYear').val(),
            board: $('#txtBoardUniversity').val(),
            rollNumber: $('#txtRollNo').val(),
            marksObtained: $('#txtMarksObtained').val(),
            maximumMarks: $('#txtMaxMarks').val(),
            // houseNo: $('#txtHouseNo').val(),
            // street: $('#txtStreetVillage').val(),
            // postOffice: $('#txtPostOffice').val(),
            // district: $('#txtDistrict').val(),
            // state: $('#txtState').val(),
            paymentMode: $('#payMode').val(),
            paymentDate: $('#payDate').val(),
            paidAmount: $('#paidAmount').val(),
           // accountNo: $('#accountNo').val(),
            transactionNo: $('#transactNo').val(),
            bankName: $('#bankName').val(),
            branchName: $('#branchName').val(),
            feeReceipt: filePhoto,
           // remark: $('#remark').val(),
            subject: JSON.stringify(subjectList),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        }
    console.log(objExam);
    //die();
        $.ajax({
            url: baseURL + "ExaminationForms/OnlineExaminationForm",
            method: "POST",
            data: JSON.stringify(objExam),
            async: false,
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
                    

                    if ($('#filePhoto').val() != "") {
                        
                        //var files = $('#filePhoto').get(0).files;
                        ////  var imageFile = new FormData();
                        //imageFile.append(files[0].name, files[0]);
                        var files = $('#filePhoto').get(0).files;
                        var imageFile = new FormData();
                        imageFile.append(files[0].name, files[0]);
                        $.ajax({
                            url: "../UploadFeeReceiptHandler.ashx?timestamp=" + timeStamp,
                            async: false,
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
                        //$.ajax({
                        //    url: "../UploadFeeReceiptHandler?timestamp=" + timeStamp,
                        //    data: imageFile,
                        //    processData: false,
                        //    contentType: false,
                        //    type: 'POST',
                        //    success: function (data) {alert();
                        //    },
                        //    error: function (errorData) {
                        //        $('.result-message').html("there was a problem uploading the file.").show();
                        //    }
                        //});
                    }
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
var clearAllControls = function () {
    clearControls();
    $('#ddlGender').val(0);
    $('#ddlReligion').val(0);
    $('#ddlExamType').val("Main");
    $("#studentPhoto").val('');
    $("#studentSignature").val('');
    $('#examinationInfo').hide();
}