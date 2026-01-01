

$(document).ready(function () {
    
    getCourseList();
    getBatchList();
    getCategoryList();
    getCorrespondenceCountryList();
    
});

var printReport = function () {
    var divToPrint = document.getElementById('printarea');

    var newWin = window.open('', 'Print-Window');

    newWin.document.open();

    newWin.document.write('<html><body onload="window.print()">' + divToPrint.innerHTML + '</body></html>');
    // newWin.document.write('<table><tr><td>xdfd</td></tr></table>');

    newWin.document.close();

    setTimeout(function () { newWin.close(); }, 10);
}




var getBatchList = function () {
    
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {

            var sessionMaster = splitString(data.responseValue.sessionMaster);
            $('#ddlBatch option').remove();
            $('#ddlBatch').append($('<option value="">Batch*</option>'));
            $.each(sessionMaster, function () {
                $('#ddlBatch').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
            $('#btnSearch').attr("disabled", false);
            $('#dtStudentMarksUpdate').hide();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

function splitString(list) {
    var sessionArr = [];
    $.each(list, function (i) {
        var arr = this.session.split('-');

        sessionArr.push({
            id: this.id,
            session: arr[0]
        });
    });

    console.log(sessionArr);
    return sessionArr;
}
var getCourseList = function () {

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }

    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">--Select Course--</option>'));

            $.each(data.responseValue.courseMaster, function () {
                
                    $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getCategoryList = function () {
    $.ajax({
        url: baseURL + "CategoryMaster/GetAllCategory",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            //$('#ddlCategory option').remove();
           // $('#ddlCategory').append($('<option value="" disabled selected>Select</option>'));
            $('#ddlCategory').append($('<option value="">--Select Gender--</option>'));
            $.each(data.responseValue.categoryMaster, function () {
                $('#ddlCategory').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

// BIND CORRESPONDENCE COUNTRY LIST IN DROPDOWN //
var getCorrespondenceCountryList = function () {
    $.ajax({
        url: baseURL + "CountryStateCity/GetAllCountry",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
            $('#coresCountry option').remove();
            $('#coresCountry').append($('<option value="">Select</option>'));
            $.each(data.responseValue.countries, function () {
                $('#coresCountry').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            //$('#coresCountry').val(101);
        }, complete: function () {
            getCorrespondenceStateList();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

// BIND STATE ON CLICK COUNTRY //
var getCorrespondenceStateList = function (sId) {
    var obj = {
        id: $('#coresCountry option:selected').val()
    }

    $.ajax({
        url: baseURL + "CountryStateCity/GetStatesByCountryId",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
            $('#coresState option').remove();
            $('#coresState').append($('<option value="">Select</option>'));
            $.each(data.responseValue.states, function () {
                $('#coresState').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            if (sId) {
                $('#coresState').val(sId);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

// BIND CITIES ON CLICK STATES //
var getCorrespondenceCityList = function (cId) {
    var obj = {
        id: $('#coresState option:selected').val()
    }
    $.ajax({
        url: baseURL + "CountryStateCity/GetCitiesByStateId",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
            $('#coresCity option').remove();
            $('#coresCity').append($('<option value="">Select</option>'));
            $.each(data.responseValue.cities, function () {
                $('#coresCity').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            if (cId) {
                $('#coresCity').val(cId);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var searchStudents = function () {
    if ($('#ddlBatch option:selected').val() == "") {
        alert("Please Provide Batch Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    var obj = {
              
        courseId: $('#ddlCourse').val(),
        batchId: $('#ddlBatch').val(),

        gender: $('#ddlGender').val() || null,
        categoryId: $('#ddlCategory').val() ,
        country: $('#coresCountry option:selected').val(),
        state: $('#coresState option:selected').val(),
        city: $('#coresCity option:selected').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,

        //pageCall: 2,
        //userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    //console.log(obj);
    
    $.ajax({
        url: baseURL + "StudentMaster/GetStudentData",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            //console.log(response);
            if (response.status == 1) {
                $("#dtStudentMarksReport tbody tr").remove();
                var row = $("#dtStudentMarksReport thead tr").clone();
                var sno = 0;
                $.each(response.responseValue.studentData, function (i) {
                    sno++;
                    $('.td_sno', row).text(sno);
                    $('.td_collegeName', row).text(this.collegeName);
                    $('.td_course', row).text(this.course);
                    $('.td_batch', row).text(this.batch);
                    $('.td_enrollment', row).text(this.enrollmentNo);
                    $('.td_rollNumber', row).text(this.rollNumber);
                    $('.td_studentName', row).text(this.studentName);
                    $('.td_fatherName', row).text(this.fatherName);
                    $('.td_motherName', row).text(this.motherName);
                    $('.td_dob', row).text(this.dob);
                    $('.td_gender', row).text(this.gender);
                    $('.td_adhar', row).text(this.adharNo);
                    $('.td_mobile', row).text(this.mobileNo);
                    $('.td_email', row).text(this.email);
                    $('.td_religion', row).text(this.religion);
                    $('.td_category', row).text(this.category);
                    $('.td_bloodGroup', row).text(this.bloodGroup);
                    $('.td_eyeColor', row).text(this.eyeColor);
                    $('.td_identityMark', row).text(this.identityMark);
                    $('.td_nationality', row).text(this.nationality);
                    $('.td_cCountry', row).text(this.currentCountry);
                    $('.td_cState', row).text(this.currentState);
                    $('.td_cCity', row).text(this.currentCity);
                    $('.td_cAddress', row).text(this.currentAddress);
                    $('.td_cPincode', row).text(this.pincode);
                    $('.td_pCountry', row).text(this.permanentCountry);
                    $('.td_pState', row).text(this.permanentState);
                    $('.td_pCity', row).text(this.permanentCity);
                    $('.td_pAddress', row).text(this.permanantAddress);
                    $('.td_pPincode', row).text(this.permanentPostal);
                    $("#dtStudentMarksReport tbody").append(row);
                    row = $("#dtStudentMarksReport thead tr:last").clone();
                    $('#studentMarksReport').show();
                });
               
            }
            else {
                $("#dtStudentMarksReport tbody tr").remove();
                $('#studentMarksReport').hide();
            }
           
        },

        complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

function Export() {
    $("#dtStudentMarksReport").table2excel({
        filename: "RegistrarOffice.xls"
    });
}


var clearAllControls = function () {
    clearControls();
    $('#studentMarksReport').hide();
}



