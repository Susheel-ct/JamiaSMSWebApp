// JavaScript source code
//var baseURL = "http://192.168.7.13:210/API/";

var firstSem = "";  var examType = ""; var totalObt2 = ""; var totalMarks2 = ""; var totalObt = ""; var totalMarks = ""; var grandresult = ""; var result = ""; var result2 = "";
var getStudentMarksDetails = function () {		

		var url_string = window.location.href; //window.location.href
		var url = new URL(url_string);
		var enr = url.searchParams.get("enr");
		var s = url.searchParams.get("s");
		var c = url.searchParams.get("c");
		var year = url.searchParams.get("yr");
		//alert(enr);
		//alert(s);
		//alert(c);
		//alert(sem);

	var obj={
		enrollmentNo:enr,
		yearId: year,
		sessionId: s,
		courseId: c
		}
		//console.log(obj);
	$.ajax({
	    url: baseURL + "MarksheetComputerApplication/GetBcaMarksheet",
		data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
             console.log(data);

            firstSem = data.responseValue.studentDetails[0].semesterId;
            //secondSem = data.responseValue.studentDetails[0].secondSemId;
            examType = data.responseValue.studentDetails[0].examType; totalObt
            totalMarks = data.responseValue.studentDetails[0].totalMarks;
            totalObt = data.responseValue.studentDetails[0].totalObt;
            totalMarks2 = data.responseValue.studentDetails[0].totalMarks2;
            totalObt2 = data.responseValue.studentDetails[0].totalObt2;
            grandresult = data.responseValue.studentDetails[0].grandresult;
            result = data.responseValue.studentDetails[0].result;
            result2 = data.responseValue.studentDetails[0].result2;

		   $('#fatherName').text(data.responseValue.studentDetails[0].fatherName);
		   $('#enrollNo').text(data.responseValue.studentDetails[0].enrollmentNo);
		   $('#rollNo').text(data.responseValue.studentDetails[0].rollNumber);
		   $('#name').text(data.responseValue.studentDetails[0].name);

		   $('#td_totalmarks').html(data.responseValue.studentDetails[0].totalMarks);
		   $('#td_obtmarks').html(data.responseValue.studentDetails[0].totalObt);
		   $('#td_totalmarks2').html(data.responseValue.studentDetails[0].totalMarks2);
		   $('#td_obtmarks2').html(data.responseValue.studentDetails[0].totalObt2);
		   $('#td_totalgrand').html(data.responseValue.studentDetails[0].grandTotal);
		   $('#td_grandobt').html(data.responseValue.studentDetails[0].grandObt);

		   $('#carryover1').html(data.responseValue.studentDetails[0].firstSemFailCount);
		   $('#carryover2').html(data.responseValue.studentDetails[0].secondSemFailCount);
		   $('#carrycode1').html(data.responseValue.studentDetails[0].fristSemFailCode);
		   $('#carrycode2').html(data.responseValue.studentDetails[0].secondSemFailCode);  
		   $('#gracemarks').html(data.responseValue.studentDetails[0].graceMarks);
		   $('#gracemarkscode').html(data.responseValue.studentDetails[0].graceSubjectCode);  

		   $('#firstsem').html(data.responseValue.studentDetails[0].firstSemester);
		   $('#secondsem').html(data.responseValue.studentDetails[0].secondSemester);

		   $('#result1').html(data.responseValue.studentDetails[0].result);
		   $('#result2').html(data.responseValue.studentDetails[0].result2);
		   $('#grandresult').html(data.responseValue.studentDetails[0].grandresult);

			$('#course').html(data.responseValue.studentDetails[0].course);
			$('#college').html(data.responseValue.studentDetails[0].collegeName);
			$('#semester').html(data.responseValue.studentDetails[0].semester);
			$('#batch').html(data.responseValue.studentDetails[0].examMonthYear); 
			$('#year').html(data.responseValue.studentDetails[0].yearName);
			$('#resultDate').html(data.responseValue.studentDetails[0].resultDeclarationDate); 
			$('#noticeNo').html(data.responseValue.studentDetails[0].noticeNo); 

			
			$(".tableTop").append('<tr class="custom_borderheading"><td style="width:30%;padding:2px;">Theory</td><td colspan="3" ></td><td colspan="3"></td></tr>');

			$.each(data.responseValue.marksDetails1, function (i, val) {

			//console.log(data.responseValue);	
var tbody = $('#table').children('tbody');

var table = tbody.length ? tbody : $('#table');

	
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
    $("#table").append('<tr class="marks"><td style="width:36%;text-align: left;border: none;border-left: 1px solid;">' + val.subjectName + ' ' + val.thPaperCode + '</td><td style="width:6%border: none;border-left: 1px solid;">' + val.thMax + '</td><td style="width:6%;border:none">' + val.thIAMax + '</td><td style="width:6%;border:none">' + (val.thIAMax + val.thMax) + '</td><td style="width:6%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:6%;">' + val.thIAObt + '</td><td style="width:6%;border-right-color: black;border-right: 1px solid;">' + (val.thTotal + ' ' + val.thd) + '</td></tr>');

}
			});

			
			$(".tableTop").append('<tr class="custom_border"><td style="width:34%;padding: 3px;">Practical</td><td colspan="3" ></td><td colspan="3"></td></tr>');


$.each(data.responseValue.marksDetails1, function (i, val) {

    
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
        $(".tableTop").append('<tr class="marks"><td style="width:34%;border: none;border-left: 1px solid;text-align: left">' + val.subjectName + ' ' + val.prPaperCode + '</td><td style="width:6%;border: none;border-left: 1px solid;">' + val.prMax + '</td><td style="width:6%">' + val.prIAMax + '</td><td style="width:6%;border-right-color: black">' + (val.prMax + val.prIAMax) + '</td><td style="width:6%;border: none;border-left: 1px solid;">' + prObt + '</td><td style="width:6%;">' + val.prIAObt + '</td><td style="width:6%;border-right-color: black;border-right: 1px solid">' + (val.prTotal + ' ' + val.prd) + '</td></tr>');

}
});

$(".tableTop").append('<tr class="custom_borderheading"><td style="width:34%;padding: 3px;">Total</td><td>' + data.responseValue.studentDetails[0].externalTotal + '</td><td>' + data.responseValue.studentDetails[0].internalTotal + '</td><td>' + (data.responseValue.studentDetails[0].internalTotal + data.responseValue.studentDetails[0].externalTotal) + '</td><td>' + data.responseValue.studentDetails[0].externalObt + '</td><td>' + data.responseValue.studentDetails[0].internalObt + '</td><td>' + (data.responseValue.studentDetails[0].externalObt + data.responseValue.studentDetails[0].internalObt) + '</td></tr>');

            ///////////////////////////////  Second SEM///////////////////////////////////////////////////////

$(".tableTop1").append('<tr class="custom_borderheading"><td style="width:34%;padding:2px;">Theory</td><td colspan="3" ></td><td colspan="3"></td></tr>');
$.each(data.responseValue.marksDetails2, function (i, val) {

    //console.log(data.responseValue);	
    var tbody = $('#table1').children('tbody');

    var table = tbody.length ? tbody : $('#table1');

   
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
        $("#table1").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: 1px solid;">' + val.subjectName + ' ' + val.thPaperCode + '</td><td style="width:6%border: none;border-left: 1px solid;">' + val.thMax + '</td><td style="width:6%;border:none">' + val.thIAMax + '</td><td style="width:6%;border:none">' + (val.thIAMax + val.thMax) + '</td><td style="width:6%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:6%;">' + val.thIAObt + '</td><td style="width:6%;border-right-color: black;border-right: 1px solid;">' + (val.thTotal + ' ' + val.thd) + '</td></tr>');

    }

});

