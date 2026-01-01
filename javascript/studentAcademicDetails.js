$(document).ready(function () {
    $(".close-button").click(function () {
        $(".modal").hide();
    });
    var now = new Date();
    var month = (now.getMonth() + 1);
    var day = now.getDate();
    if (month < 10)
        month = "0" + month;
    if (day < 10)
        day = "0" + day;
    var today = now.getFullYear() + '-' + month + '-' + day;
    $('#dateFrom').val(today);
    $('#dateTo').val(today);
    
});
//Show Personal Details of Student
var showpersonalDetail = function (id) {
    var searchObj = {
        id: id || localStorage.getItem("id"),
        fromdate: $('#dateFrom').val(),
        todate: $('#dateTo').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "studentAcademicDetails/getStudentAcadamicDetails",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                // Student Personal Detail
                $.each(response.responseValue.studentPersonalInfo, function (i) {
                    $('#viewfilePhoto').append('<img style="height:150px;border:1px solid;width:150px;border-radius:50%;" alt="No Photo Available" src="' + this.photo + '"/>');
                    $('.studentName').text(this.studentName);
                    $('.per_enrollmentNo').text(this.enrollmentNo);
                    $('.per_rollNo').text(this.rollNumber);
                    $('.per_dob').text(this.dob);
                    $('.per_gender').text(this.gender);
                    $('.per_maritalStatus').text(this.maritalStatus);
                    $('.per_domile').text(this.domicile);
                    $('.per_fatherName').text(this.fatherName);
                    $('.per_MotherName').text(this.motherName);
                    $('.per_language').text(this.preferredLanguage);
                    $('.per_religion').text(this.religion);
                    $('.per_category').text(this.category);
                    $('.per_bloodGroup').text(this.bloodGroup);
                    $('.per_mobileNo').text(this.mobileNo);
                    $('.per_batch').text(this.batch);
                    $('.per_course').text(this.course);
                    $('.per_college').text(this.college);
                    $('.per_studentId').text(this.studentId);
                    $('.per_punching').text(this.punchingId);
                    $('.perAddress').text(this.currentAddress); 		
                    $('.per_medicalCondition').text(this.medicalCondition);
                    $('.per_dietaryRestriction').text(this.dietaryRestrictions);
                    $('.per_socioEconomic').text(this.socioEconomicBackground);
                });
                // Student Gaurdian Detail
                $('#dtGuardianInfo tbody tr').remove();
                var row = $('#dtGuardianInfo thead tr').clone();
                $.each(response.responseValue.studentGaurdianInfo, function (i) {
                    $('.td_guarRelation', row).html(this.relation)
                    $('.td_guarName', row).html(this.guardianName)
                    $('.td_guarOccupation', row).html(this.occupation)
                    $('.td_guarMobile', row).html(this.mobile)
                    $('.td_guarE-mail', row).html(this.email)
                    $('#dtGuardianInfo tbody').append(row);
                    row = $('#dtGuardianInfo tbody tr:last').clone();
                });
                   // Student Education Detail
                $('#dtPreEducationInfoList tbody tr').remove();
                var row = $('#dtPreEducationInfoList thead tr').clone();
                $.each(response.responseValue.studentEducationInfo, function (i) {
                    $('.td_eduExam', row).html(this.nameOfDegree)
                    $('.td_eduBoard', row).html(this.board)
                    $('.td_eduSubject', row).html(this.subjects)
                    $('.td_eduYear', row).html(this.passingYear)
                    $('.td_eduPercentage', row).html(this.totalPercentage)
                    $('.td_eduMax', row).html(this.maxMarks)
                    $('.td_eduMin', row).html(this.minMarks)
                    $('#dtPreEducationInfoList tbody').append(row);
                    row = $('#dtPreEducationInfoList tbody tr:last').clone();
                });
                // Student Document Detail
                $('#dtdocumentList tbody tr').remove();
                var row = $('#dtdocumentList thead tr').clone();
                $.each(response.responseValue.studentAttachmentInfo, function (i) {
                    $('.td_documentName', row).html(this.documentType)
                    $('.td_Attachment', row).html('<a href="javaScript:void(0)" style="color:black" onClick="getFileTypeFromUrl(\'' + this.attachment + '\')" class="fa fa-eye fa-lg" id="no_image">');
                    $('#dtdocumentList tbody').append(row);
                    row = $('#dtdocumentList tbody tr:last').clone();
                });
                // Student Attendance Detail
                //$('#dtAttendace tbody tr').remove();
                //var row = $('#dtAttendace thead tr:last').clone();
                //$.each(response.responseValue.attendanceDetails, function (i) {
                //    $('.td_date', row).html(this.scheduleDate)
                //    $('.td_attStatus', row).html(this.attendanceStatus)
                //    $('.td_subject', row).html(this.subjectName)
                //    $('.td_topic', row).html('')
                //    $('.td_time', row).html(this.scheduleTime)
                //    $('#dtAttendace tbody').append(row);
                //    row = $('#dtAttendace tbody tr:last').clone();
                //});
            }
            else {
                $('#dtAttendace  tbody tr').remove();
                alert("No Record Found!!");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var showAttendanceDetail = function (id) {
    var searchObj = {
        id: id || localStorage.getItem("id"),
        fromdate: $('#dateFrom').val(),
        todate: $('#dateTo').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "studentAcademicDetails/getStudentAcadamicDetails",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                // Student Attendance Detail
                $('#dtAttendace tbody tr').remove();
                var row = $('#dtAttendace thead tr:last').clone();
                $.each(response.responseValue.attendanceDetails, function (i) {
                    $('.td_date', row).html(this.scheduleDate)
                    $('.td_attStatus', row).html(this.attendanceStatus)
                    $('.td_subject', row).html(this.subjectName)
                    $('.td_topic', row).html('')
                    $('.td_time', row).html(this.scheduleTime)
                    $('#dtAttendace tbody').append(row);
                    row = $('#dtAttendace tbody tr:last').clone();
                });
            }
            else {
                $('#dtAttendace  tbody tr').remove();
                alert("No Record Found!!");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

//var showAttendanceDetail = function (id) {
//    var searchObj = {
//        id: id,
//        fromdate: $('#dateFrom').val(),
//        todate: $('#dateTo').val()
//    }
//    $.ajax({
//        url: baseURL + "studentAcademicDetails/getStudentAttendanceDetails",
//        method: "POST",
//        data: searchObj,
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
//        },
//        success: function (response) {
//            if (response.status == 1) {
//                // Student Attendance Detail
//                $('#dtAttendace tbody tr').remove();
//                var row = $('#dtAttendace thead tr:last').clone();
//                $.each(response.responseValue.attendanceDetails, function (i) {
//                    $('.td_date', row).html(this.scheduleDate)
//                    $('.td_attStatus', row).html(this.attendanceStatus)
//                    $('.td_subject', row).html(this.subjectName)
//                    $('.td_topic', row).html('')
//                    $('.td_time', row).html(this.scheduleTime)
//                    $('#dtAttendace tbody').append(row);
//                    row = $('#dtAttendace tbody tr:last').clone();
//                });
//            }
//            else {
//                $('#dtAttendace  tbody tr').remove();
//                alert("No Record Found!!");
//            }
//        }, complete: function () {
//        }, error: function (error) {
//            alert(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });
//}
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
    const fileExtension = url.split('.').pop().toLowerCase();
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
        alert("No image Found")
        // If the file extension is not recognized as PDF or image, you can handle it accordingly.
        // For example, return 'unknown' or handle other file types.
        console.log('unknown')
        return 'unknown';
    }
}
//--For Reset--//
var clearAllControls = function () {
    window.location.reload();
}

