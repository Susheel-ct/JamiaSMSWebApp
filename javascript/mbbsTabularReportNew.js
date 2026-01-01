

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


var getStudentMarksReport = function () {
   // alert();
    $('#dtStudentMarksUpdate').show();
    var session = null;
    var batch = null;
    var course = null;
    var semester = null;
    //var subject = null;   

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
       // subjectId: subject,
        examType: 1,
        fromDate: $('#txtFromDate').val() || null,
        toDate: $('#txtToDate').val() || null

    }
        //console.log(obj);
        $.ajax({
            url: baseURL + "TabulationChart/GetMBBSTabulationChart1",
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
                    var subjectList = response.responseValue.tblHeader;
                    var tblHeader = JSON.parse(response.responseValue.tblBody[0].resultDetails);
                    $("#dtStudentMarksUpdate thead #heading td").remove();
                    $("#dtStudentMarksUpdate thead #topheading td").remove();
                    $("#dtStudentMarksUpdate thead #headerTop td").remove();
                    $("#dtStudentMarksUpdate thead #maxMark").remove();
                    $("#dtStudentMarksUpdate thead #minMark").remove();
                    //$("#dtStudentMarksUpdate tbody tr").remove();

                    $("#headerTop").append('<td colspan="' + ((response.responseValue.tblHeader).length * (subjectList.length)  ) + 5 + '" style="font-size: 14px;text-align: center;cursor: default;font-weight: bold;text-align: center;margin-top:10px">FACULTY OF MEDICINE<br/>Eras Lucknow medical College<br/>Sarfarazganj, Hardoi Road, Lucknow-226003<br/> MBBS ' + $('#ddlSemester option:selected').text() + '(' + $('#examType option:selected').text() + ') Examination ' + $('#ddlSession option:selected').text().split('-')[1] + ' <br/>Tabulation Chart of Batch (' + response.responseValue.tblBody[0].batch + ') </td>');

                    $("#heading").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_enroll">Enroll No</td>');
                    $("#heading").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_roll">Roll No</td>');
                    $("#heading").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_name">Name</td>');
                    $("#heading").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_father">Father Name</td>');
                    $("#dtStudentMarksUpdate thead").append('<tr style="font-size: 12px;" id="maxMark"><td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-bottom: none;border-right: none;font-weight: bold;" colspan="4" class="td_maxmarks">Maximum Marks</td></tr>');
                    $("#dtStudentMarksUpdate thead").append('<tr style="font-size: 12px;" id="minMark"><td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-bottom: none;border-right: none;font-weight: bold;" colspan="4" class="td_maxmarks">Minimum Marks</td></tr>');

                    $("#subheadings").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" colspan="4"></td>');

                    for (var i = 0; i < subjectList.length; i++) {
                        if (i === 0) {
                          
                            $("#subheadings").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" colspan="8">' + subjectList[i].subjectName + '</td>');

                            for (var j = 0; j < tblHeader.length; j++) {
                                var columns = '<td style="font-size: 12px;border:1px groove;text-align: center;border-right: none;font-weight: bold;border-bottom: none;" class="td' + tblHeader[j].paperTypeId + '">' + tblHeader[j].paperType + '</td>';

                                $("#dtStudentMarksUpdate thead #heading").append(columns);

                                var maxMarks = '<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-bottom: none;border-right: none;font-weight: bold;" class="td_marks">' + tblHeader[j].maxMark1 + '</td>';
                                $('#dtStudentMarksUpdate thead #maxMark').append(maxMarks);

                                var minMarks = '<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-bottom: none;border-right: none;font-weight: bold;" class="td_marks">' + tblHeader[j].minMark1 + '</td>';
                                $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                            }
                            $("#heading").append('<td rowspan="3" style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_result">Result</td>');
                        }
                        if (i === 1) {
                            $("#subheadings").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" colspan="8">' + subjectList[i].subjectName + '</td>');


                            for (var j = 0; j < tblHeader.length; j++) {
                                var columns = '<td style="font-size: 12px;border:1px groove;text-align: center;border-right: none;font-weight: bold;border-bottom: none;" class="td' + tblHeader[j].paperTypeId + '">' + tblHeader[j].paperType + '</td>';

                                $("#dtStudentMarksUpdate thead #heading").append(columns);

                                var maxMarks = '<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-bottom: none;border-right: none;font-weight: bold;" class="td_marks">' + tblHeader[j].maxMark2 + '</td>';
                                $('#dtStudentMarksUpdate thead #maxMark').append(maxMarks);

                                var minMarks = '<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-bottom: none;border-right: none;font-weight: bold;" class="td_marks">' + tblHeader[j].minMark2 + '</td>';
                                $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                            }
                            $("#heading").append('<td rowspan="3" style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_result">Result</td>');
                        }

                        if (i === 2) {
                            $("#subheadings").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" colspan="8">' + subjectList[i].subjectName + '</td>');


                            for (var j = 0; j < tblHeader.length; j++) {
                                var columns = '<td style="font-size: 12px;border:1px groove;text-align: center;border-right: none;font-weight: bold;border-bottom: none;" class="td' + tblHeader[j].paperTypeId + '">' + tblHeader[j].paperType + '</td>';

                                $("#dtStudentMarksUpdate thead #heading").append(columns);

                                var maxMarks = '<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-bottom: none;border-right: none;font-weight: bold;" class="td_marks">' + tblHeader[j].maxMark3 + '</td>';
                                $('#dtStudentMarksUpdate thead #maxMark').append(maxMarks);

                                var minMarks = '<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-bottom: none;border-right: none;font-weight: bold;" class="td_marks">' + tblHeader[j].minMark3 + '</td>';
                                $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                            }
                            $("#heading").append('<td rowspan="3" style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_result">Result</td>');
                        }

                        if (i === 3) {
                            $("#subheadings").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" colspan="8">' + subjectList[i].subjectName + '</td>');

                            for (var j = 0; j < tblHeader.length; j++) {
                                var columns = '<td style="font-size: 12px;border:1px groove;text-align: center;border-right: none;font-weight: bold;border-bottom: none;" class="td' + tblHeader[j].paperTypeId + '">' + tblHeader[j].paperType + '</td>';

                                $("#dtStudentMarksUpdate thead #heading").append(columns);

                                var maxMarks = '<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-bottom: none;border-right: none;font-weight: bold;" class="td_marks">' + tblHeader[j].maxMark4 + '</td>';
                                $('#dtStudentMarksUpdate thead #maxMark').append(maxMarks);

                                var minMarks = '<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-bottom: none;border-right: none;font-weight: bold;" class="td_marks">' + tblHeader[j].minMark4 + '</td>';
                                $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                            }
                            $("#heading").append('<td rowspan="3" style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_result">Result</td>');
                            
                        }

                       // $("#subheadings").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" colspan="7">' + subjectList[i].subjectName + '</td>');

                    }

                    $("#subheadings").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;"></td>');

                    $("#heading").append('<td rowspan="3" style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_result">Grand Result</td>');

                   // return;
                    //  $("#heading").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-top: none;" class="td_remark">Remark</td>');

                    $("#dtStudentMarksUpdate tbody").remove();
                    $("#dtStudentMarksUpdate").append('<tbody></tbody>');
                    var rows = ''; var tbody = ''; var resultDetails;
                   // alert(response.responseValue.tblBody.length);
                    for (var b = 0; b < response.responseValue.tblBody.length; b++) {
                        rows = '';
                        rows = '<tr><td style="background-color:white">' + response.responseValue.tblBody[b].enrollmentNo + '</td>  <td style="background-color:white">' + response.responseValue.tblBody[b].rollNumber + '</td>  <td style="background-color:white">' + response.responseValue.tblBody[b].name + '</td> <td style="background-color:white">' + response.responseValue.tblBody[b].fatherName +'</td>';
                        resultDetails = JSON.parse(response.responseValue.tblBody[b].resultDetails);
                        for (var i = 0; i < subjectList.length; i++) {
                            if (i == 0) {
                                for (var j = 0; j < resultDetails.length; j++) {
                                    rows += '<td style="background-color:white;text-align: center;">' + resultDetails[j].obtMark1 + '</td>';
                                }
                                rows += '<td style="background-color:white;text-align: center;">' + response.responseValue.tblBody[b].subResult1 + '</td>';
                            }
                            if (i == 1) {
                                for (var j = 0; j < resultDetails.length; j++) {
                                    rows += '<td style="background-color:white;text-align: center;">' + resultDetails[j].obtMark2 + '</td>';
                                }
                                rows += '<td style="background-color:white;text-align: center;">' + response.responseValue.tblBody[b].subResult2 + '</td>';
                            }

                            if (i == 2) {
                                for (var j = 0; j < resultDetails.length; j++) {
                                    rows += '<td style="background-color:white;text-align: center;">' + resultDetails[j].obtMark3 + '</td>';
                                }
                                rows += '<td style="background-color:white;text-align: center;">' + response.responseValue.tblBody[b].subResult3 + '</td>';
                            }
                            if (i == 3) {
                                for (var j = 0; j < resultDetails.length; j++) {
                                    rows += '<td style="background-color:white;text-align: center;">' + resultDetails[j].obtMark4 + '</td>';
                                }
                                rows += '<td style="background-color:white;text-align: center;">' + response.responseValue.tblBody[b].subResult4 + '</td>';
                            }
                        }
                        rows += '<td style="background-color:white;text-align: center;">' + response.responseValue.tblBody[b].grandResult + '</td>';
                        $("#dtStudentMarksUpdate tbody").append(rows +'</tr>');
                       // tbody += tbody + rows;
                    }
                   // $("#dtStudentMarksUpdate").append('<tbody>'+tbody+"</tbody>");
                    return;


                    //$.each(response.responseValue.tblBody, function (j) {
                    //    $('.td_enroll', rows).text(this.enrollmentNo).css("background-color", "white");
                    //    $('.td_roll', rows).text(this.rollNumber).css("background-color", "white");
                    //    $('.td_name', rows).text(this.studentName).css("background-color", "white");
                    //    $('.td_father', rows).text(this.fatherName).css("background-color", "white");
                    //    for (var i = 0; i < subjectList.length; i++) {

                    //    }
                    //    //console.log(response.responseValue.tblBody);
                    //    // alert("AAA");
                     
                    //    $('.td' + intArr[0], rows).text(this.paper1).css("background-color", "white");
                    //    $('.td' + intArr[1], rows).text(this.paper2).css("background-color", "white");
                    //    $('.td' + intArr[2], rows).text(this.oral).css("background-color", "white");
                    //    $('.td' + intArr[3], rows).text(this.totalThOral).css("background-color", "#f3d2d2");
                    //    $('.td' + intArr[4], rows).text(this.practical).css("background-color", "white");
                    //    $('.td' + intArr[5], rows).text(this.internalAss).css("background-color", "white");

                    //    $('.td' + intArr[6], rows).text(this.total).css("background-color", "white");

                    //    $('.td_result', rows).text(this.result).css("background-color", "#a4d8ad");
                    //    // $('.td_remark', rows).text(this.remark).css("background-color", "white");

                    //    $("#dtStudentMarksUpdate tbody").append(rows);
                    //    rows = $("#dtStudentMarksUpdate tbody tr:last").clone();

                    //});


                
                }
                else {
                   $("#dtStudentMarksUpdate tbody tr").remove();
                    $('#studentMarksUpdate').hide();
                }
            },
            complete: function () {                
                $('#btnSearch').attr("disabled", true);
            },
            error: function (error) {
                alert(error.responseJSON);
            },
            failure: function (data) {
                console.log(data);
            }
        });
    }


var clearAllControls = function () {
    clearControls();
    $('#studentMarksUpdate').hide();
}



