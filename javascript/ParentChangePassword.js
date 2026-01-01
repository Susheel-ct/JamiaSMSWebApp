
$(document).ready(function () {
    $('#txtNewPassword, #txtConfirmNewPassword').on('keyup', function () {
        if ($('#txtNewPassword').val() !== '' && $('#txtConfirmNewPassword').val() !== '') {
            if ($('#txtNewPassword').val() === $('#txtConfirmNewPassword').val()) {
                $('#message').html('password and confirm password match').css('color', 'green');
            } else
                $('#message').html('Password and confirm password do not match').css('color', 'red');
        }
    });
});

var ChangeParentPassword = function () {
    var $myForm = $('#frmUserChangePassword');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    if ($('#txtNewPassword').val() !== $('#txtConfirmNewPassword').val()) {
        alert('Password and confirm password do not match!');
        return;
    }
    var obj = {
        oldPassword: $('#txtOldPassword').val(),
        newPassword: $('#txtNewPassword').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "ChangeStudentPassword/ChangeParentPassword",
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
		//console.log(response);
            if (response.status === 1) {
                $('#message').html('');
                alert('Password Changed Successfully !!');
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
};