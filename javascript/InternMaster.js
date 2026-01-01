$(document).ready(function () {
    
    getAutoCompleteList();
    bindTime();
    getInternDetails();
    getInternDepartmentDetails();
    getInternDesignationDetails();
    getInternLocationDetails();
    getAllWeekDays();
    GetAllInternDetails();
});

var getAutoCompleteList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        studentCode: $("#txtStudentCodeSearch").val(),

    }
    var arrAvailableTags = [];
    $.ajax({
        url: baseURL + "InternMaster/GetAllStudentByStudentCode",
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
        },
        complete: function () {
            $("#txtStudentCodeSearch").autocomplete({
                source: arrAvailableTags
            });

            if ($("#txtStudentCodeSearch").val() != "") {
            }
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var studentId = 0;
var getStudentDetails = function () {
    var obj = {
        studentCode: $('#txtStudentCodeSearch').val().split('-')[0],

    }
    $.ajax({
        url: baseURL + "InternMaster/GetStudentById",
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
                val = response.responseValue.studentMaster[0];
                /* alert(val.id)*/
                studentId = val.id;
                $('#txtempname').val(val.studentDetails);
                $('#txtPunchID').val(val.studentPunchingId);
                $('#txtempid').val(val.studentPunchingId);
                $('#txtmobno1').val(val.mobileNo);
                $('#txtmobno2').val(val.alternateMobile);
                $('#txtemailid').val(val.emailId);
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
var submitStudentDetails = function () {
    if ($('#txtdoj').val() == "" || $('#txtdoj').val() == null) {
        alert("Please Fill Doj Field!!");
        return;
    }

    var obj = {
        EmpId: $('#txtempid').val(),
        PunchId: $('#txtPunchID').val(),
        EmpName: $('#txtempname').val(),
        DOJ: $('#txtdoj').val(),
        Department: $('#ddldepartment').val(),
        Designation: $('#ddldesignation').val(),
        LCCenterId: $('#ddllccenterid').val(),
        Mob1: $('#txtmobno1').val(),
        Mob2: $('#txtmobno2').val(),
        EmailId: $('#txtemailid').val(),
        IShiftFixed: $('#ddlshiftfixed').val(),
        WeekOff: $('#ddlweekoff').val() ,
        ShiftId: $('#ddlshifttiming').val(),
        studentId: studentId,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "InternMaster/InsertInternDetails",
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
                alert("Save Successfully!!");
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
//Insert intern department
var insertInternDepartment = function () {

    var obj = {
        deptName: $('#txtDepartmentName').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "InternMaster/InsertInternDepartment",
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
                alert("Save Successfully!!");
                getInternDepartmentDetails();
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
//Insert intern designation
var insertInternDesignation = function () {

    var obj = {
        designame: $('#txtDesignation').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "InternMaster/InsertInternDesignation",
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
                alert("Save Successfully!!");
                getInternDesignationDetails();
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
//Insert intern locationCostCenter
var insertInternLocation = function () {

    var obj = {
        lcname: $('#txtlcentername').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "InternMaster/InsertInternLocation",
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
                alert("Save Successfully!!");
                getInternLocationDetails();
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
//Insert intern shift
var insertInternShift = function () {
    var ddltohour = document.getElementById("ddltohour");
    var ddlfromhour = document.getElementById("ddlfromhour");
    var diff = 0;

    var toHour = parseInt(ddltohour.options[ddltohour.selectedIndex].text, 10);
    var fromHour = parseInt(ddlfromhour.options[ddlfromhour.selectedIndex].text, 10);

    if (toHour >= fromHour) {
        diff = toHour - fromHour;
    } else {
        diff = (toHour + 24) - fromHour;
    }

    if (diff >= 6) {
        var shiftFrom = $('#ddlfromhour').val() + ':' + $('#ddlfromminutes').val() + ":00";
        var shiftto = $('#ddltohour').val() + ':' + $('#ddltominute').val() + ":00";
        var obj = {
            shiftdesc: $('#txtShiftDescription').val(),
            shiftfrom: shiftFrom,
            shiftto: shiftto,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        $.ajax({
            url: baseURL + "InternMaster/InsertInternShift",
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
                    alert("Save Successfully!!");
                    getInternDetails();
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
    else {
        alert("Shift timing cannot be less than 6 hours");
    }

}
 
// get intern shift 
var getInternDetails = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "InternMaster/GetInternShiftMaster",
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
                $("#internShiftDetails tbody tr").remove();
                var row = $("#internShiftDetails thead tr").clone();
                $.each(response.responseValue.internMaster, function (i) {
                    $('.td_Sno', row).text(i + 1);
                    $('.td_shiftDesc', row).text(this.shiftdesc);
                    $('.td_from', row).text(this.shiftfrom);
                    $('.td_to', row).text(this.shiftto);
                    $('.td_IsEndNextDay', row).text(this.isendnextday);
                    $('.td_Action', row).html('');
                       /* $('.td_action', row).html('<a href="javascript:;" onclick="getSubjectById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteSubjectMaster(' + this.id + ')" ><img src="../images/dustbin.png" title="Delete"></a>');*/
                    $("#internShiftDetails tbody").append(row);
                    row = $("#internShiftDetails thead tr:last").clone();
                    });
                               
                var ddlshifttiming = document.getElementById("ddlshifttiming");
                if (ddlshifttiming) {
                    // Create a new option element for the default "Course*" option
                    var defaultOption = document.createElement("option");
                    defaultOption.text = "Select";
                    defaultOption.value = ""; // Set value if needed
                    ddlshifttiming.appendChild(defaultOption);
                    // Iterate over the internMaster array and create option elements for each item
                    $.each(response.responseValue.internMaster, function (i, item) {
                        var option = document.createElement("option");
                        option.value = item.id; // Set the value attribute
                        option.text = item.shiftdesc; // Set the text content
                        ddlshifttiming.appendChild(option);
                    });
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
// get intern Department 
var getInternDepartmentDetails = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "InternMaster/GetInternDepartmentMaster",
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
                $("#tblDepartment tbody tr").remove();
                var row = $("#tblDepartment thead tr").clone();
                $.each(response.responseValue.departmentMaster, function (i) {
                    $('.td_sno', row).text(i + 1);
                    $('.td_deptName', row).text(this.deptname);
                
                    $('.td_Action', row).html('');
                    /* $('.td_action', row).html('<a href="javascript:;" onclick="getSubjectById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteSubjectMaster(' + this.id + ')" ><img src="../images/dustbin.png" title="Delete"></a>');*/
                    $("#tblDepartment tbody").append(row);
                    row = $("#tblDepartment thead tr:last").clone();
                });
                

                var ddldepartment = document.getElementById("ddldepartment");
                if (ddldepartment) {
                    // Create a new option element for the default "Course*" option
                    var defaultOption = document.createElement("option");
                    defaultOption.text = "--Select--";
                    defaultOption.value = ""; // Set value if needed
                    ddldepartment.appendChild(defaultOption);
                    // Iterate over the internMaster array and create option elements for each item
                    $.each(response.responseValue.departmentMaster, function (i, item) {
                        var option = document.createElement("option");
                        option.value = item.id; // Set the value attribute
                        option.text = item.deptname; // Set the text content
                        ddldepartment.appendChild(option);
                    });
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
//get intern designation 
var getInternDesignationDetails = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "InternMaster/GetInternDesignationMaster",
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
                $("#tblDesignation tbody tr").remove();
                var row = $("#tblDesignation thead tr").clone();
                $.each(response.responseValue.designationMaster, function (i) {
                    $('.td_Sno', row).text(i + 1);
                    $('.td_DesigName', row).text(this.designame);

                    $('.td_Action', row).html('');
                    /* $('.td_action', row).html('<a href="javascript:;" onclick="getSubjectById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteSubjectMaster(' + this.id + ')" ><img src="../images/dustbin.png" title="Delete"></a>');*/
                    $("#tblDesignation tbody").append(row);
                    row = $("#tblDesignation thead tr:last").clone();
                });

                var ddldesignation = document.getElementById("ddldesignation");
                if (ddldesignation) {
                    // Create a new option element for the default "Course*" option
                    var defaultOption = document.createElement("option");
                    defaultOption.text = "--Select--";
                    defaultOption.value = ""; // Set value if needed
                    ddldesignation.appendChild(defaultOption);
                    // Iterate over the internMaster array and create option elements for each item
                    $.each(response.responseValue.designationMaster, function (i, item) {
                        var option = document.createElement("option");
                        option.value = item.id; // Set the value attribute
                        option.text = item.designame; // Set the text content
                        ddldesignation.appendChild(option);
                    });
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

//get intern location 
var getInternLocationDetails = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "InternMaster/GetInternLocationMaster",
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
                $("#tblLocation tbody tr").remove();
                var row = $("#tblLocation thead tr").clone();
                $.each(response.responseValue.locationMaster, function (i) {
                    $('.td_Sno', row).text(i + 1);
                    $('.td_LocationName', row).text(this.lcname);

                    $('.td_Action', row).html('');
                    /* $('.td_action', row).html('<a href="javascript:;" onclick="getSubjectById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteSubjectMaster(' + this.id + ')" ><img src="../images/dustbin.png" title="Delete"></a>');*/
                    $("#tblLocation tbody").append(row);
                    row = $("#tblLocation thead tr:last").clone();
                });

                var ddllccenterid = document.getElementById("ddllccenterid");
                if (ddllccenterid) {
                    // Create a new option element for the default "Course*" option
                    var defaultOption = document.createElement("option");
                    defaultOption.text = "--Select--";
                    defaultOption.value = ""; // Set value if needed
                    ddllccenterid.appendChild(defaultOption);
                    // Iterate over the internMaster array and create option elements for each item
                    $.each(response.responseValue.locationMaster, function (i, item) {
                        var option = document.createElement("option");
                        option.value = item.id; // Set the value attribute
                        option.text = item.lcname; // Set the text content
                        ddllccenterid.appendChild(option);
                    });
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

//get All Weekday
var getAllWeekDays = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "InternMaster/GetAllWeekDays",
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
                $('#ddlweekoff option').remove();
                $('#ddlweekoff').append($('<option value="">--Select--</option>'));
                $.each(response.responseValue.weekDays, function (i) {
                    $('#ddlweekoff').append($('<option value="' + this.dayid + '">' + this.dayname + '</option>'));
                });
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

//get all intern details
var GetAllInternDetails =function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "InternMaster/GetAllInternDetails",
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
                $("#tblAllInterndetails tbody tr").remove();
                var row = $("#tblAllInterndetails thead tr").clone();
                $.each(response.responseValue.internDetails, function (i) {
                    $('.td_Sno', row).text(i + 1);
                    $('.td_EmpId', row).text(this.empid);
                    $('.td_PunchId', row).text(this.punchid);
                    $('.td_EmpName', row).text(this.empname);
                    $('.td_Department', row).text(this.deptname);
                    $('.td_Designation', row).text(this.designame);
                    $('.td_Doj', row).text(this.doj);
                    $('.td_Location', row).text(this.lcname);
                    $('.td_ShiftFixed', row).text(this.isshiftfixed);
                    $('.td_Mobile', row).text(this.mobileno1);
                    $('.td_Action', row).html('');
                    /* $('.td_action', row).html('<a href="javascript:;" onclick="getSubjectById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteSubjectMaster(' + this.id + ')" ><img src="../images/dustbin.png" title="Delete"></a>');*/
                    $("#tblAllInterndetails tbody").append(row);
                    row = $("#tblAllInterndetails thead tr:last").clone();
                });

            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
function bindTime() {
    var hours = [];
    var minutes = [];

    for (var i = 0; i <= 59; i++) {
        if (i < 24) {
            hours.push(("0" + i).slice(-2)); // Adding leading zero if needed
        }
        minutes.push(("0" + i).slice(-2)); // Adding leading zero if needed
    }

    var ddlfromhour = document.getElementById("ddlfromhour");
    var ddlfromminutes = document.getElementById("ddlfromminutes");
    var ddltohour = document.getElementById("ddltohour");
    var ddltominute = document.getElementById("ddltominute");

    // Check if dropdown elements exist
    if (!ddlfromhour || !ddlfromminutes || !ddltohour || !ddltominute) {
        console.error("Dropdown elements not found.");
        return;
    }
    else {
        // Clear existing options
        ddlfromhour.innerHTML = "";
        ddlfromminutes.innerHTML = "";
        ddltohour.innerHTML = "";
        ddltominute.innerHTML = "";
    }
  

    // Insert "select" options
    ddlfromhour.insertAdjacentHTML("beforeend", '<option value="">Hour</option>');
    ddlfromminutes.insertAdjacentHTML("beforeend", '<option value="">Minutes</option>');
    ddltohour.insertAdjacentHTML("beforeend", '<option value="">Hourt</option>');
    ddltominute.insertAdjacentHTML("beforeend", '<option value="">Minutes</option>');

    // Populate hours dropdowns
    hours.forEach(function (hour) {
        var option = document.createElement("option");
        option.text = hour;
        option.value = hour;
        ddlfromhour.add(option);
        ddltohour.add(option.cloneNode(true));
    });

    // Populate minutes dropdowns
    minutes.forEach(function (minute) {
        var option = document.createElement("option");
        option.text = minute;
        option.value = minute;
        ddlfromminutes.add(option);
        ddltominute.add(option.cloneNode(true));
    });
}

var isFiexed = function () {
    if ($('#ddlshiftfixed').val() == 'Y') { $('.isFixed').show(); }
    else { $('.isFixed').hide();  }
}