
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

   // setTimeout(function () { newWin.close(); }, 10);
}

function convertToIntegerOrKeepOriginal(value) {
    if (value % 1 === 0) {
        return parseInt(value);
    } else {
        return value;
    }
}

//var values = [38.00, 40.55, 12.00, 15.75];

//var convertedValues = values.map(convertToIntegerOrKeepOriginal);

//console.log(convertedValues); // Output: [38, 40.55, 12, 15.75]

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

                if (this.id == 64 || this.id == 65 || this.id == 66 || this.id == 67 || this.id == 68 || this.id == "131"|| this.id == "132"|| this.id == "133"|| this.id == "134" || this.id == "134") {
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
    $.ajax({
        url: baseURL + "SubjectPassingMarks/GetAssignedSubjectListBySemSession",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSubjectss option').remove();
            $('#ddlSubjectss').append($('<option value=""></option>'));
            $.each(data.responseValue.subjectMaster, function () {
                $('#ddlSubjectss').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getStudentMarksReport = function () {
    $('#studentMarksUpdate').show();
    var obj = {
        sessionId: $('#ddlSession').val(),
        courseId: $('#ddlCourse').val(),
        semesterId: $('#ddlSemester').val(),
        batchId: $('#ddlBatch').val(),
        examType: $('#ddlExamType').val(),
        subjectId: $('#ddlSubjectss').val(),
        fromDate: $('#txtFromDate').val(),
        toDate:$('#txtToDate').val()
    }
   /* alert(JSON.stringify(obj));*/
    $.ajax({
        url: baseURL + "MscBasicMedicalScienceTabulationFirst/GetStudentTabulationReport",
       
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
            $('#examTypes').html(response.responseValue.tblSuperHead[0].examTypes);
            // die();
            $("#dtStudentMarksUpdate thead #topheading td").remove();
            $("#dtStudentMarksUpdate thead #subheading").remove();
            $("#dtStudentMarksUpdate thead #minMark").remove();
            $("#dtStudentMarksUpdate thead #maxMark").remove();
            $("#dtStudentMarksUpdate thead #headerTop td").remove();
            $('#studentMarksUpdate').show();
            if (response.status == 1) {
               // SUPER HEAD
                var totalNumberOfTheorySubject = [], totalnumberofpracticalsubject = [];
                $.each(response.responseValue.tblHeader, function () {
                  
                        totalNumberOfTheorySubject.push(this.subjectId)
                 

                    //if (this.isPractical == 1) {
                    //    totalnumberofpracticalsubject.push(this.subjectId);
                    //    /* alert(totalnumberofpracticalsubject);*/
                    //}
                });
                var preResults = '', resultCount = 0;
                //alert(totalnumberoftheorysubject.length*3);

                console.log("outside:", response.responseValue.tblBody[0].preResult)
                if (response.responseValue.tblBody[0].preResult != null || response.responseValue.tblBody[0].preResult != '') {
                    try {
                        console.log("inside:", response.responseValue.tblBody[0].preResult)
                        preResults = JSON.parse(response.responseValue.tblBody[0].preResult);
                        resultCount = ((preResults.length * 2) + 5);
                    }
                    catch (error) {
                        console.error("Error parsing JSON:", error);
                    }
                }
                else {
                    resultCount = 0;
                }

                var theoryheadcount = totalNumberOfTheorySubject.length * 7; var practicalheadcount = totalnumberofpracticalsubject.length * 3;
                
                var headColspan = theoryheadcount + Number(resultCount * 2) + 7 + practicalheadcount;
                $("#dtStudentMarksUpdate thead #heading td").remove();
                $("#dtStudentMarksUpdate tbody tr").remove();
                $("#headerTop").append('<td colspan="' + headColspan + '" style="font-size: 14px;text-align: center;cursor: default;font-weight: bold;text-align:center; margin - top: 10px">' + response.responseValue.tblSuperHead[0].college + '<br/>Tabulation Chart  &nbsp;<br/> ' + response.responseValue.tblSuperHead[0].course + ' ' + response.responseValue.tblSuperHead[0].semester + ' ' + $('#ddlSubjectss option:selected').text() + ' (' + $('#ddlExamType option:selected').text() + ') Examination ' + response.responseValue.tblSuperHead[0].session + '</td>');

                $("#topheading").append('<td style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;" colspan="4"></td><td colspan="' + theoryheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Theory</td>');
                if (practicalheadcount === 0) {
                    $("#topheading").append('<td style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;" colspan="' + (resultCount + 3) + '">Result</td>');
                }
                else if (practicalheadcount != 0) {

                    $("#topheading").append('<td colspan="' + practicalheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Practical</td><td style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;" colspan="' + (resultCount + 3) + '">Result</td>');
                  
                }
                $("#heading").append('<td style="font-size: 12px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" >Enroll No</td>');
                $("#heading").append('<td style="font-size: 12px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Roll No</td>');
                $("#heading").append('<td style="font-size: 12px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Name</td>');
                $("#heading").append('<td style="font-size: 12px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Att</td>');


                $("#dtStudentMarksUpdate thead").append('<tr style="font-size: 11px;" id="subheading"><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_enroll td_maxmarks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_roll td_maxmarks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;white-space:nowrap" colspan="" class="td_name td_maxmarks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_attempt td_maxmarks"></td></tr>');


                $("#dtStudentMarksUpdate thead").append('<tr style="font-size: 11px;" id="maxMark"><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="4" class="td_maxmarks">Maximum Marks</td></tr>');

                $("#dtStudentMarksUpdate thead").append('<tr style="font-size: 11px;" id="minMark"><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="4" class="td_maxmarks">Minimum Marks</td></tr>');

                var numberOfSubject = [], numberOfSubject1 = [];
                var thcount = 0, vicount = 0, iacount = 0, totalcount = 0, thvicount = 0, prcount = 0, totalcount = 0, rescount = 0;
                $.each(response.responseValue.tblHeader, function () {
                    /*if (this.isTheory == 1) {*/
                        thcount++; iacount++; totalcount++; vicount++; thvicount++; prcount++; rescount++;
                        numberOfSubject.push(this.subjectId);
                        var lastword = this.subjectId;

                        var columns = '<td colspan="7" style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td' + lastword + '">' + this.subjectName + ' ' + this.thPaperCode + '' + '</td>';
                        // alert(this.subjectName);
                        $("#dtStudentMarksUpdate thead #heading").append(columns);

                        var subheading = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="ea' + thcount + ' td_marks">Th.</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="vi' + vicount + ' td_marks">Viva</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="thvi' + thvicount + ' td_marks">Th.+Viva</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="pr' + prcount + ' td_marks">Prac.</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="ia' + iacount + ' td_marks">I.A</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="total' + totalcount + ' td_marks">Total</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="res' + rescount +' td_marks">Res.</td>';
                        $('#dtStudentMarksUpdate thead #subheading').append(subheading);
 var maxMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + returnValueOrBlank(this.thMax) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + returnValueOrBlank(this.viMax) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + returnValueOrBlank(this.thViMax) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + returnValueOrBlank(this.prMax) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + returnValueOrBlank(this.thIAMax) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + returnValueOrBlank(this.totalMax) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold; border-bottom: none!important;" class="td_marks">P/F</td>';
                  //  var maxMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.thMax + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.viMax + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.thViMax + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.prMax + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.thIAMax + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.totalMax + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold; border-bottom: none!important;" class="td_marks">P/F</td>';
                        $('#dtStudentMarksUpdate thead #maxMark').append(maxMarks);

                        if (this.passingType == 0) {
 var minMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + returnValueOrBlank(this.thMin) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + returnValueOrBlank(this.viMin) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + returnValueOrBlank(this.thViMin) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + returnValueOrBlank(this.prMin) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + returnValueOrBlank(this.thIAMin) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + returnValueOrBlank( this.totalMin) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none; border-top: none!important;" class="td_marks"></td>';
                            
                            //var minMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + this.thMin + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + this.viMin + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + this.thViMin + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + this.prMin + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + this.thIAMin + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + this.totalMin + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none; border-top: none!important;" class="td_marks"></td>';
                            $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                        }
                        if (this.passingType == 1) {

                            var minMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + (this.thViMin) + '</td><td style = "font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks abc" > ' + (this.prMin) + '</td ><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks xyz">' + (this.thIAMin) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks avx">' + (this.totalMin) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;  border-top: none!important;" class="td_marks"></td>';
                            $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                        }
                   // }


                });
               
                if (resultCount > 0) {
                    $('#dtStudentMarksUpdate thead #minMark').append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks" colspan="' + ((resultCount * 2) + 5) + '"></td>');

                    $('#dtStudentMarksUpdate thead #maxMark').append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks" colspan="' + ((resultCount * 2) + 5) + '"></td>');
                }
                else {
                    $('#dtStudentMarksUpdate thead #minMark').append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks" colspan="3"></td>');

                    $('#dtStudentMarksUpdate thead #maxMark').append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks" colspan="3"></td>');
                }



                var subheadings = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_result td_maxmarks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: 1px groove;font-weight: bold;" colspan="" class=" td_totalmax"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: 1px groove;font-weight: bold;white-space:nowrap" colspan="" class="td_remark td_maxmarks"></td>';
                //<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_finalresult td_maxmarks"></td>
                $('#dtStudentMarksUpdate thead #subheading').append(subheadings);
                if (resultCount > 0) {
                    for (var h = 0; h < preResults.length; h++) {
                        $("#subheading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="Total' + preResults[h].id + '"></td>');
                        $("#subheading").append('<td style="font-size: 11px;border: 1px groove;white-space:nowrap;text-align: center;border-top: none;border-right: none;font-weight:bold" class="Result' + preResults[h].id + ' "></td>');
                    }

                    $("#subheading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td_grandTotal"></td>');
                    $("#subheading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td_grandresult"></td>');
                }

                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td_result">Total Obt</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td_totalmax">Total Max</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: 1px groove;font-weight:bold" class="td_remark">Result</td>');
                $("#subheading").append('<td ><input type="checkbox" class="td_checkbox" id="chk"></td>'); 0

                // alert(preResults.length);
                if (resultCount > 0) {
                    for (var h = 0; h < preResults.length; h++) {
                        $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="' + preResults[h].semester + 'Total">' + preResults[h].semester + ' Total</td>');
                        $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="' + preResults[h].semester + ' Result">' + preResults[h].semester + ' Result</td>');
                    }

                    $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td_grandTotal">Grand Total</td>');
                    $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td_grandresult">Status</td>');

                }


                //add header<input type="checkbox" class="td_checkbox"></td
                // $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_finalresult">Final Result</td>');

                // $("#dtStudentMarksUpdate tbody tr").remove();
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
                    //var clone1 = filtered.slice(0);
                    // var clone2 = filtered.slice(0);
                    // console.log(filtered);
                    // console.log(clone1);

                    $('.td_enroll', rows).text(this.enrollmentNo).css("background-color", "white");
                    $('.td_roll', rows).text(this.rollNumber).css("background-color", "white");
                    $('.td_name', rows).text(this.studentName).css("background-color", "white");
                    $('.td_attempt', rows).text(this.attempt).css("background-color", "white");
                    var cnt = 0; var cnt1 = 1; var cnt2 = 2; var cnt3 = 3; var cnt4 = 4; var cnt5 = 5; var cnt6 = 6;
                    for (th = 1; th < numberOfSubject.length + 1; th++) {

                        var abcd = 'th1';
                        //alert(this.totalObt);
                        // cnt++;
                        if ((filtered[cnt] == 'D' && filtered[cnt1] == 'D') || (filtered[cnt] == 'D' && filtered[cnt1] == 'A') || (filtered[cnt] == 'A' && filtered[cnt1] == 'D')) {
                            var totalMarks = "D";
                            var color2 = "red";
                        }

                        else if (filtered[cnt] == 'A' && filtered[cnt1] == 'A') {
                            var totalMarks = "A";
                            var color2 = "red";
                        }
                        else if (filtered[cnt] == 'NH' && filtered[cnt1] == 'A') {
                            var totalMarks = "A";
                            var color2 = "red";
                        }

                        else {
                            var totalMarks = filtered[cnt2];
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
                        console.log('filtered[cnt6]', filtered[cnt6])
                        $('.ea' + th, rows).text(filtered[cnt]).css({ "color": color, "background-color": bgcolor });
                        $('.vi' + th, rows).text(filtered[cnt1]).css({ "color": color1, "background-color": bgcolor1 });
                        $('.thvi' + th, rows).text(filtered[cnt2]).css({ "background-color": "#f3d2d2", "color": color2 });
                        $('.pr' + th, rows).text(filtered[cnt3]).css({ "color": color, "background-color": bgcolor });
                        $('.ia' + th, rows).text(filtered[cnt4]).css({ "color": color1, "background-color": bgcolor1 });
                        $('.total' + th, rows).text(filtered[cnt5]).css({ "background-color": "#f3d2d2", "color": color2 });
                        $('.res' + th, rows).text(filtered[cnt6]).css({ "background-color": "#f3d2d2", "color": color2 });
                        cnt = cnt + 7;
                        cnt1 = cnt1 + 7;
                        cnt2 = cnt2 + 7;
                        cnt3 = cnt3 + 7;
                        cnt4 = cnt4 + 7;
                        cnt5 = cnt5 + 7;
                        cnt6 = cnt6 + 7;

                    }

                    var practical = [];

                    practical.push(response.responseValue.tblBody[j].pr1, response.responseValue.tblBody[j].pr2, response.responseValue.tblBody[j].pr3, response.responseValue.tblBody[j].pr4, response.responseValue.tblBody[j].pr5, response.responseValue.tblBody[j].pr6, response.responseValue.tblBody[j].pr7, response.responseValue.tblBody[j].pr8, response.responseValue.tblBody[j].pr9, response.responseValue.tblBody[j].pr10, response.responseValue.tblBody[j].pr11, response.responseValue.tblBody[j].pr12, response.responseValue.tblBody[j].pr13, response.responseValue.tblBody[j].pr14, response.responseValue.tblBody[j].pr15, response.responseValue.tblBody[j].pr16, response.responseValue.tblBody[j].pr17, response.responseValue.tblBody[j].pr18, response.responseValue.tblBody[j].pr19, response.responseValue.tblBody[j].pr20, response.responseValue.tblBody[j].pr21, response.responseValue.tblBody[j].pr22, response.responseValue.tblBody[j].pr23, response.responseValue.tblBody[j].pr24, response.responseValue.tblBody[j].pr25, response.responseValue.tblBody[j].pr26, response.responseValue.tblBody[j].pr27
                    );
                    var filtereda = practical.filter(function (el) {
                        return el != null;
                    });

                    var cnt = 0; var cnt1 = 1; var cnt2 = 2;
                    for (pr = 1; pr < numberOfSubject1.length + 1; pr++) {

                        var abcd = 'th1';
                        //alert(this.pr1);
                        // cnt++;
                        if ((filtereda[cnt] == 'D' && filtereda[cnt1] == 'D') || (filtereda[cnt] == 'A' && filtereda[cnt1] == 'D') || (filtereda[cnt] == 'D' && filtereda[cnt1] == 'A')) {
                            var totalMarks = "D";
                            var color2 = "red";
                        }
                        else if (filtereda[cnt] == 'A' && filtereda[cnt1] == 'A') {
                            var totalMarks = "A";
                            var color2 = "red";
                        }

                        else {
                            var totalMarks = filtereda[cnt2];
                            var color2 = "";
                        }
                        if (filtereda[cnt] == 'A' || filtereda[cnt] == 'D' || filtereda[cnt] == 'RA') {
                            var color = "red";
                            var bgcolor = "white"
                        } else {

                            var color = "";
                            var bgcolor = "white"
                        }
                        if (filtereda[cnt1] == 'A' || filtereda[cnt1] == 'D' || filtereda[cnt1] == 'RA') {
                            var color1 = "red";
                            var bgcolor1 = "white"
                        } else {

                            var color1 = "";
                            var bgcolor1 = "white"
                        }

                        $('.eaP' + pr, rows).text(filtereda[cnt]).css({ "color": color, "background-color": bgcolor });
                        $('.iaP' + pr, rows).text(filtereda[cnt1]).css({ "color": color1, "background-color": bgcolor1 });
                        $('.totalP' + pr, rows).text(totalMarks).css({ "background-color": "#f3d2d2", "color": color2 });

                        cnt = cnt + 3;
                        cnt1 = cnt1 + 3;
                        cnt2 = cnt2 + 3;

                    }
                    if (this.result == "PCP" || this.result == "INC.") {
                        var fontcolor = "red";
                    } else if (this.result == "Pass") {
                        var fontcolor = "black";
                    } else if (this.result == "PWG") {
                        var fontcolor = "green";
                    }
                    else if (this.result == "Fail") {
                        var fontcolor = "Red";
                    }
                    else {
                        var fontcolor = "green";
                    }


                    $('.td_result', rows).text(convertToIntegerOrKeepOriginal( this.totalObt)).css("background-color", "#a4d8ad");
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
                        // $('.td_finalresult', rows).text(this.finalResult).css("background-color", "white");
                    }
                    $("#dtStudentMarksUpdate tbody").append(rows);
                    rows = $("#dtStudentMarksUpdate tbody tr:last").clone();

                });
                changeColor();

                $("#dtStudentMarksUpdate").show();
            }
        },
        error: function(error) {
            alert(error.responseJSON);
            $('#loader').hide();
        },
    })
}

var finalConfirm = function () {
    //alert("A");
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
    console.log(JSON.stringify(jsonArr));
    //return;
    //var Marks = JSON.stringify(jsonArr);


    //alert(i);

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
        examType: $('#examTypes option:selected').val(),
        finalResult: jsonArr

        //totalMarks: allMarks[i],
        //totalObtain: allObt[i],
        //enrollmentNo: enr,
    }
    //alert("OK");
    //console.log(JSON.stringify(jsonArr))
    //return;
    //console.log(obj);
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

var changeColor = function () {

// Access the minimum values and body cells
const minMarksRow = document.querySelector("#minMark");
   // const minValues = Array.from(minMarksRow.querySelectorAll(".td_marks")).map(cell => parseInt(cell.textContent.trim()));
    const minValues = Array.from(minMarksRow.querySelectorAll(".td_marks")).map(cell => cell.textContent.trim());
    console.log('minValues', minValues)
// Access the rows containing student data
const studentRows = document.querySelectorAll("tbody tr[id^='subheading']");

// Loop through the student rows and compare values
studentRows.forEach(row => {
   // const bodyValues = Array.from(row.querySelectorAll(".td_marks")).map(cell => parseInt(cell.textContent.trim()));
    const bodyValues = Array.from(row.querySelectorAll(".td_marks")).map(cell =>cell.textContent.trim());
    console.log('bodyValues',bodyValues)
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
        else if (minValue === '' && (bodyValue === 'Pass' || bodyValue ==='PWG')) {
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

