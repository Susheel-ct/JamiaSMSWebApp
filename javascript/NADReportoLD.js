

$(document).ready(function () {
    getSessionList();
    getCourseList();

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
        examType: examTypes //1

    }
    //console.log(obj);
     
    $.ajax({
        url: baseURL + "NADReport/GetNADReport",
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

                var totalnumberoftheorysubject = []; var totalnumberofpracticalsubject = [];
                $.each(response.responseValue.tblHeader, function (i) {

                    if (this.isTheory == 1) {
                        totalnumberoftheorysubject.push(this.subjectId);
                    }
                    if (this.isPractical == 1) {
                        totalnumberofpracticalsubject.push(this.subjectId);
                    }

                });
                //alert(totalnumberoftheorysubject.length*3);
                
                var theoryheadcount = totalnumberoftheorysubject.length * 3; var practicalheadcount = totalnumberofpracticalsubject.length * 3;
                $("#dtStudentMarksUpdate thead #heading td").remove();
                $("#dtStudentMarksUpdate tbody tr").remove();
               // $("#collegeTop").append('<td>' + response.responseValue.table2[0].college + '</td>');
                //$("#tabulationTop").append('<td colspan="' + theoryheadcount + practicalheadcount + '" style="font-size: 15px;text-align: center;cursor: default;font-weight: bold;text-align: center;">Tabulation Chart</td>');
                $("#headerTop").append('<td colspan="' + theoryheadcount + practicalheadcount + '" style="font-size: 14px;text-align: center;cursor: default;font-weight: bold;text-align: center;margin-top:10px">' + response.responseValue.table2[0].college + '<br/>Report <br/> ' + response.responseValue.table2[0].course + ' ' + response.responseValue.table2[0].semester + ' &nbsp;(' + $('#examTypes option:selected').text() + ') Examination ' + response.responseValue.table2[0].session + '</td>');

                $("#topheading").append('<td style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;" colspan="14"></td><td colspan="' + theoryheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Theory</td>');

                $("#topheading").append('<td colspan="' + practicalheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Practical</td><td style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;" colspan="2"></td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" >Enroll No</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Roll No</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Name</td>');

                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Father Name</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Mother Name</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Gender</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Date Of Birth</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Blood Group</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Category</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Nationality</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Mobile No</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Email Id</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Religion</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Course</td>');
                //$("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Name</td>');
                //$("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Name</td>');


                $("#dtStudentMarksUpdate thead").append('<tr style="font-size: 11px;" id="subheading"><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_enroll td_maxmarks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_roll td_maxmarks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_name td_maxmarks"></td>  <td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_fname td_maxmarks"></td> <td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_mname td_maxmarks"></td> <td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_gender td_maxmarks"></td> <td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_dob td_maxmarks"></td> <td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_bgroup td_maxmarks"></td> <td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_category td_maxmarks"></td> <td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_nationality td_maxmarks"></td> <td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_mobile td_maxmarks"></td> <td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_email td_maxmarks"></td> <td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_religion td_maxmarks"></td> <td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_course td_maxmarks"></td></tr>');//hasan
               

                $("#dtStudentMarksUpdate thead").append('<tr style="font-size: 11px;" id="maxMark"><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="14" class="td_maxmarks">Maximum Marks</td></tr>');

                $("#dtStudentMarksUpdate thead").append('<tr style="font-size: 11px;" id="minMark"><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="14" class="td_maxmarks">Minimum Marks</td></tr>');


                var numberofsubject = []; var numberofsubject1 = [];
               
                var eacount = 0; var iacount = 0; var totalcount = 0; var eacount1 = 0; var iacount1 = 0; var totalcount1 = 0;

                $.each(response.responseValue.tblHeader, function (i) {
                    

                     if (this.isTheory == 1) {

                         eacount++; iacount++; totalcount++;

                        numberofsubject.push(this.subjectId);

                        var lastword = this.subjectId;
                        // console.log(lastword);id.substr(id.length - 1);
                        //alert(lastword);
                        var columns = '<td colspan="3" style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td' + lastword + '">' + this.subjectName +' ('+ this.thPaperCode +')'+ '</td>';

                        $("#dtStudentMarksUpdate thead #heading").append(columns);

                        var subheading = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="ea' + eacount + ' td_marks">E.A</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="ia' + iacount + ' td_marks">I.A</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="total' + totalcount + ' td_marks">Total</td>';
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
                         //alert(this.subjectName);
                        eacount1++; iacount1++; totalcount1++;

                        numberofsubject1.push(this.subjectId);

                        var lastword = this.subjectId+'a';
                        // console.log(lastword);id.substr(id.length - 1);
                        //alert(lastword);
                        var columnsa = '<td colspan="3" style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td' + lastword + '">' + this.subjectName + ' (' + this.prPaperCode +')'+ '</td>';

                        $("#dtStudentMarksUpdate thead #heading").append(columnsa);

                        var subheading = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="ea1' + eacount1 + ' td_marks">E.A</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" class="ia1' + iacount1 + ' td_marks">I.A</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight: bold;" class="total1' + totalcount1 + ' td_marks">Total</td>';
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

                     var subheadings = '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_result td_maxmarks"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: 1px groove;font-weight: bold;" colspan="" class="td_remark td_totalmax"></td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: 1px groove;font-weight: bold;" colspan="" class="td_remark td_maxmarks"></td>';
                //<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;;font-weight: bold;" colspan="" class="td_finalresult td_maxmarks"></td>
               $('#dtStudentMarksUpdate thead #subheading').append(subheadings);

                
               $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td_result">Total Obt</td>');
               $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="td_totalmax">Total Max</td>');
               $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: 1px groove;font-weight:bold" class="td_remark">Result</td>');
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
                   
                  
                    kkkkkk.push(response.responseValue.tblBody[j].th1, response.responseValue.tblBody[j].th2, response.responseValue.tblBody[j].th3, response.responseValue.tblBody[j].th4, response.responseValue.tblBody[j].th5, response.responseValue.tblBody[j].th6, response.responseValue.tblBody[j].th7, response.responseValue.tblBody[j].th8, response.responseValue.tblBody[j].th9, response.responseValue.tblBody[j].th10, response.responseValue.tblBody[j].th11, response.responseValue.tblBody[j].th12, response.responseValue.tblBody[j].th13, response.responseValue.tblBody[j].th14, response.responseValue.tblBody[j].th15, response.responseValue.tblBody[j].th16, response.responseValue.tblBody[j].th17, response.responseValue.tblBody[j].th18, response.responseValue.tblBody[j].th19, response.responseValue.tblBody[j].th20, response.responseValue.tblBody[j].th21, response.responseValue.tblBody[j].th22, response.responseValue.tblBody[j].th23, response.responseValue.tblBody[j].th24, response.responseValue.tblBody[j].th25, response.responseValue.tblBody[j].th26, response.responseValue.tblBody[j].th27, response.responseValue.tblBody[j].th28, response.responseValue.tblBody[j].th29, response.responseValue.tblBody[j].th30, response.responseValue.tblBody[j].th31, response.responseValue.tblBody[j].th32, response.responseValue.tblBody[j].th33, response.responseValue.tblBody[j].th34, response.responseValue.tblBody[j].th35, response.responseValue.tblBody[j].th36);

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

                    $('.td_fname', rows).text(this.father).css("background-color", "white");
                    $('.td_mname', rows).text(this.mother).css("background-color", "white");
                    $('.td_gender', rows).text(this.gender).css("background-color", "white");
                    $('.td_dob', rows).text(this.dob).css("background-color", "white");
                    $('.td_bgroup', rows).text(this.bloodGroup).css("background-color", "white");
                    $('.td_category', rows).text(this.category).css("background-color", "white");
                    $('.td_nationality', rows).text(this.nationality).css("background-color", "white");
                    $('.td_mobile', rows).text(this.mobile).css("background-color", "white");
                    $('.td_email', rows).text(this.email).css("background-color", "white");
                    $('.td_religion', rows).text(this.religion).css("background-color", "white");

                    $('.td_course', rows).text(this.courseName).css("background-color", "white");
                    //$('.td_name', rows).text(this.name).css("background-color", "white");

                 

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

                        else {
                            var totalMarks = filtered[cnt2];
                            var color2 = "";
                        }

                        if (filtered[cnt] == 'A' || filtered[cnt] == 'D') {
                            var color = "red";
                            var bgcolor="white"
                        } else {
                           
                            var color = "";
                            var bgcolor = "white"
                        }
                        if (filtered[cnt1] == 'A' || filtered[cnt1] == 'D') {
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

                    $('.td_result', rows).text(this.totalObt).css("background-color", "#a4d8ad");
                    $('.td_remark', rows).text(this.result).css("background-color", "#f7f1ac");
                    $('.td_totalmax', rows).text(this.totalMax).css("background-color", "#f7f1ac");
                   // $('.td_finalresult', rows).text(this.finalResult).css("background-color", "white");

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
                        if (filtereda[cnt] == 'A' || filtereda[cnt] == 'D') {
                            var color = "red";
                            var bgcolor = "white"
                        } else {

                            var color = "";
                            var bgcolor = "white"
                        }
                        if (filtereda[cnt1] == 'A' || filtereda[cnt1] == 'D') {
                            var color1 = "red";
                            var bgcolor1 = "white"
                        } else {

                            var color1 = "";
                            var bgcolor1 = "white"
                        }

                        $('.ea1' + pr, rows).text(filtereda[cnt]).css({ "color": color, "background-color": bgcolor });
                        $('.ia1' + pr, rows).text(filtereda[cnt1]).css({ "color": color1, "background-color": bgcolor1 });
                        $('.total1' + pr, rows).text(totalMarks).css({ "background-color": "#f3d2d2", "color": color2 });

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


var clearAllControls = function () {
    clearControls();
    $('#studentMarksUpdate').hide();
}



function fnExcelReport() {
    var tab_text = "<table border='2px'><tr bgcolor='#87AFC6'>";
    var textRange; var j = 0;
    tab = document.getElementById('#dtStudentMarksUpdate'); // id of table

    for (j = 0; j < tab.rows.length; j++) {
        tab_text = tab_text + tab.rows[j].innerHTML + "</tr>";
        //tab_text=tab_text+"</tr>";
    }

    tab_text = tab_text + "</table>";
    tab_text = tab_text.replace(/<A[^>]*>|<\/A>/g, "");//remove if u want links in your table
    tab_text = tab_text.replace(/<img[^>]*>/gi, ""); // remove if u want images in your table
    tab_text = tab_text.replace(/<input[^>]*>|<\/input>/gi, ""); // reomves input params

    var ua = window.navigator.userAgent;
    var msie = ua.indexOf("MSIE ");

    if (msie > 0 || !!navigator.userAgent.match(/Trident.*rv\:11\./))      // If Internet Explorer
    {
        txtArea1.document.open("txt/html", "replace");
        txtArea1.document.write(tab_text);
        txtArea1.document.close();
        txtArea1.focus();
        sa = txtArea1.document.execCommand("SaveAs", true, "NADReport.xls");
    }
    else                 //other browser not tested on IE 11
        sa = window.open('data:application/vnd.ms-excel,' + encodeURIComponent(tab_text));

    return (sa);
}