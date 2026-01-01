var val = 0;
var session = 0;
var course = 0;
var semester = 0;
var sid = 0;
var tutionFee = 0;
var addAmount = 0;
$(document).ready(function () {
    $('#txtStudentCode').focus();
    getScholarshipType();
    getHostelFee();
    getAutoCompleteList();
    scholarshipYesOrNo();
    hostelYesOrNo();
   /* installmentPlan();*/
    getAllStudentList();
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
/*..... Get Student Detail ......*/
var getStudentDetail = function () {
    if ($('#txtStudentCode').val() == "" || $('#txtStudentCode').val() == null) {
        alert('Enter Student Code Or Name!!');
        return;
    }
    $('#divdetails').show();
    $('#installmentNo').is(':checked');
    $('#StudentList').hide();
    $('#serachArea').hide();
    var obj = {
        //studentCode: "2400024",
        //userId: 5
        studentCode: $('#txtStudentCode').val().split('-')[0],
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    $.ajax({
        url: baseURL + "studentFeeDetails/GetStudentDetails",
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
                var val = response.responseValue.studentDetail[0];
                console.log(val)
                $('#txtName').val(val.studentName);
                $('#txtFathername').val(val.fatherName);
                $('#txtDob').val(val.dob);
                $('#txtCourse').val(val.courseName);
                $('#txtDuration').val(val.duration);
                $('#txtSession').val(val.batch);
                $('#txtTotalFee').val(val.totalFee);
                $('#txtCourseType').val(val.courseType);
                $('#lblTutionFee').html(val.tutionFee);
                $('#lblExaminationFee').html(val.examinationFee);
                session = val.sessionId;
                course = val.courseId;
                semester = val.semesterId;
                sid = val.studentId;
                tutionFee = val.tutionFee;
                getCourseWiseInstallment();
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
/*..... Get Scholarship Type ......*/
var getScholarshipType = function () {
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
                $('#ddlScholarshipType').append($('<option  value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
/*..... Get Hostel Fee ......*/
var getHostelFee = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    $.ajax({
        url: baseURL + "studentFeeDetails/GetAllHostelFees",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlhostelMonth option').remove();
            $('#ddlhostelMonth').append($('<option value="" disabled selected>--Select--</option>'));
            $.each(data.responseValue.studentDetail, function () {
                $('#ddlhostelMonth').append($('<option  value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });

}
/*..... Calculate Hostel Fee ......*/
var calculateHostelFee = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: $('#ddlhostelMonth Option:selected').val()
    }
    console.log(obj)
    $.ajax({
        url: baseURL + "studentFeeDetails/GetAllHostelFees",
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
                console.log(response)
                var val = response.responseValue.studentDetail[0].amount;
          
                $('#hostelAmount').val(val);
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });

}
/*..... Submit Student Fee Details ......*/
var submitStudentFeeDetails = function () {
    // Validate inputs
    if ($('#ddlScholarshipType option:selected').val() == "") {
        alert("Please Provide Scholarship Type Detail!!");
        return false;
    }
    if ($('#ddlAmountIn option:selected').val() == "") {
        alert("Please Provide Scholarship Amount In Detail!!");
        return false;
    }
    if ($('#txtAmount').val() == "") {
        alert("Please Provide Amount Detail!!");
        return false;
    }
    if ($('#ddlscholarshipDuraction option:selected').val() == "") {
        alert("Please Provide Scholarship Duration Detail!!");
        return false;
    }

    // Initialize documentList array
    var documentList = [];
    var timeStamp = new Date().getTime();
    var selectedDocumentFile = $('#documentFile')[0];

    // Check if the file is selected
    if (selectedDocumentFile && selectedDocumentFile.files.length > 0) {
        var fileName = timeStamp + '_' + selectedDocumentFile.files[0].name;
        documentList.push({
            DocumentFile: selectedDocumentFile.files[0],
            fileName: fileName
        });
    } else {
        console.log('No file selected or documentFile element not found.');
    }

    // Prepare the object to send in the AJAX request
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        scholarshipType: $('#ddlScholarshipType option:selected').val(),
        amountIn: $('#ddlAmountIn option:selected').val(),
        scholarshipAmount: $('#txtAmount').val(),
        scholarshipDuration: $('#ddlscholarshipDuraction option:selected').val(),
        fileUpload: documentList.length > 0 ? documentList[0].fileName : '', // If no file, send an empty string
        studentId: sid,
    };

    // Make the AJAX request to insert student details
    $.ajax({
        url: baseURL + "studentFeeDetails/InsertStudentDetails",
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
                // If a document was uploaded, proceed with file upload
                if (documentList.length > 0) {
                    var formData = new FormData();
                    documentList.forEach((item, index) => {
                        const renamedFile = new File([item.DocumentFile], `${timeStamp}_${item.DocumentFile.name}`);
                        formData.append(`file${index}`, renamedFile);
                    });

                    // Upload the file via AJAX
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

                // Show success message and reload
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
// Function to display the image preview
function showImagePreview(imageUrl, documentType) {
    $('#image').html(documentType)
    const imagePreviewContainer = $("#imagePreviewContainer");
    imagePreviewContainer.html(`<img src="${imageUrl}" alt="Image Preview" style="max-width: 100%; max-height: 1000px;">`);
    $('#imagePreviewModal').modal('show');
}
// Function to display the PDF preview
function showPdfPreview(pdfUrl, documentType) {
    $('#pdf').html(documentType)
    //alert(pdfUrl)
    const pdfPreviewContainer = $("#pdfPreviewContainer");
    pdfPreviewContainer.html(`<iframe src="${pdfUrl}" width="100%" height="600px"></iframe>`);
    //alert();
    $('#ExistsPdfAttached').modal('show');
}
function getFileTypeFromUrl(url, documentType) {
    console.log(url)
    const fileExtension = url.split('.').pop().toLowerCase();
    console.log(fileExtension)
    if (fileExtension === 'pdf') {
        showPdfPreview(url, documentType)
        console.log('pdf')
        //return 'pdf';
    }
    else if (['jpg', 'jpeg', 'png', 'gif'].includes(fileExtension)) {
        showImagePreview(url, documentType)
        console.log('image')
        //return 'image';
    }
    else {
        // If the file extension is not recognized as PDF or image, you can handle it accordingly.
        // For example, return 'unknown' or handle other file types.
        console.log('unknown')
        return 'unknown';
    }
}
/*..... Get All Student List ......*/
var getAllStudentList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "studentFeeDetails/GetAllStudentDetails",
        method: "POST",

        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },

        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                $("#dtStudentList tbody tr").remove();
                var row = $("#dtStudentList thead tr").clone();
                $.each(response.responseValue.studentDetail, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_batch', row).text(this.batch);
                    $('.td_studentName', row).text(this.studentName);
                    $('.td_studentCode', row).text(this.studentCode);
                    $('.td_fatherName', row).text(this.fatherName);
                    $('.td_courseName', row).text(this.courseName);
                    $('.td_scholarshipType', row).text(this.scholarshipType);
                    $('.td_amountIn', row).text(this.amountIn);
                    $('.td_amount', row).text(this.scholarshipAmount);
                
                    $('.td_scholarshipDuration', row).text(this.scholarshipDuration);
                   
                    if (this.fileUpload == '') {
                        $('.td_fileUpload', row).html('');
                    }
                    else {
                        $('.td_fileUpload', row).html('<a href="' + this.fileNameurl + '" target="_blank" style="color:black;"><img src="../images/opened-eye.png" title="Attachment"></a>');
                    }
                    console.log(this.scholarshipId)
                    $('.td_action', row).html('<div style="width:100px"><a href="#"; onclick="UpdatetudentInfoById(' + this.id + ')" ><img src="../images/edit.png" title="Update Student Personal Details"></a> &nbsp;<a href="javascript:;" onclick="getStudentIdDetails(' + this.id + ')" ><img src="../images/print.png" title="Show Student Details"></a> &nbsp;<a href="javascript:"; onclick="DeleteStduentDetails(' + this.scholarshipId + ')" title="Delete Student Details"><img src="../images/dustbin.png" title="Delete"></a></div>');
                    $("#dtStudentList tbody").append(row);
                    row = $("#dtStudentList thead tr:last").clone();
                });
            }
            //else {
            //    /* alert(response.responseValue);*/
            //    alert('No Record Found');
            //}
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
/*..... For Open Update Form ......*/
var UpdatetudentInfoById = function (id) {
    id = id;
    localStorage.setItem('id', id);
    window.open("updateStudentFeeDetails.html?id=" + id);
}
/*..... For Delete ......*/
var DeleteStduentDetails = function (scholarshipId) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = {
                            id: scholarshipId,
                            userId: JSON.parse(localStorage.getItem('userDetails')).userId
                        };
                        $.ajax({
                            url: baseURL + "studentFeeDetails/DeleteStduentDetails",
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
/*..... For Hide and show Scholarship table ......*/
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
/*..... Clear and show Scholarship table ......*/
var clearScholarshipDetails = function () {
    $("#scholarshipDetails").hide();
    $('#ddlScholarshipType').val('');
    $('#ddlAmountIn').val('');
    $('#txtAmount').val('');
}
/*..... Print  ......*/
var getStudentIdDetails = function (id) {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: id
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
                $('#feeReceipt').modal('show');
                $.each(response.responseValue.studentScholarshipInfo, function (i) {
                    $('#td_dob').html(this.dob);
                    $('#td_batch').html(this.batch);
                    $('#td_courseName').html(this.courseName);
                    $('#td_fatherName').html(this.fatherName);
                    $('#td_studentCode').html(this.studentCode);
                    $('#td_studentName').html(this.studentName);
                    $('#td_scholarshipType').html(this.scholarshipType);
                    $('#td_scholarshipAmount').html(this.scholarshipAmount);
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














// INSERT STUDENT INFORMATION //


var submitStudentFeeDetails111 = function () {
    if ($('#ddlScholarshipType option:selected').val() == "") {
        alert("Please Provide Scholarship Type Detail!!");
        return false;
    }
    if ($('#ddlAmountIn option:selected').val() == "") {
        alert("Please Provide Scholarship Amount In Detail!!");
        return false;
    }
    if ($('#txtAmount').val() == "") {
        alert("Please Provide Amount Detail!!");
        return false;
    }
    if ($('#ddlscholarshipDuraction option:selected').val() == "") {
        alert("Please Provide Scholarship Duration Detail!!");
        return false;
    }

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
        alert("Please select a file to upload.");
        return;
    }
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        scholarshipType: $('#ddlScholarshipType option:selected').val(),
        amountIn: $('#ddlAmountIn option:selected').val(),
        scholarshipAmount: $('#txtAmount').val(),
        scholarshipDuration: $('#ddlscholarshipDuraction option:selected').val(),
        fileUpload: documentList[0].fileName,
        studentId: sid,
    };

    $.ajax({
        url: baseURL + "studentFeeDetails/InsertStudentDetails",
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
            tutionFee = tutionFee-3000;
            alert('Installment Amount Should Be Equal To Tution Fee !! ');
            return;
        }
        if (arrInstallmentDetails.length == '0') {
            var arrInstallmentDetails = null;
        }
        var InstallmentDetails = JSON.stringify(arrInstallmentDetails);
     
        if ($('#btnSave').html() == 'Save') {
            securl = "studentFeeDetails/InsertStudentDetails"
            var objData = {
                sessionId: session,
               
                courseId: course,
                semesterId: semester,
              
                noOfMonths: $('#ddlhostelMonth').val(),
                dtInstallmentDetails: InstallmentDetails,
                userId: JSON.parse(localStorage.getItem('userDetails')).userId

            }
        }
        //else {
        //    securl = "studentFeeDetails/UpdateStduentDetails"
        //    var objData = {
        //        sessionId: session,
        //        studentId: sid,
        //        courseId: course,
        //        semesterId: semester,
        //        scholarshipType: $('#ddlScholarshipType').val(),
        //        amountIn: $('#ddlAmountIn').val(),
        //        amount: $('#txtAmount').val(),
        //        noOfMonths: $('#ddlhostelMonth').val(),
        //        dtInstallmentDetails: InstallmentDetails,
        //        userId: JSON.parse(localStorage.getItem('userDetails')).userId

        //    }
        //}

        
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

              /*  if ($('#btnSave').html() == 'Save') {*/
                    alert('Student Details Saved Successfully!!');
                $('#txtAmount').val('');

                $('#txtStudentCode').val('');
                $('#installmentNo').is(':checked');
                $('#divdetails').hide();
                $('#StudentList').show();
                getAllStudentList();
                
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


var getStudentDetailsForUpdate = function (id) {
    $('#divdetails').show();
   /* $('#StudentList').hide();*/
    $('#serachArea').hide();
    //$("#hostelYes").is(":checked");
    //$("#chkYes").is(":checked");
    //$("#hostelDetails").show();
    //$("#scholarshipDetails").show();
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: id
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

                $('#txtStudentCode').val(val.studentName1)
                $('#txtName').val(val.studentName);
                $('#txtFathername').val(val.fatherName);
                $('#txtDob').val(val.dob);
                $('#txtCourse').val(val.courseName);
                $('#txtDuration').val(val.duration);
                $('#txtSession').val(val.session);
                $('#txtTotalFee').val(val.totalFee);
                $('#lblTutionFee').html(val.tutionFee);
                $('#lblExaminationFee').html(val.examinationFee);

                var scholarship = response.responseValue.studentScholarshipInfo[0];
                $('#ddlScholarshipType').val(scholarship.scholarshipType);
                $('#ddlAmountIn').val(scholarship.amountIn);
                $('#txtAmount').val(scholarship.scholarshipAmount);
              
              /*  alert(hostel.hostelMonth);*/
                //if ($('#ddlScholarshipType').val() != null) {
                //    $("#scholarshipDetails").show();
                //}
                //if ($('#ddlhostelMonth').val() != 0 || $('#ddlhostelMonth').val()!=null) {
                //    $("#hostelDetails").show();
                //}

                var row = $("#dtInstallmentDetails thead tr").clone();
                if (response.responseValue.studentInstallmentInfo.length > 0) {
                    $.each(response.responseValue.studentInstallmentInfo, function (i) {
                        $('.td_Year', row).text(this.yearid);
                        $('.td_InstallmentNo', row).text(this.installmentno);
                        $('.td_InstallmentAmt', row).text(this.installmentamount);
                        $('.td_date', row).text(this.duedate);
                        $('.td_Action', row).html('<a href="javascript:"; id="btnDeleteEdu" onclick="deleteInstallmentDetails(' + this.studentid+');deleteRow(this)"><img src="../images/dustbin.png" title="Delete"></a>');

                        $("#dtInstallmentDetails tbody").empty().append(row);

                        row = $("#dtInstallmentDetails thead tr:last").clone();
                    });
                }
                else {
                    var na = $('.td_Year', row).html("N/A");
                    $("#dtInstallmentfo tbody").empty().append(na);
                }
                var hostel = response.responseValue.studentHostelInfo[0];
          
                if ($("#hostelYes").is(":checked")) {
                    $('#ddlhostelMonth').val(hostel.noOfMonth);
                }
                getSemesterDetail();
                $('#btnSave').html('Update');
                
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
var deleteInstallmentDetails = function (studentid) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    studentid: studentid,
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
            addvalue = parseInt( $('#txtInstallmentAmt').val()) + 3000;
           /* alert(addvalue);*/
        }
        else {
            addvalue = $('#txtInstallmentAmt').val();
            /*alert(addvalue);*/
        }
        $('.td_Year', row).text($('#ddlYear').val());
        $('.td_YearShow', row).text($('#ddlYear option:selected').text());
        $('.td_InstallmentNo', row).text($('#ddlInstallment').val());
        $('.td_InstallmentNoShow', row).text($('#ddlInstallment option:selected').text());
        $('.td_InstallmentAmt', row).text(addvalue);
        $('.td_date', row).text($('#txtDuedate').val());
        $('.td_Action', row).html('<a href="javascript:"; id="btnDeleteEdu" onclick="deleteRow(this)"><img src="../images/dustbin.png" title="Delete"></a>');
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

var installmentPlan =function() {
    $("input[name='installment']").change(function () {
        if ($("#installmentYes").is(":checked")) {
            $("#divInstallment").show();
            $("#dtInstallmentDetails tbody tr").remove();
            $(".td_InstallmentNoShow").show();
            $(".td_Action").show();
        }
        else if ($("#installmentNo").is(":checked")) {
            getCourseWiseInstallment();
        }
    });
}
var getCourseWiseInstallment = function () {
    var obj = {
        studentCode: $('#txtStudentCode').val().split('-')[0],
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    $.ajax({
        url: baseURL + "studentFeeDetails/GetStudentDetails",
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
                if (response.responseValue.installmentDetails.length > 0) {

                    $.each(response.responseValue.installmentDetails, function (i) {
                        //$('.td_Year', row).text(this.yearid);
                        //$('.td_InstallmentNo', row).text(this.installmentno);

                        $('.td_Year', row).text(this.semesterId);
                        $('.td_YearShow', row).text(this.semesterName);
                        $('.td_InstallmentNo', row).text(this.installmentno)
                        $('.td_InstallmentNoShow', row).text(this.installmentName);
                        $('.td_InstallmentAmt', row).text(this.installmentFee);
                        $('.td_date', row).text(this.dueDate);
                        /*  $('.td_Action', row).html('<a href="javascript:"; id="btnDeleteEdu" onclick="deleteInstallmentDetails(' + this.studentid + ');deleteRow(this);"><img src="../images/dustbin.png" title="Delete"></a>');*/

                        $(".td_InstallmentNoShow", row).hide();
                        $(".td_Action", row).hide();
                        $(".td_InstallmentNoShow").hide();
                        $(".td_Action").hide();
                        $("#divInstallment").hide();
                        $("#dtInstallmentDetails tbody").append(row);

                        row = $("#dtInstallmentDetails thead tr:last").clone();
                    });

                    //alert(tution);
                    //alert(session);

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
           /* $("#hostelDetails").show();*/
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
var calculateHostelFeebACKUP = function () {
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


   



