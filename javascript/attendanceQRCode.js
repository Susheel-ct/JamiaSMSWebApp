
$(document).ready(function () {
    getAllCourse();
   // getLectureHall();
});

//BIND ALL COURSES//
var getAllCourse = function () {
    var obj = {
        userId: 11 //JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },

        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">--Select Course--</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
        }
    });
}

//BIND LECTURE HALL OF CURRENT DATE IN DROPDOWN //
var arrTimetable = [];
var getLectureHall = function () {
    var obj = {
        userId: 11, //JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourse option:selected').val()
    }
    $.ajax({
        url: baseURL + "attendanceQRCode/GetAllLectureHall",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },

        success: function (data) {
            $('#ddlLectureHall option').remove();
            $('#ddlLectureHall').append($('<option value="">--Select Schedule--</option>'));
            $.each(data.responseValue.lectureList, function () {
                $('#ddlLectureHall').append($('<option value="' + this.id + ',' + this.subject + ',' + this.limit + '">' + this.name + '</option>'));
                arrTimetable.push({
                    "timeId": this.id,
                    "inTimeLimit": this.intime,
                    "outTimeLimit": this.outTime
                });
            });
        }, complete: function () {            
        }, error: function (error) {
            alert(error.message);
        }, failure: function (data) {
        }
    });
}

var qrcode = '';
var size, fontSize;
$('#submitBtn').click(function () {
    $('#showMsg').hide();   
    if ($('#chkFullScreen').is(':checked') == true) {
        size = 800;
        fontSize = 40;
        $('#txtSubject').css("width","134.4%");
        openFullscreen();
    }
    else {
        size = 500;
        fontSize = 30;
    }

    var d1 = new Date();
    var limit; 
    console.log(arrTimetable);

    arrTimetable.forEach(function (item) {
        if (item.timeId == $('#ddlLectureHall option:selected').val().split(',')[0]) {
            var hms;
            if ($('#ddlPunchTime option:selected').val() == 1) {
                hms = item.inTimeLimit;
            }
            else if ($('#ddlPunchTime option:selected').val() == 2) {
                hms = item.outTimeLimit;//10
            }          
            var now = new Date();
            var nowDateTime = now.toISOString();
            var nowDate = nowDateTime.split('T')[0];
            var target = new Date(nowDate + 'T' + hms);//10
            limit = ((target.getMinutes() + 60) - d1.getMinutes());//18:59 to 6 
            console.log(target.getMinutes() + 60);
            console.log(d1.getMinutes());
            console.log(limit);
            console.log((limit+1) * 60 * 1000);
        }
    });
        function noDelaySetInterval(func, interval) {
            func();
            return setInterval(func, interval);
        }
        var intervalID = noDelaySetInterval(makeCode, 50000);//50 sec //15000 15 sec => 1min=4 times
        var i = setTimeout(() => {
            clearInterval(intervalID);
        }, (limit*60*1000)); //5 minutes=> 6 QR code =7 QR after first load 300000
    setTimeout(deactivateLastOne, ((limit + 1) * 60 * 1000));//call it after 6mins   
});


function makeCode() {
    function randomNumber(len) {//return random number for qr code
        var randomNumber;
        var n = '';
        for (var count = 0; count < len; count++) {
            randomNumber = Math.floor(Math.random() * 10);
            n += randomNumber.toString();
        }
        return n;
    }
    var qrCodeText = '';
    var arrCode = [];
    var value = randomNumber(5);
    $('#qrcode').html('');
    //--VALIDATE--//
    if ($('#ddlLectureHall option:selected').val() == 0) {
        alert("Please select the Schedule!!");
        return;
    }
    else if ($('#ddlPunchTime option:selected').val() == 0) {
        alert("Please select the punch status!!");
        return;
    }
    else {
        arrCode.push({
            "TimeId": $('#ddlLectureHall option:selected').val().split(',')[0],
            "QRCodeId": value           
        });
    }
    //--END--//
    qrCodeText = JSON.stringify(arrCode);   
    //INSERT QR CODE DETAILS IN TABLE
    var obj = {
        //userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        timeId: $('#ddlLectureHall option:selected').val().split(',')[0],
        QRCodeId: value,
        punchStatus: $('#ddlPunchTime option:selected').val()
    }
    $.ajax({
        url: baseURL + "attendanceQRCode/InsertQrCodeDetails",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        //headers: {
        //    accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        //},
        success: function (data) {
            if (data.status == 1) {
                $("#qrcode").qrcode({
                    size: size,
                   // mode: 1,
                    //label: $('#ddlLectureHall option:selected').val().split(',')[1],
                   // fontname: 'sans',
                   // fontsize: fontSize,
                   // fontcolor: '#F7941D',
                    text: qrCodeText
                });
                console.log(qrCodeText);
                $('#txtSubject').text($('#ddlLectureHall option:selected').val().split(',')[1])
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
            window.location.reload();
        }, failure: function (data) {
        }
    });   
}

//--DEACTIVATE LAST TIME ID--//
var deactivateLastOne = function () {
   // alert("now its time to deactivate the last one");
    var obj = {
        timeId: $('#ddlLectureHall option:selected').val().split(',')[0],
        QRCodeId: '00000'
    }
    $.ajax({
        url: baseURL + "attendanceQRCode/InsertQrCodeDetails",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $('#qrcode').html('');
            $('#showMsg').show();
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
        }
    }); 
    return;
}

//--FULL SCREEN ---//
var elem = document.querySelector('#qrDiv');
function openFullscreen() {
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        } else if (elem.webkitRequestFullscreen) { /* Safari */
            elem.webkitRequestFullscreen();
        } else if (elem.msRequestFullscreen) { /* IE11 */
            elem.msRequestFullscreen();
    }   
}

$(document).on('keydown', function (event) {
    if (event.key == "Escape") {
        $('#qrcode').html('');
        //$("#qrcode").qrcode({
        //    size: 500,
        //    mode: 1,
        //    label: $('#ddlLectureHall option:selected').val().split(',')[1],
        //    fontname: 'sans',
        //    fontsize: 30,
        //    fontcolor: '#F7941D',
        //    text: qrCodeText
        //});  
    }
});

