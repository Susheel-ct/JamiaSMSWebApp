// JavaScript source code
//var baseURL = "http://192.168.7.13:210/API/";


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
        url: baseURL + "StudentMarksheet/GetStudentMarksDetails",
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
            const inputString = data.responseValue.studentDetails[0].distinction;
            const elements = inputString.split(',');
            const distinction = [];

            for (let i = 0; i < elements.length; i += 3) {
                const group = elements.slice(i, i + 3).join(',');
                distinction.push(group);
            }
            console.log(distinction);
            const outputString = distinction.join('<br>');
            console.log(outputString);

            if (data.responseValue.studentDetails[0].yearId == 2) {
                $('#finalMarks').show();
            }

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

			$.each(data.responseValue.marksDetails, function(i, val) {				

			//console.log(data.responseValue);	
            var tbody = $('#table').children('tbody');

            var table = tbody.length ? tbody : $('#table');

            thpapercode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
            prpapercode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;

            thObt = (val.isDetained != "") ? 'D' : val.thObt;
            thIAObt = (val.isDetained != "") ? 'D' : val.thIAObt;
            thTotal = (val.isDetained != "") ? 'D' : val.thTotal;

            if (val.prMax == "0") {
                prMax = (val.prMax == "") ? 'NA' : val.prMax;
                prObt = (val.prObt == "") ? 'NA' : val.prObt;
                prIAMax = (val.prIAMax == "") ? 'NA' : val.prIAMax;
                prIAObt = (val.prIAObt == "") ? 'NA' : val.prIAObt;
                prTotal = (val.prTotal == "") ? 'NA' : val.prTotal;
            } else {
                prMax = val.prMax;
                if (val.prStatus == "A") {
                    prObt = "A";
                }
                else {
                    prObt = val.prObt;
                }
               
                //prObt = (val.isDetained != "") ? 'D' : val.prObt;
                prIAMax = val.prIAMax;
                prIAObt = val.prIAObt;
                //prIAObt = (val.isDetained != "") ? 'D' : val.prIAObt;
                
                prTotal = val.prTotal;
                //prTotal = (val.isDetained != "") ? 'D' : val.prTotal;
            }
	
                $("#table").append('<tr class="marks"><td style="width:30%;border-left-color: black;border-right-color: black;text-align: left">' + val.subjectName + '</td><td style="width:6%">' + thpapercode + '</td><td style="width:6%">' + val.thMax + '</td><td style="width:6%">' + thObt + '</td><td style="width:6%">' + val.thIAMax + '</td><td style="width:6%`;">' + thIAObt + '</td><td style="width:6%;border-right-color: black;text-align: left;padding-left:20px;">' + thTotal + ' ' + this.thd + '</td><td style="width:6%">' + prpapercode + '</td><td style="width:6%">' + prMax + '</td><td style="width:6%">' + prObt + '</td><td style="width:6%">' + prIAMax + '</td><td style="width:6%;">' + prIAObt + '</td><td style="width:6%;border-right-color: black;text-align: left;padding-left:20px;">' + prTotal +' '+this.prd+ '</td><td style="width:10%;border-right-color: black">' + val.grandTotal + '</td></tr>');
			});


			$.each(data.responseValue.finalMarks, function (i, val) {

			$(".table2 tbody #allSem").append('<td style="border: 1px solid;white-space: nowrap;padding: 5px;">' + val.semester + '</td>');
				   
			$(".table2 tbody #maxMarks").append('<td style="border: 1px solid;white-space: nowrap;padding: 5px;">' + val.totalObtain + '/' + val.totalMarks + '</td>');
			$(".table2 tbody #result").append('<td style="border: 1px solid;white-space: nowrap;padding: 5px;">' + val.finalResult + '</td>');

        });

    $(".table2 tbody #allSem").append('<td style="border: 1px solid;white-space: nowrap;padding: 5px;">GRAND TOTAL</td>');
    $(".table2 tbody #allSem").append('<td style="border: 1px solid;white-space: nowrap;padding: 5px;">DISTINCTION</td>');
    $(".table2 tbody #maxMarks").append('<td style="border: 1px solid;white-space: nowrap;padding: 5px;">' + data.responseValue.finalMarks[0].grandTotalObtain + '/' + data.responseValue.finalMarks[0].grandTotalMark + '</td>');
    $(".table2 tbody #maxMarks").append('<td rowspan="2" style="border: 1px solid;white-space: nowrap;padding: 10px;">' + outputString + '</td>');
    $(".table2 tbody #result").append('<td style="border: 1px solid;white-space: nowrap;padding: 5px;">' + data.responseValue.finalMarks[0].grandResult + '</td>');

            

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