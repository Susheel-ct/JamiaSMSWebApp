var session = 0;
var course = 0;
var semester = 0;
var sid = 0;
var tutionFee = 0;
var addAmount = 0;
$(document).ready(function () {
    getStudentDetailsForUpdate();
    scholarshipYesOrNo();
});
/*..... Get Scholarship Type ......*/
var getScholarshipType = function (id) {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "scholarshipType/getAllscholarshipType",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlScholarshipType option').remove();
            $('#ddlScholarshipType').append($('<option value="" disabled selected>--Select--</option>'));
            $.each(data.responseValue.schlorshipType, function () {
                if (this.id == id) {
                    
                    $('#ddlScholarshipType').append($('<option  value="' + this.id + '" selected>' + this.name + '</option>'));
                }
                else {
                    $('#ddlScholarshipType').append($('<option  value="' + this.id + '">' + this.name + '</option>'));
                }

                
            });
           
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
var getStudentDetailsForUpdate = function () {
    $('#divdetails').show();
    $("#scholarshipDetails").show();
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: localStorage.getItem('id')
    }
    $.ajax({
        url: baseURL + "studentFeeDetails/GetStudentDetailsForUpdate",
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
               
                var val = response.responseValue.studentInfo[0];
                session = val.sessionId;
                course = val.courseId;
                semester = val.semesterId;
                tutionFee = val.tutionFee;
                sid = val.id;
                $('#txtStudentCode').val(val.studentName1)
                $('#txtName').val(val.studentName);
                $('#txtFathername').val(val.fatherName);
                $('#txtDob').val(val.dob);
                $('#txtCourse').val(val.courseName);
                $('#txtDuration').val(val.duration);
                $('#txtSession').val(val.session);
                $('#txtTotalFee').val(val.totalFee);
                $('#txtCourseType').val(val.courseType);
                $('#lblTutionFee').html(val.tutionFee);
                $('#lblExaminationFee').html(val.examinationFee);
             
                
                if (response.responseValue.studentScholarshipInfo.length > 0) {
                    var scholarship = response.responseValue.studentScholarshipInfo[0];
                    $('#ddlScholarshipType').val(scholarship.scholarshipType);
                    $('#ddlAmountIn').val(scholarship.amountIn);
                    $('#txtAmount').val(scholarship.scholarshipAmount);
                    
                    getScholarshipType(scholarship.scholarshipType)
                    
                    $('#ddlscholarshipDuraction').val(scholarship.scholarshipDuration);
                   
                    console.log(scholarship.scholarshipType)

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
/*..... Submit Student Fee Details ......*/
var submitStudentFeeDetails = function () {
    var documentList = [];
    var timeStamp = new Date().getTime();
    var selectedDocumentFile = $('#documentFile')[0];

    // Check if a file is selected
    if (selectedDocumentFile && selectedDocumentFile.files.length > 0) {
        var fileName = timeStamp + '_' + selectedDocumentFile.files[0].name;
        documentList.push({
            DocumentFile: selectedDocumentFile.files[0],
            fileName: fileName
        });
    } else {
        console.log('No file selected or documentFile element not found.');
    }

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        scholarshipType: $('#ddlScholarshipType option:selected').val(),
        amountIn: $('#ddlAmountIn option:selected').val(),
        scholarshipAmount: $('#txtAmount').val(),
        scholarshipDuration: $('#ddlscholarshipDuraction option:selected').val(),
        fileUpload: documentList.length > 0 ? documentList[0].fileName : null, // Only send one file name or empty string if no file
        studentId: sid,
    };
    console.log(obj);

    // Send student fee details
    $.ajax({
        url: baseURL + "studentFeeDetails/UpdateStduentDetails",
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
                if (documentList.length > 0) {
                    // Prepare formData for single file upload
                    var formData = new FormData();
                    var item = documentList[0];
                    const renamedFile = new File([item.DocumentFile], `${timeStamp}_${item.DocumentFile.name}`);
                    formData.append('file', renamedFile); // Append the single file as 'file'

                    $.ajax({
                        url: baseURL + 'activityMaster/LogBookUploadFiles',
                        async: false,
                        data: formData,
                        processData: false,
                        contentType: false,
                        type: 'POST',
                        success: function (data) {
                            console.log('File uploaded successfully!');
                        },
                        error: function (errorData) {
                            $('.result-message').html("There was a problem uploading the file.").show();
                        }
                    });
                }
                alert('Saved Successfully !!');
                window.location.reload();
            } else {
                alert(response.message);
            }
        },
        error: function (error) {
            alert(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        }
    });
};

/*..... For Validate Attachment Size ......*/
var validateSize = function () {
    const fileInput = document.getElementById('documentFile');
    if (fileInput && fileInput.files.length > 0) {
        const selectedFile = fileInput.files[0];
        const validExtensions = [".pdf", ".jpg", ".jpeg"];
        const fileExtension = selectedFile.name.toLowerCase().slice((selectedFile.name.lastIndexOf(".") - 1 >>> 0) + 2);


        if (!validExtensions.includes("." + fileExtension)) {
            alert("Invalid file type. Supported formats are PDF, JPEG, and JPG.");
            fileInput.value = "";
        }
        else {
            const maxSizeInBytes = 5 * 1024 * 1024;
            if (selectedFile.size > maxSizeInBytes) {
                alert("File size exceeds the maximum allowed size (5MB).");
                fileInput.value = "";
            } else {

                console.log("File is valid.");
            }
        }
    } else {
        console.log('No file selected.');
    }
}









var submitStudentFeeDetailsBackup = function () {
    var documentList = [];
    var timeStamp = new Date().getTime();
    var selectedDocumentFile = $('#documentFile')[0];
    if (selectedDocumentFile && selectedDocumentFile.files.length > 0) {
        var fileName = timeStamp + '_' + selectedDocumentFile.files[0].name;
        documentList.push({
            DocumentFile: selectedDocumentFile.files[0],
            fileName: fileName
        });
    }
    else {
        console.log('No file selected or documentFile element not found.');
        //alert("Please select a file to upload.");
        //return;
    }
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        scholarshipType: $('#ddlScholarshipType option:selected').val(),
        amountIn: $('#ddlAmountIn option:selected').val(),
        scholarshipAmount: $('#txtAmount').val(),
        scholarshipDuration: $('#ddlscholarshipDuraction option:selected').val(),
        fileUpload: documentList.length > 0 ? documentList[0].fileName : '', // If no file, send an empty string
        studentId: sid,
    };

    $.ajax({
        url: baseURL + "studentFeeDetails/UpdateStduentDetails",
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
                if (documentList.length > 0) {
                    var formData = new FormData();
                    documentList.forEach((item, index) => {
                        const renamedFile = new File([item.DocumentFile], `${timeStamp}_${item.DocumentFile.name}`);
                        formData.append(`file${index}`, renamedFile);
                    });
                    $.ajax({
                        url: baseURL + 'activityMaster/LogBookUploadFiles',
                        async: false,
                        data: formData,
                        processData: false,
                        contentType: false,
                        type: 'POST',
                        success: function (data) {
                            console.log('File uploaded successfully!');
                        },
                        error: function (errorData) {
                            $('.result-message').html("There was a problem uploading the file.").show();
                        }
                    });
                }
                alert('Saved Successfully !!');
                window.location.reload();
            } else {
                alert(response.message);
            }
        },
        complete: function () { },
        error: function (error) {
            alert(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        }
    });
}

