// JavaScript source code
//var baseURL = "http://192.168.7.13:210/API/";


var firstSem = ""; var examType = ""; var totalObt2 = ""; var totalMarks2 = ""; var totalObt = ""; var totalMarks = ""; var grandresult = ""; var result = ""; var result2 = "";
var getStudentMarksDetails = function () {		
    
		var url_string = window.location.href; //window.location.href
		var url = new URL(url_string);
		var enr = url.searchParams.get("enr");
		var s = url.searchParams.get("s");
		var c = url.searchParams.get("c");
		var yr = url.searchParams.get("yr");
		//alert(enr);
		//alert(s);
		//alert(c);
		//alert(sem);

	var obj={
	    enrollmentNo: enr,
	    yearId: yr,
		sessionId: s,
		courseId: c
		}
		console.log(obj);
	$.ajax({
	    url: baseURL + "MscBasicScienceMarksheet/GetMscBasicScienceMarkSheet",
		data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            console.log(data);

           
           
            
            firstSem = data.responseValue.studentDetails[0].firstSemId;
            secondSem = data.responseValue.studentDetails[0].secondSemId;
            examType = data.responseValue.studentDetails[0].examType;
            totalMarks = data.responseValue.studentDetails[0].totalMark;
            totalObt = data.responseValue.studentDetails[0].totalObtMark;
            totalMarks2 = data.responseValue.studentDetails[0].totalMark2;
            totalObt2 = data.responseValue.studentDetails[0].totalObtMark2;
            grandresult = data.responseValue.studentDetails[0].grandTotal;
            result = data.responseValue.studentDetails[0].result;
            result2 = data.responseValue.studentDetails[0].result2;

		    $('#fatherName').text(data.responseValue.studentDetails[0].fatherName);
		    $('#enrollNo').text(data.responseValue.studentDetails[0].enrollmentNo);
		    $('#rollNo').text(data.responseValue.studentDetails[0].rollNumber);
		    $('#name').text(data.responseValue.studentDetails[0].name);		
			$('#college').html(data.responseValue.studentDetails[0].collegeName);
			$('#course').html(data.responseValue.studentDetails[0].course);
			$('#semester').html(data.responseValue.studentDetails[0].yearName);
			$('#sem2').html(data.responseValue.studentDetails[0].secondSemester);
			$('#batch').html(data.responseValue.studentDetails[0].examMonthYear);
			$('#resultDate').html(data.responseValue.studentDetails[0].resultDeclarationDate); 
			$('#isLateralEntry').html(data.responseValue.studentDetails[0].isLateralEntry);
		 
			$(".cols").append('<td style="font-size: 14px;width: 65%;padding:2px;border-bottom: 1px solid;" rowspan="2">' + (data.responseValue.studentDetails[0].semester).toUpperCase() + '</td>');
				$(".cols").append('<td style="font-size: 14px;" colspan="3">Marks</td>');

				$(".cols1").append('<td style="font-size: 14px;width: 65%;padding:2px;border-bottom: 1px solid;" rowspan="2">' + (data.responseValue.studentDetails[0].semester2).toUpperCase() + '</td>');
				$(".cols1").append('<td style="font-size: 14px;" colspan="3">Marks</td>');			


				$.each(data.responseValue.markDetails1, function (i, val) {
			
			var tbody = $('#table').children('tbody');
            
			if (val.minMark == "0") {
			    var minMark = "-";
			} else {
			    var minMark = val.minMark;
			}
		if (val.paperStatus == "D")
                    {
                        var obtMark = val.paperStatus
                    }
                    if (val.paperStatus == "P") {
                        var obtMark = val.obtMark
                    }
                    if (val.paperStatus == "A") {
                        var obtMark = val.paperStatus
                    }
if (val.paperStatus == "") {
                        var obtMark = val.obtMark
                    }
			var table = tbody.length ? tbody : $('#table');
			$("#table").append('<tr class="marks"><td style="text-align: left;border-right: 1px solid;">' + val.paperType + '</td><td>' + val.maxMark + '</td><td>' + minMark + '</td><td>' + obtMark + '</td></tr>');
				});


				$.each(data.responseValue.markDetails2, function (i, val) {

				    var tbody = $('#table1').children('tbody');

				    if (val.minMark == "0") {
				        var minMark = "-";
				    } else {
				        var minMark = val.minMark;
				    }
if (val.paperStatus == "D")
                    {
                        var obtMark = val.paperStatus
                    }
                    if (val.paperStatus == "P") {
                        var obtMark = val.obtMark
                    }
                    if (val.paperStatus == "A") {
                        var obtMark = val.paperStatus
                    }
			if (val.paperStatus == "") {
                        var obtMark = val.obtMark
                    }	    

				    var table = tbody.length ? tbody : $('#table1');
				    $("#table1").append('<tr class="marks"><td style="text-align: left;border-right: 1px solid;">' + val.paperType + '</td><td>' + val.maxMark + '</td><td>' + minMark + '</td><td>' + obtMark + '</td></tr>');
				});

				

				$.each(data.responseValue.results, function (i, val) {

				    if (val.totalObtain == "0") {
				        var totalObtain = "-";
				    } else {
				        var totalObtain = val.totalObtain;
				    }
				    if (val.totalMarks == "0") {
				        var totalMarks = "-";
				    } else {
				        var totalMarks = val.totalMarks;
				    }

				    $(".table2 tbody #allSem").append('<td style="border: 1px solid;white-space: nowrap;padding: 5px;">' + val.semester + '</td>');
                    if (!totalObtain) {
                    $(".table2 tbody #maxMarks").append('<td style="border: 1px solid;white-space: nowrap;padding: 5px;">-</td>');
                    $(".table2 tbody #result").append('<td style="border: 1px solid;white-space: nowrap;padding: 5px;">-</td>');
                    }
                    else {
                    $(".table2 tbody #maxMarks").append('<td style="border: 1px solid;white-space: nowrap;padding: 5px;">' + totalObtain + '/' + totalMarks + '</td>');
				    $(".table2 tbody #result").append('<td style="border: 1px solid;white-space: nowrap;padding: 5px;">' + val.finalResult + '</td>');
                    }
				   

				});

				$(".table2 tbody #allSem").append('<td style="border: 1px solid;white-space: nowrap;padding: 5px;">GRAND TOTAL</td>');
            $(".table2 tbody #allSem").append('<td class="tdHide" style="border: 1px solid;white-space: nowrap;padding: 5px;">DIVISION</td>');
				$(".table2 tbody #maxMarks").append('<td style="border: 1px solid;white-space: nowrap;padding: 5px;">' + data.responseValue.results[0].grandTotalObtain + '/' + data.responseValue.results[0].grandTotalMark + '</td>');
            $(".table2 tbody #maxMarks").append('<td rowspan="2" class="tdHide" style="border: 1px solid;white-space: nowrap;padding: 23.7px;">' + data.responseValue.results[0].grade + '</td>');
				$(".table2 tbody #result").append('<td style="border: 1px solid;white-space: nowrap;padding: 5px;">' + data.responseValue.results[0].grandResult + '</td>');
				
            if (yr == 3) {
                $('.tdHide').show()
                $('.table3').css("display", "block");
            } else {

                $('.tdHide').hide()
                $('.table3').css("display", "none");
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
    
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
             finalResult: allresult[i] || null,
            finalResult1: allresult[i]
        }
        console.log(obj);
       /* alert(JSON.stringify(obj));*/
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