$(".tableTop1").append('<tr class="custom_border"><td style="width:34%;padding: 3px;">Practical</td><td colspan="3" ></td><td colspan="3"></td></tr>');


$.each(data.responseValue.marksDetails2, function (i, val) {

   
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
        $(".tableTop1").append('<tr class="marks"><td style="width:34%;border: none;border-left: 1px solid;text-align: left">' + val.subjectName + ' ' + val.prPaperCode + '</td><td style="width:6%;border: none;border-left: 1px solid;">' + val.prMax + '</td><td style="width:6%">' + val.prIAMax + '</td><td style="width:6%;border-right-color: black">' + (val.prMax + val.prIAMax) + '</td><td style="width:6%;border: none;border-left: 1px solid;">' + prObt + '</td><td style="width:6%;">' + val.prIAObt + '</td><td style="width:6%;border-right-color: black;border-right: 1px solid">' + (val.prTotal + ' ' + val.prd) + '</td></tr>');

    }
});

$(".tableTop1").append('<tr class="custom_borderheading"><td style="width:34%;padding: 3px;">Total</td><td>' + data.responseValue.studentDetails[0].externalTotal2 + '</td><td>' + data.responseValue.studentDetails[0].internalTotal2 + '</td><td>' + (data.responseValue.studentDetails[0].internalTotal2 + data.responseValue.studentDetails[0].externalTotal2) + '</td><td>' + data.responseValue.studentDetails[0].externalObt2 + '</td><td>' + data.responseValue.studentDetails[0].internalObt2 + '</td><td>' + (data.responseValue.studentDetails[0].externalObt2 + data.responseValue.studentDetails[0].internalObt2) + '</td></tr>');



