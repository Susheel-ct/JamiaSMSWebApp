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
   // newWin.document.write('<table><tr><td>xdfd</td></tr></table>');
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
            $('#ddlSubjectss').append($('<option value="">---Select--</option>'));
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
    
    if ($('#examTypes option:selected').val() != "") {
        examTypes = $('#examTypes option:selected').val();
    }
    else {
        alert("Please Choose examTypes!!");
        return false;
    }


    $('#studentMarksUpdate').show();
    var $myForm = $('#frmStudentMarksUpdate');


    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: course, //52
        sessionId: session, //5
        semesterId: semester, //69
        examType: examTypes, //1
        batchId: $('#ddlBatch option:selected').val(),
        subjectId: $('#ddlSubjectss option:selected').val(),
        fromDate: $('#txtFromDate').val()||null,
        toDate: $('#txtToDate').val()||null
        
    }
    //console.log(obj);
     
    $.ajax({
        url: baseURL + "TabulationChartAllCourses/GetTabulationChartAllCourses",
       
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
            $('#studentMarksUpdate').show();
            console.log(response);

         // $('#college').html(response.responseValue.table2[0].college);
            //$('#course').html(response.responseValue.table2[0].course);
            //$('#year').html(response.responseValue.table2[0].yearName);
            //$('#sem').html(response.responseValue.table2[0].semester);
            //$('#session').html(response.responseValue.table2[0].session);
            $('#examTypes').html(response.responseValue.table2[0].examTypes);
            // die();
            $("#dtStudentMarksUpdate thead #topheading td").remove(); 
            $("#dtStudentMarksUpdate thead #subheading").remove(); 
            $("#dtStudentMarksUpdate thead #minMark").remove();
            $("#dtStudentMarksUpdate thead #maxMark").remove(); 
            $("#dtStudentMarksUpdate thead #headerTop td").remove();
            $('#loader').hide();
            $('#studentMarksUpdate').show();

            if (response.status == 1) {

                var totalnumberoftheorysubject = []; var totalnumberofpracticalsubject = []; var totalnumberofthesissubject = []; var totalnumberofdissertationsubject = []; var totalnumberofinternshipsubject = []; var totalnumberofprojectsubject = [];
                $.each(response.responseValue.tblHeader, function (i) {

                    if (this.isTheory == 1) {
                        totalnumberoftheorysubject.push(this.subjectId);
                    }
                    if (this.isPractical == 1) {
                        totalnumberofpracticalsubject.push(this.subjectId);
                       /* alert(totalnumberofpracticalsubject);*/
                    }

                    if (this.isThesis == 1) {
                        totalnumberofthesissubject.push(this.subjectId);
                    }
                    if (this.isDissertation == 1) {
                        totalnumberofdissertationsubject.push(this.subjectId);
                    }
                    if (this.isInternship == 1) {
                        totalnumberofinternshipsubject.push(this.subjectId);
                    }
                    if (this.isProject == 1) {
                        totalnumberofprojectsubject.push(this.subjectId);
                    }
                });
                var preResults = '',resultCount=0;
                //alert(totalnumberoftheorysubject.length*3);
                if (response.responseValue.tblBody[0].preResults != '') {
                    preResults = JSON.parse(response.responseValue.tblBody[0].preResults);
                    resultCount = ((preResults.length * 2) + 5);
                }
                else {
                    resultCount = 0;
                }
               

                var theoryheadcount = totalnumberoftheorysubject.length * 3; var practicalheadcount = totalnumberofpracticalsubject.length * 3; var thesisheadcount = totalnumberofthesissubject.length * 3; var dissertationheadcount = totalnumberofdissertationsubject.length * 3; var internshipheadcount = totalnumberofinternshipsubject.length * 3; var projectheadcount = totalnumberofprojectsubject.length * 3
                var headColspan = theoryheadcount + practicalheadcount + thesisheadcount + dissertationheadcount + internshipheadcount + projectheadcount + Number(resultCount * 2) + 7;
                $("#dtStudentMarksUpdate thead #heading td").remove();
                $("#dtStudentMarksUpdate tbody tr").remove();
              /*  alert(practicalheadcount);*/
               // $("#collegeTop").append('<td>' + response.responseValue.table2[0].college + '</td>');
                //$("#tabulationTop").append('<td colspan="' + theoryheadcount + practicalheadcount + '" style="font-size: 15px;text-align: center;cursor: default;font-weight: bold;text-align: center;">Tabulation Chart</td>');
                //  $("#headerTop").append('<td colspan="' + theoryheadcount + practicalheadcount + thesisheadcount + Number(resultCount*2)+ '" style="font-size: 14px;text-align: center;cursor: default;font-weight: bold;text-align: 
           

 $("#headerTop").append('<td colspan="' + headColspan + '" style="font-size: 14px;text-align: center;cursor: default;font-weight: bold;text-align:center; margin - top: 10px">' + response.responseValue.table2[0].college + '<br/>Tabulation Chart  &nbsp;<br/> ' + response.responseValue.table2[0].course + ' ' + response.responseValue.table2[0].semester + ' ' + $('#ddlSubjectss option:selected').text() + ' (' + $('#examTypes option:selected').text() + ') Examination ' + response.responseValue.table2[0].session + '</td>');

                $("#topheading").append('<td style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;" colspan="4"></td><td colspan="' + theoryheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Theory</td>');

               
                //alert(((preResults.length * 2) + 3));
                if (practicalheadcount === 0 && thesisheadcount === 0 && dissertationheadcount === 0 && internshipheadcount === 0) {
                    $("#topheading").append('<td style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;" colspan="' + (resultCount + 3) + '">Result</td>');
                }

                //if (practicalheadcount === 0 && thesisheadcount === 0 && dissertationheadcount === 0 && internshipheadcount === 0) {
                //    $("#topheading").append('<td colspan="' + projectheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Project1</td><td style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;" colspan="' + (resultCount + 3) + '">Result</td>');
                //}
                else if (thesisheadcount === 0 && dissertationheadcount === 0 && internshipheadcount === 0 && projectheadcount === 0) {
                    $("#topheading").append('<td colspan="' + practicalheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Practical</td><td style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;" colspan="' + (resultCount + 3) + '">Result</td>');
                }
                else if (thesisheadcount != 0) {
                    $("#topheading").append('<td colspan="' + practicalheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Practical</td>');

                    $("#topheading").append('<td colspan="' + thesisheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Thesis & Dissertation</td><td style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;" colspan="' + (resultCount + 3) + '">Result</td>');
                }
			 else if (dissertationheadcount != 0 && practicalheadcount !=0 ) {
					
                      $("#topheading").append('<td colspan="' + practicalheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Practical</td>');

                    $("#topheading").append('<td colspan="' + dissertationheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Dissertation</td><td style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;" colspan="' + (resultCount + 3) + '">Result</td>');
                }
                else if (dissertationheadcount != 0) {
                  /*  $("#topheading").append('<td colspan="' + practicalheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Practical</td>');*/

                    $("#topheading").append('<td colspan="' + dissertationheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Dissertation</td><td style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;" colspan="' + (resultCount + 3) + '">Result</td>');
                }
                else if (internshipheadcount != 0) {
                    if (course == "63" && semester == "151") {
                        $("#topheading").append('<td colspan="' + internshipheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Internship</td><td style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;" colspan="' + (resultCount + 3) + '">Result</td>');
                    }
                    else {
                        $("#topheading").append('<td colspan="' + practicalheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Practical</td>');

                        /* $("#topheading").append('<td colspan="' + thesisheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Internship</td><td style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;" colspan="' + (resultCount + 3) + '">Result</td>');*/
                        $("#topheading").append('<td colspan="' + internshipheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Internship</td><td style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;" colspan="' + (resultCount + 3) + '">Result</td>');
                    }
 }
                else if (projectheadcount != 0) {
                    $("#topheading").append('<td colspan="' + practicalheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Practical</td>');

                  
                    $("#topheading").append('<td colspan="' + projectheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Project</td><td style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;" colspan="' + (resultCount + 3) + '">Result</td>');
                }
                

                $("#heading").append('<td style="font-size: 12px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" >Enroll No</td>');
                $("#heading").append('<td style="font-size: 12px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Roll No</td>');
                $("#heading").append('<td style="font-size: 12px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Name</td>');
                $("#heading").append('<td style="font-size: 12px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Att</td>');


                $("#dtStudentMarksUpdate thead").append('<tr style="font-size: 11px;" id="subheading"><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_enroll td_maxmarks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_roll td_maxmarks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;white-space:nowrap" colspan="" class="td_name td_maxmarks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_attempt td_maxmarks"></td></tr>');
               

                $("#dtStudentMarksUpdate thead").append('<tr style="font-size: 11px;" id="maxMark"><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="4" class="td_maxmarks">Maximum Marks</td></tr>');

                $("#dtStudentMarksUpdate thead").append('<tr style="font-size: 11px;" id="minMark"><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="4" class="td_maxmarks">Minimum Marks</td></tr>');


                var numberofsubject = []; var numberofsubject1 = []; var numberofsubject2 = []; var numberofsubject3 = []; var numberofsubject4 = []; var numberofsubject5 = [];
               
                var eacount = 0; var iacount = 0; var totalcount = 0; var eacount1 = 0; var iacount1 = 0; var totalcount1 = 0; var eacount2 = 0; var iacount2 = 0; var totalcount2 = 0; var eacount3 = 0; var iacount3 = 0; var totalcount3 = 0; var eacount4 = 0; var iacount4 = 0; var totalcount4 = 0;

                $.each(response.responseValue.tblHeader, function (i) {
                    if (this.isTheory == 1) {

                         eacount++; iacount++; totalcount++;

                        numberofsubject.push(this.subjectId);

                        var lastword = this.subjectId;
                        // console.log(lastword);id.substr(id.length - 1);
                      //  alert(lastword);
                        var columns = '<td colspan="3" style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td' + lastword + '">' + this.subjectName +' '+ this.thPaperCode +' '+ '</td>';
                       // alert(this.subjectName);
                        $("#dtStudentMarksUpdate thead #heading").append(columns);

                        var subheading = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="ea' + eacount + ' td_marks">ESE</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="ia' + iacount + ' td_marks">I.A</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="total' + totalcount + ' td_marks">Total</td>';
                        $('#dtStudentMarksUpdate thead #subheading').append(subheading);

                        var maxMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.thMax + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.thIAMax + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + (this.thMax + this.thIAMax) + '</td>';
                        $('#dtStudentMarksUpdate thead #maxMark').append(maxMarks);


                        if (this.passingType == 0) {

                            var minMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + this.thMin + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + this.thIAMin + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + (this.thMin + this.thIAMin) + '</td>';
                            $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                        }
                        if (this.passingType == 1) {

                            var minMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_marks">' + (this.thCombinedMinMarks) + '</td>';
                            $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                        }
                    }
                });

                $.each(response.responseValue.tblHeader, function (i) {
                     if (this.isPractical == 1) {
                        // alert(this.subjectName);
                        eacount1++; iacount1++; totalcount1++;

                        numberofsubject1.push(this.subjectId);

                        var lastword = this.subjectId+'a';
                        // console.log(lastword);id.substr(id.length - 1);
                        //alert(lastword);
                        var columnsa = '<td colspan="3" style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td' + lastword + '">' + this.subjectName + ' ' + this.prPaperCode +' '+ '</td>';

                        $("#dtStudentMarksUpdate thead #heading").append(columnsa);

                         var subheading = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="eaP' + eacount1 + ' td_marks">E.A</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="iaP' + iacount1 + ' td_marks">I.A</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight: bold;" class="totalP' + totalcount1 + ' td_marks">Total</td>';

                        $('#dtStudentMarksUpdate thead #subheading').append(subheading);

                        var maxMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.prMax + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.prIAMax + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + (this.prMax + this.prIAMax) + '</td>';
                        $('#dtStudentMarksUpdate thead #maxMark').append(maxMarks);


                        if (this.passingType == 0) {

                            var minMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.prMin + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.prIAMin + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + (this.prMin + this.prIAMin) + '</td>';
                            $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                        }
                        if (this.passingType == 1) {

                            var minMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + (this.prCombinedMinMarks) + '</td>';
                            $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                        }
                    }
                     });


                //Thesis  start

                $.each(response.responseValue.tblHeader, function (i) {
                    if (this.isThesis == 1) {
                        //alert(this.subjectName);
                        eacount2++; iacount2++; totalcount2++;

                        numberofsubject2.push(this.subjectId);

                        var lastword = this.subjectId + 'a';
                        // console.log(lastword);id.substr(id.length - 1);
                        //alert(lastword);
                        var columnsa = '<td colspan="3" style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td' + lastword + '">' + this.subjectName  + '</td>';

                        $("#dtStudentMarksUpdate thead #heading").append(columnsa);

                        var subheading = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="ea2' + eacount2 + ' td_marks">E.A</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="ia2' + iacount2 + ' td_marks">I.A</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight: bold;" class="total2' + totalcount2 + ' td_marks">Total</td>';
                        $('#dtStudentMarksUpdate thead #subheading').append(subheading);

                        var maxMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.thesisMax + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.thesisIAMax + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + (this.thesisMax + this.thesisIAMax) + '</td>';
                        $('#dtStudentMarksUpdate thead #maxMark').append(maxMarks);


                        if (this.passingType == 0) {

                            var minMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.thesisMin + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.thesisIAMin + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + (this.thesisMin + this.thesisIAMin) + '</td>';
                            $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                        }
                        if (this.passingType == 1) {

                            var minMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + (this.thesisCombinedMinMarks) + '</td>';
                            $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                        }
                    }
                });

                //Thesis End
                //Dissertation Start
                $.each(response.responseValue.tblHeader, function (i) {
                    if (this.isDissertation == 1) {
                        //alert(this.subjectName);
                        eacount3++; iacount3++; totalcount3++;

                        numberofsubject3.push(this.subjectId);

                        var lastword = this.subjectId + 'a';
                        // console.log(lastword);id.substr(id.length - 1);
                        //alert(lastword);
                        var columnsa = '<td colspan="3" style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td' + lastword + '">' + this.subjectName + '</td>';

                        $("#dtStudentMarksUpdate thead #heading").append(columnsa);

                        var subheading = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="ea3' + eacount3 + ' td_marks">E.A</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="ia3' + iacount3 + ' td_marks">I.A</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight: bold;" class="total3' + totalcount3 + ' td_marks">Total</td>';
                        $('#dtStudentMarksUpdate thead #subheading').append(subheading);

                        var maxMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.dissertationMax + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.dissertationIAMax + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + (this.dissertationMax + this.dissertationIAMax) + '</td>';
                        $('#dtStudentMarksUpdate thead #maxMark').append(maxMarks);


                        if (this.passingType == 0) {

                            var minMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.dissertationMin + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.dissertationIAMin + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + (this.dissertationMin + this.dissertationIAMin) + '</td>';
                            $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                        }
                        if (this.passingType == 1) {

                            var minMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + (this.dissertationCombinedMinMarks) + '</td>';
                            $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                        }
                    }
                });
                // Dissertation End
                //Internship Start
                $.each(response.responseValue.tblHeader, function (i) {
                    if (this.isInternship == 1) {
                        //alert(this.subjectName);
                        eacount4++; iacount4++; totalcount4++;

                        numberofsubject4.push(this.subjectId);

                        var lastword = this.subjectId + 'a';
                        // console.log(lastword);id.substr(id.length - 1);
                        //alert(lastword);
                        var columnsa = '<td colspan="3" style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td' + lastword + '">' + this.subjectName + '</td>';

                        $("#dtStudentMarksUpdate thead #heading").append(columnsa);

                        var subheading = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="ea4' + eacount4 + ' td_marks">E.A</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="ia4' + iacount4 + ' td_marks">I.A</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight: bold;" class="total4' + totalcount4 + ' td_marks">Total</td>';
                        $('#dtStudentMarksUpdate thead #subheading').append(subheading);

                        var maxMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight: bold;" class="td_marks">' + this.internshipMax + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.internshipIAMax + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + (this.internshipMax + this.internshipIAMax) + '</td>';
                        $('#dtStudentMarksUpdate thead #maxMark').append(maxMarks);


                        if (this.passingType == 0) {

                            var minMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.internshipMin + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.internshipIAMin + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + (this.internshipMin + this.internshipIAMin) + '</td>';
                            $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                        }
                        if (this.passingType == 1) {

                            var minMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + (this.internshipCombinedMinMarks) + '</td>';
                            $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                        }
                    }
                });
                //Internship End
                //project start
                $.each(response.responseValue.tblHeader, function (i) {
                    if (this.isProject == 1) {
                        //alert(this.subjectName);
                        eacount4++; iacount4++; totalcount4++;

                        numberofsubject5.push(this.subjectId);

                        var lastword = this.subjectId + 'a';
                        // console.log(lastword);id.substr(id.length - 1);
                        //alert(lastword);
                        var columnsa = '<td colspan="3" style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td' + lastword + '">' + this.subjectName + '</td>';

                        $("#dtStudentMarksUpdate thead #heading").append(columnsa);

                        var subheading = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="ea5' + eacount4 + ' td_marks">E.A</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="ia5' + iacount4 + ' td_marks">I.A</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight: bold;" class="total5' + totalcount4 + ' td_marks">Total</td>';
                        $('#dtStudentMarksUpdate thead #subheading').append(subheading);

                        var maxMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight: bold;" class="td_marks">' + this.projectMax + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.projectIAMax + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + (this.projectIAMax) + '</td>';
                        $('#dtStudentMarksUpdate thead #maxMark').append(maxMarks);


                        if (this.passingType == 0) {

                            var minMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.internshipMin + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + this.internshipIAMin + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + (this.internshipMin + this.internshipIAMin) + '</td>';
                            $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                        }
                        if (this.passingType == 1) {

                            var minMarks = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="td_marks">' + (this.projectCombinedMinMarks) + '</td>';
                            $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                        }
                    }
                });
                //prject end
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
                $("#subheading").append('<td ><input type="checkbox" class="td_checkbox" id="chk"></td>');0
              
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
              
                var m = numberofsubject.length; var colValues = [];

                   
               
                for (k = 0; k < m; k++) {
                    var lastword1 = response.responseValue.tblHeader[k].subjectId;
                    // colValues += lastword1;
                    colValues.push(lastword1);
                }

                
                $.each(response.responseValue.tblBody, function (j) {
                 
                    var kkkkkk = [];
                   
                  
                    kkkkkk.push(response.responseValue.tblBody[j].th1, response.responseValue.tblBody[j].th2, response.responseValue.tblBody[j].th3, response.responseValue.tblBody[j].th4, response.responseValue.tblBody[j].th5, response.responseValue.tblBody[j].th6, response.responseValue.tblBody[j].th7, response.responseValue.tblBody[j].th8, response.responseValue.tblBody[j].th9, response.responseValue.tblBody[j].th10, response.responseValue.tblBody[j].th11, response.responseValue.tblBody[j].th12, response.responseValue.tblBody[j].th13, response.responseValue.tblBody[j].th14, response.responseValue.tblBody[j].th15, response.responseValue.tblBody[j].th16, response.responseValue.tblBody[j].th17, response.responseValue.tblBody[j].th18, response.responseValue.tblBody[j].th19, response.responseValue.tblBody[j].th20, response.responseValue.tblBody[j].th21, response.responseValue.tblBody[j].th22, response.responseValue.tblBody[j].th23, response.responseValue.tblBody[j].th24, response.responseValue.tblBody[j].th25, response.responseValue.tblBody[j].th26, response.responseValue.tblBody[j].th27, response.responseValue.tblBody[j].th28, response.responseValue.tblBody[j].th29, response.responseValue.tblBody[j].th30, response.responseValue.tblBody[j].th31, response.responseValue.tblBody[j].th32, response.responseValue.tblBody[j].th33, response.responseValue.tblBody[j].th34, response.responseValue.tblBody[j].th35, response.responseValue.tblBody[j].th36, response.responseValue.tblBody[j].th37, response.responseValue.tblBody[j].th38, response.responseValue.tblBody[j].th39,
                      response.responseValue.tblBody[j].th40, response.responseValue.tblBody[j].th41, response.responseValue.tblBody[j].th42,
                      response.responseValue.tblBody[j].th43, response.responseValue.tblBody[j].th44, response.responseValue.tblBody[j].th45,
                      response.responseValue.tblBody[j].th46, response.responseValue.tblBody[j].th47, response.responseValue.tblBody[j].th48,
                      response.responseValue.tblBody[j].th49, response.responseValue.tblBody[j].th50, response.responseValue.tblBody[j].th51,
                      response.responseValue.tblBody[j].th52, response.responseValue.tblBody[j].th53, response.responseValue.tblBody[j].th54,
 response.responseValue.tblBody[j].th55, response.responseValue.tblBody[j].th56, response.responseValue.tblBody[j].th57,response.responseValue.tblBody[j].th58,
 response.responseValue.tblBody[j].th59, response.responseValue.tblBody[j].th60,
 response.responseValue.tblBody[j].th61, response.responseValue.tblBody[j].th62, 
response.responseValue.tblBody[j].th63, response.responseValue.tblBody[j].th64, 
response.responseValue.tblBody[j].th65, response.responseValue.tblBody[j].th66, 
response.responseValue.tblBody[j].th67, response.responseValue.tblBody[j].th68, 
response.responseValue.tblBody[j].th69, response.responseValue.tblBody[j].th70, 
response.responseValue.tblBody[j].th71, response.responseValue.tblBody[j].th72, 
response.responseValue.tblBody[j].th73, response.responseValue.tblBody[j].th74,
                        response.responseValue.tblBody[j].th75,
                        response.responseValue.tblBody[j].th76,
                        response.responseValue.tblBody[j].th77,
                        response.responseValue.tblBody[j].th78,
                        response.responseValue.tblBody[j].th79,
                        response.responseValue.tblBody[j].th80,
                        response.responseValue.tblBody[j].th81,
                        response.responseValue.tblBody[j].th82,
                        response.responseValue.tblBody[j].th83,
                        response.responseValue.tblBody[j].th84,
                        response.responseValue.tblBody[j].th85,
                        response.responseValue.tblBody[j].th86,
                        response.responseValue.tblBody[j].th87,
                        response.responseValue.tblBody[j].th88,
                        response.responseValue.tblBody[j].th89,
                        response.responseValue.tblBody[j].th90,
                        response.responseValue.tblBody[j].th91,
                        response.responseValue.tblBody[j].th92,
                        response.responseValue.tblBody[j].th93,
                        response.responseValue.tblBody[j].th94,
                        response.responseValue.tblBody[j].th95,
                        response.responseValue.tblBody[j].th96,
                        response.responseValue.tblBody[j].th97,
                        response.responseValue.tblBody[j].th98,
                        response.responseValue.tblBody[j].th99);

                    var filtered = kkkkkk.filter(function (el) {
                        return el != null;
                    });
                    //var clone1 = filtered.slice(0);
                   // var clone2 = filtered.slice(0);
                  // console.log(filtered);
                   // console.log(clone1);

                    $('.td_enroll', rows).text(this.enrollmentNo).css("background-color", "white");
                    $('.td_roll', rows).text(this.rollNumber).css("background-color", "white");
                    $('.td_name', rows).text(this.name).css("background-color", "white");
                  $('.td_attempt', rows).text(this.attempt).css("background-color", "white");

                    var cnt = 0; var cnt1 = 1; var cnt2 = 2;
                    for (th = 1; th < numberofsubject.length + 1; th++) {
                       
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
                            var bgcolor="white"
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
                        $('.ea' + th, rows).text(filtered[cnt]).css({"color": color, "background-color": bgcolor});
                        $('.ia' + th, rows).text(filtered[cnt1]).css({ "color": color1, "background-color": bgcolor1 });
                        $('.total' + th, rows).text(totalMarks).css({ "background-color": "#f3d2d2", "color": color2 });

                        cnt = cnt + 3;
                        cnt1 = cnt1 + 3;
                        cnt2 = cnt2 + 3;
                        
                    }


                    var kkkkkka = [];


                    kkkkkka.push(response.responseValue.tblBody[j].pr1, response.responseValue.tblBody[j].pr2, response.responseValue.tblBody[j].pr3, response.responseValue.tblBody[j].pr4, response.responseValue.tblBody[j].pr5, response.responseValue.tblBody[j].pr6, response.responseValue.tblBody[j].pr7, response.responseValue.tblBody[j].pr8, response.responseValue.tblBody[j].pr9, response.responseValue.tblBody[j].pr10, response.responseValue.tblBody[j].pr11, response.responseValue.tblBody[j].pr12, response.responseValue.tblBody[j].pr13, response.responseValue.tblBody[j].pr14, response.responseValue.tblBody[j].pr15, response.responseValue.tblBody[j].pr16, response.responseValue.tblBody[j].pr17, response.responseValue.tblBody[j].pr18, response.responseValue.tblBody[j].pr19, response.responseValue.tblBody[j].pr20, response.responseValue.tblBody[j].pr21, response.responseValue.tblBody[j].pr22, response.responseValue.tblBody[j].pr23, response.responseValue.tblBody[j].pr24, response.responseValue.tblBody[j].pr25, response.responseValue.tblBody[j].pr26, response.responseValue.tblBody[j].pr27);

                    var filtereda = kkkkkka.filter(function (el) {
                        return el != null;
                    });
                    //var clone1 = filtered.slice(0);
                    // var clone2 = filtered.slice(0);
                    //console.log(filtereda);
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
		    else if(this.result=="EBP"){
			var fontcolor ="Red";
			}	
                    else {
                        var fontcolor = "green";
                    }


                    $('.td_result', rows).text(this.totalObt).css("background-color", "#a4d8ad");
                    $('.td_remark', rows).text(this.result).css("background-color", "#f7f1ac");
                    $('.td_remark', rows).text(this.result).css("color", fontcolor);
                    $('.td_totalmax', rows).text(this.totalMax).css("background-color", "#f7f1ac");

                    if (resultCount > 0) {
                        var preResults1 = JSON.parse(this.preResults);

                        for (var r = 0; r < preResults1.length; r++) {

                            $('.Total' + preResults1[r].id + '', rows).text(preResults1[r].totalObtain + '/' + preResults1[r].totalMarks).css("background-color", "#a4d8ad");
                            $('.Result' + preResults1[r].id + '', rows).text(preResults1[r].finalResult).css("background-color", "#f7f1ac");
                        }

                        $('.td_grandTotal', rows).text(preResults1[0].grandTotalObtain + '/' + preResults1[0].grandTotalMark).css("background-color", "#a4d8ad");
                        $('.td_grandresult', rows).text(preResults1[0].grandResult).css("background-color", "#f7f1ac");
                        // $('.td_finalresult', rows).text(this.finalResult).css("background-color", "white");
                    }
                    var cnt = 0; var cnt1 = 1; var cnt2 = 2;
                    for (pr = 1; pr < numberofsubject1.length + 1; pr++) {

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


                    //Thesis

                    var kkkkkkb = [];


                    kkkkkkb.push(response.responseValue.tblBody[j].thesis1, response.responseValue.tblBody[j].thesis2, response.responseValue.tblBody[j].thesis3, response.responseValue.tblBody[j].thesis4, response.responseValue.tblBody[j].thesis5, response.responseValue.tblBody[j].thesis6, response.responseValue.tblBody[j].thesis7, response.responseValue.tblBody[j].thesis8, response.responseValue.tblBody[j].thesis9, response.responseValue.tblBody[j].thesis10, response.responseValue.tblBody[j].thesis11, response.responseValue.tblBody[j].thesis12, response.responseValue.tblBody[j].thesis13, response.responseValue.tblBody[j].thesis14, response.responseValue.tblBody[j].thesis15, response.responseValue.tblBody[j].thesis16, response.responseValue.tblBody[j].thesis17, response.responseValue.tblBody[j].thesis18, response.responseValue.tblBody[j].thesis19, response.responseValue.tblBody[j].thesis20, response.responseValue.tblBody[j].thesis21, response.responseValue.tblBody[j].thesis22, response.responseValue.tblBody[j].thesis23, response.responseValue.tblBody[j].thesis24, response.responseValue.tblBody[j].thesis25, response.responseValue.tblBody[j].thesis26, response.responseValue.tblBody[j].thesis27);

                    var filteredb = kkkkkkb.filter(function (el) {
                        return el != null;
                    });
                    //var clone1 = filtered.slice(0);
                    // var clone2 = filtered.slice(0);
                    //console.log(filtereda);

                    //$('.td_result', rows).text(this.totalObt).css("background-color", "#a4d8ad");
                    //$('.td_remark', rows).text(this.result).css("background-color", "#f7f1ac");
                    //$('.td_totalmax', rows).text(this.totalMax).css("background-color", "#f7f1ac");
                    // $('.td_finalresult', rows).text(this.finalResult).css("background-color", "white");

                    var cnt = 0; var cnt1 = 1; var cnt2 = 2;
                    for (thesis = 1; thesis < numberofsubject2.length + 1; thesis++) {

                        var abcd = 'the1';
                        //alert(this.pr1);
                        // cnt++;
                        if ((filteredb[cnt] == 'D' && filteredb[cnt1] == 'D') || (filteredb[cnt] == 'A' && filteredb[cnt1] == 'D') || (filteredb[cnt] == 'D' && filteredb[cnt1] == 'A')) {
                            var totalMarks = "D";
                            var color2 = "red";
                        }
                        else if (filteredb[cnt] == 'A' && filteredb[cnt1] == 'A') {
                            var totalMarks = "A";
                            var color2 = "red";
                        }
                        else {
                            var totalMarks = filteredb[cnt2];
                            var color2 = "";
                        }
                        if (filteredb[cnt] == 'A' || filteredb[cnt] == 'D') {
                            var color = "red";
                            var bgcolor = "white"
                        } else {

                            var color = "";
                            var bgcolor = "white"
                        }
                        if (filteredb[cnt1] == 'A' || filteredb[cnt1] == 'D') {
                            var color1 = "red";
                            var bgcolor1 = "white"
                        } else {

                            var color1 = "";
                            var bgcolor1 = "white"
                        }

                        $('.ea2' + thesis, rows).text(filteredb[cnt]).css({ "color": color, "background-color": bgcolor });
                        $('.ia2' + thesis, rows).text(filteredb[cnt1]).css({ "color": color1, "background-color": bgcolor1 });
                        $('.total2' + thesis, rows).text(totalMarks).css({ "background-color": "#f3d2d2", "color": color2 });

                        cnt = cnt + 3;
                        cnt1 = cnt1 + 3;
                        cnt2 = cnt2 + 3;

                    }

                    //END Thesis

                    //Dissertation

                    var kkkkkkc = [];


                    kkkkkkc.push(response.responseValue.tblBody[j].dissertation1, response.responseValue.tblBody[j].dissertation2, response.responseValue.tblBody[j].dissertation3, response.responseValue.tblBody[j].dissertation4, response.responseValue.tblBody[j].dissertation5, response.responseValue.tblBody[j].dissertation6, response.responseValue.tblBody[j].dissertation7, response.responseValue.tblBody[j].dissertation8, response.responseValue.tblBody[j].dissertation9, response.responseValue.tblBody[j].dissertation10, response.responseValue.tblBody[j].dissertation11, response.responseValue.tblBody[j].dissertation12, response.responseValue.tblBody[j].dissertation13, response.responseValue.tblBody[j].dissertation14, response.responseValue.tblBody[j].dissertation15, response.responseValue.tblBody[j].dissertation16, response.responseValue.tblBody[j].dissertation17, response.responseValue.tblBody[j].dissertation18, response.responseValue.tblBody[j].dissertation19, response.responseValue.tblBody[j].dissertation20, response.responseValue.tblBody[j].dissertation21, response.responseValue.tblBody[j].dissertation22, response.responseValue.tblBody[j].dissertation23, response.responseValue.tblBody[j].dissertation24, response.responseValue.tblBody[j].dissertation25, response.responseValue.tblBody[j].dissertation26, response.responseValue.tblBody[j].dissertation27);

                    var filteredc = kkkkkkc.filter(function (el) {
                        return el != null;
                    });
                    var cnt = 0; var cnt1 = 1; var cnt2 = 2;
                    for (dissertation = 1; dissertation < numberofsubject3.length + 1; dissertation++) {

                        var abcd = 'the1';
                        //alert(this.pr1);
                        // cnt++;
                        if ((filteredc[cnt] == 'D' && filteredc[cnt1] == 'D') || (filteredc[cnt] == 'A' && filteredc[cnt1] == 'D') || (filteredc[cnt] == 'D' && filteredc[cnt1] == 'A')) {
                            var totalMarks = "D";
                            var color2 = "red";
                        }
                        else if (filteredc[cnt] == 'A' && filteredc[cnt1] == 'A') {
                            var totalMarks = "A";
                            var color2 = "red";
                        }
                        else {
                            var totalMarks = filteredc[cnt2];
                            var color2 = "";
                        }
                        if (filteredc[cnt] == 'A' || filteredc[cnt] == 'D') {
                            var color = "red";
                            var bgcolor = "white"
                        } else {

                            var color = "";
                            var bgcolor = "white"
                        }
                        if (filteredc[cnt1] == 'A' || filteredc[cnt1] == 'D') {
                            var color1 = "red";
                            var bgcolor1 = "white"
                        } else {

                            var color1 = "";
                            var bgcolor1 = "white"
                        }

                        $('.ea3' + dissertation, rows).text(filteredc[cnt]).css({ "color": color, "background-color": bgcolor });
                        $('.ia3' + dissertation, rows).text(filteredc[cnt1]).css({ "color": color1, "background-color": bgcolor1 });
                        $('.total3' + dissertation, rows).text(totalMarks).css({ "background-color": "#f3d2d2", "color": color2 });

                        cnt = cnt + 3;
                        cnt1 = cnt1 + 3;
                        cnt2 = cnt2 + 3;

                    }

                    //END Dissertation

                    //Internship

                    var kkkkkkd = [];


                    kkkkkkd.push(response.responseValue.tblBody[j].internship1, response.responseValue.tblBody[j].internship2, response.responseValue.tblBody[j].internship3, response.responseValue.tblBody[j].internship4, response.responseValue.tblBody[j].internship5, response.responseValue.tblBody[j].internship6, response.responseValue.tblBody[j].internship7, response.responseValue.tblBody[j].internship8, response.responseValue.tblBody[j].internship9, response.responseValue.tblBody[j].internship10, response.responseValue.tblBody[j].internship11, response.responseValue.tblBody[j].internship12, response.responseValue.tblBody[j].internship13, response.responseValue.tblBody[j].internship14, response.responseValue.tblBody[j].internship15, response.responseValue.tblBody[j].internship16, response.responseValue.tblBody[j].internship17, response.responseValue.tblBody[j].internship18, response.responseValue.tblBody[j].internship19, response.responseValue.tblBody[j].internship20, response.responseValue.tblBody[j].internship21, response.responseValue.tblBody[j].internship22, response.responseValue.tblBody[j].internship23, response.responseValue.tblBody[j].internship24, response.responseValue.tblBody[j].internship25, response.responseValue.tblBody[j].internship26, response.responseValue.tblBody[j].internship27);

                    var filteredd = kkkkkkd.filter(function (el) {
                        return el != null;
                    });
                    var cnt = 0; var cnt1 = 1; var cnt2 = 2;
                    for (internship = 1; internship < numberofsubject4.length + 1; internship++) {

                        var abcd = 'the1';
                        //alert(this.pr1);
                        // cnt++;
                        if ((filteredd[cnt] == 'D' && filteredd[cnt1] == 'D') || (filteredd[cnt] == 'A' && filteredd[cnt1] == 'D') || (filteredd[cnt] == 'D' && filteredd[cnt1] == 'A')) {
                            var totalMarks = "D";
                            var color2 = "red";
                        }
                        else if (filteredd[cnt] == 'A' && filteredd[cnt1] == 'A') {
                            var totalMarks = "A";
                            var color2 = "red";
                        }
                        else {
                            var totalMarks = filteredd[cnt2];
                            var color2 = "";
                        }
                        if (filteredd[cnt] == 'A' || filteredd[cnt] == 'D') {
                            var color = "red";
                            var bgcolor = "white"
                        } else {

                            var color = "";
                            var bgcolor = "white"
                        }
                        if (filteredd[cnt1] == 'A' || filteredd[cnt1] == 'D') {
                            var color1 = "red";
                            var bgcolor1 = "white"
                        } else {

                            var color1 = "";
                            var bgcolor1 = "white"
                        }

                        $('.ea4' + internship, rows).text(filteredd[cnt]).css({ "color": color, "background-color": bgcolor });
                        $('.ia4' + internship, rows).text(filteredd[cnt1]).css({ "color": color1, "background-color": bgcolor1 });
                        $('.total4' + internship, rows).text(totalMarks).css({ "background-color": "#f3d2d2", "color": color2 });

                        cnt = cnt + 3;
                        cnt1 = cnt1 + 3;
                        cnt2 = cnt2 + 3;

                    }

                    //END Internship
                    // project start
                    var kkkkkke = [];


                    kkkkkke.push(response.responseValue.tblBody[j].project1, response.responseValue.tblBody[j].project2, response.responseValue.tblBody[j].project3, response.responseValue.tblBody[j].project4, response.responseValue.tblBody[j].project5, response.responseValue.tblBody[j].project6, response.responseValue.tblBody[j].project7, response.responseValue.tblBody[j].project8, response.responseValue.tblBody[j].project9, response.responseValue.tblBody[j].project10, response.responseValue.tblBody[j].project11);

                    var filterede = kkkkkke.filter(function (el) {
                        return el != null;
                    });
                    var cnt = 0; var cnt1 = 1; var cnt2 = 2;
                    //alert(filterede);
                    for (project = 1; project < numberofsubject5.length + 1; project++) {

                        var abcd = 'the1';
                        //alert(this.pr1);
                        // cnt++;
                        if ((filterede[cnt] == 'D' && filterede[cnt1] == 'D') || (filterede[cnt] == 'A' && filterede[cnt1] == 'D') || (filterede[cnt] == 'D' && filterede[cnt1] == 'A')) {
                            var totalMarks = "D";
                            var color2 = "red";
                        }
                        else if (filterede[cnt] == 'A' && filterede[cnt1] == 'A') {
                            var totalMarks = "A";
                            var color2 = "red";
                        }
                        else {
                            var totalMarks = filterede[cnt2];
                            var color2 = "";
                        }
                        if (filterede[cnt] == 'A' || filterede[cnt] == 'D') {
                            var color = "red";
                            var bgcolor = "white"
                        } else {

                            var color = "";
                            var bgcolor = "white"
                        }
                        if (filterede[cnt1] == 'A' || filterede[cnt1] == 'D') {
                            var color1 = "red";
                            var bgcolor1 = "white"
                        } else {

                            var color1 = "";
                            var bgcolor1 = "white"
                        }

                        $('.ea5' + project, rows).text(filterede[cnt]).css({ "color": color, "background-color": bgcolor });
                        $('.ia5' + project, rows).text(filterede[cnt1]).css({ "color": color1, "background-color": bgcolor1 });
                        $('.total5' + project, rows).text(totalMarks).css({ "background-color": "#f3d2d2", "color": color2 });
                     

                        cnt = cnt + 3;
                        cnt1 = cnt1 + 3;
                        cnt2 = cnt2 + 3;

                    }
                    // project end

                    $("#dtStudentMarksUpdate tbody").append(rows);
                    rows = $("#dtStudentMarksUpdate tbody tr:last").clone();

                });
changeColor();
                $("#dtStudentMarksUpdate").show();
            }
            else {
                // $("#dtStudentMarksUpdate tbody tr").remove();
                $('#studentMarksUpdate').hide(); 
               $("#dtStudentMarksUpdate").remove();
                $('#loader').hide();
            }
        }, complete: function () {
            $('#btnSearch').attr("disabled", true);
        }, error: function (error) {
           // $('#studentMarksUpdate').hide();
            alert(error.responseJSON);
            $("#dtStudentMarksUpdate").remove();
           // $('#studentMarksUpdate').hide();
            $('#loader').hide();
        }, failure: function (data) {
            console.log(data);
          //  $('#studentMarksUpdate').hide();
            $("#dtStudentMarksUpdate").remove();
            $('#loader').hide();
        }
    });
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
var clearAllControls = function () {
    clearControls();
    $('#studentMarksUpdate').hide();
}


//added by rahim 16-10-2023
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
        const bodyValues = Array.from(row.querySelectorAll(".td_marks")).map(cell => cell.textContent.trim());
        console.log('bodyValues', bodyValues)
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

