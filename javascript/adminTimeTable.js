

$(document).ready(function () {
   
    getCourseList();

});

var printReport = function () {
    var divToPrint = document.getElementById('printarea');

    var newWin = window.open('', 'Print-Window');

    newWin.document.open();

    newWin.document.write('<html><body onload="window.print()">' + divToPrint.innerHTML + '</body></html>');

    newWin.document.close();

    setTimeout(function () { newWin.close(); }, 10);
}

var showdata = function () {
    $('#btnSearch').attr("disabled", false);
    $('#studentMarksUpdate').hide();
}


var getCourseList = function () {

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }

    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">--Select Course--</option>'));
            $.each(data.responseValue.courseMaster, function () {

                if (this.name.toUpperCase() == "MBBS") {
                    $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                }
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getSemList = function (semId) {
    var semObj = {
        courseId: $('#ddlCourse option:selected').val()
    }
    $.ajax({
        url: baseURL + "SemesterMaster/GetSemesterById",
        method: "POST",
        data: JSON.stringify(semObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlSemester option').remove();
            $('#ddlSemester').append($('<option value="">--Please Select--</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            if (semId) {
                //alert("dfgh");
                $('#ddlSemester').val(semId);

            }
        }, complete: function () {
            $('#studentMarksUpdate').hide();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}



var getStudentMarksReport = function () {
    // alert();
    $('#dtStudentMarksUpdate').show();
   
    var course = null;
    var semester = null;
   
   
   /* if ($('#ddlCourse option:selected').val() != "") {
        course = $('#ddlCourse option:selected').val();
    }
    else {
        alert("Please Choose A Course!!");
        return false;
    }

    if ($('#ddlSemester option:selected').val() != "") {
        semester = $('#ddlSemester option:selected').val();
    }
    else {
        alert("Please Choose A Semester!!");
        return false;
    }
    if ($('#dateFrom').val() != "") {
        dateFrom = $('#dateFrom').val();
    }
    else {
        alert("Please Provide Date From!!");
        return false;
    }

    if ($('#dateTo').val() != "") {
        dateTo = $('#dateTo').val();
    }
    else {
        alert("Please Provide Date To!!");
        return false;
    }*/

    $('#studentMarksUpdate').show();
    var $myForm = $('#frmStudentMarksUpdate');


    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: 13,
        dateFrom: '2019-09-01',
        semesterId: 40,
        dateTo: '2019-09-07'

    }
   // console.log(obj);
    $.ajax({
        url: baseURL + "TimeTable/getTimeTableSheet",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        beforeSend: function () {
            $('#loader').show();
        },
        success: function (response) {
            $('#loader').hide();
            if (response.statusCode == 1) {
                $("#dtStudentMarksUpdate thead #heading td").remove();
                $("#dtStudentMarksUpdate tbody tr").remove();
                $("#heading").append('<td style="font-size: 12px;border:1px solid" class="td_enroll">Days</td>');
              
               // console.log(response.responseValue[0].timeTableHead);

                $.each(response.responseValue[0].timeTableHead, function (i) {

                    var lastword = this.id;
                    // console.log(lastword);id.substr(id.length - 1);
                    //alert(lastword);
                    var columns = '<td style="font-size: 12px;border:1px solid;width: 12%;text-align: center;" class="td' + lastword + '">' + this.inTime + ' - ' + this.outTime + '</td>';

                    $("#dtStudentMarksUpdate thead #heading").append(columns);

                });               

                // $("#dtStudentMarksUpdate tbody tr").remove();
                var rows = $("#dtStudentMarksUpdate thead tr").clone();
                var m = (response.responseValue[0].timeTableHead).length;
                
                var colValues = [];
                //alert(m);
                for (k = 0; k < m; k++) {
                    var lastword1 = response.responseValue[0].timeTableHead[k].id;
                    colValues.push(lastword1);
                }
                //alert(colValues);
                var intArr = [];
                for (k = 0; k < m; k++) {
                    intArr.push(colValues[k]);
                }
                //alert(intArr[1]);

                $.each(response.responseValue[0].timeTable, function (j) {
                    console.log(response.responseValue.timeTable);
                   
                    $('.td_enroll', rows).html(this.nameOfDay +'<br/>'+ this.dateOftimetable).css("background-color", "white");
                   
                    $('.td' + intArr[0], rows).text(this.subjectName).css("background-color", "white");
                    $('.td' + intArr[1], rows).text(this.subjectName).css("background-color", "white");
                    $('.td' + intArr[2], rows).text(this.subjectName).css("background-color", "white");
                    $('.td' + intArr[3], rows).text(this.subjectName).css("background-color", "white");
                    $('.td' + intArr[4], rows).text(this.subjectName).css("background-color", "white");
                    $('.td' + intArr[5], rows).text(this.subjectName).css("background-color", "white");
                    $('.td' + intArr[6], rows).text(this.subjectName).css("background-color", "white");
                    $('.td' + intArr[7], rows).text(this.subjectName).css("background-color", "white");
                   

                    $("#dtStudentMarksUpdate tbody").append(rows);
                    rows = $("#dtStudentMarksUpdate tbody tr:last").clone();

                });
            }
            else {
                // $("#dtStudentMarksUpdate tbody tr").remove();
                $('#studentMarksUpdate').hide();
            }
        }, complete: function () {
            $('#btnSearch').attr("disabled", true);
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}


var clearAllControls = function () {
    clearControls();
    $('#studentMarksUpdate').hide();
}



