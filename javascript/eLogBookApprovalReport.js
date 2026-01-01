$(document).ready(function () {
    getCourseList();
});
var initMultiselect = function () {
    $("#ddlCourse").multiselect('destroy');
    $('#ddlCourse').multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: true,
        nonSelectedText: 'Select Course',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300
    });
    $("#ddlCourse").prop('selectedIndex', -1);
    $('#ddlCourse').multiselect('refresh');
};

// BIND COURSE IN DROPDOWN LIST //
var getCourseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCourse option').remove();
       /*     $('#ddlCourse').append($('<option value="">Course*</option>'));*/
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            initMultiselect();
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// For Get Data (P.G Coordinator Approval) //
var getApprovalReport = function () {
    //if ($('#ddlCourse').val() == '') {
    //    alert("Please provide Course detail!!")

    //}
    if ($('#dateFrom').val() == '') {
        alert("Please provide from date detail!!")
        return;

    }
    if ($('#dateTo').val() == '') {
        alert("Please provide To date detail!!")
        return;

    }
    var courseId = null;
    course = $("#ddlCourse").val();
    if (course == null) {
        courseId = '';
    }
    else {
        courseId = course.toString();
    }
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        role: JSON.parse(localStorage.getItem('userDetails')).role,
        courseIdList: courseId,
        fromdate: $('#dateFrom').val(),
        todate: $('#dateTo').val(),
        isApproved: $('#ddlApprovalStatus').val()
    }
    $.ajax({
        url: baseURL + "activityMaster/getElogApprovalReport",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            $('.commontbl').show();
            if (response.status == 1) {
                $('#dtELogBookapprovalList tbody tr').remove();
                var row = $('#dtELogBookapprovalList thead tr').clone();
                $.each(response.responseValue.activitylist, function (i) {
                    if (this.pgApprovalStatus == 'Approved') {
                        $('.td_CoordinatorapprovalStatus', row).html('<span style="color:green;font-weight: bolder;"> ' + this.pgApprovalStatus + '  </span>')
                    }
                    if (this.pgApprovalStatus == 'Reject') {
                        $('.td_CoordinatorapprovalStatus', row).html('<span style="color:red;font-weight: bolder;"> ' + this.pgApprovalStatus + '  </span>')
                    }
                    if (this.pgApprovalStatus == 'Pending') {
                        $('.td_CoordinatorapprovalStatus', row).html('<span style="color:orange;font-weight: bolder;"> ' + this.pgApprovalStatus + '  </span>')
                    }

                    if (this.hodApprovalStatus == 'Approved') {
                        $('.td_HODapprovalStatus', row).html('<span style="color:green;font-weight: bolder;"> ' + this.hodApprovalStatus + '  </span>')
                    }
                    if (this.hodApprovalStatus == 'Reject') {
                        $('.td_HODapprovalStatus', row).html('<span style="color:red;font-weight: bolder;"> ' + this.hodApprovalStatus + '  </span>')
                    }
                    if (this.hodApprovalStatus == 'Pending') {
                        $('.td_HODapprovalStatus', row).html('<span style="color:orange;font-weight: bolder;"> ' + this.hodApprovalStatus + '  </span>')
                    }
                    $('.td_id', row).html(this.id);
                    $('.td_srno', row).html(i + 1);
                    $('.td_course', row).html(this.courseName);
                    $('.td_studentName', row).html(this.studentName);
                    $('.td_activity', row).html(this.activityName);
                    $('.td_subactivity', row).html(this.subActivityName);
                  /*  $('.td_todate', row).html(this.date.split("T")[0]);*/
                    $('.td_title', row).html(this.title);
                    $('.td_moderator', row).html(this.moderater);
                   /* $('.td_CoordinatorapprovalStatus', row).html(this.pgApprovalStatus);*/
                    $('.td_CoordinatorapprovalDate', row).html(this.isPGapprovedDate);
                    $('.td_Cordremark', row).html(this.remarkPG);
                   /* $('.td_HODapprovalStatus', row).html(this.hodApprovalStatus);*/
                    $('.td_HODremark', row).html(this.remarkHOD);
                    $('.td_HODapprovalDate', row).html(this.isHODapprovedDate);
                    $('.td_supervisorName', row).html(this.supervisorName);
                    $('.td_coSupervisorName', row).html(this.coSupervisorName);
                    $('.td_hospitalName', row).html(this.hospitalName);
                    $('#dtELogBookapprovalList tbody').append(row);
                    row = $('#dtELogBookapprovalList tbody tr:last').clone();
                });
            }
            else {
                $('#dtELogBookapprovalList tbody').html("<tr><td colspan=19 style='text-align:center;color:red'>No Record Found</td></tr>");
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
    window.location.reload();
}