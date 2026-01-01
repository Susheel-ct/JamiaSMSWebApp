

var firstSem = ""; var secondSem = ""; var examType = ""; var totalObt2 = ""; var totalMarks2 = ""; var totalObt = ""; var totalMarks = ""; var grandresult = ""; var result = ""; var result2 = "";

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
	    url: baseURL + "MarksheetComputerApplication/GetBcaSuppleMarksheet",
		data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            console.log(data);
            $('#examType').text(examName);
            firstSem = data.responseValue.studentDetails[0].firstSemId;
            secondSem = data.responseValue.studentDetails[0].secondSemId;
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
            $('#firstsem1').html(data.responseValue.studentDetails[0].firstSemester);
            $('#secondsem1').html(data.responseValue.studentDetails[0].secondSemester);
            let sem = data.responseValue.studentDetails[0].firstSemester;
            const mySem = sem.split(" ");
            let semester = mySem[0];
            $('#firstsem').html(semester);
            let sem1 = data.responseValue.studentDetails[0].secondSemester;
            const mySem1 = sem1.split(" ");
            let secondsemester = mySem1[0];
            $('#secondsem').html(secondsemester);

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
if (val.thMax == "0") {
        var thMax = "NA"
        var thObt = "NA"
    }
    else {
        var thMax = val.thMax
        var thObt = val.thObt
    }

    if (val.thIAMax== "0") {
        var thIAMax = "NA"
        var thIAObt = "NA"
    }
    else {
        var thIAMax = val.thIAMax
        var thIAObt = val.thIAObt
    }

                    if (val.thStatus == 'A') {
                        var thObt = "A"
                    }
                    if (val.thStatus == 'D') {
                        var thObt = "D"
                    }
                    if (val.thStatus == '' || val.thStatus == 'P') {
                        var thObt = val.thObt
                    }
                    if (val.thPaperCode != null) {
                        if (val.thPaperCode == '') {
                            var thPaperCode = val.thPaperCode;
                        }
                        else {
                            var thPaperCode = '(' + val.thPaperCode + ')';
                        }
                    }
                    $("#table").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: 1px solid;">' + val.subjectName + ' ' + val.thPaperCode + '</td><td style="width:6%border: none;border-left: 1px solid;">' + thMax + '</td><td style="width:6%;border:none">' + thIAMax + '</td><td style="width:6%;border:none">' + (val.thIAMax + val.thMax) + '</td><td style="width:6%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:6%;">' + thIAObt + '</td><td style="width:6%;border-right-color: black;border-right: 1px solid;">' + (val.thObt + val.thIAObt +' '+val.thd) + '</td></tr>');

                }
            });


            $(".tableTop").append('<tr class="custom_border"><td style="width:34%;padding: 3px;">Practical</td><td colspan="3" ></td><td colspan="3"></td></tr>');


            $.each(data.responseValue.marksDetails1, function (i, val) {


                if (val.isPractical == 1) {
if (val.prMax == "0") {
            var prMax = "NA"
            var prObt = "NA"
        }
        else {
            var prMax = val.prMax
            var prObt = val.prObt
        }

        if (val.prIAMax == "0") {
            var prIAMax = "NA"
            var prIAObt = "NA"
        }
        else {
            var prIAMax = val.prIAMax
            var prIAObt = val.prIAObt
        }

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
                    if (val.prPaperCode != null) {
                        if (val.prPaperCode == '') {
                            var prPaperCode = val.prPaperCode;
                        }
                        else {
                            var prPaperCode = '(' + val.prPaperCode + ')';
                        }
                    }
                    $(".tableTop").append('<tr class="marks"><td style="width:34%;border: none;border-left: 1px solid;text-align: left">' + val.subjectName + ' ' + prPaperCode + '</td><td style="width:6%;border: none;border-left: 1px solid;">' + prMax + '</td><td style="width:6%">' + prIAMax + '</td><td style="width:6%;border-right-color: black">' + (val.prMax + val.prIAMax) + '</td><td style="width:6%;border: none;border-left: 1px solid;">' + prObt + '</td><td style="width:6%;">' + prIAObt + '</td><td style="width:6%;border-right-color: black;border-right: 1px solid">' + (val.prObt + val.prIAObt+' '+val.prd) + '</td></tr>');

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
if (val.thMax == "0") {
        var thMax = "NA"
        var thObt = "NA"
    }
    else {
        var thMax = val.thMax
        var thObt = val.thObt
    }

    if (val.thIAMax== "0") {
        var thIAMax = "NA"
        var thIAObt = "NA"
    }
    else {
        var thIAMax = val.thIAMax
        var thIAObt = val.thIAObt
    }
                    console.log(val.subjectName)

                    if (val.thStatus == 'A') {
                        var thObt = "A"
                    }
                    if (val.thStatus == 'D') {
                        var thObt = "D"
                    }
                    if (val.thStatus == '') {
                        var thObt = val.thObt
                    }
                    if (val.thPaperCode != null) {
                        if (val.thPaperCode == '') {
                            var thPaperCode = val.thPaperCode;
                        }
                        else {
                            var thPaperCode = '(' + val.thPaperCode + ')';
                        }
                    }
                    $("#table1").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: 1px solid;">' + val.subjectName + ' ' + val.thPaperCode + '</td><td style="width:6%border: none;border-left: 1px solid;">' + thMax + '</td><td style="width:6%;border:none">' + thIAMax + '</td><td style="width:6%;border:none">' + (val.thIAMax + val.thMax) + '</td><td style="width:6%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:6%;">' + thIAObt + '</td><td style="width:6%;border-right-color: black;border-right: 1px solid;">' + (val.thObt + val.thIAObt+' '+val.thd) + '</td></tr>');

                }

            });

            $(".tableTop1").append('<tr class="custom_border"><td style="width:34%;padding: 3px;">Practical</td><td colspan="3" ></td><td colspan="3"></td></tr>');


            $.each(data.responseValue.marksDetails2, function (i, val) {


                if (val.isPractical == 1) {
if (val.prMax == "0") {
            var prMax = "NA"
            var prObt = "NA"
        }
        else {
            var prMax = val.prMax
            var prObt = val.prObt
        }

        if (val.prIAMax == "0") {
            var prIAMax = "NA"
            var prIAObt = "NA"
        }
        else {
            var prIAMax = val.prIAMax
            var prIAObt = val.prIAObt
        }
                    //console.log(data.responseValue);
                    if (val.prStatus == 'A') {
                        var prObt = "A"
                    }
                    if (val.prStatus == 'D') {
                        var prObt = "D"
                    }
                    if (val.prStatus == '') {
                        var prObt = val.prObt
                    }
                    if (val.prPaperCode != null) {
                        if (val.prPaperCode == '') {
                            var prPaperCode = val.prPaperCode;
                        }
                        else {
                            var prPaperCode = '(' + val.prPaperCode + ')';
                        }
                    }
                    $(".tableTop1").append('<tr class="marks"><td style="width:34%;border: none;border-left: 1px solid;text-align: left">' + val.subjectName + ' ' + prPaperCode + '</td><td style="width:6%;border: none;border-left: 1px solid;">' + prMax + '</td><td style="width:6%">' + prIAMax + '</td><td style="width:6%;border-right-color: black">' + (val.prMax + val.prIAMax) + '</td><td style="width:6%;border: none;border-left: 1px solid;">' + prObt + '</td><td style="width:6%;">' + prIAObt + '</td><td style="width:6%;border-right-color: black;border-right: 1px solid">' + (val.prObt + val.prIAObt+' '+val.prd) + '</td></tr>');

                }
            });

            $(".tableTop1").append('<tr class="custom_borderheading"><td style="width:34%;padding: 3px;">Total</td><td>' + data.responseValue.studentDetails[0].externalTotal2 + '</td><td>' + data.responseValue.studentDetails[0].internalTotal2 + '</td><td>' + (data.responseValue.studentDetails[0].internalTotal2 + data.responseValue.studentDetails[0].externalTotal2) + '</td><td>' + data.responseValue.studentDetails[0].externalObt2 + '</td><td>' + data.responseValue.studentDetails[0].internalObt2 + '</td><td>' + (data.responseValue.studentDetails[0].externalObt2 + data.responseValue.studentDetails[0].internalObt2) + '</td></tr>');



            //if (data.responseValue.studentDetails[0].isFinalYear == "1") {

            //    $("#dtStudentMarksUpdate").show();
            //    $("#dtCurrentSem").hide();

            //}
            //if (data.responseValue.studentDetails[0].isFinalYear == "0") {

            //    //$("#dtStudentMarksUpdate").hide(); 
            //    $("#dtCurrentSem").hide();

            //}

            //$.each(data.responseValue.finalMarks, function (i, val) {

            //    var lastword = this.semesterId;
            //    let sem = this.semester;
            //    const mySem = sem.split(" ");
            //    let semester = mySem[0];
            //    var columns = '<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="td' + lastword + '">' + semester + '</td>';
            //    // alert(columns);
            //    $("#dtStudentMarksUpdate thead #heading").append(columns);

            //    var totalMarks = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center">' + this.totalObtain + "/" + this.totalMarks + '</td>';
            //    $('#dtStudentMarksUpdate tbody #grandResult').append(totalMarks);

            //    var finalResult = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center;padding: 6px;">' + this.finalResult + '</td>';
            //    $('#dtStudentMarksUpdate tbody').append(finalResult);

            //});


            if (data.responseValue.studentDetails[0].isFinalYear == "1") {
                //alert();
                $("#dtStudentMarksUpdate").show();
                $("#dtCurrentSem").hide();

            }
            if (data.responseValue.studentDetails[0].isFinalYear == "0") {
                //alert();
                //$("#dtStudentMarksUpdate").hide(); 

                $("#dtCurrentSem").hide();

            }
            $("#dtStudentMarksUpdate thead #heading").append('<td style="font-size: 14px;border:1px solid;text-align:center;width: 100rem;" class="">Semester</td>');
            $("#dtStudentMarksUpdate tbody #grandResult").append('<td style="font-size: 14px;border:1px solid;text-align:center;width: 100rem;" class="">Marks Obt.</td>');
            $('#dtStudentMarksUpdate tbody ').append('<td style="font-size: 14px;border:1px solid;text-align:center;width: 100rem;" class="">Result</td>');
            $.each(data.responseValue.finalMarks, function (i, val) {

                var lastword = this.semesterId;
                let sem = this.semester;
                const mySem = sem.split(" ");
                let semester = mySem[0];
                var columns = '<td style="font-size: 14px;border:1px solid;text-align:center;width: 100rem;" class="td' + lastword + '">' + semester + '</td>';
                //alert(columns);
                $("#dtStudentMarksUpdate thead #heading").append(columns);

                var totalMarks = '<td style="font-size: 14px;border:1px solid;font-weight: bold;text-align:center">' + this.totalObtain + "/" + this.totalMarks + '</td>';
                $('#dtStudentMarksUpdate tbody #grandResult').append(totalMarks);
                //alert(totalMarks);
                var finalResult = '<td style="font-size: 14px;border:1px solid;font-weight: bold;text-align:center;padding: 6px;">' + this.finalResult + '</td>';
                $('#dtStudentMarksUpdate tbody').append(finalResult);

            });

            if (data.responseValue.studentDetails[0].isFinalYear == "1") {
                $('#dtStudentMarksUpdate thead #heading').append('<td style="font-size: 14px;border:1px solid;text-align:center;width: 17%;">Grand Total</td>');

                $('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 14px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + "/" + data.responseValue.finalMarks[0].grandTotalMark + '</td> <td rowspan="2" style="font-size: 14px;border:1px solid;text-align:center;vertical-align: middle" class="tdHideDiv">' + data.responseValue.finalMarks[0].grade + '</td>');

                $('#dtStudentMarksUpdate tbody').append('<td style="font-size: 14px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td>');

                $('#dtStudentMarksUpdate thead #heading').append('<td class="tdHideDiv" style="font-size: 14px;border:1px solid;text-align:center;width: 17%;" >Division</td>');
            }
            else {
                $('#dtStudentMarksUpdate thead #heading').append('<td style="font-size: 14px;border:1px solid;text-align:center;width: 17%;">Grand Total</td>');

                $('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 14px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + "/" + data.responseValue.finalMarks[0].grandTotalMark + '</td> ');

                $('#dtStudentMarksUpdate tbody').append('<td style="font-size: 14px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td>');


            }
            setEqualHeight();
            //$('#dtStudentMarksUpdate thead #heading').append('<td rowspan="2" style="font-size: 14px;border:1px solid;text-align:center;width: 15%;">Grand Total</td>');
            //$('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 14px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + "/" + data.responseValue.finalMarks[0].grandTotalMark + '</td>');
            //$('#dtStudentMarksUpdate tbody').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td>');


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
     //   alert(val);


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