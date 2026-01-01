
var StudentThesisCaseById = 0;

$(document).ready(function () {
    getStudentThesisCaseList();
});

var saveStudentThesisCase = function () {
    var $myForm = $('#frmStudentThesisCase');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            thesisId: JSON.parse(localStorage.getItem('userDetails')).thesisId,
            caseDateTime: convertDate($("#txtCaseDate").val()) + ' ' + $("#txtCaseTime").val(),
            caseDetails: $("#txtCaseDetails").val(),
            studentId: JSON.parse(localStorage.getItem('userDetails')).userId,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        console.log(obj)
        if ($('#btnSave').html() == 'Save') {
            securl = "StudentThesisCase/insertStudentThesisCase"

        }
        else {
            securl = "StudentThesisCase/updateStudentThesisCase";
            var id = "id";
            obj[id] = StudentThesisCaseById;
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
                window.StudentThesisCase.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                if ($('#btnSave').html() == 'Save') {
                    alert('Saved Sucessfully!!');

                }
                else {
                    alert('Updated Successfully !!');
                }
                getStudentThesisCaseList();
                $('#ddlCourse').focus();
                clearControls();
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

var getStudentThesisCaseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "StudentThesisCase/getAllStudentThesisCase",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.StudentThesisCase.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.responseValue != null) {
                if (response.status == 1) {
                    $("#dtStudentThesisCaseList tbody tr").remove();
                    var row = $("#dtStudentThesisCaseList thead tr").clone();
                    $.each(response.responseValue.studentThesisCase, function (i) {
                        $('.td_Srno', row).text(i + 1);
                        $('.td_DateTime', row).text(this.caseDatetime);
                        $('.td_CaseDetails', row).text(this.caseDetails);
                        $('.td_Action', row).html('<a href="javascript:;" onclick="getStudentThesisCaseById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="deleteStudentThesisCase(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                        $("#dtStudentThesisCaseList tbody").append(row);
                        row = $("#dtStudentThesisCaseList thead tr:last").clone();
                    });
                }
                else {
                    alert(response.responseValue);
                }
            }
            else {
                $('#dtStudentThesisCaseList tbody').html("<tr><td colspan='4' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getStudentThesisCaseById = function (id) {
    StudentThesisCaseById = id;
    var obj = {
        id: id,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "StudentThesisCase/getStudentThesisCaseById",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.StudentThesisCase.href = "../index.html";
            }
        },
        success: function (response) {

            if (response.status == 1) {
                var val = response.responseValue.studentThesisCase[0];
                $('#txtCaseDate').val(val.caseDate);
                $('#txtCaseTime').val(val.caseTime);
                $('#txtCaseDetails').val(val.caseDetails);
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
var deleteStudentThesisCase = function (id) {
    //var obj = {
    //    id: id
    //}
    //$.ajax({
    //    url: baseURL + "StudentThesisCase/deleteStudentThesisCase",
    //    method: "POST",
    //    data: JSON.stringify(obj),
    //    contentType: "application/json; charset=utf-8",
    //    headers: {
    //        accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
    //    },
    //    statusCode: {
    //        401: function (response) {
    //            window.location.href = "../index.html";
    //        }
    //    },
    //    success: function (response) {
    //        alert('Data Deleted Successfully !!');
    //        getStudentThesisCaseList();
    //    },
    //    complete: function () {
    //    }, error: function (error) {
    //        alert(error.responseJSON);
    //    }, failure: function (data) {
    //        console.log(data);
    //    }
    //});


    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id,
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId
                }
                $.ajax({
                    url: baseURL + "StudentThesisCase/deleteStudentThesisCase",
                    method: "POST",
                    data: JSON.stringify(obj),
                    contentType: "application/json; charset=utf-8",
                    headers: {
                        accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                    },
                    statusCode: {
                        401: function (response) {
                            window.StudentThesisCase.href = "../index.html";
                        }
                    },
                    success: function (response) {
                        if (response.status == 1) {
                            $.alert('Data Deleted Successfully !!');
                            getStudentThesisCaseList();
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


function convertDate(inputFormat) {
    function pad(s) { return (s < 10) ? '0' + s : s; }
    var d = new Date(inputFormat);
    return [pad(d.getDate()), pad(d.getMonth() + 1), d.getFullYear()].join('/');
   // return [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join('-');
}