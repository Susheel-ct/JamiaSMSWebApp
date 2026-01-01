//var studentId = '2018070104005';
//var courseId = 48;
//var sessionId = 5;


$(document).ready(function () {

    getOnlineMarksheet();

});

var getOnlineMarksheet = function () {
    $('#tblMarksheet tbody tr').remove();
    $('#mainContainer').hide();
    var url_string = window.location.href; //window.location.href
    var url = new URL(url_string);
    var sid = url.searchParams.get("sid");
    var s = url.searchParams.get("s");
    var c = url.searchParams.get("c");
    var sem = url.searchParams.get("se");
    var examName = url.searchParams.get("examName");

    var obj = {
        studentId: sid,
        courseId: c,
      semesterId:sem,
        sessionId: s

    }
    
    $.ajax({
        url: baseURL + "onlineMarksheet/GetOnlineMarksheet",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        beforeSend: function () {
            $('#loader').show();
        },
        complete: function () {

        },
        success: function (data) {
            console.log(data);
            $('#loader').hide();
            if (data.status === 1) {
               
                $('#mainContainer').show();
                var checkStatus = data.responseValue.responseMessage[0].isSuccess;
                if (checkStatus == "Ok") {


                    var val = data.responseValue.studentDetails[0];
                    $('#StudentEnrollment').text(val.enrollmentNo);
                    $('#studentName').text(val.name);
                    $('#FatherName').text(val.fatherName);
                    $('#Course').text(val.course);
                    $('#semester').text(val.semester + ' ' + val.session);
                    $('#StudentRollNo').text(val.rollNumber);

                    //$('#tblMarksheet tbody tr').remove();
                    //var row = $('#tblMarksheet thead tr').clone();

                    $.each(data.responseValue.subjectMarks, function (i, val) {
                       
                        //if (this.isTheory == 1) {

                        //   /* $('.td_CourseCode', row).text(this.thPaperCode);*/
                        //    $('.td_CourseTitle', row).text(this.subjectName + " " + this.thPaperCode);
                        //    $('.td_ESE', row).text(this.thObt + "/" + this.thMax);
                        //    $('.td_CA', row).text(this.thIAObt + "/" + this.thIAMax);
                        //    $('.td_Total', row).text(this.thTotal + "/" + this.thMaxTotal)
                        //    $('.td_Credit', row).text(this.creditSum);
                        //    $('.td_Grade', row).text(this.thGradePoint);
                        //    /*alert(this.subjectName+"-"+this.thObt + "/" + this.thMax);*/
                        //}
                        var tbody = $('#tblMarksheet').children('tbody');

                        var table = tbody.length ? tbody : $('#tblMarksheet');


                        if (val.isTheory == 1) {
                            
                            if (val.thStatus == 'A') {
                                var thObt = "A"
                            }
                            if (val.thStatus == 'D') {
                                var thObt = "D"
                            }
                            if (val.thStatus == '' || val.thStatus == 'P') {
                                var thObt = val.thObt
                            }
                            if (val.thPaperCode == "" || val.thPaperCode == null) {
                                var thpaperCode = 'N/A';
                            }
                            else {
                                var thpaperCode = val.thPaperCode;
                            }
                            $("#tblMarksheet").append('<tr class="marks"><td style="width:60%;text-align: left;">' + val.subjectName + '</td><td style="width:5%">' + thpaperCode+'</td><td style="width:5%;">' + val.thCreditPoint + '</td><td style="width:5%;">' + val.thMax + '</td><td style="width:5%;">' + val.thIAMax + '</td><td style="width:5%;">' + (val.thIAMax + val.thMax) + '</td><td style="width:5%;">' + thObt + '</td><td style="width:5%;">' + val.thIAObt + '</td><td style="width:5%;">' + (val.thTotal) + '</td><td style="width:5%;">' + val.thGradePoint +'</td></tr>');
                          /*  (val.thTotal + ' ' + val.thd)*/
                        }
                      
                        //if (this.isPractical == 1) {
                        //   /* $('.td_CourseCode', row).text(this.prPaperCode);*/
                        //    $('.td_CourseTitle', row).text(this.subjectName + " " + this.prPaperCode);
                        //    $('.td_ESE', row).text(this.prObt + "/" + this.prMax);
                        //    $('.td_CA', row).text(this.prIAObt + "/" + this.prIAMax);
                        //    $('.td_Total', row).text(this.prTotal + "/" + this.prMaxTotal)
                        //    $('.td_Credit', row).text(this.creditSum);
                        //    $('.td_Grade', row).text(this.prGradePoint);
                        //}
                        //$("#tblMarksheet tbody").append(row);
                        //row = $("#tblMarksheet thead tr:last").clone();
                    });
                    $.each(data.responseValue.subjectMarks,function (i, val) {
                        if (val.isPractical == 1) {

                            //console.log(data.responseValue);
                            if (val.prStatus == 'A') {
                                var prObt = "A"
                            }
                            if (val.prStatus == 'D') {
                                var prObt = "D"
                            }
                            if (val.prStatus == '' || val.prStatus == 'P') {
                                var prObt = val.prObt
                            }
                            if (val.prPaperCode == "" || val.prPaperCode == null) {
                                var prPaperCode = 'N/A';
                            }
                            else {
                                var prPaperCode = val.prPaperCode;
                            }
                            $("#tblMarksheet").append('<tr class="marks"><td style="width:60%;text-align: left">' + val.subjectName + '</td><td style="width:5%">' + prPaperCode +'</td> <td style="width:5%;">' + val.prCreditPoint + '</td><td style="width:5%;">' + val.prMax + '</td><td style="width:5%">' + val.prIAMax + '</td><td style="width:5%;">' + (val.prMax + val.prIAMax) + '</td><td style="width:5%;">' + prObt + '</td><td style="width:5%;">' + val.prIAObt + '</td><td style="width:5%;">' + (val.prTotal) + '</td><td style="width:5%;">' + val.prGradePoint + '</td></tr>');
                            /*(val.prTotal + ' ' + val.prd)*/
                        }
                    });
                    /*width:34%;*/
                    $(".table-top").append('<tr class="custom_borderheading"><td style="padding: 3px; text-align:end;" >Total &nbsp;:</td><td style="text-align:center;">' + data.responseValue.studentGrace[0].credit + '</td><td style="text-align:center;">' + data.responseValue.studentGrace[0].externalTotal + '</td><td style="text-align:center;">' + data.responseValue.studentGrace[0].internalTotal + '</td><td style="text-align:center;">' + data.responseValue.studentGrace[0].totalMarks + '</td><td style="text-align:center;">' + data.responseValue.studentGrace[0].externalObt + '</td><td style="text-align:center;">' + data.responseValue.studentGrace[0].internalObt +'</td><td style="text-align:center;">' + data.responseValue.studentGrace[0].totalObt + '</td></tr>');

                    $('#result').html(data.responseValue.studentGrace[0].result);
                    $('#sgpa').html(data.responseValue.subjectMarks[0].sgpa);
                    $("#dtStudentMarksUpdate thead #head").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Year</td>');
                    $("#dtStudentMarksUpdate thead #heading").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Semester</td>');
                    $("#dtStudentMarksUpdate tbody #grandResult").append('<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center;width: 100rem;" class="">Marks Obtained</td>');
                    $('#dtStudentMarksUpdate tbody ').append('<td style="font-size: 12px;border:1px solid;text-align:center;font-weight: bold;width: 100rem;" class="">Result</td>');

                    $.each(data.responseValue.yearList, function (i, val) {
                        var lastword = this.semesterId;
                        var columnss = '<td colspan="2" style="font-size: 13px;border:1px solid;text-align:center" class="td' + lastword + '">' + this.yearName + '</td>';

                        $("#dtStudentMarksUpdate thead #head").append(columnss);
                    });

                    $.each(data.responseValue.finalMarks, function (i, val) {
                        // $(".prevExam").append('<tr><td>' + data.responseValue.finalMarks[0].semester + '</td></tr><tr><td>' + data.responseValue.finalMarks[0].totalObtain + '</td></tr>');

                        var lastword = this.semesterId;
                        var columns = '<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="td' + lastword + '">' + this.semester + '</td>';

                        $("#dtStudentMarksUpdate thead #heading").append(columns);

                        var totalMarks = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center">' + this.totalObtain + "/" + this.totalMarks + '</td>';
                        $('#dtStudentMarksUpdate tbody #grandResult').append(totalMarks);

                        var finalResult = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center;padding: 6px;">' + this.finalResult + '</td>';
                        $('#dtStudentMarksUpdate tbody ').append(finalResult);

                    });
                    $('#dtStudentMarksUpdate thead #head').append('<td rowspan="2" style="font-size: 14px;border:1px solid;text-align:center">Grand Total</td>');
                    $('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + "/" + data.responseValue.finalMarks[0].grandTotalMark + '</td>');
                    $('#dtStudentMarksUpdate tbody').append('<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td>');
                }
                else {
                    $('#mainContainer').hide();
                    $('#divShowMessgae').show();
                    if (data.responseValue.responseMessage[0].errorMessage == "Your result will be available soon.") {
                        document.getElementById('lblShowMessage').innerHTML
                            = data.responseValue.responseMessage[0].errorMessage
                    }
                    else {
                        document.getElementById('lblShowMessage').innerHTML
                            = "Your result is awaited due to " + data.responseValue.responseMessage[0].errorMessage
                    }
                    //document.getElementById('lblShowMessage').innerHTML
                    //    ="Your result is awaited due to "+ data.responseValue.responseMessage[0].errorMessage+". "
                }
            }
            else {
                $('#mainContainer').hide();
                $('#divShowMessgae').show();
                document.getElementById('lblShowMessage').innerHTML
                    = "Result is not declared by university!!";
            }
        },
        error: function (error) {
            alert(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
            $('#loader').hide();
        }
    });

}