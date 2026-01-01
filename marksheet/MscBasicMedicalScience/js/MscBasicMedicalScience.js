// JavaScript source code

var firstSem = "";
var secondSem = "";
var totalObt2 = "";
var totalMarks2 = "";
var totalObt = "";
var totalMarks = "";
var studentId = "";
var examType = "";
var courseId = "";
var sessionId = "";
var result = "";
var result1 = "";
var result2 = "";

var getStudentMarksDetails = function () {
    var url_string = window.location.href; //window.location.href
    var url = new URL(url_string);
    var enr = url.searchParams.get("enr");
    var s = url.searchParams.get("s");
    var c = url.searchParams.get("c");
          var se = url.searchParams.get("se");
    var batch = url.searchParams.get("batch");
    var yr = url.searchParams.get("yr");
    //var enr = 2021070201004;
    ////var se = 155;
    //var s = 28;
    //var c = 64;
    //var batch = 28;
    //var yr = 1;
    var obj = {
        enrollmentNo: enr,
        //semesterId: se,
        sessionId: s,
        courseId: c,
        batchId: batch,
        yearId:yr
    }
    console.log(obj);
    $.ajax({
        url: baseURL + "MscBasicScienceMarksheet/GetMscBasicMedicalScience",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            console.log(data);
            studentId   = data.responseValue.studentDetails[0].id;
            firstSem    = data.responseValue.studentDetails[0].firstSemId;
            secondSem   = data.responseValue.studentDetails[0].secondSemId;
            totalMarks  = data.responseValue.studentDetails[0].totalMarks;
            totalObt    = data.responseValue.studentDetails[0].totalObt;
            totalMarks2 = data.responseValue.studentDetails[0].totalMarks2;
            totalObt2   = data.responseValue.studentDetails[0].totalObt2;
            grandresult = data.responseValue.studentDetails[0].grandresult;
            examType    = data.responseValue.studentDetails[0].examType;
            yearId      = data.responseValue.studentDetails[0].yearId;
            courseId    = data.responseValue.studentDetails[0].courseId;
            sessionId   = data.responseValue.studentDetails[0].sessionId;
            result = data.responseValue.studentDetails[0].result;

            result1 = data.responseValue.studentDetails[0].result1;
            result2 = data.responseValue.studentDetails[0].result2;
            $('#fatherName').text(data.responseValue.studentDetails[0].fatherName);
            $('#enrollNo').text(data.responseValue.studentDetails[0].enrollmentNo);
            $('#rollNo').text(data.responseValue.studentDetails[0].rollNumber);
            $('#name').text(data.responseValue.studentDetails[0].name);
            $('#college').html(data.responseValue.studentDetails[0].collegeName);
            $('#batch').html(data.responseValue.studentDetails[0].batch);
           
            $('#course').html(data.responseValue.studentDetails[0].course);
            $('#resultDate').html(data.responseValue.studentDetails[0].resultDeclarationDate);
            $('#semester').html(data.responseValue.studentDetails[0].semester);           
            $('#year').html(data.responseValue.studentDetails[0].examMonthYear);
            $(".cols").append('<td style="font-size: 13px;width: 20%;padding:2px;" rowspan="2">Name of Subjects <br/><span id="first_sem"></span></td>');
            $(".cols1").append('<td style="font-size: 13px;width: 20%;padding:2px;" rowspan="2">Name of Subjects <br/> <span id="second_sem"></span></td>');
            $('#first_sem').html(data.responseValue.studentDetails[0].firstSemester);
            $('#second_sem').html(data.responseValue.studentDetails[0].secondSemester);
            //First Semester Subject Nmae Bind Here //
            $.each(data.responseValue.subjectList1, function (i, val) {

                $(".cols").append('<td style="font-size: 13px; width:20%" colspan="3">' + val.subjectName + '</td>');
               
            });               
            //First Semester Table Bind Here //
            $.each(data.responseValue.markDetails1, function (i, val) {
                    var tbody = $('#table').children('tbody');
                    if (val.maxMark1 == 0) { var maxMark1 = "NA"; var obtMark1 = "NA" } else { var maxMark1 = val.maxMark1; var obtMark1 = val.obtMark1 }
                    if (val.maxMark2 == 0) { var maxMark2 = "NA"; var obtMark2 = "NA" } else { var maxMark2 = val.maxMark2; var obtMark2 = val.obtMark2 }
                    if (val.maxMark3 == 0) { var maxMark3 = "NA"; var obtMark3 = "NA" } else { var maxMark3 = val.maxMark3; var obtMark3 = val.obtMark3 }
                    if (val.maxMark4 == 0) { var maxMark4 = "NA"; var obtMark4 = "NA" } else { var maxMark4 = val.maxMark4; var obtMark4 = val.obtMark4 }
                    if (val.minMark1 == 0) { var minMark1 = '-' } else { var minMark1 = val.minMark1}
                    if (val.minMark2 == 0) { var minMark2 = '-' } else { var minMark2 = val.minMark2 }
                    if (val.minMark3 == 0) { var minMark3 = '-' } else { var minMark3 = val.minMark3 }
                    if (val.minMark4 == 0) { var minMark4 = '-' } else { var minMark4 = val.minMark4 }
                   var table = tbody.length ? tbody : $('#table');
                $("#table").append('<tr class="marks" ><td style="text-align: left;">' + val.paperType + '</td><td style="border-right:none;" >' + maxMark1 + '</td><td>' + minMark1 + '</td><td>' + obtMark1 + '</td><td>' + maxMark2 + '</td><td>' + minMark2 + '</td><td style="border-right:1px solid black;">' + obtMark2 + '</td><td>' + maxMark3 + '</td><td>' + minMark3 + '</td><td>' + obtMark3 + '</td><td>' + maxMark4 + '</td><td>' + minMark4 + '</td><td>' + obtMark4 + '</td></tr>');
            });
            $(".table1").append('<tr class="resultStatus"><td style="text-align: left">Remark</td></tr>');
            $.each(data.responseValue.subjectList1, function (i, val) {
                $(".resultStatus").append('<td colspan="3">' + val.result + '</td>')
            })
            $('.table1').append('<tr><td colspan="1">Result : ' + data.responseValue.studentDetails[0].result1 + '</td><td colspan="9" style="width:75%">TOTAL: ' + data.responseValue.studentDetails[0].marksInWords + '</td><td colspan="3" style="width:25%">' + data.responseValue.studentDetails[0].totalObt + '/' + data.responseValue.studentDetails[0].totalMarks + '</td></tr>')
/*            <td style="text-align: left">Remark</td><td colspan="3">' + data.responseValue.studentDetails[0].subResult1 + '</td><td colspan="3">' + data.responseValue.studentDetails[0].subResult2 + '</td><td colspan="3">' + data.responseValue.studentDetails[0].subResult3 + '</td><td colspan="3">' + data.responseValue.studentDetails[0].subResult4 + '</td></tr > <tr><td colspan="1">Result : ' + data.responseValue.studentDetails[0].result + '</td><td colspan="9">TOTAL: ' + data.responseValue.studentDetails[0].marksInWords + '</td><td colspan="3">' + data.responseValue.studentDetails[0].totalObt + '/' + data.responseValue.studentDetails[0].totalMarks + '</td>*/
            // Second Semester Subject Nmae Bind Here //
            $.each(data.responseValue.subjectList2, function (i, val) {

                $(".cols1").append('<td style="font-size: 13px; width:20%" colspan="3" >' + val.subjectName + '</td>');

            });
             //Second Semester Table Bind Here //
            $.each(data.responseValue.markDetails2, function (i, val) {

                var tbody = $('#table1').children('tbody');
                if (val.maxMark1 == 0) { var maxMark1 = "NA"; var obtMark1 = "NA" } else { var maxMark1 = val.maxMark1; var obtMark1 = val.obtMark1 }
                if (val.maxMark2 == 0) { var maxMark2 = "NA"; var obtMark2 = "NA" } else { var maxMark2 = val.maxMark2; var obtMark2 = val.obtMark2 }
                if (val.maxMark3 == 0) { var maxMark3 = "NA"; var obtMark3 = "NA" } else { var maxMark3 = val.maxMark3; var obtMark3 = val.obtMark3 }
                if (val.maxMark4 == 0) { var maxMark4 = "NA"; var obtMark4 = "NA" } else { var maxMark4 = val.maxMark4; var obtMark4 = val.obtMark4 }
                if (val.minMark1 == 0) { var minMark1 = '-' } else { var minMark1 = val.minMark1 }
                if (val.minMark2 == 0) { var minMark2 = '-' } else { var minMark2 = val.minMark2 }
                if (val.minMark3 == 0) { var minMark3 = '-' } else { var minMark3 = val.minMark3 }
                if (val.minMark4 == 0) { var minMark4 = '-' } else { var minMark4 = val.minMark4 }
                var table = tbody.length ? tbody : $('#table1');
                $("#table1").append('<tr class="marks"><td style="text-align: left">' + val.paperType + '</td><td>' + maxMark1 + '</td><td>' + minMark1 + '</td><td>' + obtMark1 + '</td><td>' + maxMark2 + '</td><td>' + minMark2 + '</td><td>' + obtMark2 + '</td><td>' + maxMark3 + '</td><td>' + minMark3 + '</td><td>' + obtMark3 + '</td><td>' + maxMark4 + '</td><td>' + minMark4 + '</td><td>' + obtMark4 + '</td></tr>');
            });

            $(".table2").append('<tr class="resultStatus2"><td style="text-align: left">Remark</td></tr>');
            $.each(data.responseValue.subjectList2, function (i, val) {
                $(".resultStatus2").append('<td colspan="3">' + val.result + '</td>')
            })
            $('.table2').append('<tr><td colspan="1">Result : ' + data.responseValue.studentDetails[0].result2 + '</td><td colspan="9">TOTAL:  ' + data.responseValue.studentDetails[0].marksInWords2 + ' </td><td colspan="3">' + data.responseValue.studentDetails[0].totalObt2 + '/' + data.responseValue.studentDetails[0].totalMarks2 + ' </td></tr>')
          /*  $(".table2").append('<tr class="marks"><td style="text-align: left">Remark</td><td colspan="3">' + data.responseValue.studentDetails[0].subResult1 + '</td><td colspan="3">' + data.responseValue.studentDetails[0].subResult2 + '</td><td colspan="3">' + data.responseValue.studentDetails[0].subResult3 + '</td><td colspan="3">' + data.responseValue.studentDetails[0].subResult4 + '</td></tr><tr><td colspan="1">Result : ' + data.responseValue.studentDetails[0].result + '</td><td colspan="9">TOTAL:  ' + data.responseValue.studentDetails[0].marksInWords2 + ' </td><td colspan="3">' + data.responseValue.studentDetails[0].totalObt2 + '/' + data.responseValue.studentDetails[0].totalMarks2 + ' </td></tr>');*/
            //For Grand Total//
            $("#dtStudentMarksUpdate thead #head").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class=""> Semester </td>');
            $("#dtStudentMarksUpdate thead #heading").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Marks Obt.</td>');
            $("#dtStudentMarksUpdate thead #totalMarks").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Maximum Marks</td>');
            $("#dtStudentMarksUpdate tbody #grandResult").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Result</td>');
          
            $.each(data.responseValue.finalMarks, function (i, val) {
                var lastword = this.semesterId;
                let sem = this.semester;
                const mySem = sem.split(" ");
                let semester = mySem[0];
                var columns = '<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="td' + lastword + '">' + semester + '</td>';
                 $("#dtStudentMarksUpdate thead #head").append(columns);
                var totalobt = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center">' + this.totalObtain + '</td>';
                $('#dtStudentMarksUpdate thead #heading').append(totalobt);
                var totalMarks = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center">' + this.totalMarks + '</td>';
                $('#dtStudentMarksUpdate thead #totalMarks').append(totalMarks);
                var finalResult = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center;padding: 6px;">' + this.finalResult + '</td>';
                $('#dtStudentMarksUpdate tbody #grandResult ').append(finalResult);
           });
            $("#dtStudentMarksUpdate thead #head").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class=""> Grand Total</td>');
            $('#dtStudentMarksUpdate thead #heading').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + '</td>');
            $('#dtStudentMarksUpdate thead #totalMarks').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalMark + '</td>');

            $('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td>');

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//For Confirm Button
var finalConfirm = function () {

    var allSem = []; var allObtainedMarks = []; var allTotalMarks = []; var allresult = [];
    allSem = [firstSem, secondSem];
    allObtainedMarks = [totalObt, totalObt2];
    allTotalMarks = [totalMarks, totalMarks2];
    allresult = [result1, result2]
    alert(allresult)
    $.each(allSem, function (i, val) {
       var url_string = window.location.href; //window.location.href
       var url = new URL(url_string);
       var enr = url.searchParams.get("enr");
       var s = url.searchParams.get("s");
       var c = url.searchParams.get("c");
       var obj = {
           sessionId: sessionId,
           userId: JSON.parse(localStorage.getItem('userDetails')).userId,
           courseId: courseId,
           semesterId: val,
           enrollmentNo: enr,
           examType: 1,
           finalResult1: allresult[i],
           totalObtain: allObtainedMarks[i],
           totalMarks: allTotalMarks[i],
        }
        alert(JSON.stringify(obj))
        console.log(JSON.stringify(obj))
        return;
       $.ajax({
           url: baseURL + "StudentFinalResult/InsertMSCStudentFinalResult",
           method: "POST",
           headers: {
               accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken,
           },
           data: JSON.stringify(obj),
           contentType: "application/json; charset=utf-8",

           success: function (response) {
               if (response.status == 1) {
                   alert('Save Successfully !!');
                   window.location.reload();
                  
               }
               else {
                   alert(response.message);
               }
               clearAllControls();
               clearControls();
           }, complete: function () {
           }, error: function (error) {
               alert(error.responseJSON);
           }, failure: function (data) {
               console.log(data);
           }
       });

   });
          

        
}