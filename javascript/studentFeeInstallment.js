var installmentId = 0;
var val = 0;
$(document).ready(function () {
    getAutoCompleteList();
    getSessionList();
   // getYearList();
    
    getFeeInstallment();
});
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
        },
        complete: function () {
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
            $('#ddlSession').append($('<option value="">--Select Session--</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getYearList = function () {

    $.ajax({
        url: baseURL + "StudentMarksheet/GetYearList",
        method: "POST",
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlYear option').remove();
            $('#ddlYear').append($('<option value="">--Please Select--</option>'));
            $.each(data.responseValue.yearMaster, function () {
                $('#ddlYear').append($('<option value="' + this.id + '">' + this.yearName + '</option>'));
            });

        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getSemesterDetail = function () {

    var obj = {
        studentCode: $('#txtStudentCode').val().split('-')[0],

    }
    $.ajax({
        url: baseURL + "studentFeeInstallment/GetStudentSemester",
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
                 val = response.responseValue.feeInstallment[0].courseId;
                //$('#ddlYear').val(val.semester);
               
                getSemList();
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

var getSemList = function (semId) {
  var semObj = {
                 courseId: val
                }
    //alert(courseId);
    $.ajax({
        url: baseURL + "SemesterMaster/GetSemesterById",
        method: "POST",
        data: JSON.stringify(semObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {

            $('#ddlYear option').remove();
          //  $('#ddlYear').append($('<option value="">Semester*</option>'));
            $.each(data.responseValue.semesterMaster, function () {

                $('#ddlYear').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                if (this.checkSemester == "Year") {
                    //alert('HELLO');
                    //$('#ddlYear').append($('<option value="">Year*</option>'));
                    document.getElementById('chckYear').innerHTML = "Year";
                }
                else {
                    //$('#ddlYear').append($('<option value="">Semester*</option>'));
                    document.getElementById('chckYear').innerHTML = "Semester";
                }

            });


            if (semId) {
                //alert("dfgh");
                $('#ddlYear').val(semId);

            }
        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}


var saveFeeInstallment = function () {
    var securl = '';
    var $myForm = $('#frmstudentFeeInstallment');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        if ($('#btnSave').html() == 'Save') {
            securl = "studentFeeInstallment/InsertStudentFeeInstallment"
            var obj = {
                studentCode: $('#txtStudentCode').val().split('-')[0],
                sessionId: $('#ddlSession').val(),
                yearId: $('#ddlYear').val(),
                installmentNo: $('#ddlInstallment').val(),
                installmentAmount: $('#txtAmount').val(),
                dueDate: $('#txtDueDate').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId
            }
        }
        else {
            securl = "studentFeeInstallment/updateStudentFeeInstallment"
            var obj = {

                studentCode: $('#txtStudentCode').val().split('-')[0],
                sessionId: $('#ddlSession').val(),
                yearId: $('#ddlYear').val(),
                installmentNo: $('#ddlInstallment').val(),
                installmentAmount: $('#txtAmount').val(),
                dueDate: $('#txtDueDate').val(),
                id:installmentId,
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                
            }
        }
        $.ajax({
            url: baseURL + securl,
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
                    if ($('#btnSave').html() == 'Save') {
                        alert('Saved Successfully !!');
                        getFeeInstallment();
                        clearControls();
                    }
                    else {
                        alert('Updated Successfully !!');
                        getFeeInstallment();
                        clearControls();
                    }
                   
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
}
var getFeeInstallment = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "studentFeeInstallment/GetStudentInstallment",
        method: "POST",

        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },

        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                $("#dtStudentInstallment tbody tr").remove();
                var row = $("#dtStudentInstallment thead tr").clone();
                $.each(response.responseValue.feeInstallment, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_Name', row).text(this.studentName);
                    $('.td_course', row).text(this.course);
                    $('.td_session', row).text(this.session);
                    $('.td_year', row).text(this.semester);
                    $('.td_installmentNo', row).text(this.installmentNo);
                    $('.td_installmentAmount', row).text(this.installmentAmount);
                    $('.td_dueDate', row).text(this.dueDate);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getFeeInstallmentById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteFeeInstallment(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtStudentInstallment tbody").append(row);
                    row = $("#dtStudentInstallment thead tr:last").clone();
                });
            }
            //else {
            //    alert(response.responseValue);
            //}
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getFeeInstallmentById = function (id) {
    installmentId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "studentFeeInstallment/GetStudentInstallmentById",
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
                var val = response.responseValue.feeInstallment[0];
                
                $('#txtStudentCode').val(val.studentName);
                //$('#txtYear').val(val.course);
                $('#ddlSession').val(val.sessionId);
                $('#ddlYear').val(val.yearId);
                $('#ddlInstallment').val(val.installmentNo);
                $('#txtAmount').val(val.installmentAmount);
                $('#txtDueDate').val(val.dueDate);
                $('#btnSave').html('Update');
                getSemesterDetail();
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

var DeleteFeeInstallment = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id,
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                }
                $.ajax({
                    url: baseURL + "studentFeeInstallment/deleteStudentFeeInstallment",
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
                            confirm: function abc() {
                                $.alert('Confirmed!');
                            }
                            getFeeInstallment();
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
            },
        }
    });
}