var feedbackFormMasterId = 0;
$(document).ready(function () {

    getStudentIdDetails(JSON.parse(localStorage.getItem('userDetails')).userId);
    getNotices();
});
var getStudentIdDetailsold = function (id) {

    var obj = {
        id: id
    }

    $.ajax({
        url: baseURL + "StudentAdmissionMaster/GetStudentDetailsById",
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

                $.each(response.responseValue.studentPersonalInfo, function (i) {
                  
                    $('#fname').html(this.firstName + ' ' + this.middleName + ' ' + this.lastName);
                    $('#dob').html(this.dob);
                    $('#mobile').html(this.mobileNo);
                    $('#emailId').html(this.emailId);
                    $('#studentId').html(this.studentId);                  
                    $('#viewfilePhoto').append('<img style="height:130px;box-shadow: 6px 3px 10px 0px;width:45%;margin-top:5px" alt="No Photo Available" src="' + this.photo + '"/>');
                    $('#profilePhoto').append('<img style="height:50px;box-shadow: 6px 3px 10px 0px;" alt="No Photo Available" src="' + this.photo + '"/>');
                   
                    $('#coresAddress').html(this.currentAddress + ' ' + this.curCity + ' ' + this.curState + ' ' + this.curCountry + ' ' + this.currentPostal);
                    $('#permaAddress').html(this.permanantAddress + ' ' + this.permanentCity + ' ' + this.permanentState + ' ' + this.permanentCountry + ' ' + this.permanentPostal);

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
var getNoticesold = function () {
    //alert();
    var dataObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    //console.log(dataObj);

    $.ajax({
        url: baseURL + "NoticeDetails/GetNoticeDetailsByStudent",
        method: "POST",
        data: JSON.stringify(dataObj),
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
            console.log(response);
           
            if (response.status == 1) {

                    $.each(response.responseValue.noticeDetails, function (i) {
                        //alert((response.responseValue.noticeDetails).length);
                        $('.heading').text(this.noticeType);

                        if (this.isEvent == "No") {
                            $(".allnotice").append('<div style="height: 30px;background-color: #a6a6a647;padding:3px 0px 0px 5px;color: hsl(0, 59%, 41%);">' + this.noticeType + '</div><table class="table"><tr><td style="border:1px solid hsl(0, 0%, 83%);width: 40%;">' + this.noticeHeading + '</td><td style="border:1px solid hsl(0, 0%, 83%);width: 20%;">' + this.note + '</td><td style="border:1px solid hsl(0, 0%, 83%)">' + this.location + '</td></tr></table>');

                        }
                        if (this.isEvent == "Yes") {

                            $(".allnotice").append('<div style="height: 30px;background-color: #a6a6a647;padding:3px 0px 0px 5px;color: hsl(0, 59%, 41%);">' + this.noticeType + '</div><table class="table"><tr><td style="border:1px solid hsl(0, 0%, 83%);width: 40%;">' + this.noticeHeading + '</td><td style="border:1px solid hsl(0, 0%, 83%);width: 20%;">' + this.note + '</td><td style="border:1px solid hsl(0, 0%, 83%);width: 20%;">' + this.location + '</td><td style="border:1px solid hsl(0, 0%, 83%)">' + this.eventDate + '( ' + this.eventTimeFrom + ' - ' + this.eventTimeTo + ' )' + '</td></tr></table>');

                        }

                    });
                 }
                else {
                $(".allnotice").append('No latest notice to display. Stay updated for upcoming notices !!');
                }
           
            
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {           
            console.log(data);
        }
    });
}
var getNotices = function () {
    //alert();

    var dataObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    //console.log(dataObj);

    $.ajax({
        url: baseURL + "NoticeDetails/GetNoticeDetailsByStudent",
        method: "POST",
        data: JSON.stringify(dataObj),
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
            console.log(response);

            if (response.status == 1) {

                $.each(response.responseValue.noticeDetails, function (i) {
                    //alert((response.responseValue.noticeDetails).length);
                    $('.heading').text(this.noticeType);

                    if (this.isEvent == "No") {
                        $(".allnotice").append('<div style="color:#f1f1f1!important;background-color:#1b5a90!important;font-size:16px!important;font-weight:bold!important;">' + this.noticeType + '</div><table class="table"><tr><td style="border:1px solid hsl(0, 0%, 83%);width: 40%;">' + this.noticeHeading + '</td><td style="border:1px solid hsl(0, 0%, 83%);width: 20%;">' + this.note + '</td><td style="border:1px solid hsl(0, 0%, 83%)">' + this.location + '</td></tr></table>');
                    }
                    if (this.isEvent == "Yes") {
                        $(".allnotice").append('<div style="color:#f1f1f1!important;background-color:#1b5a90!important;font-size:18px!important;font-weight:bold!important;text-align: center;">' + this.noticeType + '</div><table class="table"><tr><td style="border:1px solid hsl(0, 0%, 83%);width: 40%;">' + this.noticeHeading + '</td><td style="border:1px solid hsl(0, 0%, 83%);width: 20%;">' + this.note + '</td><td style="border:1px solid hsl(0, 0%, 83%);width: 20%;">' + this.location + '</td><td style="border:1px solid hsl(0, 0%, 83%)">' + this.eventDate + '( ' + this.eventTimeFrom + ' - ' + this.eventTimeTo + ' )' + '</td></tr></table>');
                    }

                });
            }
            else {
                $(".allnotice").append('<div class="col-md-6 d-flex" style="max-width:100%"><div class= "card flex-fill" ><div class="card-body"><marquee behavior="scroll" direction="up" scrollamount="5" scrolldelay="5" onmouseover="this.stop();" onmouseout="this.start();" hight="300px" style="height: 327px;"><ul class="newsfeed"><li><i></i> No latest notice to display. Stay updated for upcoming notices !!</li></ul></marquee></div></div ></div >');
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}



var getStudentIdDetails = function (id) {

    var obj = {
        id: id
    }

    $.ajax({
        url: baseURL + "StudentAdmissionMaster/GetStudentDetailsById",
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
            console.log(response);
            if (response.status == 1) {

                $.each(response.responseValue.studentPersonalInfo, function (i) {


                    $('#fname').html(this.firstName + ' ' + this.middleName + ' ' + this.lastName);
                    $('#dob').html(this.dob);
                    $('#mobile').html(this.mobileNo);
                    if (this.emailId != '') {
                        $('#emailId').text(this.emailId);
                    }
                    else {
                        $('#emailId').text('---');
                    }
                    $('#studentId').html(this.studentId);
                    $('#roleType').html('Student');
                    $('#enrollmentNo').html(this.enrollmentNo);
                    $('#stuSession').html(this.session);
                    $('#stuSemester').html(this.semester);
                    $('#stuCourse').html(this.course);
                     $('#viewfilePhoto').append('<img alt="No Photo Available" src="' + this.photo + '"/>');
                  //  $('#viewfilePhoto').attr('src', this.photo);
                    $('#profilePhoto').attr('src', this.photo);
                    $('#profilePhotomenu').attr('src', this.photo);
                    $('#profilePhoto').append('<img style="height:50px;box-shadow: 6px 3px 10px 0px;" alt="No Photo Available" src="' + this.photo + '"/>');

                    $('#coresAddress').html(this.currentAddress + ' ' + this.curCity + ' ' + this.curState + ' ' + this.curCountry + ' ' + this.currentPostal);
                    $('#permaAddress').html(this.permanantAddress + ' ' + this.permanentCity + ' ' + this.permanentState + ' ' + this.permanentCountry + ' ' + this.permanentPostal);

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



