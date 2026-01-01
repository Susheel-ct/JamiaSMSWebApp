$(document).ready(function () {
    getDepartmentList();
    getInternalGuideDetails();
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


//---get Internal Guide Details---//
var getInternalGuideDetails = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem("userDetails")).userId
    }
    $.ajax({
        url: baseURL + "CoGuide/getInternalGuideDetails",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $("#internalGuide tbody tr").remove();
                var row = $("#internalGuide thead tr").clone();
                var sno = 0;
                $.each(response.responseValue.getinternalGuideDetails, function () {
                    sno++;
                    $('.td_id', row).html(sno);
                    $('.td_department', row).html(this.department);
                    $('.td_facultyName', row).html(this.facultyName);
                    $('.td_institueName', row).html(this.collegeName);
                    $('#internalGuide tbody').append(row);
                    row = $("#internalGuide thead tr:last").clone();
                });
            }
            else {
                $("#internalGuide tbody tr").remove();
            }
        },
        error: function (error) {
            console.log(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        }
    });
}
//-----Submit----//
var submitInternalGuide = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem("userDetails")).userId,
        departmentId: $('#ddlDept').val(),
        facultyName: $('#facultyName').val(),
        instituteName: $('#instituteName').val()
    }
    if ($('#ddlDept option:selected').val() == "") {
        alert("Please Select Department!!");
        return false;
    }
    if ($('#facultyName').val() == "") {
        alert("Please Provide Faculty Name!!");
        return false;
    }
    if ($('#instituteName').val() == "") {
        alert("Please Provide Institute Name!!");
        return false;
    }
    //Sending ajax post request to submit details
    $.ajax({
        url: baseURL + "CoGuide/InsertInternalGuide",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json;charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            alert("Record Inserted Successfully");
            clearAllControls();
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

//-----------Reset-------------//
var clearAllControls = function () {
    $('#ddlDept').val('');
    $('#facultyName').val('');
    $('#instituteName').val('');
}
