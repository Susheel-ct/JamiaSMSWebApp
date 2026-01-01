
var professionalId = 0;

$(document).ready(function () {
    getProfessionalList();
    $('#txtProfessional').focus();
});

var saveProfessional = function () {
    var $myForm = $('#frmProfessionalMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var securl = '';
        if ($('#btnSave').html() == 'Save') {
            securl = "ProfessionalMaster/InsertProfessionalMaster"
            var obj = {
                name: $('#txtProfessional').val(),
                duration: $('#txtDuration').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            }
        }
        else {
            securl = "ProfessionalMaster/UpdateProfessionalMaster"
            var obj = {
                name: $('#txtProfessional').val(),
                duration: $('#txtDuration').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: professionalId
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
                        alert('Professional Saved Successfully !!');
                    }
                    else {
                        alert('Professional Updated Successfully !!');
                    }
                    clearControls();
                    getProfessionalList();
                    $('#txtProfessional').focus();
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

var getProfessionalList = function () {
    $.ajax({
        url: baseURL + "ProfessionalMaster/GetAllProfessional",
        method: "POST",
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
                $("#dtProfessionalList tbody tr").remove();
                var row = $("#dtProfessionalList thead tr").clone();
                $.each(response.responseValue.professionalMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_ProfessionalName', row).text(this.name);
                    $('.td_Duration', row).text(this.duration);
                    $('.td_action', row).html('<a href="javascript:;" onclick="GetProfessionalById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteProfessionalMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtProfessionalList tbody").append(row);
                    row = $("#dtProfessionalList thead tr:last").clone();
                });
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

var GetProfessionalById = function (id) {
    professionalId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "ProfessionalMaster/GetProfessionalById",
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
                var val = response.responseValue.professionalMaster[0];
                $('#hdnId').val(val.id);
                $('#txtProfessional').val(val.name);
                $('#txtDuration').val(val.duration);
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

var DeleteProfessionalMaster = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "ProfessionalMaster/DeleteProfessionalMaster",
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
                                $.alert('confirmed');
                            }
                            getProfessionalList();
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