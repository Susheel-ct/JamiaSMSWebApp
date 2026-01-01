$(document).ready(function () {
    getSessionList();
    getCourseList();
    getBatchList();
});
var printReport = function () {
    var divToPrint = document.getElementById('printarea');
    $("#chk").hide();
    var newWin = window.open('', 'Print-Window');
    newWin.document.open();
    newWin.document.write('<html><body onload="window.print()">' + divToPrint.innerHTML + '</body></html>');
    newWin.document.close();
}
function convertToIntegerOrKeepOriginal(value) {
    if (value % 1 === 0) {
        return parseInt(value);
    } else {
        return value;
    }
}
var showdata = function () {
    $('#btnSearch').attr("disabled", false);
    $('#studentMarksUpdate').hide();
}
// Batch List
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

    //console.log(sessionArr);
    return sessionArr;
}
// Session List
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
// Course List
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
// Semester List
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
// Subject List 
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
// Get MBBS Combined Tabulation Chart
var getStudentMarksReport = function () {
    var subject = null;
    var fromdate = null;
    var todate = null;
    if ($('#subject option:selected').val() != "") {
        subject = $('#subject option:selected').val();
    }
    if ($('#txtFromDate').val() != "") {
        fromdate = $('#txtFromDate').val();
    }
    if ($('#txtToDate').val() != "") {
        todate = $('#txtToDate').val();
    }
    $('#studentMarksUpdate').show();
    var obj = {
        sessionId: $('#ddlSession').val(),
        courseId: $('#ddlCourse').val(),
        semesterId: $('#ddlSemester').val(),
        batchId: $('#ddlBatch').val(),
        examType: $('#ddlExamType').val(),
        subjectId: subject,
        fromDate: fromdate,
        toDate: todate
    }
    $.ajax({

        url: baseURL + "MscBasicMedicalScienceTabulationFirst/GetStudentTabulationReport",
       // url: "http://192.168.8.2:711/api/TabulationChart/GETMBBSCombinedTabulation",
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
            $('#examTypes').html(response.responseValue.tblCollege[0].examTypes);
            $("#dtStudentMarksUpdate thead #topheading td").remove();
            $("#dtStudentMarksUpdate thead #subheading").remove();
            $("#dtStudentMarksUpdate thead #minMark").remove();
            $("#dtStudentMarksUpdate thead #maxMark").remove();
            $("#dtStudentMarksUpdate thead #headerTop td").remove();
            $('#studentMarksUpdate').show();
            if (response.status == 1) {
               /* For Subject Count*/
                var totalNumberOfTheorySubject = []
                $.each(response.responseValue.tblHeader, function () {
                    totalNumberOfTheorySubject.push(this.subjectId)
                });
             /*   console.log(response.responseValue.tblHeader)*/
                var preResults = '', resultCount = 0;
              /*  console.log("outside:", response.responseValue.tblBody[0].preResult)*/
                if (response.responseValue.tblBody[0].preResult != null || response.responseValue.tblBody[0].preResult != '') {
                    try {
                      /*  console.log("inside:", response.responseValue.tblBody[0].preResult)*/
                        preResults = JSON.parse(response.responseValue.tblBody[0].preResult);
                        resultCount = ((preResults.length * 2) + 5);
                    }
                    catch (error) {
                        /*console.error("Error parsing JSON:", error);*/
                    }
                }
                else {
                    resultCount = 0;
                }
                var theoryheadcount = totalNumberOfTheorySubject.length * 8;
                var headColspan = theoryheadcount + Number(resultCount * 2) + 8 ;
                $("#dtStudentMarksUpdate thead #heading td").remove();
                $("#dtStudentMarksUpdate tbody tr").remove();

                /*Table Top Header Bind Here*/
                $("#headerTop").append('<td colspan="' + headColspan + '" style="font-size: 14px;text-align: center;cursor: default;font-weight: bold;text-align:center; margin - top: 10px">' + response.responseValue.tblCollege[0].college + '<br/>Tabulation Chart  &nbsp;<br/> ' + response.responseValue.tblCollege[0].course + ' ' + response.responseValue.tblCollege[0].semester + ' ' + $('#ddlSubjectss option:selected').text() + ' (' + $('#ddlExamType option:selected').text() + ') Examination ' + response.responseValue.tblCollege[0].session + '</td>');

                $("#topheading").append('<td style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;" colspan="8"></td><td colspan="' + theoryheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Theory</td>');
                $("#heading").append('<td style="font-size: 12px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" >Enroll No</td>');
                $("#heading").append('<td style="font-size: 12px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Roll No</td>');
                $("#heading").append('<td style="font-size: 12px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Name</td>');
                $("#heading").append('<td style="font-size: 12px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Att</td>');


                $("#dtStudentMarksUpdate thead").append('<tr style="font-size: 11px;" id="subheading"><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_enroll td_maxmarks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_roll td_maxmarks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;white-space:nowrap" colspan="" class="td_name td_maxmarks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_attempt td_maxmarks"></td></tr>');


                $("#dtStudentMarksUpdate thead").append('<tr style="font-size: 11px;" id="maxMark"><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="4" class="td_maxmarks">Maximum Marks</td></tr>');

                $("#dtStudentMarksUpdate thead").append('<tr style="font-size: 11px;" id="minMark"><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="4" class="td_maxmarks">Minimum Marks</td></tr>');

                var numberOfSubject = [], numberOfSubject1 = [];
          
                var thp1count = 0, thp2count = 0, thtotal = 0, prcount = 0, vicount = 0, prVivacount = 0, aggrcount = 0, rescount = 0;
                $.each(response.responseValue.tblHeader, function () {
                    thp1count++; thp2count++; thtotal++; prcount++; vicount++; prVivacount++; aggrcount++; rescount++;
                    numberOfSubject.push(this.subjectId);
                    var lastword = this.subjectId;

                    var columns = '<td colspan="8" style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td' + lastword + '">' + this.subjectName + ' ' + this.thPaperCode + '' + '</td>';
                   
                    $("#dtStudentMarksUpdate thead #heading").append(columns);

                    var subheading = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="ea' + thp1count + ' td_marks">Th Paper-I</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="vi' + thp2count + ' td_marks">Th Paper-II</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="thvi' + thtotal + ' td_marks">Th Total</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="pr' + prcount + ' td_marks">Prac</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="ia' + vicount + ' td_marks">Viva</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="total' + prVivacount + ' td_marks">Prac + Viva</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="res' + aggrcount + ' td_marks">Aggr.</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="resaa' + rescount + ' td_marks">Res.</td>';
                    $('#dtStudentMarksUpdate thead #subheading').append(subheading);

                    var maxMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + returnValueOrBlank(this.thMax1) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + returnValueOrBlank(this.thMax2) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + returnValueOrBlank(this.thTotalMax) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + returnValueOrBlank(this.prMax) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + returnValueOrBlank(this.viMax) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + returnValueOrBlank(this.prViMax) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + returnValueOrBlank(this.aggMax) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold; border-bottom: none!important;" class="td_marks">P/F</td>';
                   
                    $('#dtStudentMarksUpdate thead #maxMark').append(maxMarks);

                    if (this.passingType == 0) {
                        var minMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + returnValueOrBlank(this.thMin1) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + returnValueOrBlank(this.thMin2) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + returnValueOrBlank(this.thTotalMin) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + returnValueOrBlank(this.prMin) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + returnValueOrBlank(this.viMin) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + returnValueOrBlank(this.prViMin) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + returnValueOrBlank(this.aggMin) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none; border-top: none!important;" class="td_marks"></td>';

                        $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                    }
                });
                if (resultCount > 0) {
                    $('#dtStudentMarksUpdate thead #minMark').append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks" colspan="' + ((resultCount * 2) + 5) + '"></td>');

                    $('#dtStudentMarksUpdate thead #maxMark').append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks" colspan="' + ((resultCount * 2) + 5) + '"></td>');
                }
                else {
                    $('#dtStudentMarksUpdate thead #minMark').append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks" colspan="4"></td>');

                    $('#dtStudentMarksUpdate thead #maxMark').append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks" colspan="4"></td>');
                }
                var subheadings = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_result td_maxmarks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: 1px groove;font-weight: bold;" colspan="" class=" td_totalmax"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: 1px groove;font-weight: bold;white-space:nowrap" colspan="" class="td_remark td_maxmarks"></td>';

                $('#dtStudentMarksUpdate thead #subheading').append(subheadings);
               /* ----aaaa*/
                if (resultCount > 0) {
                    for (var h = 0; h < preResults.length; h++) {
                        $("#subheading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="Total' + preResults[h].id + '"></td>');
                        $("#subheading").append('<td style="font-size: 11px;border: 1px groove;white-space:nowrap;text-align: center;border-top: none;border-right: none;font-weight:bold" class="Result' + preResults[h].id + ' "></td>')
                        //console.log("a")
                        //console.log(preResults[h].id)
                    }
                    $("#subheading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td_grandTotal"></td>');
                    $("#subheading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td_grandresult"></td>');
                }

                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td_result">Total Obt</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td_totalmax">Total Max</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: 1px groove;font-weight:bold" class="td_remark">Result</td>');
                $("#subheading").append('<td ><input type="checkbox" class="td_checkbox" id="chk"></td>'); 0
             
                if (resultCount > 0) {
                    for (var h = 0; h < preResults.length; h++) {
                        $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="' + preResults[h].semester + 'Total">' + preResults[h].semester + ' Total</td>');
                        $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="' + preResults[h].semester + ' Result">' + preResults[h].semester + ' Result</td>');
                        //console.log("b")
                        //console.log(preResults[h].id)
                    }
                    $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td_grandTotal">Grand Total</td>');
                    $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td_grandresult">Status</td>');

                }

                var rows = $("#dtStudentMarksUpdate thead #subheading").clone();

                var m = numberOfSubject.length; var colValues = [];

                for (k = 0; k < m; k++) {
                    var lastword1 = response.responseValue.tblHeader[k].subjectId;
                    // colValues += lastword1;
                    colValues.push(lastword1);
                }
                $.each(response.responseValue.tblBody, function (j) {
                    var theory = [];

                    theory.push(convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th1), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th2), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th3), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th4), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th5), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th6), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th7), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th8), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th9), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th10), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th11), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th12), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th13), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th14), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th15), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th16), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th17), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th18), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th19), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th20), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th21), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th22), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th23), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th24), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th25), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th26), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th27), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th28), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th29), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th30), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th31), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th32), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th33), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th34), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th35), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th36), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th37), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th38), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th39), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th40), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th41), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th42),
                      convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th43), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th44), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th45), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th46), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th47), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th48),
                        convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th49), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th50), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th51), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th52), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th53), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th54), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th55), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th56), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th57), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th58), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th59), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th60), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th61), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th62), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th63), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th64), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th65), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th66), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th67), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th68), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th69), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th70), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th71), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th72), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th73), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th74), convertToIntegerOrKeepOriginal(response.responseValue.tblBody[j].th75)
                    );

                    var filtered = theory.filter(function (el) {
                        return el != null;
                    });
                    $('.td_enroll', rows).text(this.enrollmentNo).css("background-color", "white");
                    $('.td_roll', rows).text(this.rollNumber).css("background-color", "white");
                    $('.td_name', rows).text(this.studentName).css("background-color", "white");
                    $('.td_attempt', rows).text(this.attempt).css("background-color", "white");
                    var cnt = 0; var cnt1 = 1; var cnt2 = 2; var cnt3 = 3; var cnt4 = 4; var cnt5 = 5; var cnt6 = 6; var cnt7 = 7;
                   /* console.log("Subject Length", numberOfSubject.length+1)*/
                    for (th = 1; th < numberOfSubject.length + 1; th++) {
                        var abcd = 'th1';

                        if (filtered[cnt] == 'D' && filtered[cnt1] == 'D'  && filtered[cnt3] == 'D' && filtered[cnt4] == 'D') {
                            var totalMarks = "D";
                            var color2 = "red";
                        }

                        else {
                            var totalMarks = filtered[cnt6];
                          /*  console.log("True", filtered[cnt6])*/

                            var color2 = "";
                        }

                         

                        if ((filtered[cnt] == 'D' && filtered[cnt1] == 'D') || (filtered[cnt] == 'D' && filtered[cnt1] == 'A') || (filtered[cnt] == 'A' && filtered[cnt1] == 'D'))
                        {
                            var tothMarks = "D";
                            var color2 = "red";
                        }
                        else if (filtered[cnt] == 'A' && filtered[cnt1] == 'A')
                        {
                            var tothMarks = "A";
                            var color2 = "red";
                        }
                        else if (filtered[cnt] == 'NH' && filtered[cnt1] == 'A')
                        {
                            var tothMarks = "A";
                            var color2 = "red";
                        }
                        else
                        {
                            var tothMarks = filtered[cnt2];
                            var color2 = "";
                        }
                        if (filtered[cnt] == 'A' || filtered[cnt] == 'D' || filtered[cnt] == 'RA') {
                            var color = "red";
                            var bgcolor = "white"
                        } else {

                            var color = "";
                            var bgcolor = "white"
                        }
                        if (filtered[cnt1] == 'A' || filtered[cnt1] == 'D' || filtered[cnt1] == 'RA') {
                            var color1 = "red";
                            var bgcolor1 = "white"
                        } else {

                            var color1 = "";
                            var bgcolor1 = "white"
                        }

                        if ((filtered[cnt3] == 'D' && filtered[cnt4] == 'D') || (filtered[cnt3] == 'D' && filtered[cnt4] == 'A') || (filtered[cnt3] == 'A' && filtered[cnt4] == 'D')) {
                            var prViMarks = "D";
                            var color2 = "red";
                        }
                        else if (filtered[cnt3] == 'A' && filtered[cnt4] == 'A') {
                            var prViMarks = "A";
                            var color2 = "red";
                        }
                        else if (filtered[cnt3] == 'NH' && filtered[cnt4] == 'A') {
                            var prViMarks = "A";
                            var color2 = "red";
                        }
                        else {
                            var prViMarks = filtered[cnt5];
                            var color2 = "";
                        }

              /*          console.log('filtered[cnt6]', filtered[cnt6])*/
                        $('.ea' + th, rows).text(filtered[cnt]).css({ "color": color, "background-color": bgcolor });
                        $('.vi' + th, rows).text(filtered[cnt1]).css({ "color": color1, "background-color": bgcolor1 });
                        $('.thvi' + th, rows).text(tothMarks).css({ "background-color": "#fff", "color": color2 });
                        $('.pr' + th, rows).text(filtered[cnt3]).css({ "color": color, "background-color": "#fff" });
                        $('.ia' + th, rows).text(filtered[cnt4]).css({ "color": color1, "background-color": "#fff" });
                        $('.total' + th, rows).text(prViMarks).css({ "background-color": "#fff", "color": color2 });
                        $('.res' + th, rows).text(totalMarks).css({ "background-color": "#f3d2d2", "color": color2 });
                        $('.resaa' + th, rows).text(filtered[cnt7]).css({ "background-color": "#f3d2d2", "color": color2 });
                        cnt = cnt + 8;
                        cnt1 = cnt1 + 8;
                        cnt2 = cnt2 + 8;
                        cnt3 = cnt3 + 8;
                        cnt4 = cnt4 + 8;
                        cnt5 = cnt5 + 8;
                        cnt6 = cnt6 + 8;
                        cnt7 = cnt7 + 8;

                    }
               
                    if (this.result == "PCP" || this.result == "INC.") {
                        var fontcolor = "red";
                    } else if (this.result == "Passed") {
                        var fontcolor = "black";
                    } else if (this.result == "PWG") {
                        var fontcolor = "green";
                    }
                    else if (this.result == "Failed") {
                        var fontcolor = "Red";
                    }
                    else {
                        var fontcolor = "green";
                    }

                    $('.td_result', rows).text(convertToIntegerOrKeepOriginal(this.totalObt)).css("background-color", "#a4d8ad");
                    $('.td_remark', rows).text(this.result).css("background-color", "#f7f1ac");
                    $('.td_remark', rows).text(this.result).css("color", fontcolor);
                    $('.td_totalmax', rows).text(convertToIntegerOrKeepOriginal(this.totalMax)).css("background-color", "#f7f1ac");
                    if (resultCount > 0) {
                        var preResults1 = JSON.parse(this.preResult);
                        for (var r = 0; r < preResults1.length; r++) {
                            $('.Total' + preResults1[r].id + '', rows).text(preResults1[r].totalObtain + '/' + preResults1[r].totalMarks).css("background-color", "#a4d8ad");
                            $('.Result' + preResults1[r].id + '', rows).text(preResults1[r].finalResult).css("background-color", "#f7f1ac");
                        }
                        $('.td_grandTotal', rows).text(preResults1[0].grandTotalObtain + '/' + preResults1[0].grandTotalMark).css("background-color", "#a4d8ad");
                        $('.td_grandresult', rows).text(preResults1[0].grandResult).css("background-color", "#f7f1ac");
                    }
                    $("#dtStudentMarksUpdate tbody").append(rows);
                    rows = $("#dtStudentMarksUpdate tbody tr:last").clone();

                });
                changeColor();
                $("#dtStudentMarksUpdate").show();
            }
        },
        error: function (error) {
            alert(error.responseJSON);
            $('#loader').hide();
        },
    })
}
// For Confirmed Tabular Report
var finalConfirm = function () {
    var jsonArr = [];
    var id = 0;
    $('#dtStudentMarksUpdate tbody tr').each(function () {
        if ($(this).find('#chk').is(":checked") == true) {
            jsonArr.push({

                enrollmentNo: $(this).find('.td_enroll').text(),
                totalMarks: parseInt($(this).find('.td_totalmax').text()),
                totalObt: parseInt($(this).find('.td_result ').text()),
                result: $(this).find('.td_remark').text()
            });
        }
    });
    if (jsonArr.length === 0) {
        alert('check the checkbox for update !! ');
        return;
    }
    
    var url_string = window.location.href; //window.location.href
    var url = new URL(url_string);
    var enr = url.searchParams.get("enr");
    var s = url.searchParams.get("s");
    var c = url.searchParams.get("c");
    var obj = {
        sessionId: $('#ddlSession option:selected').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourse option:selected').val(),
        semesterId: $('#ddlSemester option:selected').val(),
        examType: $('#ddlExamType option:selected').val(),
        finalResult: jsonArr
    }
    $.ajax({
        url: baseURL + "StudentFinalResult/InsertStudentFinalResult",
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
            }
            else {
                alert(response.message);
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });


}
// For Chinging Color According to max and min marks
var changeColor = function () {

    // Access the minimum values and body cells
    const minMarksRow = document.querySelector("#minMark");
    // const minValues = Array.from(minMarksRow.querySelectorAll(".td_marks")).map(cell => parseInt(cell.textContent.trim()));
    const minValues = Array.from(minMarksRow.querySelectorAll(".td_marks")).map(cell => cell.textContent.trim());
    /*console.log('minValues', minValues)*/
    // Access the rows containing student data
    const studentRows = document.querySelectorAll("tbody tr[id^='subheading']");

    // Loop through the student rows and compare values
    studentRows.forEach(row => {
        // const bodyValues = Array.from(row.querySelectorAll(".td_marks")).map(cell => parseInt(cell.textContent.trim()));
        const bodyValues = Array.from(row.querySelectorAll(".td_marks")).map(cell => cell.textContent.trim());
      /*  console.log('bodyValues', bodyValues)*/
        bodyValues.forEach((bodyValue, index) => {
            const minValue = minValues[index];
            const cell = row.querySelectorAll(".td_marks")[index];

            if (minValue != '') {
                if (parseInt(bodyValue) >= parseInt(minValue)) {
                    cell.style.color = 'black';
                } else {
                    cell.style.color = 'red';
                }
            }
            else if (minValue === '' && (bodyValue === 'Pass' || bodyValue === 'PWG')) {
                cell.style.color = 'green';
            }
            else if (minValue === '' && (bodyValue === 'Fail')) {
                cell.style.color = 'red';
            }
        });
    });
}
function returnValueOrBlank(value) {
    if (value === 0) {
        return '';  // Return blank if value is zero
    } else {
        return value;  // Return the original value if non-zero
    }
}

