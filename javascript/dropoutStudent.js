var semesterId = 0;
var dropoutStudentId = 0;
$(document).ready(function () {
    $('#txtStudentCode').focus();
    getAutoCompleteList();
    getAlldropoutStudent();
   // $("divdetails").hide();
   /* document.getElementById("divdetails").style.display = "none";*/
});
$(function () {
    $("#ddlDropoutReason").change(function () {
        if ($(this).val() == "2") {
            $("#divReason").show();
        } else {
            $("#divReason").hide();
        }
    });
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
var getStudentDetail = function () {
    $('#txtOtherReason').val('');
    $('#myFile').val('');
    var obj = {
        studentCode: $('#txtStudentCode').val().split('-')[0],
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "dropoutStudent/GetStudentDetail",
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
                $("#divdetails").show();
                semesterId = response.responseValue.studentDetail[0].semesterId;
                var sem = response.responseValue.studentDetail[0].semester;
                const myArray = sem.split(" ");
                /* let result = sem.lastIndexOf("semester");*/
                /* console.log(sem.split(" ").splice(-1));*/
                if (sem.split(" ").splice(-1) == 'Year') {
                    document.getElementById('checkYear').innerHTML = "Year";
                }
                else {
                    document.getElementById('checkYear').innerHTML = "Semester";
                }
                //console.log(result);
                var val = response.responseValue.studentDetail[0];
                $('#txtName').val(val.studentName);
                $('#txtFathername').val(val.fatherName);
                $('#txtCourse').val(val.courseName);
                $('#txtsemester').val(val.semester);
                $('#txtSession').val(val.session);

            }
            else {
                alert('No Record Found');
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var saveDropoutStudentDetails = function () {
    var $myForm = $('#frmDropoutStudent');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        if ($('#btnSave').html() == 'Save') {
            var timeStamp = new Date().getTime();
            var filePhoto = "";
            if ($('#myFile').val() != "") {
                filePhoto = timeStamp + '_' + $('#myFile').prop('files')[0].name.split('\\').pop();
            }

            securl = "dropoutStudent/InsertDropoutStudent"
            var obj = {
                studentCode: $('#txtStudentCode').val().split('-')[0],
                dropoutType: $('#ddlDropoutType').val(),
                dropoutSemesterId: semesterId,
                dropoutReason: $('#ddlDropoutReason').val(),
                dropoutReasonRemark: $('#txtOtherReason').val(),
                fileUpload: filePhoto,
                userId: JSON.parse(localStorage.getItem('userDetails')).userId
            }
        }
        else {
            securl = "dropoutStudent/UpdateDropoutStudent"
            var obj = {
                studentCode: $('#txtStudentCode').val().split('-')[0],
                dropoutType: $('#ddlDropoutType').val(),
                dropoutSemesterId: semesterId,
                dropoutReason: $('#txtReason').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: dropoutStudentId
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

                        if ($('#myFile').val() != "") {

                            var files = $('#myFile').get(0).files;
                            var imageFile = new FormData();
                            imageFile.append(files[0].name, files[0]);
                            $.ajax({
                                url: "../UploadDropoutDocumentHandler.ashx?timestamp=" + timeStamp,
                                async: false,
                                data: imageFile,
                                processData: false,
                                contentType: false,
                                type: 'POST',
                                success: function (data) {
                                },
                                error: function (errorData) {
                                    $('.result-message').html("there was a problem uploading the file.").show();
                                }
                            });

                        }

                        alert('Saved Successfully !!');
                        $("#divdetails").hide();
                        getAlldropoutStudent();

                    }
                    else {
                        alert('Updated Successfully !!');
                        $("#divdetails").hide();
                        getAlldropoutStudent();
                    }
                    $('#txtStudentCode').focus();
                    //document.getElementById("divdetails").style.display = "none";
                    //getScholarshipDetail();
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
var getAlldropoutStudent = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "dropoutStudent/GetAllDropoutStudent",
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
                $("#dtDropoutStudentList tbody tr").remove();
                var row = $("#dtDropoutStudentList thead tr").clone();
                $.each(response.responseValue.dropoutStudent, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_Name', row).text(this.studentName);
                    $('.td_Course', row).text(this.course);
                    $('.td_Semester', row).text(this.semester);
                    $('.td_dropoutType', row).text(this.dropoutType);
                    $('.td_dropoutReason', row).text(this.dropoutReason);
                    /* $('.td_action', row).html('<a href="javascript:;" onclick="getDropoutStudentById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteDropoutStudent(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');*/
                    $('.td_action', row).html('<a href="javascript:;" onclick="ViewDocument(' + this.id + ')"><i class="fa fa-eye" tooltip="View Document"></i></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteDropoutStudent(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtDropoutStudentList tbody").append(row);
                    row = $("#dtDropoutStudentList thead tr:last").clone();
                });
            }
            else {
               /* alert('');*/
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var ViewDocument = function (id) {
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "dropoutStudent/GetDropoutStudentById",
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
        }, complete: function () {
        },
        success: function (response) {
            //console.log(response);
            if (response.status == 1) {
               

                $.each(response.responseValue.viewDocument, function (i) {
                   
                    if (this.fileUpload != null) {
                       
                        window.open(this.fileUpload, "_blank");
                    }
                    else {
                        alert('Not Found');
                    }


                });
            }
            else {
                if (response.responseValue != null) {
                    alert(response.responseValue);
                }
            }

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getDropoutStudentById = function (id) {
    dropoutStudentId = id;
    var obj = {
        id: id,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "dropoutStudent/GetDropoutStudentById",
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
                var val = response.responseValue.dropoutStudent[0];
                // studentCode: $('#txtStudentCode').val().split('-')[0],
                // $('#txtStudentCode').val(val.studentCode);
                $('#txtName').val(val.studentName);
                $('#txtFathername').val(val.fatherName);
                $('#txtCourse').val(val.courseName);
                $('#txtsemester').val(val.semester);
                $('#txtSession').val(val.session);
                $('#txtStudentCode').val(val.studentName1);
               /* document.getElementById("divdetails").style.display = "block";*/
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
var DeleteDropoutStudent = function (id)
{
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = {
                            id: id,
                            userId: JSON.parse(localStorage.getItem('userDetails')).userId
                        };
                        $.ajax({
                            url: baseURL + "dropoutStudent/DeleteDropoutStudent",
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
                                    showSnackbar();
                                    resolve(response); // Resolve the promise with the response
                                    getAlldropoutStudent();

                                } else {
                                    reject(response.responseValue); // Reject with the error message
                                }
                            },
                            error: function (error) {
                                reject('Error deleting item.'); // Reject with a generic error message
                                console.error(error);
                            }
                        });
                    }
                },
                No: {
                    text: 'No',
                    action: function () {
                        reject('User cancelled'); // Reject with a cancellation message
                    }
                }
            }
        });
    });
};
var printReport = function () {
    var divToPrint = document.getElementById('printarea');
    //  $("#img").show;
    var style = "<style>";
    style = style + "table {width: 100%;font: 0.7rem Calibri;}";
    style = style + "thead { font-weight:bold;}";
    style = style + "table, tr, td {border: solid 1px #DDD; border-collapse: collapse;";
    style = style + "padding: 1px 3px;text-align: center;}";
    style = style + "</style>";
    var newWin = window.open('', 'Print-Window');
    newWin.document.open();
    newWin.document.write(style);
    $('.td_action').hide();
    newWin.document.write('<html><body onload="window.print()">' + divToPrint.innerHTML + '</body></html>');
    $('.td_action').show();
    newWin.document.close();
    // setTimeout(function () { newWin.close(); }, 200);
}
var clearControls = function () {
    $('#txtStudentCode').val('');
}

