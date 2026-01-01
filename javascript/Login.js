var baseURL = "http://localhost:59136/API/";
//var baseURL = "http://52.172.134.222:785/API/";

$("#password").keyup(function (event) {
    if (event.keyCode === 13) {
        $("#btnLogin").click();
    }
});
$(document).ready(function () {
    if (localStorage.getItem('isRemember') && localStorage.getItem('isRemember') == true) {
        if (response.responseValue.login[0].userId == '1069') {
            window.location.href = "pages/dashboard1.html";
        }
        window.location.href = "pages/dashboard.html";
    }
    //else if (localStorage.getItem('isRemember') && localStorage.getItem('isRemember') == true && response.responseValue.login[0].userId == '1069'){
    //    window.location.href = "pages/dashboard1.html";
    //}
});
//else if (response.responseValue.login[0].userId == '1069') {
//    window.location.href = "pages/dashboard1.html";
//}
function ForgetPassword() {
    //alert();
    $('#modalStudentInfo').show();
    $("#heading2").show();
    $("#dtCancelForm").show();
    
}
function getPassword() {
    //alert();
    var forgetPasswordObj = {
        enrollmentNo: $('#enrollmentNo').val(),
        mobileNo: $('#mobileNo').val(),
        loginType: ""
    }
    $.ajax({
        type: "POST",
        url: baseURL + 'UserLogin/ForgetPassword',
        data: JSON.stringify(forgetPasswordObj),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        statusCode: {
            401: function (response) {
                window.location.href = "index.html";
              }
        },
        success: function (response) {
            console.log(response);
            document.getElementById("enrollmentNo").value = "";
            document.getElementById("mobileNo").value = "";
            $('#modalStudentInfo').hide();
            $("#heading2").hide();
            $("#dtCancelForm").hide();
            alert("Password is sent on your Registered Mobile Number")
        },
        error: function (error) {
            alert(error.responseJSON);
        }
    });
}
function Close() {
    $('#modalStudentInfo').hide();
    $("#heading2").hide();
    $("#dtCancelForm").hide();
}
function login() {
    var loginObj = {
        userName: $('#username').val(),
        password: $('#password').val(),
        loginType: "",
        //deviceType: "Web",
        //ApplicationFrom:"SMS"
    }
    $.ajax({
        type: "POST",
        url: baseURL + 'Login/LoginAuthentication',
        data: JSON.stringify(loginObj),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        statusCode: {
            401: function (response) {
                window.location.href = "index.html";
            }
        },
        success: function (response) {
            console.log("Login Deatils:",response);               
            // die();
            if (response.status == 1) {

                localStorage.setItem('userDetails', JSON.stringify(response.responseValue.login[0]));
                localStorage.setItem('menuDetails', JSON.stringify(response.responseValue.menu));
                if (response.responseValue.login[0].role == 'Student') {
                    //if (response.responseValue.login[0].currentSemester == 'Prof-II' || response.responseValue.login[0].currentSemester == 'III-Prof(Part-I)') {
                    //    alert("Sorry, Your alloted time is over !!");
                    //}
                    //else {
                    //    window.location.href = "pages/StudentDashboard.html";
                    //}
                    window.location.href = "pages/StudentDashboard.html";
                }

                else {
                    if (response.responseValue.login[0].userId == '97') {
                        window.location.href = "pages/dashboardAccount.html";

                    }
                    else if (response.responseValue.login[0].userId == '2070') {
                        window.location.href = "pages/dashboard2.html";
                    }
                    else if (response.responseValue.login[0].userId == '98') {
                        window.location.href = "pages/dashboardAdmission.html";
                    }
                    else if (response.responseValue.login[0].userId == '2073') {
                        window.location.href = "pages/dashboardAdmin.html";
                    }
                    else if (response.responseValue.login[0].userId == '9' || response.responseValue.login[0].userId == "11" || response.responseValue.login[0] == "87") {
                        window.location.href = "pages/MasterDashboard.html";
                    }
                    else {

                        window.location.href = "pages/dashboard.html";
                    }
                    // if (response.responseValue.login[0].userId == '1069') {
                    //     window.location.href = "pages/dashboard1.html";
                    // }
                    // else {
                    //     window.location.href = "pages/dashboard.html";
                    // } 
                }

            }
            else {
                alert('Invalid login id or password !!');
            }
        },
        error: function (error) {
            alert(error.responseJSON);
        }
    });
}
