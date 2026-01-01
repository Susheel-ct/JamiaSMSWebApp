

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

    //setTimeout(function () { newWin.close(); }, 10);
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
        semesterId: semester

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

var count = 0;
var maximum = 0;
var getStudentMarksReport = function () {
   // alert();
    $('#dtStudentMarksUpdate').show();
    var session = null;
    var batch = null;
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
    if ($('#ddlBatch option:selected').val() != "") {
        batch = $('#ddlBatch option:selected').val();
    }
    else {
        alert("Please Choose A Semester!!");
        return false;
    }
    if ($('#subject option:selected').val() != "") {
        subject = $('#subject option:selected').val();
    }
    else {
        alert("Please Choose A Subject!!");
        return false;
    }
    if ($('#examType option:selected').val() != "") {
        examType = $('#examType option:selected').val();
    }
    else {
        alert("Please Choose ExamType!!");
        return false;
    }
    fromDate: $('#txtFromDate').val() || null;
    toDate: $('#txtToDate').val() || null;
   
   
    $('#studentMarksUpdate').show();
    var $myForm = $('#frmStudentMarksUpdate');
   
  
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: course,
        sessionId: session,
        batchId: batch,
        semesterId: semester,
        subjectId: subject,
        examType: examType,
        fromDate: $('#txtFromDate').val() || null,
        toDate: $('#txtToDate').val() || null

    }
        //console.log(obj);
        $.ajax({
            url: baseURL + "TabulationChart/GetMBBSTabulationChart",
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
                //console.log(response);
                $('#loader').hide();

                if (response.status == 1) {
                    $("#dtStudentMarksUpdate thead #heading td").remove();
                    $("#dtStudentMarksUpdate thead #topheading td").remove();
                    $("#dtStudentMarksUpdate thead #headerTop td").remove();
                    $("#dtStudentMarksUpdate thead #maxMark").remove();
                    $("#dtStudentMarksUpdate thead #minMark").remove();
                    $("#dtStudentMarksUpdate tbody tr").remove();

                    $("#headerTop").append('<td colspan="' + (response.responseValue.tblHeader).length + 5 + '" style="font-size: 14px;text-align: center;cursor: default;font-weight: bold;text-align: center;margin-top:10px">FACULTY OF MEDICINE<br/>' + response.responseValue.tblBody[0].collegeName + '<br/>Sarfarazganj, Hardoi Road, Lucknow-226003<br/> MBBS ' + $('#ddlSemester option:selected').text() + '(' + $('#examType option:selected').text() + ') Examination ' + $('#ddlSession option:selected').text().split('-')[1] + ' <br/>Tabulation Chart of Batch (' + response.responseValue.tblBody[0].batch + ') &nbsp;<br/> Subject :- ' + $('#subject option:selected').text() + '</td>');

                    $("#heading").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_enroll">Enroll No</td>');
                    $("#heading").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_roll">Roll No</td>');
                    $("#heading").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_name">Name</td>');
                    $("#heading").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_father">Father Name</td>');
                    $("#dtStudentMarksUpdate thead").append('<tr style="font-size: 12px;" id="maxMark"><td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-bottom: none;border-right: none;font-weight: bold;" colspan="4" class="td_maxmarks">Maximum Marks</td></tr>');
                    $("#dtStudentMarksUpdate thead").append('<tr style="font-size: 12px;" id="minMark"><td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-bottom: none;border-right: none;font-weight: bold;" colspan="4" class="td_maxmarks">Minimum Marks</td></tr>');


                    $.each(response.responseValue.tblHeader, function (i) {

                        var lastword = this.paperTypeId;
                        // console.log(lastword);id.substr(id.length - 1);
                        //alert(lastword);
                        var columns = '<td style="font-size: 12px;border:1px groove;text-align: center;border-right: none;font-weight: bold;border-bottom: none;" class="td' + lastword + '">' + this.header + '</td>';

                        $("#dtStudentMarksUpdate thead #heading").append(columns);

                        var maxMarks = '<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-bottom: none;border-right: none;font-weight: bold;" class="td_marks">' + this.maximumMark + '</td>';
                        maximum = this.maximumMark;
                        $('#dtStudentMarksUpdate thead #maxMark').append(maxMarks);

                        var minMarks = '<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-bottom: none;border-right: none;font-weight: bold;" class="td_marks">' + this.minimumMark + '</td>';
                        $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                    });


                    $("#heading").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_result">Result</td>');
                    //  $("#heading").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-top: none;" class="td_remark">Remark</td>');
                    $("#heading").append('<td class="td_checkBox"><input type="checkbox" id="checkAll" /></td>');
                    // $("#dtStudentMarksUpdate tbody tr").remove();
                    var rows = $("#dtStudentMarksUpdate thead #heading").clone();
                    var m = (response.responseValue.tblHeader).length; var colValues = [];

                    for (k = 0; k < m; k++) {
                        var lastword1 = response.responseValue.tblHeader[k].paperTypeId;
                        // colValues += lastword1;
                        colValues.push(lastword1);
                    }

                    var intArr = [];
                    for (k = 0; k < m; k++) {
                        intArr.push(colValues[k]);
                    }
                    count = (intArr).length;
                    /*alert((intArr).length);*/
                    if (response.responseValue.tblHeader[0].batchStatus === 0) {

                        if ((intArr).length == 5) {
                           
                            $.each(response.responseValue.tblBody, function (j) {
                                //console.log(response.responseValue.tblBody);

                                $('.td_enroll', rows).text(this.enrollmentNo).css("background-color", "white");
                                $('.td_roll', rows).text(this.rollNumber).css("background-color", "white");
                                $('.td_name', rows).text(this.studentName).css("background-color", "white");
                                $('.td_father', rows).text(this.fatherName).css("background-color", "white");

                                if ((this.paper1) == "A" || (this.paper1) == "D") {
                                    $('.td' + intArr[0], rows).text(this.paper1).css("color", "Red");
                                }
                                else {
                                    $('.td' + intArr[0], rows).text(convertToIntegerOrKeepOriginal(this.paper1)).css("color", "black");
                                }
                                //if ((this.paper2) == "A" || (this.paper2) == "D") {
                                //    $('.td' + intArr[1], rows).text(this.paper2).css("color", "Red");
                                //}
                                //else {
                                //    $('.td' + intArr[1], rows).text(this.paper2).css("color", "black");
                                //}
                                //if ((this.totalTheory) == "A" || (this.totalTheory) == "D") {
                                //    $('.td' + intArr[2], rows).text(this.totalTheory).css("color", "Red");
                                //}
                                //else {
                                //    $('.td' + intArr[2], rows).text(this.totalTheory).css("color", "black");
                                //}
                                if ((this.practical) == "A" || (this.practical) == "D") {
                                    $('.td' + intArr[1], rows).text(this.practical).css("color", "Red");
                                }
                                else {
                                    $('.td' + intArr[1], rows).text(convertToIntegerOrKeepOriginal(this.practical)).css("color", "black");
                                }
                                if ((this.viva) == "A" || (this.viva) == "D") {
                                    $('.td' + intArr[2], rows).text(this.viva).css("color", "Red");
                                }
                                else {
                                    $('.td' + intArr[2], rows).text(convertToIntegerOrKeepOriginal(this.viva)).css("color", "black");
                                }
                                $('.td' + intArr[3], rows).text(convertToIntegerOrKeepOriginal(this.totalVivaPractical)).css("background-color", "white");

                                $('.td' + intArr[4], rows).text(convertToIntegerOrKeepOriginal(this.total)).css("background-color", "white");

                                if ((this.result) == "Failed" || (this.result) == "Failed") {
                                  
                                    $('.td_result', rows).text(this.result).css("color", "Red");
                                }
                                else {
                                    $('.td_result', rows).text(this.result).css("color", "black");
                                }
                                $('.td_result', rows).text(this.result).css("background-color", "#a4d8ad");
                                // $('.td_remark', rows).text(this.remark).css("background-color", "white");
                                $('.td_checkBox', rows).html('<input type="checkbox" id="chkPromoteStudent" />');
                                $("#dtStudentMarksUpdate tbody").append(rows);
                                rows = $("#dtStudentMarksUpdate tbody tr:last").clone();

                            });
                        }
                        else {
                            $.each(response.responseValue.tblBody, function (j) {
                                //console.log(response.responseValue.tblBody);

                                $('.td_enroll', rows).text(this.enrollmentNo).css("background-color", "white");
                                $('.td_roll', rows).text(this.rollNumber).css("background-color", "white");
                                $('.td_name', rows).text(this.studentName).css("background-color", "white");
                                $('.td_father', rows).text(this.fatherName).css("background-color", "white");

                                if ((this.paper1) == "A" || (this.paper1) == "D") {
                                    $('.td' + intArr[0], rows).text(this.paper1).css("color", "Red");
                                }
                                else {
                                    $('.td' + intArr[0], rows).text(convertToIntegerOrKeepOriginal(this.paper1)).css("color", "black");
                                }
                                if ((this.paper2) == "A" || (this.paper2) == "D") {
                                    $('.td' + intArr[1], rows).text(this.paper2).css("color", "Red");
                                }
                                else {
                                    $('.td' + intArr[1], rows).text(convertToIntegerOrKeepOriginal(this.paper2)).css("color", "black");
                                }
                                if ((this.totalTheory) == "A" || (this.totalTheory) == "D") {
                                    $('.td' + intArr[2], rows).text(this.totalTheory).css("color", "Red");
                                }
                                else {
                                    $('.td' + intArr[2], rows).text(convertToIntegerOrKeepOriginal(this.totalTheory)).css("color", "black");
                                }
                                if ((this.practical) == "A" || (this.practical) == "D") {
                                    $('.td' + intArr[3], rows).text(this.practical).css("color", "Red");
                                }
                                else {
                                    $('.td' + intArr[3], rows).text(convertToIntegerOrKeepOriginal(this.practical)).css("color", "black");
                                }
                                if ((this.viva) == "A" || (this.viva) == "D") {
                                    $('.td' + intArr[4], rows).text(this.viva).css("color", "Red");
                                }
                                else {
                                    $('.td' + intArr[4], rows).text(convertToIntegerOrKeepOriginal(this.viva)).css("color", "black");
                                }
                                $('.td' + intArr[5], rows).text(convertToIntegerOrKeepOriginal(this.totalVivaPractical)).css("background-color", "white");

                                $('.td' + intArr[6], rows).text(convertToIntegerOrKeepOriginal(this.total)).css("background-color", "white");

                                if ((this.result) == "Failed" || (this.result) == "Failed") {
                                    $('.td_result', rows).text(this.result).css("color", "Red");
                                }
                                else {
                                    $('.td_result', rows).text(this.result).css("color", "black");
                                }
                                $('.td_result', rows).text(this.result).css("background-color", "#a4d8ad");
                                // $('.td_remark', rows).text(this.remark).css("background-color", "white");
                                $('.td_checkBox', rows).html('<input type="checkbox" id="chkPromoteStudent" />');
                                $("#dtStudentMarksUpdate tbody").append(rows);
                                rows = $("#dtStudentMarksUpdate tbody tr:last").clone();

                            });
                        }
                        
                    }
                    else {
                        
                        if ((intArr).length == 7) {

                            $.each(response.responseValue.tblBody, function (j) {
                                //console.log(response.responseValue.tblBody);
                               // alert("AAA");
                                $('.td_enroll', rows).text(this.enrollmentNo).css("background-color", "white");
                                $('.td_roll', rows).text(this.rollNumber).css("background-color", "white");
                                $('.td_name', rows).text(this.studentName).css("background-color", "white");
                                $('.td_father', rows).text(this.fatherName).css("background-color", "white");
                                //$('.td' + intArr[0], rows).text(this.paper1).css("background-color", "white");
                                //$('.td' + intArr[1], rows).text(this.paper2).css("background-color", "white");
                                //$('.td' + intArr[2], rows).text(this.oral).css("background-color", "white");
                                //$('.td' + intArr[3], rows).text(this.totalThOral).css("background-color", "#f3d2d2");
                                //$('.td' + intArr[4], rows).text(this.practical).css("background-color", "white");
                                //$('.td' + intArr[5], rows).text(this.internalAss).css("background-color", "white");

                                //$('.td' + intArr[6], rows).text(this.total).css("background-color", "white");


                                if ((this.paper1) == "A" || (this.paper1) == "D") {
                                    $('.td' + intArr[0], rows).text(this.paper1).css("color", "Red");
                                }
                                else {
                                    $('.td' + intArr[0], rows).text(convertToIntegerOrKeepOriginal(this.paper1)).css("color", "black");
                                }
                                if ((this.paper2) == "A" || (this.paper2) == "D") {
                                    $('.td' + intArr[1], rows).text(this.paper2).css("color", "Red");
                                }
                                else {
                                    $('.td' + intArr[1], rows).text(convertToIntegerOrKeepOriginal(this.paper2)).css("color", "black");
                                }
                                if ((this.oral) == "A" || (this.oral) == "D") {
                                    $('.td' + intArr[2], rows).text(this.oral).css("color", "Red");
                                }
                                else {
                                    $('.td' + intArr[2], rows).text(convertToIntegerOrKeepOriginal(this.oral)).css("color", "black");
                                }
                                if ((this.totalThOral) == "A" || (this.totalThOral) == "D") {
                                    $('.td' + intArr[3], rows).text(this.totalThOral).css("color", "Red");
                                }
                                else {
                                    $('.td' + intArr[3], rows).text(convertToIntegerOrKeepOriginal(this.totalThOral)).css("color", "black");
                                }
                                if ((this.practical) == "A" || (this.practical) == "D") {
                                    $('.td' + intArr[4], rows).text(this.practical).css("color", "Red");
                                }
                                else {
                                    $('.td' + intArr[4], rows).text(convertToIntegerOrKeepOriginal(this.practical)).css("color", "black");
                                }
                                $('.td' + intArr[5], rows).text(convertToIntegerOrKeepOriginal(this.internalAss)).css("background-color", "white");

                                $('.td' + intArr[6], rows).text(convertToIntegerOrKeepOriginal(this.total)).css("background-color", "white");

                                if ((this.result) == "Failed" || (this.result) == "Failed") {
                                  
                                    $('.td_result', rows).text(this.result).css("color", "Red");
                                }
                                else {
                                    $('.td_result', rows).text(this.result).css("color", "black");
                                }
                                $('.td_result', rows).text(this.result).css("background-color", "#a4d8ad");
                              //  $('.td_result', rows).text(this.result).css("background-color", "#a4d8ad");
                                // $('.td_remark', rows).text(this.remark).css("background-color", "white");
                                $('.td_checkBox', rows).html('<input type="checkbox" id="chkPromoteStudent" />');
                                $("#dtStudentMarksUpdate tbody").append(rows);
                                rows = $("#dtStudentMarksUpdate tbody tr:last").clone();

                            });
                        }
                        if ((intArr).length == 6) {
                            $.each(response.responseValue.tblBody, function (j) {
                                //console.log(response.responseValue.tblBody);
                              
                                $('.td_enroll', rows).text(this.enrollmentNo).css("background-color", "white");
                                $('.td_roll', rows).text(this.rollNumber).css("background-color", "white");
                                $('.td_name', rows).text(this.studentName).css("background-color", "white");
                                $('.td_father', rows).text(this.fatherName).css("background-color", "white");
                                //$('.td' + intArr[0], rows).text(this.paper1).css("background-color", "white");

                                //$('.td' + intArr[1], rows).text(this.oral).css("background-color", "white");
                                //$('.td' + intArr[2], rows).text(this.totalThOral).css("background-color", "#f3d2d2");
                                //$('.td' + intArr[3], rows).text(this.practical).css("background-color", "white");
                                //$('.td' + intArr[4], rows).text(this.internalAss).css("background-color", "white");

                                //$('.td' + intArr[5], rows).text(this.total).css("background-color", "white");


                                if ((this.paper1) == "A" || (this.paper1) == "D") {
                                    $('.td' + intArr[0], rows).text(this.paper1).css("color", "Red");
                                }
                                else {
                                    $('.td' + intArr[0], rows).text(convertToIntegerOrKeepOriginal(this.paper1)).css("color", "black");
                                }
                               
                                if ((this.oral) == "A" || (this.oral) == "D") {
                                    $('.td' + intArr[1], rows).text(this.oral).css("color", "Red");
                                }
                                else {
                                    $('.td' + intArr[1], rows).text(convertToIntegerOrKeepOriginal(this.oral)).css("color", "black");
                                }
                                if ((this.totalThOral) == "A" || (this.totalThOral) == "D") {
                                    $('.td' + intArr[2], rows).text(this.totalThOral).css("color", "Red");
                                }
                                else {
                                    $('.td' + intArr[2], rows).text(convertToIntegerOrKeepOriginal(this.totalThOral)).css("color", "black");
                                }
                                if ((this.practical) == "A" || (this.practical) == "D") {
                                    $('.td' + intArr[3], rows).text(this.practical).css("color", "Red");
                                }
                                else {
                                    $('.td' + intArr[3], rows).text(convertToIntegerOrKeepOriginal(this.practical)).css("color", "black");
                                }
                                $('.td' + intArr[4], rows).text(convertToIntegerOrKeepOriginal(this.internalAss)).css("background-color", "white");

                                $('.td' + intArr[5], rows).text(convertToIntegerOrKeepOriginal(this.total)).css("background-color", "white");

                                if ((this.result) == "Failed" || (this.result) == "Failed") {
                                  
                                    $('.td_result', rows).text(this.result).css("color", "Red");
                                }
                                else {
                                    $('.td_result', rows).text(this.result).css("color", "black");
                                }
                                $('.td_result', rows).text(this.result).css("background-color", "#a4d8ad");

                              //  $('.td_result', rows).text(this.result).css("background-color", "#a4d8ad");
                                // $('.td_remark', rows).text(this.remark).css("background-color", "white");
                                $('.td_checkBox', rows).html('<input type="checkbox" id="chkPromoteStudent" />');
                                $("#dtStudentMarksUpdate tbody").append(rows);
                                rows = $("#dtStudentMarksUpdate tbody tr:last").clone();

                            });
                        }
                    }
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



function convertToIntegerOrKeepOriginal(value) {
    if (value % 1 === 0) {
        return parseInt(value);
    } else {
        return value;
    }
}

var SaveSubjectMarks = function () {


    var jsonArr = [];
    var id = 0;
    $('#dtStudentMarksUpdate tbody tr').each(function () {
        if ($(this).find('#chkPromoteStudent').is(":checked") == true) {
            if (count == "5") {
                jsonArr.push({

                    enrollmentNo: $(this).find('.td_enroll').text(),
                    totalMarks: parseInt(maximum),
                    totalObt: parseInt($(this).find('.td5 ').text())
                });
            }
            if (count == "6") {
                jsonArr.push({

                    enrollmentNo: $(this).find('.td_enroll').text(),
                    totalMarks: parseInt(maximum),
                    totalObt: parseInt($(this).find('.td6 ').text())
                });
            }
            if (count == "7") {
                jsonArr.push({

                    enrollmentNo: $(this).find('.td_enroll').text(),
                    totalMarks: parseInt(maximum),
                    totalObt: parseInt($(this).find('.td7 ').text())
                });
            }
        }
    });
    if (jsonArr.length === 0) {

        alert('check the checkbox for update !! ');
        return;
    }
    console.log(JSON.stringify(jsonArr));
    alert(JSON.stringify(jsonArr))
    var obj = {
        sessionId: $('#ddlSession option:selected').val(),
        subjectId: $('#subject option:selected').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        semesterId: $('#ddlSemester option:selected').val(),
        examType: $('#examType option:selected').val(),
        jsonResult: JSON.stringify(jsonArr)

        //totalMarks: allMarks[i],
        //totalObtain: allObt[i],
        //enrollmentNo: enr,
    }
    alert(JSON.stringify(obj))
    $.ajax({
        url: baseURL + "SaveSubjectWiseStudentMarks/SaveSubjectMarks",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken,
        },
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",

        success: function (response) {
            if (response.status == 1) {
                alert('Marksheet Confirmed Successfully !!');
                $('#dtStudentMarksUpdate tbody tr').each(function () {
                    //alert("A")
                    $(this).find('#chk').is(":checked") == false;
                    $("#chk").prop("checked", false);

                });
                //  getStudentMarksReport();
                //$("#chk").prop("checked", false);
                //window.location.reload();
                //window.close();
            }
            else {
                alert(response.message);
            }
            //document.getElementById("#chk").checked = false;

            //clearAllControls();
            //clearControls();
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}