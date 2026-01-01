$(document).ready(function () {
    getDepartmentList();
    getExternalGuideDetails();
});

//Bind Department List in ddl//
var getDepartmentList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem("userDetails")).userId
    }

    $.ajax({
        url: baseURL + "CoGuide/GetDepartmentList",
        method: "POST",
        data: JSON.stringify(obj),
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            $('#ddlDept option').remove();
            $('#ddlDept').append($('<option value="">--Select--</option>'));
            $.each(response.responseValue.departmentList, function () {
                $('#ddlDept').append($('<option value="' + this.deptId + '">' + this.deptName + '</option>'));
            });
        }, complete: function () {
        }, error: function () {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//---Get External CoGuide Details---//
var getExternalGuideDetails = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem("userDetails")).userId
    }
    $.ajax({
        url: baseURL + "CoGuide/getExternalGuideDetails",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $("#externalGuide tbody tr").remove();
                var row = $("#externalGuide thead tr").clone();
                var sno;
                $.each(response.responseValue.getExternalGuideDetails, function () {
                    sno++;
                    $('.td_id', row).html(sno);
                    $('.td_department', row).html(this.department);
                    $('.td_facultyName', row).html(this.facultyName);
                    $('.td_institueName', row).html(this.collegeName);
                    $('#externalGuide tbody').append(row);
                    row = $('#externalGuide thead tr:last').clone();
                });
            }
            else {
                $("#externalGuide tbody tr").remove();
            }
        }, error: function (error) {
            console.log(error.responseJSON);
        },failure: function (data) {
            console.log(data);
        }
    });
}
//---Submit External CoGuide Details---//
var submitExternalGuide = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem("userDetails")).userId,
        departmentId: $('#ddlDept').val(),
        facultyName: $('#facultyName').val(),
        instituteName: $('#instituteName').val(),
    }
    if ($('#ddlDept').val() == '') {
        alert("Please Select Department!!");
        return false;
    }
    if ($('#facultyName').val() == '') {
        alert("Please Provide FacultyName!!");
        return false;
    }
    if ($('#instituteName').val() == '') {
        alert("Please Provide InstituteName!!");
        return false;
    }
    $.ajax({
        url: baseURL + "CoGuide/InsertExternalGuide",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json;charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            alert("Record Inserted Successfully");
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        }
    });
}
//---Reset----//
var clearAllControls = function () {
    $('#ddlDept').val('');
    $('#facultyName').val('');
    $('#instituteName').val('');
}