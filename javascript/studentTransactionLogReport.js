$(document).ready(function () {
    getAutoCompleteList();
});
// For Reset
var clearAllControls = function () {
    window.location.reload();
}
// Get student Report 
var getStudentTransactionLogReport = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        fromdate: $('#dateFrom').val() || null,
        todate: $('#dateTo').val() || null,
        studentId: $('#txtStudentCode').val().split('-')[0] || null,
    }
    $.ajax({
        url: baseURL + "studentTransactionLog/getallstudentTransactionLog",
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
                $("#dtStudentInfoList tbody tr").remove();
                var row = $("#dtStudentInfoList thead tr:last").clone();
                $.each(response.responseValue.studentTransactionLog, function (i) {
                    var todate = $('#dateTo').val();
                    $('#spntoDate').html(todate.split("-")[2] + '-' + todate.split("-")[1] + '-' + todate.split("-")[0]);
                    var fdate = $('#dateFrom').val();
                    $('#spnfromDate').html(fdate.split("-")[2] + '-' + fdate.split("-")[1] + '-' + fdate.split("-")[0]);
                    $('.td_srno', row).text(i + 1);
                    $('.td_course', row).text(this.courseName);
                    $('.td_studentId', row).text(this.studentId);
                    $('.td_studentName', row).text(this.studentName);
                    $('.td_action', row).text(this.action);
                    $('.td_description', row).text(this.description);
                    var link = '<a href="javascript:void(0)" onClick="getFileTypeFromUrl(\'' + this.photo + '\')" class="fa fa-eye" title="View"></a>';
                    $('.td_photo', row).html(link);
                    $('.td_date', row).html(this.entrydate);
                    $("#dtStudentInfoList tbody").append(row);
                    row = $("#dtStudentInfoList thead tr:last").clone();
                });
            }
            else {
                alert("No record Found!!")
                $("#dtStudentInfoList tbody tr").remove();
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// For Search Button
function getFileTypeFromUrl(url) {
    const fileExtension = url.split('.').pop().toLowerCase();
   if (['jpg', 'jpeg', 'png', 'gif'].includes(fileExtension)) {
        showImagePreview(url)
        console.log('image')
        //return 'image';
    } else {
        // If the file extension is not recognized as PDF or image, you can handle it accordingly.
        // For example, return 'unknown' or handle other file types.
        console.log('unknown')
        return 'unknown';
    }
}
// Function to display the image preview
function showImagePreview(imageUrl) {
    $('#image').html('Image')
    const imagePreviewContainer = $("#imagePreviewContainer");
    imagePreviewContainer.html(`<img src="${imageUrl}" alt="Image Preview" style="max-width: 100%; max-height:550px;">`);
    $('#imagePreviewModal').modal('show');
}
// Student Name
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