if (data.responseValue.studentDetails[0].isFinalYear=="1") {
    //alert();
    $("#dtStudentMarksUpdate").show(); 
    $("#dtCurrentSem").hide();

}
if (data.responseValue.studentDetails[0].isFinalYear=="0") {
    //alert();
    //$("#dtStudentMarksUpdate").hide(); 
    $("#dtCurrentSem").show();

}
            $("#dtStudentMarksUpdate thead #heading").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Semester</td>');
$("#dtStudentMarksUpdate tbody #grandResult").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Marks Obtained</td>');
$('#dtStudentMarksUpdate tbody ').append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Result</td>');
            $.each(data.responseValue.finalMarks, function (i, val) {
			   
			    var lastword = this.semesterId;
			    var columns = '<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="td' + lastword + '">' + this.semester + '</td>';
			    //alert(columns);
			    $("#dtStudentMarksUpdate thead #heading").append(columns);

			    var totalMarks = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center">' + this.totalObtain + "/" + this.totalMarks + '</td>';
                $('#dtStudentMarksUpdate tbody #grandResult').append(totalMarks);
                //alert(totalMarks);
			    var finalResult = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center;padding: 6px;">' + this.finalResult + '</td>';
			    $('#dtStudentMarksUpdate tbody').append(finalResult);

            });
            $('#dtStudentMarksUpdate thead #heading').append('<td style="font-size: 14px;border:1px solid;text-align:center;width: 17%;">Grand Total</td>');

            $('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + "/" + data.responseValue.finalMarks[0].grandTotalMark + '</td> <td rowspan="2" style="font-size: 12px;border:1px solid;text-align:center;vertical-align: middle">' + data.responseValue.finalMarks[0].grade + '</td>');

            $('#dtStudentMarksUpdate tbody').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td>');

            $('#dtStudentMarksUpdate thead #heading').append('<td style="font-size: 14px;border:1px solid;text-align:center;width: 17%;" >Division</td>');
			//$('#dtStudentMarksUpdate thead #heading').append('<td rowspan="2" style="font-size: 14px;border:1px solid;text-align:center;width: 15%;">Grand Total</td>');
			//$('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + "/" + data.responseValue.finalMarks[0].grandTotalMark + '</td>');
			//$('#dtStudentMarksUpdate tbody').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td>');
            

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
        
}

var finalConfirm = function () {

    var allMarks = []; var allObt = []; var allresult = [];
    allSem = [firstSem];
    allMarks = [totalMarks, totalMarks2];
    allObt = [totalObt, totalObt2];
    allresult = [result, result2];

    //console.log(firstSem);

    $.each(allSem, function (i, val) {
        // alert(i);


        var url_string = window.location.href; //window.location.href

        var url = new URL(url_string);
        var enr = url.searchParams.get("enr");
        var s = url.searchParams.get("s");
        var c = url.searchParams.get("c");

        var obj = {
            sessionId: s,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            courseId: c,
            semesterId: val,
            enrollmentNo: enr,
            examType: examType,
            totalMarks: allMarks[i],
            totalObtain: allObt[i],
            finalResult: allresult[i] || null
        }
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
                    window.location.reload();
                    //window.close();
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