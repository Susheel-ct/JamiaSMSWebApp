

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
            $.each(data.responseValue.courseMaster, function (i) {

                if (data.responseValue.courseMaster[i].courseType == 2 || data.responseValue.courseMaster[i].courseType == 3) {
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
       
    if ($('#examTypes option:selected').val() != "") {
        examTypes = $('#examTypes option:selected').val();
    }
    else {
        alert("Please Choose ExamType!!");
        return false;
    }
    $('#studentMarksUpdate').show();
    var $myForm = $('#frmStudentMarksUpdate');
    
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: course, //16
        sessionId: session, //  6    
        examType: examTypes //  1  

    }   
     
    $.ajax({
        url: baseURL + "MdExaminationDetails/GetTabulationChart",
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
          //  console.log(response);
        
            $('#examTypes').html(response.responseValue.table2[0].examTypes);
          
            $("#dtStudentMarksUpdate thead #topheading td").remove(); 
            $("#dtStudentMarksUpdate thead #subheading").remove(); 
            $("#dtStudentMarksUpdate thead #minMark").remove();
            $("#dtStudentMarksUpdate thead #maxMark").remove(); 
            $("#dtStudentMarksUpdate thead #headerTop td").remove();
            $('#loader').hide();
            $('#studentMarksUpdate').show();

            if (response.status == 1) {

                var totalnumberoftheorysubject = []; var totalnumberofpracticalsubject = [];
                $.each(response.responseValue.headerDetails, function (i) {

                    if (this.paperType == 1) {
                        totalnumberoftheorysubject.push(this.paperName);
                    }
                    if (this.paperType == 2 || this.paperType == 3 || this.paperType == 4) {
                        totalnumberofpracticalsubject.push(this.paperName);
                    }

                });              
                
                var theoryheadcount = totalnumberoftheorysubject.length; var practicalheadcount = totalnumberofpracticalsubject.length ;

               
                $("#dtStudentMarksUpdate thead #heading td").remove();
                $("#dtStudentMarksUpdate tbody tr").remove();
               
                $("#headerTop").append('<td colspan="' + theoryheadcount + practicalheadcount + '" style="font-size: 14px;text-align: center;cursor: default;font-weight: bold;text-align: center;margin-top:10px">' + response.responseValue.table2[0].college + '<br/> ' + response.responseValue.table2[0].course + ' Examination ' + response.responseValue.table2[0].session + '<br/>Tabulation Chart  &nbsp;(' + $('#examTypes option:selected').text() + ')</td>');

                $("#topheading").append('<td style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;" colspan="3"></td><td colspan="' + theoryheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Theory</td>');

                $("#topheading").append('<td colspan="' + practicalheadcount + '" style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;">Practical</td><td style="font-size: 14px;border: 1px solid hsl(0, 2%, 6%);text-align: center;cursor: default;font-weight: bold;text-align: center;" colspan="2"></td>');
             

                //$("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" >Subjects</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" >Enroll No</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Roll No</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Name</td>');  

                $("#dtStudentMarksUpdate thead").append('<tr style="font-size: 11px;" id="maxMark"><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight: bold;" colspan="3" class="td_maxmarks">Maximum Marks</td></tr>');

                $("#dtStudentMarksUpdate thead").append('<tr style="font-size: 11px;" id="minMark"><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight: bold;" colspan="3" class="td_maxmarks">Minimum Marks</td></tr>');


         $.each(response.responseValue.headerDetails, function (j) {
             $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">' + this.paperName + '</td>');
             
             $("#maxMark").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">' + this.maxMark + '</td>');
             if (this.minMark === 0) {
                 $("#minMark").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">-</td>');

             }
             else {


                 $("#minMark").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">' + this.minMark + '</td>');
             }
         });
               
         $.each(response.responseValue.bodyDetails, function (j) {
               var allMarks = [];
               $.each(JSON.parse(response.responseValue.bodyDetails[j].marks), function (k) {
                  allMarks.push('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">' + this.obtainedMark + '</td>');
            })                  
                    
                    $("#dtStudentMarksUpdate tbody").append('<tr style="font-size: 11px;" id="allMarks'+j+'"></tr>');

                    $("#allMarks" + j).append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold">' + this.enrollmentNo + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold">' + this.rollNumber + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold;width: 13%;">' + this.studentName + '</td>' + allMarks + '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold">' + this.result + '</td>');
                   
                });
              
               $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: 1px groove;font-weight:bold" class="td_remark">Result</td>');
              // $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;" class="td_finalresult">Final Result</td>');

                // $("#dtStudentMarksUpdate tbody tr").remove();
                var rows = $("#dtStudentMarksUpdate thead #subheading").clone();
               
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



