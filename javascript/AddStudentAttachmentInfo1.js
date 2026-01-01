
var teacherId = 0;

$(document).ready(function () {
    getDocumentTypeList();
    getAutoCompleteList();
    $('#btnGetDetails').focus();
});

var getAutoCompleteList = function () {
   // alert();
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    var arrAvailableTags = [];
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
        },
        success: function (response) {
            console.log(response);
            if (response.status == 1) {
                $.each(response.responseValue.studentList, function (i) {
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

var getDocumentTypeList = function () {
    $.ajax({
        url: baseURL + "DocumentTypeMaster/GetAllDocumentType",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlDocumentType option').remove();
            $('#ddlDocumentType').append($('<option value="">--Select Document--</option>'));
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

var getStudentInfoByStudentCode = function () {
    var $myForm = $('#frmAddStudentAttachment');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            studentCode: $('#txtStudentCode').val().split('-')[0]
        }
        $.ajax({
            url: baseURL + "AddStudentAttachmentInfo/GetStudentInfoByStudentCode",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                if (response.status == 1) {
                    var val = response.responseValue.studentMaster[0];
                    $('#txtEnrollmentNo').val(val.enrollmentNo);
                    $('#txtName').val(val.studentName);
                    $('#txtCourse').val(val.courseName);
                    $('#txtSemester').val(val.semester);
                    $('#txtSession').val(val.sessionName);
                    $('#txtFather').val(val.guardianName);
                    $('#divInfo').show();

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
                    $('#divInfo').hide();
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

var addMultipleDocuments = function () {
    addDropdownList();
}


var addDropdownList = function () {
    var ddlDocumentType = $('#ddlDocumentType');
    var option = $("<option />");
    option.html(this.name);
    option.val(this.id);
    ddlDocumentType.append(option);
}


var deleteRow = function (e) {
    $(e).closest('tr').remove();
}
clearAttachmentInfo = function () {
    $('#ddlDocumentType').prop('selectedIndex', 0);
    $('#fuAttachment').val('');
}

clearControls = function () {
    $('input').val('');
    $('select').val('');
    $('#DIVInfo').hide();
    $("#dtAttachmentList tbody tr").remove();
}

var saveAttachmentFinally = function () {
    var IsExists = false;
    var timeStamp = new Date().getTime();
    var arrAttachmentInfo = [];
    var imageFile = new FormData();
    $("#dtAttachmentList tbody tr").each(function () {
        if ($(this).find('.fuAttachment').val() != "") {
            IsExists = true;
            arrAttachmentInfo.push({
                ducumentTypeId: $(this).find('.td_DocumentTypeId').text(),
                Attachment: timeStamp + '_' + $(this).find('.fuAttachment').val().split('\\').pop()
            });
            var files = $(this).find('.fuAttachment').get(0).files;
            imageFile.append(files[0].name, files[0]);
        }
    });
    if (IsExists == false) {
        alert('Add Attachment!!')
        return;
    }
    var obj = {
        studentCode: $('#txtStudentCode').val().split('-')[0],
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        studentAttachmentInfo: arrAttachmentInfo
    }
    $.ajax({
        url: baseURL + "AddStudentAttachmentInfo/InsertStudentAttachmentInfo",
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
                $.ajax({
                    url: "../FileUploadHandler.ashx?timestamp=" + timeStamp,
                    data: imageFile,
                    processData: false,
                    contentType: false,
                    type: 'POST',
                    success: function (data) {
                    },
                    error: function (errorData) {
                        $('.result-message').html("there was a problem in uploading the file.").show();
                    }
                });
                alert('Attachment Saved Successfully !!');
                clearControls();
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

