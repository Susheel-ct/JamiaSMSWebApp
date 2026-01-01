//--For Student Approval --//
$(document).ready(function () {
    getPGApproval();
    getHODApproval();
    getFacultyApproval();
    $(".close-button").click(function () {
        $(".modal").hide();
        clearAllControls();
    });
});
//--For Reset--//
var clearAllControls = function () {
    window.location.reload();
}
// For Get Data (P.G Coordinator Approval) //
var getPGApproval = function () {
    var Coordinator = '';
    const roles = JSON.parse(localStorage.getItem('userDetails')).role;
    console.log("roll:", roles)
    if (roles === 'Admin') {
        Coordinator = 'Admin';
    } else {
        Coordinator = 'Coordinator'
    }
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        role: Coordinator
    }
    $.ajax({
        url: baseURL + "activityMaster/getCoordinatorApproval",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtLogBookList tbody tr').remove();
                var row = $('#dtLogBookList thead tr').clone();
                console.log("Coordinate:", response.responseValue.activitylist)
                $.each(response.responseValue.activitylist, function (i) {
                    $('.td_id', row).html(this.id);
                    $('.td_srno', row).html(i + 1);
                    $('.td_studentName', row).html(this.studentName);
                    $('.td_activity', row).html(this.activityName);
                    $('.td_course', row).html(this.courseName);
                    $('.td_subactivity', row).html(this.subActivityName);
                    $('.td_todate', row).html(this.date.split("T")[0]);
                    $('.td_title', row).html(this.title);
                    $('.td_moderator', row).html(this.moderater);
                    $('.td_patientName', row).html(this.patienceId);
                    $('.td_patienttype', row).html(this.patientType);
                    if (this.facultyApprovalStatus == 'Approved') {
                        $('.td_FacultyapprovalStatus', row).html('<span style="color:green;font-weight: bolder;"> ' + this.facultyApprovalStatus + '(' + this.facultyApprovedDate+')  </span>')
                        $('.td_selectAll', row).html('<input style="float:center;text-align:center" type="checkbox" class="checkbox" name="languages"/>');
                    }
                    if (this.facultyApprovalStatus == 'Reject') {
                        $('.td_FacultyapprovalStatus', row).html('<span style="color:red;font-weight: bolder;"> ' + this.facultyApprovalStatus + '  </span>')
                        $('.td_selectAll', row).html('');
                    }
                    if (this.facultyApprovalStatus == 'Pending') {
                        $('.td_FacultyapprovalStatus', row).html('<span style="color:orange;font-weight: bolder;"> ' + this.facultyApprovalStatus + '  </span>')
                        $('.td_selectAll', row).html('');
                    }
                    //console.log('facultyApprovalStatus', this.facultyApprovalStatus)
                   
                    $('.td_Facultyremark', row).html(this.remarkFaculty);
                    if (this.fileName == '') {
                        $('.td_attachment', row).html('');
                    }
                    else {
                        $('.td_attachment', row).html('<a href="javaScript:void(0)" style="color:black" onClick="getFileTypeFromUrl(\'' + this.fileNameurl + '\')" class="fa fa-eye fa-lg" id="no_image">');
                    }
                    $('.td_remark', row).html('<input type="text" class="remark col-md-12 inputFeild" id="txtremarkPG' + i + '" ></input>');
                   
                    $('#dtLogBookList tbody').append(row);
                    row = $('#dtLogBookList tbody tr:last').clone();
                });
            }
            else {
                $('#dtLogBookList tbody').append('<tr><td colspan=12 style="text-align:center;color:red">No Record Found</td></tr>');
                clearControls();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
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
//For Approve or Reject in bulk (PG)//
var approveAndRejectBulkPG = function (i) {
    var dtcourseActivityList = [];
    var sno = 0;
    var chk = $('#dtLogBookList').find('.checkbox').is(":checked");
    if (chk == false) {
        //console.log(chk);
        alert(' Please Select checkbox!!')
        $("#dtLogBookList tbody tr").show();
        return;
    }
    if (i == "1") {
        $('#dtLogBookList tbody tr').each(function (i) {
            sno++
            if ($(this).find('.checkbox').is(":checked") == true) {
                dtcourseActivityList.push({
                    id: parseInt($(this).find('.td_id').text()),
                    isPGapproved: 1,
                    isPGapprovedBy: JSON.parse(localStorage.getItem('userDetails')).userId,
                    remarkPG: $(this).find('#txtremarkPG' + i + '').val()
                });
            }
        })
    }
    else if (i == "2") {
        $('#dtLogBookList tbody tr').each(function (i) {
            sno++
            if ($(this).find('.checkbox').is(":checked") == true) {
                dtcourseActivityList.push({
                    id: parseInt($(this).find('.td_id').text()),
                    isPGapproved: 2,
                    isPGapprovedBy: JSON.parse(localStorage.getItem('userDetails')).userId,
                    remarkPG: $('#txtremarkPG' + i + '').val()
                });
            }
        })

    }
    var obj = {
        courseActivityList: JSON.stringify(dtcourseActivityList),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    console.log("PG Approved:",JSON.stringify(dtcourseActivityList))
    $.ajax({
        url: baseURL + "activityMaster/approvedandrejectPG",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            //console.log(response)
            if (response.status == 1) {
                getPGApproval();

                $("#dtLogBookList tbody tr").remove();
                alert('Successfully Saved!!');
                clearAllControls();
            }
            else {
                alert('Not Approve !!');
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// For Get Data (HOD Approval) //
var getHODApproval = function () {

    var hod = '';   
    const roles = JSON.parse(localStorage.getItem('userDetails')).role;
    console.log("roll:", roles)
    if (roles === 'Admin') {
        hod = 'Admin';
    } else {
        hod = 'HOD'
    }
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        role: hod
    }
    $.ajax({
        url: baseURL + "activityMaster/getHODApproval",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtLogBookapprovalList tbody tr').remove();
                var row = $('#dtLogBookapprovalList thead tr').clone();
                console.log('HOD:', response.responseValue.activitylist)
                $.each(response.responseValue.activitylist, function (i) {
                    if (this.pgApprovalStatus == 'Approved' ) {
                        $('.td_approvalStatus', row).html('<span style="color:green;font-weight: bolder;"> ' + this.pgApprovalStatus + ' (' + this.pgApprovedDate+') </span>')
                        $('.td_selectAll', row).html('');
                    }
                    if (this.pgApprovalStatus == 'Reject') {
                        $('.td_approvalStatus', row).html('<span style="color:red;font-weight: bolder;"> ' + this.pgApprovalStatus + '  </span>')
                        $('.td_selectAll', row).html('');
                    }
                    if (this.pgApprovalStatus == 'Pending') {
                        $('.td_approvalStatus', row).html('<span style="color:orange;font-weight: bolder;"> ' + this.pgApprovalStatus + '  </span>')
                        $('.td_selectAll', row).html('');
                    }
                    //console.log('pgApprovalStatus', this.pgApprovalStatus)
                    if (this.facultyApprovalStatus == 'Approved') {
                        $('.td_facultyapprovalStatus', row).html('<span style="color:green;font-weight: bolder;"> ' + this.facultyApprovalStatus + ' (' + this.facultyApprovedDate +')  </span>')
                        $('.td_selectAll', row).html('');
                    }
                    if (this.facultyApprovalStatus == 'Reject') {
                        $('.td_facultyapprovalStatus', row).html('<span style="color:red;font-weight: bolder;"> ' + this.facultyApprovalStatus + '  </span>')
                        $('.td_selectAll', row).html('');
                    }
                    if (this.facultyApprovalStatus == 'Pending') {
                        $('.td_facultyapprovalStatus', row).html('<span style="color:orange;font-weight: bolder;"> ' + this.facultyApprovalStatus + '  </span>')
                        $('.td_selectAll', row).html('');
                    }
                    if (this.pgApprovalStatus == 'Approved' && this.facultyApprovalStatus == 'Approved') {
                        $('.td_selectAll', row).html('<input style="float:center;text-align:center" type="checkbox" class="checkbox" name="languages"/>');
                    }
                    //console.log('facultyApprovalStatus', this.facultyApprovalStatus)
                    $('.td_id', row).html(this.id);
                    $('.td_srno', row).html(i + 1);
                    $('.td_studentName', row).html(this.studentName);
                    $('.td_activity', row).html(this.activityName);
                    $('.td_course', row).html(this.courseName);
                    $('.td_subactivity', row).html(this.subActivityName);
                    $('.td_todate', row).html(this.date.split("T")[0]);
                    $('.td_title', row).html(this.title);
                    $('.td_moderator', row).html(this.moderater);
                    $('.td_patientName', row).html(this.patienceId);
                    $('.td_patienttype', row).html(this.patientType);
                    $('.td_Cordremark', row).html(this.remarkPG);
                    $('.td_facultyremark', row).html(this.remarkFaculty);
                    if (this.fileName == '') {
                        $('.td_attachment', row).html('');
                    }
                    else {
                        $('.td_attachment', row).html('<a href="javaScript:void(0)" style="color:black" onClick="getFileTypeFromUrl(\'' + this.fileNameurl + '\')" class="fa fa-eye fa-lg" id="no_image">');
                    }
                   // $('.td_approvalStatus', row).html(this.pgApprovalStatus);
                    $('.td_remark', row).html('<input type="text" class="remark col-md-12 inputFeild" id="txtremark' + i + '" ></input>');
                    $('#dtLogBookapprovalList tbody').append(row);
                    row = $('#dtLogBookapprovalList tbody tr:last').clone();
                });
            }
            else {
                $('#dtLogBookapprovalList tbody').append('<tr><td colspan=14 style="text-align:center;color:red">No Record Found</td></tr>');
                clearControls();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//For Approve or Reject in bulk (HOD)//
var approveAndRejectBulkHOD = function (i) {
    var dtcourseActivityList = [];
    var sno = 0;
    var chk = $('#dtLogBookapprovalList').find('.checkbox').is(":checked");
    if (chk == false) {
        //console.log(chk);
        alert(' Please Select checkbox!!')
        $("#dtLogBookapprovalList tbody tr").show();
        return;
    }
    if (i == "1") {
        $('#dtLogBookapprovalList tbody tr').each(function (i) {
            sno++
            if ($(this).find('.checkbox').is(":checked") == true) {
                dtcourseActivityList.push({
                    id: parseInt($(this).find('.td_id').text()),
                    isHODapproved: 1,
                    isPGapprovedBy: JSON.parse(localStorage.getItem('userDetails')).userId,
                    remarkHOD: $(this).find('#txtremark' + i + '').val()
                });
            }
        })
    }
    else if (i == "2") {
        $('#dtLogBookapprovalList tbody tr').each(function (i) {
            sno++
            if ($(this).find('.checkbox').is(":checked") == true) {
                dtcourseActivityList.push({
                    id: parseInt($(this).find('.td_id').text()),
                    isHODapproved: 2,
                    isHODapprovedBy: JSON.parse(localStorage.getItem('userDetails')).userId,
                    remarkHOD: $(this).find('#txtremark' + i + '').val()
                });
            }
        })

    }
    var obj = {
        courseActivityList: JSON.stringify(dtcourseActivityList),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    //console.log(JSON.stringify(dtcourseActivityList))
    $.ajax({
        url: baseURL + "activityMaster/approvedandrejectHOD",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            //console.log(response)
            if (response.status == 1) {
                getHODApproval();
                $("#dtLogBookapprovalList tbody tr").remove();
                alert('Successfully Saved!!');
                clearAllControls();
            }
            else {
                alert('Not Approve !!');
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//For Get Approval or Rejecte in Faculty
var getFacultyApproval = function () {
    var Faculty = '';
    const roles = JSON.parse(localStorage.getItem('userDetails')).role;
    console.log("roll:", roles)
    if (roles === 'Admin') {
        Faculty = 'Admin';
    } else {
        Faculty ='Teacher'
    }   


    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        role: Faculty
    }
    console.log(searchObj);
    $.ajax({
        url: baseURL + "activityMaster/getFacultyApproval",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            console.log("Faculty:", response.responseValue)
            if (response.status == 1) {
                $('#dtLogBookFacultyapprovalList tbody tr').remove();
                var row = $('#dtLogBookFacultyapprovalList thead tr').clone();
                //console.log("Faculty:", response.responseValue.activitylist)
                $.each(response.responseValue.activitylist, function (i) {
                    if (this.facultyApprovalStatus == 'Approved') {
                        $('.td_approvalStatus', row).html('<span style="color:green;font-weight: bolder;"> ' + this.facultyApprovalStatus + '  </span>')
                        $('.td_selectAll', row).html('');
                    }
                    if (this.facultyApprovalStatus == 'Reject') {
                        $('.td_approvalStatus', row).html('<span style="color:red;font-weight: bolder;"> ' + this.facultyApprovalStatus + '  </span>')
                        $('.td_selectAll', row).html('');
                    }
                    if (this.facultyApprovalStatus == 'Pending') {
                        $('.td_approvalStatus', row).html('<span style="color:orange;font-weight: bolder;"> ' + this.facultyApprovalStatus + '  </span>')
                        $('.td_selectAll', row).html('<input style="float:center;text-align:center;" type="checkbox" class="checkbox" name="languages"/>');
                    }
                    //console.log('facultyApprovalStatus', this.facultyApprovalStatus)
                    $('.td_id', row).html(this.id);
                    $('.td_srno', row).html(i + 1);
                    $('.td_studentName', row).html(this.studentName);
                    $('.td_activity', row).html(this.activityName);
                    $('.td_course', row).html(this.courseName);
                    $('.td_subactivity', row).html(this.subActivityName);
                    $('.td_todate', row).html(this.date.split("T")[0]);
                    $('.td_title', row).html(this.title);
                    $('.td_moderator', row).html(this.moderater);
                    $('.td_patientName', row).html(this.patienceId);
                    $('.td_patienttype', row).html(this.patientType);
                    $('.td_Cordremark', row).html(this.remarkFaculty);
                    if (this.fileName == '') {
                        $('.td_attachment', row).html('');
                    }
                    else {
                        $('.td_attachment', row).html('<a href="javaScript:void(0)" style="color:black" onClick="getFileTypeFromUrl(\'' + this.fileNameurl + '\')" class="fa fa-eye fa-lg" id="no_image">');
                    }
                    // $('.td_approvalStatus', row).html(this.pgApprovalStatus);
                    $('.td_remark', row).html('<input type="text" class="remark col-md-12 inputFeild" id="txtremark' + i + '" ></input>');
                    $('#dtLogBookFacultyapprovalList tbody').append(row);
                    row = $('#dtLogBookFacultyapprovalList tbody tr:last').clone();
                });
            }
            else {
                $('#dtLogBookFacultyapprovalList tbody').append('<tr><td colspan=10 style="text-align:center;color:red">No Record Found</td></tr>');
                clearControls();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//For Approve or Reject in bulk (Faculty)//
var approveAndRejectBulkFaculty = function (i) {
    var dtcourseActivityList = [];
    var sno = 0;
    var chk = $('#dtLogBookFacultyapprovalList').find('.checkbox').is(":checked");
    if (chk == false) {
        //console.log(chk);
        alert(' Please Select checkbox!!')
        $("#dtLogBookFacultyapprovalList tbody tr").show();
        return;
    }
    if (i == "1") {
        $('#dtLogBookFacultyapprovalList tbody tr').each(function (i) {
            sno++
            if ($(this).find('.checkbox').is(":checked") == true) {
                dtcourseActivityList.push({
                    id: parseInt($(this).find('.td_id').text()),
                    isFacultyApproved: 1,
                    isFacultyApprovedBy: JSON.parse(localStorage.getItem('userDetails')).userId,
                    remarkFaculty: $(this).find('#txtremark' + i + '').val()
                });
            }
        })
    }
    else if (i == "2") {
        $('#dtLogBookFacultyapprovalList tbody tr').each(function (i) {
            sno++
            if ($(this).find('.checkbox').is(":checked") == true) {
                dtcourseActivityList.push({
                    id: parseInt($(this).find('.td_id').text()),
                    isFacultyApproved: 2,
                    isFacultyApprovedBy: JSON.parse(localStorage.getItem('userDetails')).userId,
                    remarkFaculty: $(this).find('#txtremark' + i + '').val()
                });
            }
        })

    }
    var obj = {
        courseActivityList: JSON.stringify(dtcourseActivityList),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    //console.log(JSON.stringify(dtcourseActivityList))
    $.ajax({
        url: baseURL + "activityMaster/approvedandrejectFaculty",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            //console.log(response)
            if (response.status == 1) {
                getFacultyApproval();
                $("#dtLogBookFacultyapprovalList tbody tr").remove();
                alert('Successfully Saved!!');
                clearAllControls();
            }
            else {
                alert('Not Approve !!');
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
$("#searchFilter").on("keyup", function () {
    var value = $(this).val().toLowerCase();

    $("#dtLogBookapprovalList tbody tr").each(function () {

        var name = $(this).find(".td_studentName").text().toLowerCase();
        var designation = $(this).find(".td_course").text().toLowerCase();
        var division = $(this).find(".td_activity").text().toLowerCase();
        var division = $(this).find(".td_title").text().toLowerCase();
        var division = $(this).find(".td_facultyapprovalStatus").text().toLowerCase();
        var division = $(this).find(".td_approvalStatus").text().toLowerCase();
        var division = $(this).find(".td_todate").text().toLowerCase();

        if (name.includes(value) || designation.includes(value) || division.includes(value)) {
            $(this).show();
        } else {
            $(this).hide();
        }
    });
    $("#dtLogBookList tbody tr").each(function () {

        var name = $(this).find(".td_studentName").text().toLowerCase();
        var designation = $(this).find(".td_course").text().toLowerCase();
        var division = $(this).find(".td_activity").text().toLowerCase();
        var division = $(this).find(".td_title").text().toLowerCase();
        var division = $(this).find(".td_facultyapprovalStatus").text().toLowerCase();
        var division = $(this).find(".td_approvalStatus").text().toLowerCase();
        var division = $(this).find(".td_todate").text().toLowerCase();

        if (name.includes(value) || designation.includes(value) || division.includes(value)) {
            $(this).show();
        } else {
            $(this).hide();
        }
    });
    $("#dtLogBookFacultyapprovalList tbody tr").each(function () {

        var name = $(this).find(".td_studentName").text().toLowerCase();
        var designation = $(this).find(".td_course").text().toLowerCase();
        var division = $(this).find(".td_activity").text().toLowerCase();
        var division = $(this).find(".td_title").text().toLowerCase();
        var division = $(this).find(".td_facultyapprovalStatus").text().toLowerCase();
        var division = $(this).find(".td_approvalStatus").text().toLowerCase();
        var division = $(this).find(".td_todate").text().toLowerCase();

        if (name.includes(value) || designation.includes(value) || division.includes(value)) {
            $(this).show();
        } else {
            $(this).hide();
        }
    });
});





