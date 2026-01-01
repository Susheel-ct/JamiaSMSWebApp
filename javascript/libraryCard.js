
$(document).ready(function () {
    getStudentIdDetails();
   
});


var url_string = window.location.href;
var url = new URL(url_string);
var stuId = url.searchParams.get("stid");

var getStudentIdDetails = function (id) {

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: atob(stuId)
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

            if (response.status == 1) {

                $.each(response.responseValue.studentPersonalInfo, function (i) {

                   // $("#barcode").JsBarcode(this.studentId);
                    JsBarcode("#barcode", this.studentId, {                       
                        text: " ",
                       // lineColor: "#990000"
                       
                    });
                    $('#session').html(this.session);
                    $('#course').html(this.course);
                    $('#fname').html(this.firstName + ' ' + this.middleName + ' ' + this.lastName);
                    $('#fatherName').html(this.fatherName);
                    $('#mobile').html(this.mobileNo + ' ' + this.alternateMobile);
                    $('#dob').html(this.dob);
                    $('#bloodGroup').html(this.bloodGroup);
                    $('#eyeColor').html(this.eyeColor);
                    $('#emailId').html(this.emailId);
                    $('#permaAddress').html(this.permanantAddress + ' ' + this.permanentCity + ' ' + this.permanentState + ' ' + this.permanentCountry + ' ' + this.permanentPostal);
                    $('#photo').append('<img style="width: 91%;" alt="No Photo Available" src="' + this.photo + '"/>');
                    $('#photo1').append('<img style="width: 80%;" alt="No Photo Available" src="' + this.photo + '"/>');
                    $('#college').html(this.college);
                    $('#identityMark').html(this.identityMark);                   

                    $('#gender').html(this.gender);
                    $('#domicile').html(this.domicile);

                    $('#punchId').html(this.punchingId);
                    $('#nationality').html(this.nationality);
                    $('#preLanguage').html(this.preferredLanguage);
                    $('#religion').html(this.religion);
                    $('#category').html(this.category);

                    $('#punch').html(this.punchingId);
                    $('#mobile').html(this.mobileNo);
                    $('#alterMobile').html(this.alternateMobile);

                    $('#sign').append('<img style="height:40px;width:80px" alt="No Sign Available" src="' + this.signature + '"/>');

                    $('#collegeAddress').html(this.collegeAddress);
                    $('#studentId').html(this.studentId);


                    $('#semester').html(this.semester);

                    $('#adharNo').html(this.adharNo);

                    $('#coresAddress').html(this.currentAddress + ' ' + this.curCity + ' ' + this.curState + ' ' + this.curCountry + ' ' + this.currentPostal);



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

