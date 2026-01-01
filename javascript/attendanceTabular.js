

$(document).ready(function () {
    getSessionList();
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

var getSessionList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSession option').remove();
            $('#ddlSession').append($('<option value="">--Select Session--</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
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

                // if (this.name.toUpperCase() == "MBBS") {
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                // }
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
    var session = null;
    var course = null;
    var semester = null;
    var subject = null;

    if ($('#ddlSession option:selected').val() != "") {
        session = $('#ddlSession option:selected').val();
    }
    else {
        alert("Please Choose A Session!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() != "") {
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

    if ($('#fromdate').val() != "") {
        fromDate = $('#fromdate').val();
    }
    else {
        alert("Please Choose From Date!!");
        return false;
    }
    if ($('#todate').val() != "") {
        toDate = $('#todate').val();
    }
    else {
        alert("Please Choose To Date!!");
        return false;
    }

    fromDate = $('#fromdate').val();
    var newfromDate = fromDate.split("-").reverse().join("-");
    toDate = $('#todate').val();
    var newtoDate = toDate.split("-").reverse().join("-");

    $('#studentMarksUpdate').show();
    var $myForm = $('#frmStudentMarksUpdate');


    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: course, //1
        sessionId: session, //3
        semesterId: 12, //semester
        fromDate: newfromDate, //'01/09/2019', 
        toDate: newtoDate //'30/09/2019'

    }
    //console.log(obj);

    $.ajax({
        url: baseURL + "AttendanceReport/getAllStudentAttendance",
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
          // console.log(response);
            // die();
            $('#loader').hide();
            $("#topheading td").remove();
            if (response.status == 1) {

                var totalnumberoftheorysubject = []; 
                $.each(response.responseValue.subjectList, function (i) {
                  
                        totalnumberoftheorysubject.push(this.subjectId);                                

                });
                //alert(totalnumberoftheorysubject.length*3);

                var theoryheadcount = (totalnumberoftheorysubject.length * 3)+2;
                $("#dtStudentMarksUpdate thead #heading td").remove();
                $("#dtStudentMarksUpdate tbody tr").remove();               
               
                $("#topheading").append('<td colspan="' + theoryheadcount + '" style="font-size: 12px;border: 1px solid;cursor: default;font-weight: bold;text-align: center;">CLASS .....</td>');
                $("#heading").append('<td style="font-size: 12px;border:1px solid;text-transform: uppercase;">Sno</td><td style="font-size: 12px;border:1px solid;text-transform: uppercase;">Student Name</td>');

                $("#dtStudentMarksUpdate tbody").append('<tr style="font-size: 10px;" id="subheading"><td style="font-size: 10px;border:1px solid;font-weight: bold;" colspan="" class="td_sno"></td><td style="font-size: 10px;border:1px solid;font-weight: bold;" colspan="" class="td_name"></td></tr>');                               


                var numberofsubject = []; var numberofsubject1 = [];

                var eacount = 0; var iacount = 0; var totalcount = 0; var eacount1 = 0; var iacount1 = 0; var totalcount1 = 0;

                $.each(response.responseValue.subjectList, function (i) {

                        eacount++; iacount++; totalcount++;

                        numberofsubject.push(this.subjectId);

                        var lastword = this.subjectId;
                        // console.log(lastword);id.substr(id.length - 1);
                        //alert(lastword);
                        var columns = '<td colspan="3" style="font-size: 12px;border:1px solid;text-transform: uppercase;" class="td' + lastword + '">' + this.subjectName + '</td>';

                        $("#dtStudentMarksUpdate thead #heading").append(columns);

                        var subheading = '<td style="font-size: 10px;border:1px solid;font-weight: bold;" class="ea' + eacount + ' td_marks">Week-<span>' + this.weekCount + '</span>/<span>' + this.avgLecture + '</span></td><td style="font-size: 10px;border:1px solid;font-weight: bold;" class="ia' + iacount + ' td_marks">TC/<span>'+this.totalLecture+'</span></td><td style="font-size: 10px;border:1px solid;font-weight: bold;" class="total' + totalcount + ' td_marks">Total%</td>';
                        $('#dtStudentMarksUpdate tbody #subheading').append(subheading);                       
                       
                   
                });


                // $("#dtStudentMarksUpdate tbody tr").remove();
                var rows = $("#dtStudentMarksUpdate tbody #subheading").clone();

                var m = numberofsubject.length; var colValues = [];


                //for (k = 0; k < m; k++) {
                //    var lastword1 = response.responseValue.attendanceReport[k].subjectId;
                //    // colValues += lastword1;
                //    colValues.push(lastword1);
                //}

                var sno = 0; var totalsubjectcountloop = 0;
                $.each(response.responseValue.attendanceReport, function (j) {
                 //alert(numberofsubject.length);
                    var kkkkkk = []; sno++; //totalsubjectcountloop++;
                    var jsondata = JSON.parse(response.responseValue.attendanceReport[j].attendance);
                  // console.log(jsondata);
                 
                   for (totalsubjectcountloop = 0; totalsubjectcountloop < numberofsubject.length ; totalsubjectcountloop++) {
                       kkkkkk.push(jsondata[totalsubjectcountloop].avgLecture, jsondata[totalsubjectcountloop].totalPresent, jsondata[totalsubjectcountloop].attendacnePercent);
                   }
                                    
                    $('.td_sno', rows).text(sno).css("background-color", "white");
                    $('.td_name', rows).text(this.studentName).css("background-color", "white");                   

                    var cnt = 0; var cnt1 = 1; var cnt2 = 2;
                    for (th = 1; th < numberofsubject.length + 1; th++) {
                        $('.ea' + th, rows).text(kkkkkk[cnt]).css("background-color", "white");
                        $('.ia' + th, rows).text(kkkkkk[cnt1]).css("background-color", "white");
                        $('.total' + th, rows).text(kkkkkk[cnt2]).css("background-color", "white");

                        cnt = cnt + 3;
                        cnt1 = cnt1 + 3;
                        cnt2 = cnt2 + 3;
                    }


                    $("#dtStudentMarksUpdate tbody").append(rows);
                    rows = $("#dtStudentMarksUpdate tbody tr:last").clone();

                });

            }
            else {
                // $("#dtStudentMarksUpdate tbody tr").remove();
                $('#studentMarksUpdate').hide();
            }
        }, complete: function () {
           // $('#btnSearch').attr("disabled", true);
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