var getInstallmentDetailsById = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: localStorage.getItem('id')
    }

    $.ajax({
        url: baseURL + "studentFeeDetails/GetStudentDetailsForUpdate",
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
           $("#dtInstallmentDetails tbody tr").remove();
                var row = $("#dtInstallmentDetails thead tr").clone();
                if (response.responseValue.studentInstallmentInfo.length > 0) {

                    $.each(response.responseValue.studentInstallmentInfo, function (i) {
                   

                        $('.td_Year', row).text(this.yearid);
                        $('.td_YearShow', row).text(this.semester);
                        $('.td_InstallmentNo', row).text(this.installmentno)
                        $('.td_InstallmentNoShow', row).text(this.installmentName);
                        $('.td_InstallmentAmt', row).text(this.installmentamount);
                        $('.td_date', row).text(this.duedate);
                        $('.td_Action', row).html('<a href="javascript:"; id="btnDeleteEdu" onclick="deleteInstallmentDetails(' + this.studentid + ',' + this.yearid + ');deleteRow(this); "><img src="../images/dustbin.png" title="Delete"></a>');

                        $("#dtInstallmentDetails tbody").append(row);

                        row = $("#dtInstallmentDetails thead tr:last").clone();
                    });


                }
                else {
                    var na = $('.td_Year', row).html("N/A");
                    $("#dtInstallmentfo tbody").empty().append(na);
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
var saveStudentDetailsFinally = function () {
    var securl = '';
    var $myForm = $('#frmStudentDetails');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {

        var arrInstallmentDetails = [];
        if ($("#installmentYes").is(":checked")) {
            $("#dtInstallmentDetails tbody tr").each(function () {
                addAmount += parseInt($(this).find('.td_InstallmentAmt').text());
                arrInstallmentDetails.push({
                    yearId: $(this).find('.td_Year').text(),
                    installmentNo: $(this).find('.td_InstallmentNo').text(),
                    installmentAmount: $(this).find('.td_InstallmentAmt').text(),
                    dueDate: $(this).find('.td_date').text(),

                });
            });
        }
        tutionFee = tutionFee + 3000;
        if (addAmount != tutionFee) {
            addAmount = 0;
            tutionFee = tutionFee - 3000;

            alert('Installment Amount Should Be Equal To Tution Fee !! ');
            return;
        }
        if (arrInstallmentDetails.length == '0') {
            var arrInstallmentDetails = null;
        }
        var InstallmentDetails = JSON.stringify(arrInstallmentDetails);

        if ($('#btnSave').html() == 'Update') {
            securl = "studentFeeDetails/UpdateStduentDetails"
            var objData = {
                sessionId: session,
                studentId: sid,
                courseId: course,
                semesterId: semester,
                scholarshipType: $('#ddlScholarshipType').val(),
                amountIn: $('#ddlAmountIn').val(),
                amount: $('#txtAmount').val(),
                noOfMonths: $('#ddlhostelMonth').val(),
                dtInstallmentDetails: InstallmentDetails,
                userId: JSON.parse(localStorage.getItem('userDetails')).userId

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

               /* if ($('#btnSave').html() == 'Save') {*/
                    /*alert('Student Details Saved Successfully!!');*/
                    alert('Updated Successfully !!');

               /* }*/
                //else {
                    
                //}
                //$('#divdetails').hide();
                //$('#StudentList').show();
                //getAllStudentList();
                //resetStudent();
                //clearEducationInfo();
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

var getSemesterDetail = function () {

    var obj = {
        studentCode: $('#txtStudentCode').val().split('-')[0],

    }
    $.ajax({
        url: baseURL + "studentFeeInstallment/GetStudentSemester",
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
                val = response.responseValue.feeInstallment[0].courseId;
                //$('#ddlYear').val(val.semester);

                getSemList();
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
var getSemList = function (semId) {

    var semObj = {
        courseId: val
    }
    //alert($('#ddlCourse option:selected').val());
    $.ajax({
        url: baseURL + "SemesterMaster/GetSemesterById",
        method: "POST",
        data: JSON.stringify(semObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {

            $('#ddlYear option').remove();
            $.each(data.responseValue.semesterMaster, function () {


                $('#ddlYear').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                //if (this.checkSemester == "Year") {
                //    //alert('HELLO');
                //    //$('#ddlYear').append($('<option value="">Year*</option>'));
                //    document.getElementById('chckYear').innerHTML = "Year";
                //}
                //else {
                //    //$('#ddlYear').append($('<option value="">Semester*</option>'));
                //    document.getElementById('chckYear').innerHTML = "Semester";
                //}
            });


            if (semId) {
                //alert("dfgh");
                $('#ddlYear').val(semId);

            }
        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var addInstallmentDetails = function () {
    var $myForm = $('#frmStudentDetails');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        if ($('#ddlInstallment').val() == null || $('#ddlInstallment').val() == "") {
            alert('Please Select Installment Type!!');
            return;
        }
        if ($('#txtInstallmentAmt').val() == null || $('#txtInstallmentAmt').val() == "") {
            alert("Enter Installment Amount!!");
            return;
        }
        if ($('#txtDuedate').val() == null || $('#txtDuedate').val() == "") {
            alert("Enter Due Date!!");
            return;
        }
        var row = $("#dtInstallmentDetails thead tr").clone();
        var addvalue = "";
        if ($('#ddlInstallment option:selected').val() == 2) {
            addvalue = parseInt($('#txtInstallmentAmt').val()) + 3000;
           
        }
        else {
            addvalue = $('#txtInstallmentAmt').val();
            
        }
       
       // alert(addAmount);
        $('.td_Year', row).text($('#ddlYear').val());
        $('.td_YearShow', row).text($('#ddlYear option:selected').text());
        $('.td_InstallmentNo', row).text($('#ddlInstallment').val());
        $('.td_InstallmentNoShow', row).text($('#ddlInstallment option:selected').text());
        $('.td_InstallmentAmt', row).text(addvalue);
        $('.td_date', row).text($('#txtDuedate').val());
        $('.td_Action', row).html('<a href="javascript:"; id="btnDeleteEdu" onclick="deleteRow(this);"><img src="../images/dustbin.png" title="Delete"></a>');
        $("#dtInstallmentDetails tbody").append(row);
        
        clearInstallmentDetails();
    }
}
var deleteRow = function (e) {
    $(e).closest('tr').remove();
    
}
var clearInstallmentDetails = function () {
    /*$('#ddlYear').val('');*/
    $('#ddlInstallment').val('');
    $('#txtInstallmentAmt').val('');
    $('#txtDuedate').val('');

}
var scholarshipYesOrNo = function () {
    $("input[name='scholarship']").click(function () {
        if ($("#chkYes").is(":checked")) {
            $("#scholarshipDetails").show();
        } else {
            /*$("#scholarshipDetails").hide();*/
            clearScholarshipDetails();
        }
    });
}
var clearScholarshipDetails = function () {
    $("#scholarshipDetails").hide();
    $('#ddlScholarshipType').val('');
    $('#ddlAmountIn').val('');
    $('#txtAmount').val('');
}
var installmentPlan = function () {
    $("input[name='installment']").change(function () {
        if ($("#installmentYes").is(":checked")) {
            $("#divInstallment").show();
            $("#dtInstallmentDetails tbody tr").remove();
            $(".td_InstallmentNoShow").show();
            $(".td_Action").show();
            getInstallmentDetailsById();
        }
        else if ($("#installmentNo").is(":checked")) {
            getCourseWiseInstallment();
        }
    });
}
var getCourseWiseInstallment = function () {
    var obj = {
       
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: localStorage.getItem('id')
    }
    $.ajax({
        url: baseURL + "studentFeeDetails/GetStudentDetailsForUpdate",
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

             

                $("#dtInstallmentDetails tbody tr").remove();
                var row = $("#dtInstallmentDetails thead tr").clone();
                if (response.responseValue.studentInstallmentInfo.length > 0) {

                    $.each(response.responseValue.studentInstallmentInfo, function (i) {
                        //$('.td_Year', row).text(this.yearid);
                        //$('.td_InstallmentNo', row).text(this.installmentno);

                        $('.td_Year', row).text(this.yearid);
                        $('.td_YearShow', row).text(this.semester);
                        $('.td_InstallmentNo', row).text(this.installmentno)
                        $('.td_InstallmentNoShow', row).text(this.installmentName);
                        $('.td_InstallmentAmt', row).text(this.installmentamount);
                        $('.td_date', row).text(this.duedate);
                        /*  $('.td_Action', row).html('<a href="javascript:"; id="btnDeleteEdu" onclick="deleteInstallmentDetails(' + this.studentid + ');deleteRow(this);"><img src="../images/dustbin.png" title="Delete"></a>');*/
                        $('.td_Action', row).html('<a href="javascript:"; id="btnDeleteEdu" onclick="deleteInstallmentDetails(' + this.studentid + ',' + this.yearid + ');deleteRow(this);"><img src="../images/dustbin.png" title="Delete"></a>');
                        $(".td_InstallmentNoShow", row).hide();
                        $(".td_Action", row).hide();
                        $(".td_InstallmentNoShow").hide();
                        $(".td_Action").hide();
                        $("#divInstallment").hide();
                        $("#dtInstallmentDetails tbody").append(row);

                        row = $("#dtInstallmentDetails thead tr:last").clone();
                    });


                }
                else {
                    var na = $('.td_Year', row).html("N/A");
                    $("#dtInstallmentfo tbody").empty().append(na);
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
}

var hostelYesOrNo = function () {
    $("input[name='hostel']").click(function () {
        if ($("#hostelYes").is(":checked")) {
            $("#hostelDetails").show();
        } else {
            clearHostel();
        }
    });
}
var clearHostel = function () {
    $("#hostelDetails").hide();

    $('#ddlhostelMonth').val('');
    $('#hostelAmount').val('');
}

var calculateHostelFee = function () {

    if ($('#ddlhostelMonth').val() == 3) {
        $('#hostelAmount').val(20400.00);
    }
    else if ($('#ddlhostelMonth').val() == 6) {
        $('#hostelAmount').val(40800.00);
    }
    else if ($('#ddlhostelMonth').val() == 9) {
        $('#hostelAmount').val(61200.00);
    }
    else if ($('#ddlhostelMonth').val() == 12) {

        $('#hostelAmount').val(81600.00);
    }
    else {
        $('#hostelAmount').val(00);
    }
}
var deleteInstallmentDetails = function (studentid, yearid) {

    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    studentId: studentid,
                    semesterId: yearid,
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId
                }
                $.ajax({

                    url: baseURL + "studentFeeDetails/deleteInstallmentDetails",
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
                                deleteRow(this);
                            }
                            // getAllStudentList();
                            /* deleteRow(this);*/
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
