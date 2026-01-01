// JavaScript source code
//var baseURL = "http://192.168.7.13:210/API/";


var firstSem = ""; var examType = ""; var totalObt2 = ""; var totalMarks2 = ""; var totalObt = ""; var totalMarks = ""; var grandresult = ""; var result = ""; var result2 = "";
var getStudentMarksDetails = function () {		

		var url_string = window.location.href; //window.location.href
		var url = new URL(url_string);
		var enr = url.searchParams.get("enr");
		var s = url.searchParams.get("s");
		var c = url.searchParams.get("c");
    var sem = url.searchParams.get("se");
    var examName = url.searchParams.get("examName");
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
	    url: baseURL + "MarksheetNursing/GetPBBscNursingSuppleMarksheet",
		data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            // console.log(data);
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
            $('#td_maxmarks').html(data.responseValue.studentDetails[0].totalMarks);
            $('#td_obtmarks').html(data.responseValue.studentDetails[0].totalObt);
            $('#td_result').html(data.responseValue.studentDetails[0].result);
            $('#td_words').html(data.responseValue.studentDetails[0].marksInWords);
            $('#examName').html(examName);
            $('#obt').html(data.responseValue.studentDetails[0].totalObt);
            $('#total').html(data.responseValue.studentDetails[0].totalMarks);

            $('#course').html(data.responseValue.studentDetails[0].course);
            $('#college').html(data.responseValue.studentDetails[0].collegeName);
            $('#semester').html(data.responseValue.studentDetails[0].semester);
            $('#batch').html(data.responseValue.studentDetails[0].examMonthYear);
            $('#resultDate').html(data.responseValue.studentDetails[0].resultDeclarationDate);
            $('#noticeNo').html(data.responseValue.studentDetails[0].noticeNo);

            $(".tableTop").append('<tr class="marks"><td colspan="10" style="border-left-color: black;border-right-color: black;font-size: 13px;text-align: left;font-weight:bold">Theory</td></tr>');

            $.each(data.responseValue.marksDetails, function (i, val) {

                //console.log(data.responseValue);	
                var tbody = $('#table').children('tbody');

                var table = tbody.length ? tbody : $('#table');

                var thObt = (val.thObt == "") ? '' : val.thObt;
                var prObt = (val.prObt == "") ? '' : val.prObt;

                if (val.thMax == "") {
                    thMax = "NA";
                    thMin = "NA";
                    thObt = "NA";

                }
                if (val.thIAMax == "") {
                    thIAMax = "NA";
                    thIAMin = "NA";
                    thIAObt = "NA";

                }
                if (val.thMax != "") {
                    thMax = val.thMax;
                    thMin = val.thMin;
                    thObt = val.thObt;

                }
                if (val.thIAMax != "") {
                    thIAMax = val.thIAMax;
                    thIAMin = val.thIAMin;
                    thIAObt = val.thIAObt;

                }


                if (val.thPaperType == "Theory") {

                    $("#table").append('<tr class="marks"><td style="width:30%;border-left-color: black;border-right-color: black;text-align: left">' + val.subjectName + '</td><td style="width:6%">' + thMax + '</td><td style="width:6%">' + thMin + '</td><td style="width:6%;border-right-color: black">' + thObt + '</td><td style="width:6%;">' + thIAMax + '</td><td style="width:6%;">' + thIAMin + '</td><td style="width:6%;border-right-color: black">' + thIAObt + '</td><td style="width:6%;border-right-color: black">' + val.thTotal + '</td><td style="width:6%;border-right-color: black">' + val.thSubjectResult + '</td></tr>');

                }

            });

            $(".tableTop").append('<tr class="marks"><td colspan="10" style="border-left-color: black;border-right-color: black;font-size: 13px;text-align: left;font-weight:bold">Practical</td></tr>');


            $.each(data.responseValue.marksDetails, function (i, val) {

                if (val.prMax == "") {
                    prMax = "NA";
                    prMin = "NA";
                    prObt = "NA";

                }
                if (val.prMax != "") {
                    prMax = val.prMax;
                    prMin = val.prMin;
                    prObt = val.prObt;

                }
                if (val.prPaperType == "Practical") {

                    //console.log(data.responseValue);

                    $(".tableTop").append('<tr class="marks"><td style="width:30%;border-left-color: black;border-right-color: black;text-align: left">' + val.subjectName + '</td><td style="width:6%">' + prMax + '</td><td style="width:6%">' + prMin + '</td><td style="width:6%;border-right-color: black">' + prObt + '</td><td style="width:6%;">' + val.prIAMax + '</td><td style="width:6%;">' + val.prIAMin + '</td><td style="width:6%;border-right-color: black">' + val.prIAObt + '</td><td style="width:6%;border-right-color: black">' + val.prTotal + '</td><td style="width:6%;border-right-color: black">' + val.prSubjectResult + '</td></tr>');

                }
            });


            var flag = false;
            $.each(data.responseValue.marksDetails, function (i, val) {

                if (val.thesisMax == "") {
                    thesisMax = "NA";
                    thesisMin = "NA";
                    thesisObt = "NA";

                }
                if (val.thesisMax != "") {
                    thesisMax = val.thesisMax;
                    thesisMin = val.thesisMin;
                    thesisObt = val.thesisObt;

                }
                if (val.thesisPaper == "Thesis") {

                    if (flag == false) {

                        flag = true;
                        //alert();
                        $(".tableTop").append('<tr class="marks"><td colspan="10" style="border-left-color: black;border-right-color: black;font-size: 13px;text-align: left;font-weight:bold">Nursing Research(Dissertation)</td></tr>');
                    }
                    //console.log(data.responseValue);

                    $(".tableTop").append('<tr class="marks"><td style="width:30%;border-left-color: black;border-right-color: black;text-align: left">' + val.subjectName + '</td><td style="width:6%">' + thesisMax + '</td><td style="width:6%">' + thesisMin + '</td><td style="width:6%;border-right-color: black">' + thesisObt + '</td><td style="width:6%;">' + val.thesisIAMax + '</td><td style="width:6%;">' + val.thesisIAMin + '</td><td style="width:6%;border-right-color: black">' + val.thesisIAObt + '</td><td style="width:6%;border-right-color: black">' + val.thesisTotal + '</td><td style="width:6%;border-right-color: black">' + val.thesisSubjectResult + '</td></tr>');

                }
            });
            var flag = false;
            $.each(data.responseValue.marksDetails, function (i, val) {

                if (val.dissMax == "") {
                    dissMax = "NA";
                    dissMin = "NA";
                    dissObt = "NA";

                }
                if (val.dissMax != "") {
                    dissMax = val.dissMax;
                    dissMin = val.dissMin;
                    dissObt = val.dissObt;

                }
                if (val.dissertationPaper == "Dissertation") {

                    if (flag == false) {

                        flag = true;
                        //alert();
                        $(".tableTop").append('<tr class="marks"><td colspan="10" style="border-left-color: black;border-right-color: black;font-size: 13px;text-align: left;font-weight:bold">Nursing Research(Dissertation)</td></tr>');
                    }
                    //console.log(data.responseValue);

                    $(".tableTop").append('<tr class="marks"><td style="width:30%;border-left-color: black;border-right-color: black;text-align: left">' + val.subjectName + '</td><td style="width:6%">' + dissMax + '</td><td style="width:6%">' + dissMin + '</td><td style="width:6%;border-right-color: black">' + dissObt + '</td><td style="width:6%;">' + val.dissIAMax + '</td><td style="width:6%;">' + val.dissIAMin + '</td><td style="width:6%;border-right-color: black">' + val.dissIAObt + '</td><td style="width:6%;border-right-color: black">' + (val.dissTotal + ' ' + val.dissD) + '</td><td style="width:6%;border-right-color: black">' + val.dissSubjectResult + '</td></tr>');

                }
            });

            if (data.responseValue.studentDetails[0].isFinalYear == "1") {

                $("#dtStudentMarksUpdate").show();
                $("#dtCurrentSem").hide();

            }
            if (data.responseValue.studentDetails[0].isFinalYear == "0") {

                $("#dtStudentMarksUpdate").hide();
                $("#dtCurrentSem").show();

            }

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

//		   $('#fatherName').text(data.responseValue.studentDetails[0].fatherName);
//		   $('#enrollNo').text(data.responseValue.studentDetails[0].enrollmentNo);
//		   $('#rollNo').text(data.responseValue.studentDetails[0].rollNumber);
//		   $('#name').text(data.responseValue.studentDetails[0].name);
//		   $('#td_maxmarks').html(data.responseValue.studentDetails[0].totalMarks);
//		   $('#td_obtmarks').html(data.responseValue.studentDetails[0].totalObt);
//		   $('#td_result').html(data.responseValue.studentDetails[0].result);
//		    $('#td_words').html(data.responseValue.studentDetails[0].marksInWords);

//			$('#obt').html(data.responseValue.studentDetails[0].totalObt);
//			$('#total').html(data.responseValue.studentDetails[0].totalMarks);

//			$('#course').html(data.responseValue.studentDetails[0].course);
//			$('#college').html(data.responseValue.studentDetails[0].collegeName);
//			$('#semester').html(data.responseValue.studentDetails[0].semester);
//			$('#batch').html(data.responseValue.studentDetails[0].examMonthYear); 
//			$('#resultDate').html(data.responseValue.studentDetails[0].resultDeclarationDate); 
//			$('#noticeNo').html(data.responseValue.studentDetails[0].noticeNo);

//			$.each(data.responseValue.marksDetails, function (i, val) {

//			//console.log(data.responseValue);	
//                var tbody = $('#table').children('tbody');

//                var table = tbody.length ? tbody : $('#table');

//                var thObt = (val.thObt == "") ? '' : val.thObt;
//                var prObt = (val.prObt == "") ? '' : val.prObt;

//                if (val.thPaperType == "Theory") {
//                    IaMax = val.thIAMax;
//                    IaMin = val.thIAMin;   
//                    IAObt = val.thIAObt;
//                    thMax = val.thMax;
//                    Total = val.thTotal;
   
//                } if (val.thPaperType == "Practical") {
//                    IaMax = val.prIAMax;
//                    IaMin = val.prIAMin;   
//                    IAObt = val.prIAObt;
//                    thMax = val.prMax;
//                    Total = val.prTotal;
//                }
	
//$("#table").append('<tr class="marks"><td style="width:30%;border-left-color: black;border-right-color: black;">' + val.subjectName + '</td><td style="width:6%">' + thMax + '</td><td style="width:6%">' + val.thMin + '</td><td style="width:6%">' + thObt + '</td><td style="width:6%;border-right-color: black">' + prObt + '</td><td style="width:6%;">' + IaMax + '</td><td style="width:6%">' + IaMin + '</td><td style="width:6%;border-right-color: black">' + IAObt + '</td><td style="width:6%;border-right-color: black">' + Total + '</td><td style="width:6%;border-right-color: black">' + val.subjectResult + '</td></tr>');
//			});  
            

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