var scholarshipMasterId = 0;
$(document).ready(function () {
    $('#txtStudentCode').focus();
    getAutoCompleteList();
    getScholarshipDetail();
   /* document.getElementById("divdetails").style.display = "none";*/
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

var saveScholarship = function () {
    var securl = '';
    var $myForm = $('#frmScholarshipMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        if ($('#btnSave').html() == 'Save') {
          
            securl = "scholarshipMaster/InsertScholarshipMaster"
            var obj = {
                studentCode: $('#txtStudentCode').val().split('-')[0],
                //studentId: $('#txtCourse').val(),
                scholarshipType: $('#ddlScholarshipType').val(),
                amountIn: $('#ddlAmountIn').val(),
                scholarshipAmount: $('#txtAmount').val(),
                
                userId: JSON.parse(localStorage.getItem('userDetails')).userId
            }
        }
        else {
            securl = "scholarshipMaster/UpdateScholarshipMaster"
            var obj = {
               studentCode: $('#txtStudentCode').val().split('-')[0],
                //studentId: $('#txtCourse').val(),
                scholarshipType: $('#ddlScholarshipType').val(),
                amountIn: $('#ddlAmountIn').val(),
                scholarshipAmount: $('#txtAmount').val(),
           
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: scholarshipMasterId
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
                   
                        
                    }
                    else {
                        alert('Updated Successfully !!');
                    }
                    $('#txtStudentCode').focus();
                    document.getElementById("divdetails").style.display = "none";
                    getScholarshipDetail();
                    clearControls();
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
var getStudentDetail = function () {
   
    var obj = {
        studentCode: $('#txtStudentCode').val().split('-')[0],
       
    }
    $.ajax({
        url: baseURL + "scholarshipMaster/GetStudentDetail",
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
                var val = response.responseValue.studentDetail[0];
                $('#txtName').val(val.studentName);
                $('#txtFathername').val(val.fatherName);
                $('#txtDob').val(val.dob);
                $('#txtBatch').val(val.batch);
                $('#txtCourse').val(val.courseName);
             
                document.getElementById("divdetails").style.display = "block";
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


var getScholarshipDetail = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "scholarshipMaster/GetAllscholarshipMaster",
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
                $("#dtScholarshipList tbody tr").remove();
                var row = $("#dtScholarshipList thead tr").clone();
                $.each(response.responseValue.scholarshipMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_Name', row).text(this.studentName);
                    $('.td_Course', row).text(this.courseName);
                    $('.td_Batch', row).text(this.batch);
                    $('.td_ScholarshipType', row).text(this.scholarshipType);
                    $('.td_AmountIn', row).text(this.amountIn);
                    $('.td_Amount', row).text(this.amount);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getScholarshipDetailById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteScholarshipMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtScholarshipList tbody").append(row);
                    row = $("#dtScholarshipList thead tr:last").clone();
                });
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

var getScholarshipDetailById = function (id) {
    scholarshipMasterId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "scholarshipMaster/GetAllscholarshipMasterById",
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
                var val = response.responseValue.scholarshipMaster[0];
               // studentCode: $('#txtStudentCode').val().split('-')[0],
               // $('#txtStudentCode').val(val.studentCode);
                $('#txtName').val(val.studentName);
                $('#txtFathername').val(val.fatherName);
                $('#txtDob').val(val.dob);
                $('#txtBatch').val(val.batch);
                $('#txtCourse').val(val.courseName);
                $('#ddlScholarshipType').val(val.scholarshipType);
                $('#ddlAmountIn').val(val.amountIn);
                $('#txtAmount').val(val.scholarshipAmount);
                $('#txtStudentCode').val(val.studentName1);
                document.getElementById("divdetails").style.display = "block";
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


var DeleteScholarshipMaster= function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "scholarshipMaster/DeleteScholarshipMaster",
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
                            getScholarshipDetail();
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
