// JavaScript source code


var firstSem = "";  var examType = ""; var totalObt2 = ""; var totalMarks2 = ""; var totalObt = ""; var totalMarks = ""; var grandresult = ""; var result = ""; var result2 = "";
var getStudentMarksDetails = function () {		

		var url_string = window.location.href; //window.location.href
		var url = new URL(url_string);
		var enr = url.searchParams.get("enr");
		var s = url.searchParams.get("s");
		var c = url.searchParams.get("c");
        var year = url.searchParams.get("yr");
        var examName = url.searchParams.get("examName");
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
        //url: baseURL + "MarksheetComputerApplication/GetBcaMarksheet",
        url: baseURL + "MarksheetComputerApplication/GetBcaSuppleMarksheet",
		data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            //  console.log(data);
            $('#noteForBackPaper').hide()
            if (c == "54" || 28>data.responseValue.studentDetails[0].batchId ) { $('#noteForBackPaper').show();}
            if (c != "54" || 29 < data.responseValue.studentDetails[0].batchId) {
                $('#examType').text(examName);
            }
		
             firstSem = data.responseValue.studentDetails[0].firstSemId;
             secondSem = data.responseValue.studentDetails[0].secondSemId;
            examType = data.responseValue.studentDetails[0].examType; 
            totalMarks = data.responseValue.studentDetails[0].totalMarks;
            totalObt = data.responseValue.studentDetails[0].totalObt;
            totalMarks2 = data.responseValue.studentDetails[0].totalMarks2;
            totalObt2 = data.responseValue.studentDetails[0].totalObt2;
            grandresult = data.responseValue.studentDetails[0].grandTotal;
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
		  

			$('#obt').html(data.responseValue.studentDetails[0].totalObt);
			$('#total').html(data.responseValue.studentDetails[0].totalMarks);

			$('.firstsem').html((data.responseValue.studentDetails[0].firstSemester).toUpperCase());
			$('.secondsem').html((data.responseValue.studentDetails[0].secondSemester).toUpperCase());

			$('#result1').html(data.responseValue.studentDetails[0].result);
			$('#result2').html(data.responseValue.studentDetails[0].result2);
			$('#grandresult').html(data.responseValue.studentDetails[0].grandresult);

            $('#course').html(data.responseValue.studentDetails[0].course);
            $('#examName').html(examName);
			$('#college').html(data.responseValue.studentDetails[0].collegeName);
			$('#semester').html(data.responseValue.studentDetails[0].semester);
			$('#batch').html(data.responseValue.studentDetails[0].examMonthYear);
			$('#year').html(data.responseValue.studentDetails[0].yearName);
			$('#resultDate').html(data.responseValue.studentDetails[0].resultDeclarationDate); 
			$('#noticeNo').html(data.responseValue.studentDetails[0].noticeNo);		


			var lateral = (data.responseValue.studentDetails[0].isLateralEntry == true) ? "(Lateral Entry)" : "";

			$('#lateral').html(lateral);

			
			if (data.responseValue.studentDetails[0].isFinalYear == "1") {

			    $('#division').html(data.responseValue.finalMarks[0].grade);
			    $(".grade").show();		   

			}
			if (data.responseValue.studentDetails[0].isFinalYear == "0") {
			    $(".grade").hide();
			}

			$(".tableTop").append('<tr class="custom_borderheading"><td style="width:30%;padding:2px;">Theory</td><td colspan="3" ></td><td colspan="3"></td></tr>');

			$.each(data.responseValue.marksDetails1, function (i, val) {

			//console.log(data.responseValue);	
var tbody = $('#table').children('tbody');

var table = tbody.length ? tbody : $('#table');

	
if (val.isTheory > 0) {

    if (val.thStatus == 'A') {
        var thObt = "A"
    }
    if (val.thStatus == 'D') {
        var thObt = "D"
    }
    //if (val.thStatus == 'P' || val.thStatus == '') {
    //    var thObt = val.thObt
    //}
    if (val.thMax != 0) {
        var thMax = val.thMax;
        if (val.thStatus == 'A') {
            var thObt = "A"
        }
        if (val.thStatus == 'P' || val.thStatus == '') {
            var thObt = val.thObt
        }
    }
    else {
        var thObt = "NA"
        var thMax = "NA"
    }
    if (val.thIAStatus == 'A') {
        var thIAObt = "A"
    }
    if (val.thIAStatus == 'D') {
        var thIAObt = "D"
    }
    if (val.thIAStatus == 'P' || val.thIAStatus == '') {
        
        var thIAObt = val.thIAObt
    }
    var isBackPaper = '';
    if (c == "54" || 28 > data.responseValue.studentDetails[0].batchId) {
        if (val.isBackpaper == "1") {
             isBackPaper = "*";
        }
    }

    $("#table").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: 1px solid;padding-left: 5px;">' + val.subjectName + '' + val.thPaperCode + '' + isBackPaper+' </td><td style="width:6%;border: none;border-left: 1px solid;">' + thMax + '</td><td style="width:6%;border:none">' + val.thIAMax + '</td><td style="width:6%;border:none">' + (val.thIAMax + val.thMax) + '</td><td style="width:6%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:6%;">' + thIAObt + '</td><td style="width:6%;border-right-color: black;border-right: 1px solid;">' + val.thTotal + '</td></tr>');

}
			});
			
			

var flag = false;

$.each(data.responseValue.marksDetails1, function (i, val) {

    
    if (val.isPractical > 0) {

        //console.log(data.responseValue);
        if (val.prIAMax != "0") {
            var prIAMax = val.prIAMax;
            if (val.prStatus == 'A') {
                var prObt = "A"
            }
            if (val.prIAStatus == 'P' || val.prIAStatus == '') {
                var prIAObt = val.prIAObt
            }
        } else {
            var prIAMax = "NA";
            var prIAObt = "NA";
        }
        if (val.prStatus == 'D') {
            var prObt = "D"
        }
        //if (val.prStatus == 'P' || val.prStatus == '') {
        //    var prObt = val.prObt
        //}
        if (val.prMax != 0) {
            var prMax = val.prMax;
            if (val.thStatus == 'A') {
                var prObt = "A"
            }
            if (val.prStatus == 'P' || val.prStatus == '') {
                var prObt = val.prObt
                var prMax = val.prMax
            }
        }
        else {
            var prObt = "NA"
            var prMax = "NA"
        }
        if (val.prIAStatus == 'A') {
            var prIAObt = "A"
        }
        if (val.prIAStatus == 'D') {
            var prIAObt = "D"
        }
        var isPrBackPaper=''
        if (c == "54" || 28 > data.responseValue.studentDetails[0].batchId) {
            if (val.isPrBackPaper == "1") {
                 isPrBackPaper = "*";
            }
        }
        
        if (flag == false) {

            flag = true;
            //alert();
            $(".tableTop").append('<tr class="custom_border"><td style="width:34%;padding: 3px;Font-size:12px;">Practical</td><td colspan="3" ></td><td colspan="3"></td></tr>');
        }

        $(".tableTop").append('<tr class="marks"><td style="width:34%;border: none;border-left: 1px solid;text-align: left;padding-left: 5px;">' + val.subjectName + '' + val.prPaperCode + '' +isPrBackPaper+'</td><td style="width:6%;border: none;border-left: 1px solid;">' + prMax + '</td><td style="width:6%">' + prIAMax + '</td><td style="width:6%;border-right-color: black">' + (val.prMax + val.prIAMax) + '</td><td style="width:6%;border: none;border-left: 1px solid;">' + prObt + '</td><td style="width:6%;">' + prIAObt + '</td><td style="width:6%;border-right-color: black;border-right: 1px solid">' + val.prTotal + '</td></tr>');

}
});

$(".tableTop").append('<tr class="custom_borderheading" style="height:25px;"><td style="width:34%;padding: 3px;">Total</td><td>' + data.responseValue.studentDetails[0].externalTotal + '</td><td>' + data.responseValue.studentDetails[0].internalTotal + '</td><td>' + (data.responseValue.studentDetails[0].internalTotal + data.responseValue.studentDetails[0].externalTotal) + '</td><td>' + data.responseValue.studentDetails[0].externalObt + '</td><td>' + data.responseValue.studentDetails[0].internalObt + '</td><td>' + (data.responseValue.studentDetails[0].externalObt + data.responseValue.studentDetails[0].internalObt) + '</td></tr>');

            ///////////////////////////////  Second SEM ///////////////////////////////////////////////////////

$(".tableTop1").append('<tr class="custom_borderheading"><td style="width:34%;padding:2px;">Theory</td><td colspan="3" ></td><td colspan="3"></td></tr>');
$.each(data.responseValue.marksDetails2, function (i, val) {

    //console.log(data.responseValue);	
    var tbody = $('#table1').children('tbody');

    var table = tbody.length ? tbody : $('#table1');

   
    if (val.isTheory > 0) {

        if (val.thStatus == 'A') {
            var thObt = "A"
        }
        if (val.thStatus == 'D') {
            var thObt = "D"
        }
        //if (val.thStatus == 'P' || val.thStatus == '') {
        //    var thObt = val.thObt
        //}
        if (val.thMax != 0) {
            var thMax = val.thMax;
            if (val.thStatus == 'A') {
                var thObt = "A"
            }
            if (val.thStatus == 'P' || val.thStatus == '') {
                var thObt = val.thObt
            }
        }
        else {
            var thObt = "NA"
            var thMax = "NA"
        }
        if (val.thIAStatus == 'A') {
            var thIAObt = "A"
        }
        if (val.thIAStatus == 'D') {
            var thIAObt = "D"
        }
        if (val.thIAStatus == 'P' || val.thIAStatus == '') {
            var thIAObt = val.thIAObt
        }
        var isBackPaper = '';
        if (c == "54" || 28 > data.responseValue.studentDetails[0].batchId) {
            if (val.isBackpaper == "1") {
                 isBackPaper = "*";
            }
        }

        $("#table1").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: none;padding-left: 2%;">' + val.subjectName + '' + val.thPaperCode + '' +isBackPaper+'</td><td style="width:6%;border: none;border-left: 1px solid;">' + thMax + '</td><td style="width:6%;border:none">' + val.thIAMax + '</td><td style="width:6%;border:none">' + (val.thIAMax + val.thMax) + '</td><td style="width:6%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:6%;">' + thIAObt + '</td><td style="width:6%;border-right-color: black;border-right: 1px solid;">' + val.thTotal + '</td></tr>');

    }

});


var flag = false;
$.each(data.responseValue.marksDetails2, function (i, val) {
   
    if (val.isPractical > 0) {

        //console.log(data.responseValue);
        if (val.prStatus == 'A') {
            var prObt = "A"
        }
        if (val.prStatus == 'D') {
            var prObt = "D"
        }
        //if (val.prStatus == 'P' || val.prStatus == '') {
        //    var prObt = val.prObt
        //}
        if (val.prMax != 0) {
            var prMax = val.prMax;
            if (val.thStatus == 'A') {
                var prObt = "A"
            }
            if (val.prStatus == 'P' || val.prStatus == '') {
                var prObt = val.prObt
                var prMax = val.prMax
            }
        }
        else {
            var prObt = "NA"
            var prMax = "NA"
        }
        if (val.prIAStatus == 'A') {
            var prIAObt = "A"
        }
        if (val.prIAStatus == 'D') {
            var prIAObt = "D"
        }
        if (val.prIAStatus == 'P' || val.prIAStatus == '') {
            var prIAObt = val.prIAObt
        }
        var isPrBackPaper=''
        if (c == "54" || 28 > data.responseValue.studentDetails[0].batchId) {
            if (val.isPrBackPaper == "1") {
                 isPrBackPaper = "*";
            }
        }
        if (flag == false) {

            flag = true;
            //alert();
            $(".tableTop1").append('<tr class="custom_border"><td style="width:34%;padding: 3px; Font-size:12px;">Practical</td><td colspan="3" ></td><td colspan="3"></td></tr>');
        }

        $(".tableTop1").append('<tr class="marks"><td style="width:30%;border: none;border-left: none;text-align: left;padding-left: 2%;">' + val.subjectName + '' + val.prPaperCode + '' +isPrBackPaper+'</td><td style="width:6%;border: none;border-left: 1px solid;">' + prMax + '</td><td style="width:6%">' + val.prIAMax + '</td><td style="width:6%;border-right-color: black">' + (val.prMax + val.prIAMax) + '</td><td style="width:6%;border: none;border-left: 1px solid;">' + prObt + '</td><td style="width:6%;">' + prIAObt + '</td><td style="width:6%;border-right-color: black;border-right: 1px solid">' + val.prTotal + '</td></tr>');

    }
});

$(".tableTop1").append('<tr class="custom_borderheading" style="height:25px;"><td style="width:30%;padding: 3px;">Total</td><td>' + data.responseValue.studentDetails[0].externalTotal2 + '</td><td>' + data.responseValue.studentDetails[0].internalTotal2 + '</td><td>' + (data.responseValue.studentDetails[0].internalTotal2 + data.responseValue.studentDetails[0].externalTotal2) + '</td><td>' + data.responseValue.studentDetails[0].externalObt2 + '</td><td>' + data.responseValue.studentDetails[0].internalObt2 + '</td><td>' + (data.responseValue.studentDetails[0].externalObt2 + data.responseValue.studentDetails[0].internalObt2) + '</td></tr>');


$("#dtStudentMarksUpdate thead #heading").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Semester</td>');
$("#dtStudentMarksUpdate tbody #grandResult").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Marks Obtained</td>');
$('#dtStudentMarksUpdate tbody ').append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Result</td>');
$.each(data.responseValue.finalMarks, function (i, val) {
    // $(".prevExam").append('<tr><td>' + data.responseValue.finalMarks[0].semester + '</td></tr><tr><td>' + data.responseValue.finalMarks[0].totalObtain + '</td></tr>');

    var lastword = this.semesterId;
    let sem = this.semester;
    const mySem = sem.split(" ");
    let semester = mySem[0];
    var columns = '<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="td' + lastword + '">' + semester + '</td>';

    $("#dtStudentMarksUpdate thead #heading").append(columns);

    var totalMarks = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center">' + this.totalObtain + "/" + this.totalMarks + '</td>';
    $('#dtStudentMarksUpdate tbody #grandResult').append(totalMarks);

    var finalResult = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center;padding: 6px;">' + this.finalResult + '</td>';
    $('#dtStudentMarksUpdate tbody ').append(finalResult);

});


            if (c == "61" && year == "3") {

                $('#dtStudentMarksUpdate thead #heading').append('<td style="font-size: 14px;border:1px solid;text-align:center;width: 17%;">Grand Total</td>');

                $('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + "/" + data.responseValue.finalMarks[0].grandTotalMark + '</td> <td rowspan="2" style="font-size: 12px;border:1px solid;text-align:center;vertical-align: middle">' + data.responseValue.finalMarks[0].grade + '</td>');

                $('#dtStudentMarksUpdate tbody').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td>');

                $('#dtStudentMarksUpdate thead #heading').append('<td style="font-size: 14px;border:1px solid;text-align:center;width: 17%;" >Division</td>');
            }
            else {
                if (data.responseValue.studentDetails[0].isFinalYear == "1") {
                    /*alert(data.responseValue.finalMarks[0].grade);*/
                    $('#dtStudentMarksUpdate thead #heading').append('<td style="font-size: 14px;border:1px solid;text-align:center;width: 17%;">Grand Total</td>');

                    $('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + "/" + data.responseValue.finalMarks[0].grandTotalMark + '</td> <td rowspan="2" style="font-size: 12px;border:1px solid;text-align:center;vertical-align: middle">' + data.responseValue.finalMarks[0].grade + '</td>');

                    $('#dtStudentMarksUpdate tbody').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td>');

                    $('#dtStudentMarksUpdate thead #heading').append('<td style="font-size: 14px;border:1px solid;text-align:center;width: 17%;" >Division</td>');

                }

                else {
                    $('#dtStudentMarksUpdate thead #heading').append('<td style="font-size: 14px;border:1px solid;text-align:center;width: 17%;">Grand Total</td>');

                    $('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + "/" + data.responseValue.finalMarks[0].grandTotalMark + '</td>');

                    $('#dtStudentMarksUpdate tbody').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td>');


                }
            }
//$('#dtStudentMarksUpdate thead #heading').append('<td style="font-size: 14px;border:1px solid;text-align:center;width: 17%;">Grand Total</td>');
//$('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + "/" + data.responseValue.finalMarks[0].grandTotalMark + '</td>');
//$('#dtStudentMarksUpdate tbody').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td>');



//if (data.responseValue.studentDetails[0].isFinalYear=="1") {
   
//    $("#dtStudentMarksUpdate").show(); 
//    $("#dtCurrentSem").hide();

//}
//if (data.responseValue.studentDetails[0].isFinalYear=="0") {
    
//    //$("#dtStudentMarksUpdate").hide(); 
//    $("#dtCurrentSem").show();

//}

            //$.each(data.responseValue.finalMarks, function (i, val) {
			   
			//    var lastword = this.semesterId;
			//    var columns = '<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="td' + lastword + '">' + this.semester + '</td>';
			//   // alert(columns);
			//    $("#dtStudentMarksUpdate thead #heading").append(columns);

			//    var totalMarks = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center">' + this.totalObtain + "/" + this.totalMarks + '</td>';
			//   $('#dtStudentMarksUpdate tbody #grandResult').append(totalMarks);

			//    var finalResult = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center;padding: 6px;">' + this.finalResult + '</td>';
			//    $('#dtStudentMarksUpdate tbody').append(finalResult);

			//});
			//$('#dtStudentMarksUpdate thead #heading').append('<td rowspan="2" style="font-size: 14px;border:1px solid;text-align:center;width: 15%;">Grand Total</td>');
			//$('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + "/" + data.responseValue.finalMarks[0].grandTotalMark + '</td>');
			//$('#dtStudentMarksUpdate tbody').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td>');
            
       // Get the table element by its id
            const myTable = document.getElementById('table');
            const table1 = document.getElementById('table1');

            // Get the height of the table
            const tableHeight = myTable.offsetHeight;
            const tableHeight1 = table1.offsetHeight;
            console.log('The height of table is: ' + tableHeight + ' pixels');

            console.log('The height of table1 is: ' + tableHeight1 + ' pixels');
            setEqualHeight();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
        
}
function setEqualHeight() {
    const div1 = document.getElementById('table');;
    const div2 = document.getElementById('table1');

    const maxHeight = Math.max(div1.offsetHeight, div2.offsetHeight);
    //alert(maxHeight)
    if (maxHeight > 290) {
        div1.style.height = maxHeight + 'px';
        div2.style.height = maxHeight + 'px';
        div1.style.maxHeight = maxHeight + 'px';
        div2.style.maxHeight = maxHeight + 'px';
    }
    
}

var finalConfirm = function () {

    var allMarks = []; var allObt = []; var allresult = [];
    allSem = [firstSem, secondSem];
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
            finalResult1: allresult[i] || null
        }
        console.log(obj);
        //die();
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