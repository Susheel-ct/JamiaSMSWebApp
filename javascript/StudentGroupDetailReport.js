$(document).ready(function () {
    getgroupList();
});

//FOR GROUP LIST//
var getgroupList = function () {
    $('#group option').remove();
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    $.ajax({
        url: baseURL + "GroupMaster/GetAllGroupMaster",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
           if (response.status == 1) {
               $('#group option').remove();
                $('#group').append($('<option value="" disabled selected>Class Group</option>'));
                $.each(response.responseValue.groupMaster, function () {
                   $('#group').append($('<option value="' + this.id + '">' + this.groupName + '</option>'));
                });
            }
            else {
            }
            clearControls();
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND DATA IN TABLE//
var getstudentgroupdetail = function () {
  
    var obj = {
        groupId: $('#group option:selected').val() || null,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "StudentGroupDetail/getstudentGroupDetail",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $("#dtStudentReport tbody tr").remove();
                var row = $("#dtStudentReport thead tr").clone();
                $.each(response.responseValue.studentdetail, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_studentDevice', row).text(this.punchingId);
                    $('.td_name', row).text(this.name);
                    $('.td_classGroup', row).text(this.groupname);
                    $('.selfMobileNo', row).text(this.studentMobileNo);
                    $('.parentMobileNo', row).text(this.parentMobileNo);
                    $("#dtStudentReport tbody").append(row);
                    row = $("#dtStudentReport thead tr:last").clone();
                    $('#StudentReport').show();
                });
            }
            else {
                $("#dtStudentReport tbody tr").remove();
               
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}


