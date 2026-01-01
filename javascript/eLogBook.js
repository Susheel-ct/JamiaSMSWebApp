$(document).ready(function () {
    getactivityList();
    getallelogBookDetail();
    getFacultyList();
    $(".close-button").click(function () {
        $(".modal").hide();
    /*    clearAllControls();*/
    });
    $('.divHide').hide();
    $('.divHide').hide();
    $('#update').hide();
});
//-- Activity List In Dropdown--//
var getactivityList = function (id) {
    if (id == 'undefined' || id == null) {
        id = 'ddlactivity0';
    }  
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "activityMaster/getallactivity",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
            $('#' + id + 'option').remove();
            $.each(data.responseValue.activitylist, function () {
                $('#' + id).append($('<option value="' + this.id + '">' + this.activity + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });    
}
//-- Sub Activity List In Dropdown--//
var getSubactivityList = function (id, a, b, e) {
$('#divpTypeId0').hide();
    $('#divpId0').hide();
    $('#divpTypeId0').hide();
    $('#divpId0').hide();
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        activityId: $(a).val()
    }
    $.ajax({
        url: baseURL + "activityMaster/getallSubactivity",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
            console.log(data.responseValue)
            if (data.responseValue != null) {
                $(e).show();
                $(b + ' ' + 'option').remove();
                $(b).append($('<option value="">--Select--</option>'));
                $.each(data.responseValue.activitylist, function () {
                    $(b).append($('<option value="' + this.id + '">' + this.subactivity + '</option>'));
                });
            }
            else {
                $(e).hide();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//-- Activity List In Dropdown--//
var getFacultyList = function (id) {
    
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "activityMaster/getFacultyList",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
            console.log(data.responseValue.facultylist)
            //$('#ddlFaculty option').remove();
            $.each(data.responseValue.facultylist, function () {
                $('#ddlFaculty').append($('<option value="' + this.id + '">' + this.name + ' (' + this.teacherId + ' / ' + this.roleNames+ ')</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//GET Patient list
var getPatientList = function (c, d) {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        pTypeId: $(d).val(),
        pId: $(c).val()
    };
    var arrAvailableTags = [];
    $.ajax({
        url: baseURL + "StudentThesisProgress/GetPatientList",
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
                $.each(response.responseValue.studentThesis, function (i) {
                    arrAvailableTags[i] = this.paitentName;
                });
            }
        }, complete: function (response) {
            console.log(arrAvailableTags);
            $(c).autocomplete({
                source: arrAvailableTags
            });
            if ($(c).val() != "") {
            }
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
// For Submit Attendance
var submitlogBookDetails = function (i) {
    console.log("submit")
    if ($('#ddlactivity0 option:selected').val() == "") {
        alert("Please Provide Activity Detail!!");
        return false;
    }
    if($('#ddlFaculty option:selected').val() == "") {
        alert("Please Selected in Faculty List!!");
        return false;
    }
    var elogbookDetails = [];
    var documentList = [];
    var timeStamp = new Date().getTime(); 
    $('.elogBook').each(function (index) {
        var customData = $(this);
        var ddlActivity = customData.find('#ddlactivity' + index).val();
        var ddlFaculty = $('#ddlFaculty').val();
        var facultyText = customData.find('#ddlFaculty option:selected').text();
        var facultyName = facultyText.split('(')[0].trim();
        var ddlsubActivity = customData.find('#ddlsubactivity' + index).val();
        var ddldate = customData.find('#fromdate' + index).val();
        var ddltitle = customData.find('#txtitle' + index).val();
        var ddlpatientTypeIdaa = '';// customData.find('#ddlPatientTypeId' + index).val();
        var ddlpatientIdaa = '';// customData.find('#txtPatient' + index).val().split('-')[0];
        var selectedDocumentFile = customData.find("#documentFile" + index)[0].files[0];
        //AB(28-02-2024)
        var ddlsupervisor = customData.find('#supervisor' + index).val();
        var ddlcoSupervisor = customData.find('#coSupervisor' + index).val();
        var ddlprststatus = customData.find('#ddlpresentationStatus' + index).val();
        var ddlprstdate = customData.find('#presentationDate' + index).val();
        var ddlhospitalName = customData.find('#hospitalName' + index).val();
        //AB(28-02-2024)
        var fileName = "";
        if (selectedDocumentFile) {
            fileName = timeStamp+'_'+selectedDocumentFile.name;
            documentList.push({
                DocumentFile: selectedDocumentFile,
                fileName: fileName
            });
        }
        elogbookDetails.push({
            activityId: ddlActivity,
            facultyId: ddlFaculty,
            facultyName: facultyName,
            subActivityId: ddlsubActivity,
            date: ddldate,
            title: ddltitle,
            patienceTypeId: ddlpatientTypeIdaa,
            patienceId: ddlpatientIdaa,
            fileName: fileName,
            //AB(28-02-2024)
            supervisorName: ddlsupervisor,
            coSupervisorName: ddlcoSupervisor,
            progressPresentationDate: ddlprstdate,
            progressPresentationStatus: ddlprststatus,
            hospitalName: ddlhospitalName,
            //AB(28-02-2024)
        })
    })
    console.log(JSON.stringify(elogbookDetails))
    //return 
    var loginObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseActivityList: JSON.stringify(elogbookDetails),
    }
    $.ajax({
        url: baseURL + "activityMaster/insertELogBook",
        method: "POST",
        data: JSON.stringify(loginObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {          
            if (response.status == 1) {
                var formData = new FormData();
                documentList.forEach((item, index) => {
                    // Rename the file by adding a timestamp as a prefix
                    const renamedFile = new File([item.DocumentFile], `${timeStamp}_${item.DocumentFile.name}`);
                    // Append the renamed file to the FormData with a unique key
                    formData.append(`file${index}`, renamedFile);
                    //formData.append(`file${index}`, timeStamp + '_' +item.DocumentFile);
                    //  formData.append(`type${index}`, item.DocumentType);
                    $.ajax({
                        url: baseURL +'activityMaster/LogBookUploadFiles',
                        async: false,
                        data: formData,
                        processData: false,
                        contentType: false,
                        type: 'POST',
                        success: function (data) {
                            console.log('Image Save Successfully!!');
                        },
                        error: function (errorData) {
                            $('.result-message').html("there was a problem uploading the file.").show();
                        }
                    });
                    console.log('formData', formData)
                });
                alert('Successfully Saved !!');
                getallelogBookDetail();
                clearAllControls();
            }
            else {
                alert('No Data Found!!');
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--For Reset--//
var clearAllControls = function () {
    window.location.reload();
}
//--For Get all Data --//
var getallelogBookDetail = function () {
    var searchObj = {
        //userId: 7914,
       userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    $.ajax({
        url: baseURL + "activityMaster/getallLogBookDetail",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtStudentactivityList tbody tr').remove();
                var row = $('#dtStudentactivityList thead tr').clone();
                console.log("le", response.responseValue.activitylist)
                if (response.responseValue.activitylist.length > 0) {
                    $.each(response.responseValue.activitylist, function (i) {
                        $('.td_srno', row).text(i + 1);
                        $('.td_activity', row).html(this.activityName)
                        $('.td_subactivity', row).html(this.subActivityName)
                        $('.td_date', row).html(this.date.split("T")[0])
                        $('.td_tittle', row).html(this.title)
                        /* $('.td_attachment', row).html(this.fileName)*/
                        $('.td_pType', row).html(this.patientType)
                        $('.td_patientId', row).html(this.patienceId)
                        $('.td_Faculty', row).html(this.facultyName)
                        $('.td_facultyapproval', row).html(this.facultyApprovalStatus)
                        $('.td_coordapproval', row).html(this.pgApprovalStatus)
                        $('.td_hodapproval', row).html(this.hodApprovalStatus)
                        $('.td_Supervisor', row).html(this.supervisorName)
                        $('.td_co-Supervisor', row).html(this.coSupervisorName)
                        $('.td_attachment', row).html('<a href="' + this.fileNameurl + '" target="_blank" style="color:black;"><img src="../images/opened-eye.png" title="Attachment"></a>');
                        if (this.fileName == '') {
                          
                            $('.td_action', row).html('<a href="javascript:; " onclick="deleteElogBookDetail(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"><a href="javascript:; " onclick="editElogBookDetail(' + this.id + ')"><img src="../images/edit.png" title="Edit"></a>');
                            
                        }
                        else {
                           
                            $('.td_action', row).html('<a href="javaScript:void(0)" style="color:black;font-size: 1.1em;" onClick="getFileTypeFromUrl(\'' + this.fileNameurl + '\')" class="fa fa-eye fa-lg" id="no_image"><a href="javascript:; " onclick="editElogBookDetail(' + this.id + ')"><img src="../images/edit.png" title="Edit"></a><a href="javascript:; " onclick="deleteElogBookDetail(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                        }
                        $('#dtStudentactivityList tbody').append(row);
                        row = $('#dtStudentactivityList tbody tr:last').clone();
                    });
                } else {
                    $('#dtStudentactivityList tbody').append('<tr><td colspan="12" style="color:red;text-align:center;font-size:20px;">Record Not Found...</td></tr>');
                }

               
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//-- For Delete (Sub Activity Master Page)--//
var deleteElogBookDetail1111 = function (id) {
    $.confirm({
        title: 'Are you want to delete?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id,
                    userId: JSON.parse(localStorage.getItem("userDetails")).userId
                }
                $.ajax({
                    url: baseURL + "activityMaster/deleteELogBook",
                    method: "POST",
                    data: JSON.stringify(obj),
                    contentType: "application/json;charset=utf-8",
                    headers: {
                        accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
                    },
                    statusCode: {
                        401: function (response) {
                            window.location.href = "../index.html";
                        }
                    },
                    success: function (response) {
                        if (response.status == 1) {
                            alert("Deleted Successfully !!");
                            getallelogBookDetail();
                            clearAllControls();
                        }
                        getallelogBookDetail();
                    }, complete: function () {
                    }, error: function (error) {
                        alert(error.responseJSON);
                    }, failure: function (data) {
                        console.log(data);
                    }
                });
            },
            cancel: function () {
            }
        }
    });
}
var deleteElogBookDetail = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj =
                        {
                            id: id,
                            userId: JSON.parse(localStorage.getItem("userDetails")).userId
                        };
                        $.ajax({
                            url: baseURL + "activityMaster/deleteELogBook",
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
                                    getallelogBookDetail();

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

//For validation Size (Pdf)
var validateSize = function (id) {
    const fileInput = document.getElementById('documentFile'+id);
    const selectedFile = fileInput.files[0];
    const validExtensions = [".pdf", ".jpg", ".jpeg"];
    const fileExtension = selectedFile.name.toLowerCase().slice((selectedFile.name.lastIndexOf(".") - 1 >>> 0) + 2);

    if (!validExtensions.includes("." + fileExtension)) {
        alert("Invalid file type. Supported formats are PDF, JPEG, and JPG.")
        fileInput.value = ""; // Clear the file input
    }
    else {
        const maxSizeInBytes = 5 * 1024 * 1024; // 5MB (adjust as needed)
        if (selectedFile.size > maxSizeInBytes) {
            alert("File size exceeds the maximum allowed size (5MB).")
            fileInput.value = ""; // Clear the file input
        } else {
            errorMessage.textContent = "";
        }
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
$('#ddlPatientTypeId0').change(function () {
    // Get the selected value of the dropdown
    var selectedOption = $(this).find('option:selected');
    // Get the text of the selected option
    var selectedText = selectedOption.text();
    if (selectedText != null) {
        $('#lblPidTypeId0').show();
        $('#lblPid0').hide();
        $('#lblPidTypeId0').text(selectedText);
    }
    else {
        $('#lblPid0').show();
        $('#lblPidTypeId0').hide();
    }
    // Update the text of the span with the selected value

});
//AB(28-02-2024)
$('#ddlactivity0').change(function () {
    var selectedvalue = $(this).find('option:selected');
    var selectedText = selectedvalue.text();
    if (selectedText == "Thesis") {
        $('#lblthesistitle0').show();
        $('#divsupervisor0').show();
        $('#divcoSupervisor0').show();
        $('#lbltitle0').hide();
        $('#PGapprovaldate0').show();
        $('#date0').hide();
        $('#attachmentapproval0').show();
        $('#attachment0').hide();
        $('#divpTypeId0').hide();
        $('#divpId0').hide();
        $('#divpresentationStatus0').show();
        $('#divpresentationDate0').show();
    }
    else {
        $('#lblthesistitle0').hide();
        $('#divsupervisor0').hide();
        $('#lbltitle0').show();
        $('#divcoSupervisor0').hide();
        $('#date0').show();
        $('#PGapprovaldate0').hide();
        $('#attachment0').show();
        $('#attachmentapproval0').hide();
        $('#divpTypeId0').show();
        $('#divpId0').show();
        $('#divpresentationDate0').hide();
        $('#divpresentationStatus0').hide();
    }
    if (selectedText == "District Residency Program") {
        $('#divhospitalName0').show();
    }
    else {
        $('#divhospitalName0').hide();
    }
})
function showSnackbar() {
    var snackbar = document.getElementById("snackbar");
    snackbar.className = "show";
    setTimeout(function () {
        snackbar.className = snackbar.className.replace("show", "");
    }, 2000); // 5 seconds timeout
}
function closesnack(e) {
    e.parentElement.className = e.parentElement.className.replace("show", "");
}
function editElogBookDetail(id) {
    console.log("edit:", id);
    $('#hiddenid').val(id);
    $('#submit').hide();
    $('#update').show();
    var searchObj = {
        //userId: 7914,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id:id
    }
    $.ajax({
        url: baseURL + "activityMaster/getallLogBookDetail",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                //$('#dtStudentactivityList tbody tr').remove();
                //var row = $('#dtStudentactivityList thead tr').clone();
                console.log("Edit:", response.responseValue.activitylist)
                var editActivityId = '';
                var editsubActivityId = '';
                if (response.responseValue.activitylist.length > 0) {
                    $.each(response.responseValue.activitylist, function (i) {
                         editActivityId = this.activityId;
                        editsubActivityId = this.subactivityId;
                        $('#ddlactivity0').val(editActivityId).trigger('change.select2');
                        if (editActivityId && editsubActivityId !== "0") {                           
                            $('#subactivityContainer0').show();
                            getSubactivityList('ddlactivity0', a, b, e);
                            setTimeout(function () {
                                $('#ddlsubactivity0')
                                    .val(editActivityId)
                                    .trigger('change.select2');
                            }, 300);

                        } else {                          
                            $('#subactivityContainer0').hide();
                            $('#ddlsubactivity0').val('').trigger('change.select2');
                        }
                        $('#txtitle0').val(this.title)
                        $('#ddlFaculty').val(this.faculltyId).trigger('change.select2');


                        
                    });
                } else {
                    
                }


            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
$("#refresh").click(function () {
    $('#submit').show();
    $('#update').hide();
    console.log("refree:");
    $('input[type="text"], input[type="date"]').val('');
    // 🔹 Clear textarea
    $('textarea').val('');
    // 🔹 Clear file input
    $('input[type="file"]').val('');
    // 🔹 Reset all select dropdowns
    $('select').each(function () {
        $(this).prop('selectedIndex', 0).trigger('change');
    });
    // 🔹 Hide conditional sections
    $('[id^="subactivityContainer"]').hide();
    $('[id^="divsupervisor"]').hide();
    $('[id^="divcoSupervisor"]').hide();
    $('[id^="divpresentationStatus"]').hide();
    $('[id^="divpresentationDate"]').hide();
    $('[id^="divhospitalName"]').hide();
});
var updatelogBookDetails = function () {
    var id = $('#hiddenid').val();
    console.log("hidd:", id)   
    var elogbookDetails = [];
    var documentList = [];
    var timeStamp = new Date().getTime();
    $('.elogBook').each(function (index) {
        var customData = $(this);
        var ddlActivity = customData.find('#ddlactivity' + index).val();
        var ddlFaculty = $('#ddlFaculty').val();
        var facultyText = customData.find('#ddlFaculty option:selected').text();
        var facultyName = facultyText.split('(')[0].trim();
        var ddlsubActivity = customData.find('#ddlsubactivity' + index).val();       
        var ddltitle = customData.find('#txtitle' + index).val();        
        
        elogbookDetails.push({
            activityId: ddlActivity,
            facultyId: ddlFaculty,
            facultyName: facultyName,
            subActivityId: ddlsubActivity,        
            title: ddltitle
           
        })
    })
    console.log(JSON.stringify(elogbookDetails))
    var loginObj = {
        id: id,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseActivityList: JSON.stringify(elogbookDetails),
    }

    $.ajax({
        url: baseURL + "activityMaster/updateELogBook",
        method: "POST",
        data: JSON.stringify(loginObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {               
             
                alert('Successfully Saved !!');
                getallelogBookDetail();
                clearAllControls();
            }
            else {
                alert('No Data Found!!');
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });

}


   






























































