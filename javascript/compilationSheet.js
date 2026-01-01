$(document).ready(function () {
    getSessionList();
    getCourseList();
    getBatchList();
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
            $('#ddlSession').append($('<option value="">Session*</option>'));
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
            $('#ddlCourse').append($('<option value="">Course*</option>'));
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
            $('#ddlSemester').append($('<option value="">Semester*</option>'));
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

var getSubjectList = function () {
    var course = null;
    var session = null;
    var semester = null;

    if ($('#ddlCourse option:selected').val() != "") {
        course = $('#ddlCourse option:selected').val();
    }
    if ($('#ddlSession option:selected').val() != "") {
        session = $('#ddlSession option:selected').val();
    }
    if ($('#ddlSemester option:selected').val() != "") {
        semester = $('#ddlSemester option:selected').val();
    }

    var obj = {
        courseId: course,
        sessionId: session,
        semesterId: semester,
        batchId: batch
    }
    //console.log(obj);
    $.ajax({
        url: baseURL + "MbbsCopyDetails/GetMbbsSubjectBySemesterAndCourse",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#subject option').remove();
            $('#subject').append($('<option value="">Subject*</option>'));
            $.each(data.responseValue.subjectList, function () {
                $('#subject').append($('<option value="' + this.subjectId + '">' + this.subjectName + '</option>'));
            });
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
        alert("Please Provide Session Detail!!!!");
        return false;
    }
    if ($('#ddlBatch option:selected').val() != "") {
        batch = $('#ddlBatch option:selected').val();
    }
    else {
        alert("Please Provide Batch Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() != "") {
        course = $('#ddlCourse option:selected').val();
    }
    else {
        alert("Please Provide Course Detail!!");
        return false;
    }

    if ($('#ddlSemester option:selected').val() != "") {
        semester = $('#ddlSemester option:selected').val();
    }
    else {
        alert("Please Provide Semester Detail!!");
        return false;
    }
   
    if ($('#examType option:selected').val() != "") {
        examType = $('#examType option:selected').val();
    }
    else {
        alert("Please Provide ExamType Detail!!");
        return false;
    }
   

    $('#studentMarksUpdate').show();
    var $myForm = $('#frmStudentMarksUpdate');


    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: course,
        sessionId: session,
        semesterId: semester,
        batchId: batch,
        examType: examType,
        fromDate: $('#txtFromDate').val() || null,
        toDate: $('#txtToDate').val() || null

    }
    //console.log(obj);
    $.ajax({
        url: baseURL + "MbbsStudentResultStatusReport/GetMbbsStudentResultReport",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        beforeSend: function(){
            $('#loader').show();
        },
        success: function (response) {
            $('#loader').hide();
            if (response.status == 1) {
                $("#dtStudentMarksUpdate thead #heading td").remove();
                $("#dtStudentMarksUpdate tbody tr").remove();
                $("#dtStudentMarksUpdate thead #topheading td").remove();
                $("#dtStudentMarksUpdate thead #headerTop td").remove();

                $("#headerTop").append('<td colspan="' + (response.responseValue.subjectList).length + 5 + '" style="font-size: 14px;text-align: center;cursor: default;font-weight: bold;text-align: center;margin-top:10px">FACULTY OF MEDICINE<br/>' + response.responseValue.studentList[0].collegeName + '<br/>Sarfarazganj, Hardoi Road, Lucknow-226003<br/> MBBS ' + $('#ddlSemester option:selected').text() + '(' + $('#examType option:selected').text() + ') Examination ' + $('#ddlSession option:selected').text().split('-')[1] + ' <br/>Tabulation Chart of Batch (' + response.responseValue.studentList[0].batch + ') &nbsp;</td>');

                $("#heading").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_enroll">Enroll No</td>');
                $("#heading").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_roll">Roll No</td>');
                $("#heading").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_name">Name</td>');
                $("#heading").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_father">Father Name</td>');              


                $.each(response.responseValue.subjectList, function (i) {

                    var lastword = this.subjectId;
                    // console.log(lastword);id.substr(id.length - 1);
                    //alert(lastword);
                    var columns = '<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td' + lastword + '">' + this.subjectName + '</td>';
                    
                    $("#dtStudentMarksUpdate thead #heading").append(columns);
                    
                    });

                $("#heading").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_result">Final Result</td>');              

                // $("#dtStudentMarksUpdate tbody tr").remove();
                var rows = $("#dtStudentMarksUpdate thead #heading").clone();
                var m = (response.responseValue.subjectList).length; var colValues = [];
                //alert(m);
                for (k = 0; k < m; k++) {
                    var lastword1 = response.responseValue.subjectList[k].subjectId;
                    colValues.push( lastword1);
                }
                //alert(colValues);
                var intArr = [];
                for (k = 0; k < m; k++) {
                    intArr.push(colValues[k]);
                }
                //alert(intArr[1]);

                $.each(response.responseValue.studentList, function (j) {
                   // console.log(response.responseValue.studentList);

                    var tds1 = '<span style="border-right: 1px groove;float: left;width: 50%;">' + this.subjectMark1 + '</span>' + '<span style="float: right;">' + this.subjectResult1 + '</span>';
                    var tds2 = '<span style="border-right: 1px groove;float: left;width: 50%;">' + this.subjectMark2 + '</span>' + '<span style="float: right;">' + this.subjectResult2 + '</span>';
                    var tds3 = '<span style="border-right: 1px groove;float: left;width: 50%;">' + this.subjectMark3 + '</span>' + '<span style="float: right;">' + this.subjectResult3 + '</span>';
                    var tds4 = '<span style="border-right: 1px groove;float: left;width: 50%;">' + this.subjectMark4 + '</span>' + '<span style="float: right;">' + this.subjectResult4 + '</span>';

                    $('.td_enroll', rows).text(this.enrollmentNo).css("background-color", "white");
                    $('.td_roll', rows).text(this.rollNumber).css("background-color", "white");
                    $('.td_name', rows).text(this.studentName).css("background-color", "white");
                    $('.td_father', rows).text(this.fatherName).css("background-color", "white");
                    $('.td' + intArr[0], rows).html(tds1);
                    $('.td' + intArr[1], rows).html(tds2);
                    $('.td' + intArr[2], rows).html(tds3);
                    $('.td' + intArr[3], rows).html(tds4);
                    if (this.result == "Passed") {
                        $('.td_result', rows).text(this.result).css( "color", "black");
                    }
                    else if (this.result == "Failed"){
                        $('.td_result', rows).text(this.result).css( "color", "Red");
                    }
                    else if (this.result == "Pass With Grace") {
                        $('.td_result', rows).text(this.result).css("color", "#d69e02");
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



