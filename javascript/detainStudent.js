
var DeviceStudentMappingById = 0;

$(document).ready(function () {
    //getStudentList();
    getSessionList();
    getCourseList();
    getDeviceStudentMappingList();
    getAutoCompleteList();
    $(".getDeviceStudentMappingList").on("click", getDeviceStudentMappingList);
    $("#txtStudentDetails").on("blur", getStudentDetails);
});
var getSessionList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSession option').remove();
            $('#ddlSession').append($('<option value="">Session</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });

            $('#sessionSearch option').remove();
            $('#sessionSearch').append($('<option value="" disabled selected>Session</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#sessionSearch').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
            
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getCourseList = function () {

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }

    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#courseSearch option').remove();
            $('#courseSearch').append($('<option value="" disabled selected>Course</option>'));

            $.each(data.responseValue.courseMaster, function () {

                $('#courseSearch').append($('<option value="' + this.id + '">' + this.name + '</option>'));

            });
           
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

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
            $("#txtStudentDetails").autocomplete({
                source: arrAvailableTags
            });
            if ($("#txtStudentDetails").val() != "") {
            }
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getStudentDetails = function () {

    var $myForm = $('#frmDeviceStudentMapping');
    var enrollmentNo = '';
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        enrollmentNo = $('#txtStudentDetails').val().split('-')[0]
        var obj = {
            studentCode: enrollmentNo
        }
    }
   // console.log('hello');
    $.ajax({
        url: baseURL + "DeviceStudentMapping/getStudentByStudentCode",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            console.log(response);
            if (response.status == 1) {
                var val = response.responseValue.studentMaster[0];
                $('#txtStudentName').val(val.name);
                $('#txtStudentCode').val(val.studentCode);
                $('#course').val(val.course);
                $('#courseId').val(val.courseId);
                $('#hdnStudentId').val(val.studentId);
                $('#hdnStudentId').val(val.studentId); 
                $('#session').val(val.session);
                $('#divInfo').show();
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

var saveDeviceStudentMapping = function () {
    
    if ($('#sessionSearch option:selected').val() == "") {
        alert("Please Provide Batch Detail!!");
        return false;
    }
        var obj = {
            studentId: $('#hdnStudentId').val(),
            batchId: $('#sessionSearch').val(),
            courseId: $('#courseId').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }     
       
       // console.log(obj);

    $.ajax({
        url: baseURL + "DetainStudentMapping/InsertDetainStudentMapping",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },

        statusCode: {
            401: function (response) {
                window.DeviceStudentMapping.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
               
                    alert('Student Detained Successfully !!');
               
                getDeviceStudentMappingList();
                $('#ddlStudent').focus();
                clearAllControls();
                obj = null;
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

var getDeviceStudentMappingList = function () {
   
    
    var obj = {
        batchId: $('#ddlSession option:selected').val()||null,
        courseId: $('#courseSearch option:selected').val()||null,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
   // console.log(obj);
    $.ajax({
        url: baseURL + "DetainStudentMapping/GetAllDetainStudentMapping",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.DeviceStudentMapping.href = "../index.html";
            }
        },
        success: function (response) {
            console.log(response);
            if (response.responseValue != null) {
                if (response.status == 1) {
                    $("#dtDeviceStudentMappingList tbody tr").remove();
                    var row = $("#dtDeviceStudentMappingList thead tr").clone();
                    $.each(response.responseValue.studentList, function (i) {
                        $('.td_Srno', row).text(i + 1);
                        $('.td_mainbatch', row).text(this.mainBatch);
                        $('.td_StudentName', row).text(this.studentName);
                        $('.td_StudentCode', row).text(this.studentCode);
                        $('.td_StudentEnrollmentNo', row).text(this.enrollmentNo);
                        $('.td_entryDate', row).text(this.entryDate);
                        $('.td_currentBatch', row).text(this.currentBatch);
                        $('.td_Action', row).html('<a href="javascript:;" onclick="DeleteDetainStudent(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                        $("#dtDeviceStudentMappingList tbody").append(row);
                        row = $("#dtDeviceStudentMappingList thead tr:last").clone();
                    });
                }
                else {
                    alert(response.responseValue);
                }
            }
            else {
                $('#dtDeviceStudentMappingList tbody').html("<tr><td colspan='4' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getDeviceStudentMappingById = function (id) {
    DeviceStudentMappingById = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "DeviceStudentMapping/getDeviceStudentMappingById",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.DeviceStudentMapping.href = "../index.html";
            }
        },
        success: function (response) {

            if (response.status == 1) {
                var val = response.responseValue.deviceStudentMapping[0];
                $('#txtStudentName').val(val.studentName);
                $('#txtStudentCode').val(val.studentCode);
                $('#txtStudentEnroll').val(val.enrollmentNo);
                $('#hdnStudentId').val(val.studentId);
                $('#txtStudentPunchingId').val(val.studentPunchingId);
                $('#divInfo').show();
                $('#btnSave').html('Update');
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
var DeleteDetainStudent = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "DetainStudentMapping/DeleteDetainStudentMapping",
                    method: "POST",
                    data: JSON.stringify(obj),
                    contentType: "application/json; charset=utf-8",
                    headers: {
                        accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                    },
                    statusCode: {
                        401: function (response) {
                            window.DeviceStudentMapping.href = "../index.html";
                        }
                    },
                    success: function (response) {
                        if (response.status == 1) {
                            $.alert('Data Deleted Successfully !!');
                            getDeviceStudentMappingList();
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
            }, cancel: function () {
            }
        }
    });
}
var clearAllControls = function () {
    $('#txtStudentDetails').val('');
    $('#txtStudentName').val('');
    $('#txtStudentCode').val('');
    $('#txtStudentEnroll').val('');
    $('#hdnStudentId').val('');
    $('#divInfo').hide();
}
