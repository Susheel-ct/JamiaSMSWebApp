
var firstSem = ""; var secondSem = ""; var examType = ""; var totalObt2 = ""; var totalMarks2 = ""; var totalObt = ""; var totalMarks = ""; var grandresult = ""; var result = ""; var result2 = "";

var getStudentMarksDetails = function () {		

		var url_string = window.location.href; //window.location.href
		var url = new URL(url_string);
		var enr = url.searchParams.get("enr");
		var s = url.searchParams.get("s");
		var c = url.searchParams.get("c");
		var sem = url.searchParams.get("se");

		//alert(enr);
		//alert(s);
		//alert(c);
		//alert(sem);

	var obj={
		enrollmentNo:enr,
		semesterId:sem,
		sessionId: s,
		courseId: c
		}
		//console.log(obj);
	$.ajax({
	    url: baseURL + "MarksheetNursing/GetPBBscNursingMarksheet",
		data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
           //console.log(data);

            firstSem = data.responseValue.studentDetails[0].firstSemId;
            secondSem = data.responseValue.studentDetails[0].secondSemId;
            examType = data.responseValue.studentDetails[0].examType; totalObt
            totalMarks = data.responseValue.studentDetails[0].totalMarks;
            totalObt = data.responseValue.studentDetails[0].totalObt;           
            grandresult = data.responseValue.studentDetails[0].grandresult;
            result = data.responseValue.studentDetails[0].result;
            

		   $('#fatherName').text(data.responseValue.studentDetails[0].fatherName);
		   $('#enrollNo').text(data.responseValue.studentDetails[0].enrollmentNo);
		   $('#rollNo').text(data.responseValue.studentDetails[0].rollNumber);
		   $('#name').text(data.responseValue.studentDetails[0].name);
		   $('#td_maxmarks').html(data.responseValue.studentDetails[0].totalMarks);
		   $('#td_obtmarks').html(data.responseValue.studentDetails[0].totalObt);
		   $('#td_result').html(data.responseValue.studentDetails[0].result);
		   $('#td_words').html(data.responseValue.studentDetails[0].marksInWords);

		   $('#obt').html(data.responseValue.studentDetails[0].totalObt);
		   $('#total').html(data.responseValue.studentDetails[0].totalMarks);

			$('#course').html(data.responseValue.studentDetails[0].course);
			$('#college').html(data.responseValue.studentDetails[0].collegeName);
			$('#semester').html(data.responseValue.studentDetails[0].semester);
			$('#batch').html(data.responseValue.studentDetails[0].examMonthYear); 
			$('#resultDate').html(data.responseValue.studentDetails[0].resultDeclarationDate); 
			$('#noticeNo').html(data.responseValue.studentDetails[0].noticeNo);
			$('#lateral').html(data.responseValue.studentDetails[0].isLateralEntry);

			$.each(data.responseValue.marksDetails, function(i, val) {				

			console.log(data);	
            var tbody = $('#table').children('tbody');

            var table = tbody.length ? tbody : $('#table');

            thpapercode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
            prpapercode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;

            
            thIAObt =  val.thIAObt;
            thTotal =  val.thTotal;

            if (val.thStatus == 'A') {
                var thObt = "A"
            }
            if (val.thStatus == 'D') {
                var thObt = "D"
            }
            if (val.thStatus == '' || val.thStatus == 'P') {
                var thObt = val.thObt
            }

                if (val.thMax == "0") {
                    thMax = (val.thMax == "") ? 'NA' : val.thMax;
                    thObt = (val.thObt == "") ? 'NA' : val.thObt;
                    thIAMax = (val.thIAMax == "") ? 'NA' : val.thIAMax;
                    thIAObt = (val.thIAObt == "") ? 'NA' : val.thIAObt;
                    thTotal = (val.thTotal == "") ? 'NA' : val.thTotal;
                } else {
                    thMax = val.thMax;
                    thObt = val.thObt
                    thIAMax = val.thIAMax;
                    thIAObt = val.thIAObt;
                    thTotal = val.thTotal;

                }
            
            if (val.prMax == "0") {
                prMax = (val.prMax == "") ? 'NA' : val.prMax;
                prObt = (val.prObt == "") ? 'NA' : val.prObt;
                prIAMax = (val.prIAMax == "") ? 'NA' : val.prIAMax;
                prIAObt = (val.prIAObt == "") ? 'NA' : val.prIAObt;
                prTotal = (val.prTotal == "") ? 'NA' : val.prTotal;
            } else {
                prMax = val.prMax;
                prIAMax = val.prIAMax;
                prIAObt =  val.prIAObt;               
                prTotal =  val.prTotal;
                if (val.prStatus == 'A') {
                    var prObt = "A"
                }
                if (val.prStatus == 'D') {
                    var prObt = "D"
                }
                if (val.prStatus == '' || val.prStatus == 'P') {
                    var prObt = val.prObt
                }

            }

            
	
                $("#table").append('<tr class="marks"><td style="width:30%;border-left-color: black;border-right-color: black;text-align: left">' + val.subjectName + '</td><td style="width:6%">' + thMax + '</td><td style="width:6%">' + thObt + '</td><td style="width:6%">' + thIAMax + '</td><td style="width:6%`;">' + thIAObt + '</td><td style="width:6%;border-right-color: black">' + thTotal + '</td><td style="width:6%">' + prMax + '</td><td style="width:6%">' + prObt + '</td><td style="width:6%">' + prIAMax + '</td><td style="width:6%;">' + prIAObt + '</td><td style="width:6%;border-right-color: black">' + (prTotal + ' ' + val.prd) + '</td><td style="width:10%;border-right-color: black">' + val.grandTotal + '</td></tr>');
			});  

            if (data.responseValue.studentDetails[0].isFinalYear == "1") {

                $("#dtStudentMarksUpdate").show();
                $("#dtCurrentSem").hide();

            }
            if (data.responseValue.studentDetails[0].isFinalYear == "0") {

                $("#dtStudentMarksUpdate").hide();
                $("#dtCurrentSem").show();

            }
            $("#dtStudentMarksUpdate thead #heading").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Year</td>');
            $("#dtStudentMarksUpdate tbody #grandResult").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Total Marks</td>');
            $('#dtStudentMarksUpdate tbody ').append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Result</td>');
            $.each(data.responseValue.finalMarks, function (i, val) {

                var lastword = this.semesterId;
                var columns = '<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="td' + lastword + '">' + this.semester + '</td>';
                // alert(columns);
                $("#dtStudentMarksUpdate thead #heading").append(columns);

                var totalMarks = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center">' + this.totalObtain + "/" + this.totalMarks + '</td>';
                $('#dtStudentMarksUpdate tbody #grandResult').append(totalMarks);

                var finalResult = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center;padding: 6px;">' + this.finalResult + '</td>';
                $('#dtStudentMarksUpdate tbody').append(finalResult);

            });
            $('#dtStudentMarksUpdate thead #heading').append('<td rowspan="2" style="font-size: 14px;border:1px solid;text-align:center;width: 15%;">Grand Total</td>');
            $('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + "/" + data.responseValue.finalMarks[0].grandTotalMark + '</td>');
            $('#dtStudentMarksUpdate tbody').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td>');

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });    
}


var finalConfirm = function () {

    var allSem = []; var allMarks = []; var allObt = []; var allresult = [];
    allSem = [firstSem];
    allMarks = [totalMarks];
    allObt = [totalObt];
    allresult = [result];

    //console.log(allSem);

    $.each(allSem, function (i, val) {
        // alert(i);

        var url_string = window.location.href; //window.location.href
        var url = new URL(url_string);
        var enr = url.searchParams.get("enr");
        var s = url.searchParams.get("s");
        var c = url.searchParams.get("c");
        var sem = url.searchParams.get("se");
        var obj = {
            sessionId: s,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            courseId: c,
            semesterId: sem,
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