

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

                if (this.id == "64" || this.id == "65" || this.id == "66" || this.id == "67" || this.id == "68") {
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
   
   
    $('#studentMarksUpdate').show();
    var $myForm = $('#frmStudentMarksUpdate');
   
  
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: course,
        sessionId: session,
        semesterId: semester,
        subjectId: subject,
        examType: examType

    }
        //console.log(obj);
        $.ajax({
            url: baseURL + "MSCBasicScienceTabulationChart/GetTabulationChart",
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
                //die();
                $('#loader').hide();

                if (response.status == 1) { 
                    $("#dtStudentMarksUpdate thead #heading td").remove();
                    $("#dtStudentMarksUpdate thead #headerTop td").remove();
                    $("#dtStudentMarksUpdate thead #maxMark").remove();
                    $("#dtStudentMarksUpdate thead #minMark").remove();
                    $("#dtStudentMarksUpdate tbody tr").remove();

                    $("#headerTop").append('<td colspan="' + (response.responseValue.tblHeader).length + 5 + '" style="font-size: 14px;text-align: center;cursor: default;font-weight: bold;text-align: center;margin-top:10px">FACULTY OF BASIC MEDICAL SCIENCE<br/> MASTER OF SCIENCE (' + $('#subject option:selected').text() + ') ' + $('#ddlSemester option:selected').text() + response.responseValue.tblBody[0].isLateralEntry + ' Examination 2020 of Batch ' + response.responseValue.tblBody[0].batch + '<br/>Tabulation Chart  &nbsp;(' + $('#examType option:selected').text() + ')<br/></td>');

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
                        $('#dtStudentMarksUpdate thead #maxMark').append(maxMarks);
                        var minMark = this.minimumMark;
                        if (minMark == 0) {
                            var minMarks = '<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-bottom: none;border-right: none;font-weight: bold;" class="td_marks"> - </td>';
                            $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                        } else {
                            var minMarks = '<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-bottom: none;border-right: none;font-weight: bold;" class="td_marks">' + this.minimumMark + '</td>';
                            $('#dtStudentMarksUpdate thead #minMark').append(minMarks);
                        }
                    });

                   
                    $("#heading").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-right: none;border-bottom: none;" class="td_result">Result</td>');
                  //  $("#heading").append('<td style="font-size: 12px;border:1px groove;font-weight: bold;text-align: center;border-top: none;" class="td_remark">Remark</td>');

                   // $("#dtStudentMarksUpdate tbody tr").remove();
                    var rows = $("#dtStudentMarksUpdate thead #heading").clone();
                    var m = (response.responseValue.tblHeader).length ; var colValues = [];

                    for (k = 0; k < m; k++) {
                        var lastword1 = response.responseValue.tblHeader[k].paperTypeId;
                       // colValues += lastword1;
                        colValues.push(lastword1);
                    }               
                   
                     var intArr = [];
                     for (k = 0; k < m; k++) {
                         intArr.push(colValues[k]);
                     }
                     

                    $.each(response.responseValue.tblBody, function (j) {
                        //console.log(response.responseValue.tblBody);

                        $('.td_enroll', rows).text(this.enrollmentNo).css("background-color", "white");
                        $('.td_roll', rows).text(this.rollNumber).css("background-color", "white");
                        $('.td_name', rows).text(this.studentName).css("background-color", "white");
                        $('.td_father', rows).text(this.fatherName).css("background-color", "white");
                        $('.td' + intArr[0], rows).text(this.paper1).css("background-color", "white");
                        $('.td' + intArr[1], rows).text(this.paper2).css("background-color", "white");
                        $('.td' + intArr[2], rows).text(this.oral).css("background-color", "white");
                        $('.td' + intArr[3], rows).text(this.totalThOral).css("background-color", "#f3d2d2");
                        $('.td' + intArr[4], rows).text(this.practical).css("background-color", "white");
                        if (this.thesisStatus === 'NA') {
                            $('.td' + intArr[5], rows).text(this.internalAss).css("background-color", "white");
                            $('.td' + intArr[6], rows).text(this.total).css("background-color", "white");
                        }
                        else {
                            $('.td' + intArr[5], rows).text(this.thesis).css("background-color", "white");
                            $('.td' + intArr[6], rows).text(this.internalAss).css("background-color", "white");
                            $('.td' + intArr[7], rows).text(this.total).css("background-color", "white");
                        }
                       
                      
                        $('.td_result', rows).text(this.result).css("background-color", "#a4d8ad");
                       // $('.td_remark', rows).text(this.remark).css("background-color", "white");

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



