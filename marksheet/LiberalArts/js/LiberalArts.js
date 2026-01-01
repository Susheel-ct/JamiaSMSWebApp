//< !--Main-->
// JavaScript source code
//var baseURL = "http://192.168.7.13:210/API/";



var firstSem = ""; var examType = ""; var totalObt2 = ""; var totalMarks2 = ""; var totalObt = ""; var totalMarks = ""; var grandresult = ""; var result = ""; var result2 = ""; var thPaperCode = "";
var prPaperCode = "";

var getStudentMarksDetails = function () {

    var url_string = window.location.href; //window.location.href
    var url = new URL(url_string);
    var enr = url.searchParams.get("enr");
    var s = url.searchParams.get("s");
    var c = url.searchParams.get("c");
    var year = url.searchParams.get("yr");
    var b = url.searchParams.get("b");
   // var enr = "2021080101001";
   //var s = "28";
   // //var s = "27";
   // var c = "58";
   // var year = "1";
    //alert(enr);
    //alert(s);
    //alert(c);
    //alert(sem);

    var obj = {
        enrollmentNo: enr,
        yearId: year,
        sessionId: s,
        courseId: c,
        batchId:b
    }
    //console.log(obj);
    $.ajax({
        url: baseURL + "marksheetLibreralArts/GetLibrealArtMarksheet",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            if (b >= 31) {
                $('.td_credits').show();
                $('.td_grade').show();
                $('.headcls').attr('colspan', 11);
            }
            else {
                $('.td_credits').hide();
                $('.td_grade').hide();
                $('.headcls').attr('colspan', 8);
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
            if (data.responseValue.studentDetails[0].titleName != "") {
                $('#ThesisTitle').html(data.responseValue.studentDetails[0].titleName);
                $("#TitleName").show();

            }
            $('#grandresult').html(data.responseValue.studentDetails[0].grandresult);
            $('#college').html(data.responseValue.studentDetails[0].collegeName);
            $('#course').html(data.responseValue.studentDetails[0].course);
            $('#semester').html(data.responseValue.studentDetails[0].semester);
            $('#batch').html(data.responseValue.studentDetails[0].session);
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
            // For Compulsory Subject (Start Here)
            $(".tableTop").append('<tr class="custom_borderheading" style="text-align: left;text-decoration: underline;font-weight: bold!important;"><td style="width:30%;padding:2px;"><span style="font-size:12px!important">Compulsory Course:</span></td><td></td><td class="td_credits" style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td class="td_grade" style="display:none;"></td><td class="td_grade" style="display:none;"></td></tr>');
            $.each(data.responseValue.marksDetails1, function (i, val) {
                var tbody = $('#table').children('tbody');
                thPaperCode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prPaperCode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                var table = tbody.length ? tbody : $('#table');
                var thLG = '';
                if (val.subjectSubType == "1") {
                    if (val.isTheory > 0) {
                        if (val.thStatus == 'A') {
                            var thObt = "A"
                        }
                        if (val.thStatus == 'D') {
                            var thObt = "D"
                        }
                        if (val.thStatus == 'P' || val.thStatus == '') {
                            var thObt = val.thObt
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
                        if (val.isMajor == "1") {
                            var subjectName = "Major: " + val.subjectName
                        }
                        else {
                            var subjectName = val.subjectName;
                        }
                        if (val.thGradepoint == '10') {
                            thLG = 'O';
                        }
                        if (val.thGradepoint == '9') {
                            thLG = 'A+';

                        }
                        if (val.thGradepoint == '8') {
                            thLG = 'A';
                        }
                        if (val.thGradepoint == '7') {
                            thLG = 'B+';
                        }
                        if (val.thGradepoint == '6') {
                            thLG = 'B';
                        }
                        if (val.thGradepoint == '5') {
                            thLG = 'C';
                        }
                        if (val.thGradepoint == '0') {
                            thLG = 'F';
                        }
                        $("#table").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: 1px solid;padding-left: 5px;">' + subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thPaperCode + '</td><td class="td_credits"style="width:5%;border: none;border-left: 1px solid;display: none;">' + val.thCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + val.thMax + '</td><td style="width:5%;border:none">' + val.thIAMax + '</td><td style="width:5%;border:none">' + (val.thMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:5%;">' + thIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid; text-align:left; padding-left:8px;">' + (val.thTotal + ' ' + val.thd) + '</td><td class="td_grade" style="width:3%;border:none;display: none">' + val.thGradepoint + '</td><td class="td_grade" style="width:3%;border: none;border-left: 1px solid;display: none;">' + thLG + '</td></tr>');
                    }
                }
            
            });
             // For Compulsory Subject (End Here)
             // For Core Subject (Start Here)
            // Core (Theory)
            var flag = false;
            $.each(data.responseValue.marksDetails1, function (i, val) {
                var tbody = $('#table').children('tbody');
                thPaperCode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prPaperCode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                var table = tbody.length ? tbody : $('#table');
                var thLG = '';
                if (val.subjectSubType == "2") {
                    if (val.isTheory > 0) {
                        if (val.thStatus == 'A') {
                            var thObt = "A"
                        }
                        if (val.thStatus == 'D') {
                            var thObt = "D"
                        }
                        if (val.thStatus == 'P' || val.thStatus == '') {
                            var thObt = val.thObt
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
                        if (val.thGradepoint == '10') {
                            thLG = 'O';
                        }
                        if (val.thGradepoint == '9') {
                            thLG = 'A+';

                        }
                        if (val.thGradepoint == '8') {
                            thLG = 'A';
                        }
                        if (val.thGradepoint == '7') {
                            thLG = 'B+';
                        }
                        if (val.thGradepoint == '6') {
                            thLG = 'B';
                        }
                        if (val.thGradepoint == '5') {
                            thLG = 'C';
                        }
                        if (val.thGradepoint == '0') {
                            thLG = 'F';
                        }
                        if (b >= 31) {
                            $('.td_credits').show();
                            $('.td_grade').show();
                            $('.headcls').attr('colspan', 11);
                        }
                        else {
                            $('.td_credits').hide();
                            $('.td_grade').hide();
                            $('.headcls').attr('colspan', 8);
                        }
                        if (flag == false) {
                            flag = true;

                            $(".tableTop").append('<tr class="custom_border"  style="text-align: left;text-decoration: underline;font-weight: bold;"><td style="width:34%;padding: 3px;"><span style="font-size:12px!important">Core Course:</span></td><td></td><td class="td_credits" style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td class="td_grade" style="display:none;"></td><td class="td_grade" style="display:none;"></td></tr>');
                            $(".tableTop").append('<tr class="custom_border"><td style="width:34%;padding: 3px;">Theory</td><td></td><td class="td_credits" style="display:none;" ></td><td colspan="3"></td><td colspan="3"></td><td class="td_grade" style="display:none;"></td><td class="td_grade" style="display:none;"></td></tr>');
                        }
                        var subjectName = val.subjectName;
                        $("#table").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: 1px solid;padding-left: 5px;">' + subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thPaperCode + '</td><td class="td_credits" style="width:5%;border: none;border-left: 1px solid;display: none;">' + val.thCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + val.thMax + '</td><td style="width:5%;border:none">' + val.thIAMax + '</td><td style="width:5%;border:none">' + (val.thMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:5%;">' + thIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid; text-align:left; padding-left:8px;">' + (val.thTotal + ' ' + val.thd) + '</td><td class="td_grade" style="width:3%;border:none;display: none">' + val.thGradepoint + '</td><td class="td_grade" style="width:3%;border: none;border-left: 1px solid;display: none;">' + thLG + '</td></tr>');

                    }
                }
            });
            // Core (Practical)
            var flag = false;
            $.each(data.responseValue.marksDetails1, function (i, val) {
                thPaperCode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prPaperCode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                var prLG = '';
                if (val.subjectSubType == "2") {
                    if (val.isPractical > 0) {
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
                        if (val.prMax != "0") {
                            var prMax = val.prMax;
                        }
                        else {
                            var prMax = "NA";
                        }
                        if (val.prStatus == "NA") {
                            var prObt = "NA"
                        }
                        if (val.prStatus == 'D') {
                            var prObt = "D"
                        }
                        if (val.prStatus == 'P' || val.prStatus == '') {
                            if (val.prObt != "0") {
                                var prObt = val.prObt
                            }
                            else {
                                var prObt = "NA"
                            }
                            
                        }
                        if (val.prIAStatus == 'A') {
                            var prIAObt = "A"
                        }
                        if (val.prIAStatus == 'D') {
                            var prIAObt = "D"
                        }
                        if (val.prGradepoint == '10') {
                            prLG = 'O';
                        }
                        if (val.prGradepoint == '9') {
                            prLG = 'A+';

                        }
                        if (val.prGradepoint == '8') {
                            prLG = 'A';
                        }
                        if (val.prGradepoint == '7') {
                            prLG = 'B+';
                        }
                        if (val.prGradepoint == '6') {
                            prLG = 'B';
                        }
                        if (val.prGradepoint == '5') {
                            prLG = 'C';
                        }
                        if (val.prGradepoint == '0') {
                            prLG = 'F';
                        }
                        if (b >= 31) {
                            $('.td_credits').show();
                            $('.td_grade').show();
                            $('.headcls').attr('colspan', 11);
                        }
                        else {
                            $('.td_credits').hide();
                            $('.td_grade').hide();
                            $('.headcls').attr('colspan', 8);
                        }
                        if (flag == false) {
                            flag = true;
                            $(".tableTop").append('<tr class="custom_border"><td style="width:34%;padding: 3px;">Practical</td><td></td><td class="td_credits" style="display:none;" ></td><td colspan="3"></td><td colspan="3"></td><td class="td_grade" style="display:none;"></td><td class="td_grade" style="display:none;"></td></tr>');
                        }
                        $("#table").append('<tr class="marks"><td style="width:34%;border: none;border-left: 1px solid;text-align: left;padding-left: 5px;">' + val.subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + prPaperCode + '</td><td class="td_credits" style="width:5%;border: none;border-left: 1px solid;display: none;">' + val.prCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + prMax + '</td><td style="width:5%">' + prIAMax + '</td><td style="width:5%;border-right-color: black">' + (val.prMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + prObt + '</td><td style="width:5%;">' + prIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid; text-align:left; padding-left:8px;">' + (val.prTotal + ' ' + val.prd) + '</td><td class="td_grade" style="width:3%;border:none;display: none">' + val.prGradepoint + '</td><td class="td_grade" style="width:3%;border: none;border-left: 1px solid;display: none">' + prLG + '</td></tr>');

                    }
                }
            });
            // For Core Subject (End Here)
            // Creative Suubject (Start Here)
            var flag = false;
            $.each(data.responseValue.marksDetails1, function (i, val) {
                thPaperCode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prPaperCode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                var thLG = '';
                if (val.subjectSubType == "3") {
                    if (val.isTheory > 0) {
                        if (val.thMax == "0") {
                            var thMax = "NA"
                        }
                        else {
                            var thMax = val.thMax;
                        }
                        if (val.thStatus == "NA") {
                            var thObt="NA"
                        }
                        if (val.thStatus == 'A') {
                        var thObt = "A"
                    }
                        if (val.thStatus == 'D') {
                        var thObt = "D"
                    }
                        if (val.thStatus == 'P' || val.thStatus == '') {
                        var thObt = val.thObt
                    }
                        if (val.thIAStatus == 'A') {
                        var thIAObt = "A"
                    }
                        if (val.thIAStatus == 'D') {
                        var thIAObt = "D"
                        }
                        if (val.thIAStatus == 'NA') {
                            var thIAObt = "NA"
                        }
                        if (val.thIAStatus == 'P' || val.thIAStatus == '') {
                        var thIAObt = val.thIAObt
                        }
                        if (val.thGradepoint == '10') {
                            thLG = 'O';
                        }
                        if (val.thGradepoint == '9') {
                            thLG = 'A+';

                        }
                        if (val.thGradepoint == '8') {
                            thLG = 'A';
                        }
                        if (val.thGradepoint == '7') {
                            thLG = 'B+';
                        }
                        if (val.thGradepoint == '6') {
                            thLG = 'B';
                        }
                        if (val.thGradepoint == '5') {
                            thLG = 'C';
                        }
                        if (val.thGradepoint == '0') {
                            thLG = 'F';
                        }
                        if (b >= 31) {
                            $('.td_credits').show();
                            $('.td_grade').show();
                            $('.headcls').attr('colspan', 11);
                        }
                        else {
                            $('.td_credits').hide();
                            $('.td_grade').hide();
                            $('.headcls').attr('colspan', 8);
                        }
                        if (flag == false) {
                            flag = true;
                            $(".tableTop").append('<tr class="custom_border" style="text-align: left;text-decoration: underline;font-weight: bold;"><td style="width:34%;padding: 3px;"><span style="font-size:12px!important">Creative Course:</span></td><td></td><td class="td_credits" style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td class="td_grade"style="display:none;"></td><td class="td_grade" style="display:none;"></td></tr>');
                        }
                        $("#table").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: 1px solid;padding-left: 5px;">' + val.subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thPaperCode + '</td><td class="td_credits" style="width:5%;border: none;border-left: 1px solid;display: none;">' + val.thCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + val.thMax + '</td><td style="width:5%;border:none">' + val.thIAMax + '</td><td style="width:5%;border:none">' + (val.thMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:5%;">' + thIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid; text-align:left; padding-left:8px;">' + (val.thTotal + ' ' + val.thd) + '</td><td class="td_grade" style="width:3%;border:none;display: none">' + val.thGradepoint + '</td><td class="td_grade" style="width:3%;border: none;border-left: 1px solid;display: none;">' + thLG + '</td></tr>');

                    }
                }
            });
            // Creative Subject (End Here)
            // Life Skill (Start Here)
            var flag = false;
            $.each(data.responseValue.marksDetails1, function (i, val) {
                thPaperCode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prPaperCode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                var thLG = '';
                if (val.subjectSubType == "4") {
                    if (val.isTheory > 0) {
                        if (val.thMax != "0") {
                            var thMax = val.thMax
                        }
                        else {
                           // var thMax="NA"
				            var thObt = "NA"
                            var thMax = "NA"
                        }
                        if (val.thStatus == 'A') {
                        var thObt = "A"
                        }
                        if (val.thStatus == "NA") {
                            var thObt="NA"
                        }
                        if (val.thStatus == 'D') {
                        var thObt = "D"
                    }
                        if (val.thStatus == 'P' || val.thStatus == '') {
                        var thObt = val.thObt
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
                        if (val.thGradepoint == '10') {
                            thLG = 'O';
                        }
                        if (val.thGradepoint == '9') {
                            thLG = 'A+';

                        }
                        if (val.thGradepoint == '8') {
                            thLG = 'A';
                        }
                        if (val.thGradepoint == '7') {
                            thLG = 'B+';
                        }
                        if (val.thGradepoint == '6') {
                            thLG = 'B';
                        }
                        if (val.thGradepoint == '5') {
                            thLG = 'C';
                        }
                        if (val.thGradepoint == '0') {
                            thLG = 'F';
                        }
                        if (b >= 31) {
                            $('.td_credits').show();
                            $('.td_grade').show();
                            $('.headcls').attr('colspan', 11);
                        }
                        else {
                            $('.td_credits').hide();
                            $('.td_grade').hide();
                            $('.headcls').attr('colspan', 8);
                        }
                        if (flag == false) {
                            flag = true;
                            $(".tableTop").append('<tr class="custom_border" style="text-align: left;text-decoration: underline;font-weight: bold;"><td style="width:34%;padding: 3px;"><span style="font-size:12px!important;">Life Skill:</span></td><td></td><td class="td_credits"  style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td class="td_grade" style="display:none;"></td><td class="td_grade" style="display:none;"></td></tr>');
                        }
                        $("#table").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: 1px solid;padding-left: 5px;">' + val.subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thPaperCode + '</td><td class="td_credits" style="width:5%;border: none;border-left: 1px solid;display: none;">' + val.thCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + val.thMax + '</td><td style="width:5%;border:none">' + val.thIAMax + '</td><td style="width:5%;border:none">' + (val.thMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:5%;">' + thIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid; text-align:left; padding-left:8px;">' + (val.thTotal + ' ' + val.thd) + '</td><td class="td_grade" style="width:3%;border:none;display: none">' + val.thGradepoint + '</td><td class="td_grade" style="width:3%;border: none;border-left: 1px solid;display: none;">' + thLG + '</td></tr>');
                    }
                }
            });
            //--Life Skill (End Here)--//

            //--Total Of 1ST Semester--//
            $(".tableTop").append('<tr class="custom_borderheading" style="height:25px;"><td style="width:34%;padding: 3px;" colspan="2">Total</td><td class="td_credits" style="display:none;">' + data.responseValue.marksDetails1[0].creditSum + '</td><td>' + data.responseValue.studentDetails[0].externalTotal + '</td><td>' + data.responseValue.studentDetails[0].internalTotal + '</td><td>' + (data.responseValue.studentDetails[0].internalTotal + data.responseValue.studentDetails[0].externalTotal) + '</td><td>' + data.responseValue.studentDetails[0].externalObt + '</td><td>' + data.responseValue.studentDetails[0].internalObt + '</td><td>' + (data.responseValue.studentDetails[0].externalObt + data.responseValue.studentDetails[0].internalObt) + '</td><td colspan="2" class="td_grade" style="display:none;"></td></tr>');

            // SECOND SEM (START HERE)
            // For Complusary Subject (Start Here)
            if (b >= 31) {
                $('.td_credits').show();
                $('.td_grade').show();
                $('.headcls').attr('colspan', 11);
            }
            else {
                $('.td_credits').hide();
                $('.td_grade').hide();
                $('.headcls').attr('colspan', 8);
            }
            $(".tableTop1").append('<tr class="custom_borderheading" style="text-align: left;text-decoration: underline;font-weight: bold!important;"><td style="width:30%;padding:2px;padding-left:1%!important"><span style="font-size:12px!important;padding-left:3%">Compulsory Course:</span></td><td ></td><td class="td_credits" style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');
            $.each(data.responseValue.marksDetails2, function (i, val) {
                var tbody = $('#table1').children('tbody');
                thPaperCode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prPaperCode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                var table = tbody.length ? tbody : $('#table1');
                var thLG = '';
                var thLG = '';
                if (val.subjectSubType == "1") {
                   if (val.isTheory > 0) {
                      if (val.thStatus == 'A') {
                        var thObt = "A"
                    }
                      if (val.thStatus == 'D') {
                        var thObt = "D"
                    }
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
                      if (val.thGradepoint == '10') {
                        thLG = 'O';
                    }
                      if (val.thGradepoint == '9') {
                        thLG = 'A+';

                    }
                      if (val.thGradepoint == '8') {
                        thLG = 'A';
                    }
                      if (val.thGradepoint == '7') {
                        thLG = 'B+';
                    }
                      if (val.thGradepoint == '6') {
                        thLG = 'B';
                    }
                      if (val.thGradepoint == '5') {
                        thLG = 'C';
                    }
                      if (val.thGradepoint == '0') {
                        thLG = 'F';
                    }
                      if (b >= 31) {
                        $('.td_credits').show();
                        $('.td_grade').show();
                        $('.headcls').attr('colspan', 11);
                    }
                      else {
                        $('.td_credits').hide();
                        $('.td_grade').hide();
                        $('.headcls').attr('colspan', 8);
                    }
                      $("#table1").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: none;padding-left: 2%;">' + val.subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thPaperCode + '</td><td class="td_credits" style="width:5%;border: none;border-left: 1px solid;display: none">' + val.thCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thMax + '</td><td style="width:5%;border:none">' + val.thIAMax + '</td><td style="width:5%;border:none">' + (val.thMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:5%;">' + thIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid;text-align:left; padding-left:8px;">' + (val.thTotal + ' ' + val.thd) + '</td><td class="td_grade" style="width:3%;border:none;display: none">' + val.thGradepoint + '</td><td class="td_grade" style="width:3%;border: none;border-left: 1px solid;display: none">' + thLG + '</td></tr>');
                   }
                }
            });
              // For Compulsory Subject (End Here)
            // For Core Subject (Start Here)
             // Core (Theory)
            var flag = false;
            $.each(data.responseValue.marksDetails2, function (i, val) {
                var tbody = $('#table1').children('tbody');
                thPaperCode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prPaperCode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                var table = tbody.length ? tbody : $('#table1');
                var thLG = '';
                if (val.subjectSubType == "2") {
                    if (val.isTheory > 0) {
                        if (val.thStatus == 'A') {
                            var thObt = "A"
                        }
                        if (val.thStatus == 'D') {
                            var thObt = "D"
                        }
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
                        if (val.thGradepoint == '10') {
                            thLG = 'O';
                        }
                        if (val.thGradepoint == '9') {
                            thLG = 'A+';

                        }
                        if (val.thGradepoint == '8') {
                            thLG = 'A';
                        }
                        if (val.thGradepoint == '7') {
                            thLG = 'B+';
                        }
                        if (val.thGradepoint == '6') {
                            thLG = 'B';
                        }
                        if (val.thGradepoint == '5') {
                            thLG = 'C';
                        }
                        if (val.thGradepoint == '0') {
                            thLG = 'F';
                        }
                        if (b >= 31) {
                            $('.td_credits').show();
                            $('.td_grade').show();
                            $('.headcls').attr('colspan', 11);
                        }
                        else {
                            $('.td_credits').hide();
                            $('.td_grade').hide();
                            $('.headcls').attr('colspan', 8);
                        }
                        if (flag == false) {
                            flag = true;
                            $(".tableTop1").append('<tr class="custom_border" style="text-align: left;text-decoration: underline;font-weight: bold;"><td style="width:30%;padding: 3px;padding-left:1%!important"><span style="font-size:12px!important;padding-left:3%">Core Course:</span></td><td></td><td class="td_credits" style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td class="td_grade" style="display:none;"></td><td class="td_grade" style="display:none;"></td></tr>');
                            $(".tableTop1").append('<tr class="custom_border"><td style="width:34%;padding: 3px;">Theory</td><td></td><td class="td_credits" style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td class="td_grade" style="display:none;"></td><td class="td_grade" style="display:none;"></td></tr>');
                        }
                        $("#table1").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: none;padding-left: 2%;">' + val.subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thPaperCode + '</td><td class="td_credits" style="width:5%;border: none;border-left: 1px solid;display: none">' + val.thCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thMax + '</td><td style="width:5%;border:none">' + val.thIAMax + '</td><td style="width:5%;border:none">' + (val.thMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:5%;">' + thIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid;text-align:left; padding-left:8px;">' + (val.thTotal + ' ' + val.thd) + '</td><td class="td_grade" style="width:3%;border:none;display: none">' + val.thGradepoint + '</td><td class="td_grade" style="width:3%;border: none;border-left: 1px solid;display: none">' + thLG + '</td></tr>');

                    }
                }
            });
            //--Core (Practical)--//
            var flag = false;
            $.each(data.responseValue.marksDetails2, function (i, val) {
                thPaperCode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prPaperCode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                var prLG = '';
                if (val.subjectSubType == "2") {
                    if (val.isPractical > 0) {
                       if (val.prStatus == 'A') {
                        var prObt = "A"
                    }
                       if (val.prStatus == 'D') {
                        var prObt = "D"
                    }
                       if (val.prStatus == 'NA') {
                        var prObt = "NA"
                        var prMax = "NA"

                    }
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
                        if (val.prGradepoint == '10') {
                            prLG = 'O';
                        }
                        if (val.prGradepoint == '9') {
                            prLG = 'A+';

                        }
                        if (val.prGradepoint == '8') {
                            prLG = 'A';
                        }
                        if (val.prGradepoint == '7') {
                            prLG = 'B+';
                        }
                        if (val.prGradepoint == '6') {
                            prLG = 'B';
                        }
                        if (val.prGradepoint == '5') {
                            prLG = 'C';
                        }
                        if (val.prGradepoint == '0') {
                            prLG = 'F';
                        }
                        if (b >= 31) {
                            $('.td_credits').show();
                            $('.td_grade').show();
                            $('.headcls').attr('colspan', 11);
                        }
                        else {
                            $('.td_credits').hide();
                            $('.td_grade').hide();
                            $('.headcls').attr('colspan', 8);
                        }
                        if (flag == false) {

                            flag = true;
                            $(".tableTop1").append('<tr class="custom_border"><td style="width:30%;padding: 3px;">Practical</td><td></td><td class="td_credits" style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td class="td_grade" style="display:none;"></td><td class="td_grade" style="display:none;"></td></tr>');
                        }
                        $("#table1").append('<tr class="marks"><td style="width:30%;border: none;border-left: none;text-align: left;padding-left: 2%;">' + val.subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + prPaperCode + '</td><td class="td_credits" style="width:5%;border: none;border-left: 1px solid;display: none">' + val.prCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + prMax + '</td><td style="width:5%">' + val.prIAMax + '</td><td style="width:5%;border-right-color: black">' + (val.prMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + prObt + '</td><td style="width:5%;">' + prIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid;text-align:left; padding-left:8px;">' + (val.prTotal + ' ' + val.prd) + '</td><td class="td_grade" style="width:3%;border:none;display: none">' + val.prGradepoint + '</td><td class="td_grade" style="width:3%;border: none;border-left: 1px solid;display: none">' + prLG + '</td></tr>');
                    }
                }
            });
             //--For Core Subject (End Here)--//
             //--Creative Suubject (Start Here)--//
            var flag = false;
            $.each(data.responseValue.marksDetails2, function (i, val) {
                thPaperCode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prPaperCode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                var thLG = '';
                if (val.subjectSubType == "3") {
                    if (val.isTheory > 0) {
                        if (val.thMax == "0") {
				            var thObt = "NA"
                            var thMax = "NA"
                        }
                        else {
                            var thMax = val.thMax;
                        }
                        if (val.thStatus == "NA") {
                            var thObt = "NA"
                        }
                        if (val.thStatus == 'A') {
                            var thObt = "A"
                        }
                        if (val.thStatus == 'D') {
                            var thObt = "D"
                        }
                        if (val.thStatus == 'P' || val.thStatus == '') {
                            var thObt = val.thObt
                        }
                        if (val.thIAStatus == 'A') {
                            var thIAObt = "A"
                        }
                        if (val.thIAStatus == 'D') {
                            var thIAObt = "D"
                        }
                        if (val.thIAStatus == 'NA') {
                            var thIAObt = "NA"
                        }
                        if (val.thIAStatus == 'P' || val.thIAStatus == '') {
                            var thIAObt = val.thIAObt
                        }
                        if (val.thGradepoint == '10') {
                            thLG = 'O';
                        }
                        if (val.thGradepoint == '9') {
                            thLG = 'A+';

                        }
                        if (val.thGradepoint == '8') {
                            thLG = 'A';
                        }
                        if (val.thGradepoint == '7') {
                            thLG = 'B+';
                        }
                        if (val.thGradepoint == '6') {
                            thLG = 'B';
                        }
                        if (val.thGradepoint == '5') {
                            thLG = 'C';
                        }
                        if (val.thGradepoint == '0') {
                            thLG = 'F';
                        }
                        if (b >= 31) {
                            $('.td_credits').show();
                            $('.td_grade').show();
                            $('.headcls').attr('colspan', 11);
                        }
                        else {
                            $('.td_credits').hide();
                            $('.td_grade').hide();
                            $('.headcls').attr('colspan', 8);
                        }
                        if (flag == false) {
                            flag = true;
                            $(".tableTop1").append('<tr class="custom_border" style="text-align: left;text-decoration: underline;font-weight: bold;"><td style="width:30%;padding: 3px;padding-left:1%!important"><span style="font-size:12px!important; padding-left:3%">Creative Course:</span></td><td></td><td class="td_credits" style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td class="td_grade" style="display:none;"></td><td class="td_grade" style="display:none;"></td></tr>');
                        }
                        $("#table1").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: none;padding-left: 2%;">' + val.subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thPaperCode + '</td><td class="td_credits" style="width:5%;border: none;border-left: 1px solid;display: none">' + val.thCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thMax + '</td><td style="width:5%;border:none">' + val.thIAMax + '</td><td style="width:5%;border:none">' + (val.thMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:5%;">' + thIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid;text-align:left; padding-left:8px;">' + (val.thTotal + ' ' + val.thd) + '</td><td class="td_grade" style="width:3%;border:none;display: none">' + val.thGradepoint + '</td><td class="td_grade" style="width:3%;border: none;border-left: 1px solid;display: none">' + thLG + '</td></tr>');
                    }
                }
            });
            //End Creative Subject
            //Start Life Skill
            var flag = false;
            $.each(data.responseValue.marksDetails2, function (i, val) {
                thPaperCode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prPaperCode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                var thLG = '';
                if (val.subjectSubType == "4") {
                    if (val.isTheory > 0) {
                        if (val.thMax != "0") {
                            var thMax = val.thMax
                        }
                        else {
				            var thObt = "NA"
                            var thMax = "NA"
                        }
                        if (val.thStatus == 'A') {
                            var thObt = "A"
                        }
                        if (val.thStatus == "NA") {
                            var thObt = "NA"
                        }
                        if (val.thStatus == 'D') {
                            var thObt = "D"
                        }
                        if (val.thStatus == 'P' || val.thStatus == '') {
                            var thObt = val.thObt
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
                        if (val.thGradepoint == '10') {
                            thLG = 'O';
                        }
                        if (val.thGradepoint == '9') {
                            thLG = 'A+';
                        }
                        if (val.thGradepoint == '8') {
                            thLG = 'A';
                        }
                        if (val.thGradepoint == '7') {
                            thLG = 'B+';
                        }
                        if (val.thGradepoint == '6') {
                            thLG = 'B';
                        }
                        if (val.thGradepoint == '5') {
                            thLG = 'C';
                        }
                        if (val.thGradepoint == '0') {
                            thLG = 'F';
                        }
                        if (b >= 31) {
                            $('.td_credits').show();
                            $('.td_grade').show();
                            $('.headcls').attr('colspan', 11);
                        }
                        else {
                            $('.td_credits').hide();
                            $('.td_grade').hide();
                            $('.headcls').attr('colspan', 8);
                        }
                        if (flag == false) {
                            flag = true;
                            $(".tableTop1").append('<tr class="custom_border" style="text-align: left;text-decoration: underline;font-weight: bold;"><td style="width:30%;padding: 3px;padding-left:1%!important"><span style="font-size:12px!important;padding-left:3%">Life Skill:</span></td><td ></td><td class="td_credits" style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td class="td_grade" style="display:none;"></td><td class="td_grade" style="display:none;"></td></tr>');
                        }
                        $("#table1").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: none;padding-left: 2%;">' + val.subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thPaperCode + '</td><td class="td_credits" style="width:5%;border: none;border-left: 1px solid;display: none">' + val.thCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thMax + '</td><td style="width:5%;border:none">' + val.thIAMax + '</td><td style="width:5%;border:none">' + (val.thMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:5%;">' + thIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid;text-align:left; padding-left:8px;">' + (val.thTotal + ' ' + val.thd) + '</td><td class="td_grade" style="width:3%;border:none;display: none">' + val.thGradepoint + '</td><td class="td_grade" style="width:3%;border: none;border-left: 1px solid;display: none">' + thLG + '</td></tr>');
                    }
                }
            });
            //--Life Skill (Start Here)--//
            //--Total Of 2 Semester--//
            $(".tableTop1").append('<tr class="custom_borderheading" style="height:25px;"><td colspan="2" style="width:30%;padding: 3px;">Total</td><td class="td_credits" style="display:none;">' + data.responseValue.marksDetails2[0].creditSum + '</td><td>' + data.responseValue.studentDetails[0].externalTotal2 + '</td><td>' + data.responseValue.studentDetails[0].internalTotal2 + '</td><td>' + (data.responseValue.studentDetails[0].internalTotal2 + data.responseValue.studentDetails[0].externalTotal2) + '</td><td>' + data.responseValue.studentDetails[0].externalObt2 + '</td><td>' + data.responseValue.studentDetails[0].internalObt2 + '</td><td>' + (data.responseValue.studentDetails[0].externalObt2 + data.responseValue.studentDetails[0].internalObt2) + '</td><td colspan="2" class="td_grade" style="display:none;"></td></tr>');

            if (b >= 31) {
                $('.td_credits').show();
                $('.td_grade').show();
                $('.headcls').attr('colspan', 11);
            }
            else {
                $('.td_credits').hide();
                $('.td_grade').hide();
                $('.headcls').attr('colspan', 8);
            }


            $("#dtStudentMarksUpdate thead #head").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Semester</td>');
            $("#dtStudentMarksUpdate thead #heading").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Marks Obt.</td>');
            $("#dtStudentMarksUpdate thead #totalMarks").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Max. Marks</td>');
            $('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Result</td>');

            $.each(data.responseValue.finalMarks, function (i, val) {
                // $(".prevExam").append('<tr><td>' + data.responseValue.finalMarks[0].semester + '</td></tr><tr><td>' + data.responseValue.finalMarks[0].totalObtain + '</td></tr>');

                var lastword = this.semesterId;

                let sem = this.semester;
                const mySem = sem.split(" ");
                let semester = mySem[0];
                var columns = '<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="td' + lastword + '">' + semester + '</td>';

                $("#dtStudentMarksUpdate thead #head").append(columns);

                var totalObt = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center">' + this.totalObtain+ '</td>';
                var totalMarks = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center">' +this.totalMarks + '</td>';
                $('#dtStudentMarksUpdate thead #heading').append(totalObt);
                $('#dtStudentMarksUpdate thead #totalMarks').append(totalMarks);

                var finalResult = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center;padding: 6px;">' + this.finalResult + '</td>';
                $('#dtStudentMarksUpdate tbody #grandResult').append(finalResult);

            });
            //When year  is final year then show division option otherwise division option will not show

 
                if (data.responseValue.studentDetails[0].isFinalYear == "1") {
                    /*alert(data.responseValue.finalMarks[0].grade);*/
                    $('#dtStudentMarksUpdate thead #head').append('<td style="font-size: 14px;border:1px solid;text-align:center;width: 17%;">Grand Total</td>');

                    $('#dtStudentMarksUpdate tbody #heading').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + '</td> <td rowspan="2" style="font-size: 12px;border:1px solid;text-align:center;vertical-align: middle">' + data.responseValue.finalMarks[0].grade + '</td>');

                    $('#dtStudentMarksUpdate tbody #totalMarks').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalMark + '</td> <td rowspan="2" style="font-size: 12px;border:1px solid;text-align:center;vertical-align: middle">' + data.responseValue.finalMarks[0].grade + '</td>');
                 /*   $('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + "/" + data.responseValue.finalMarks[0].grandTotalMark + '</td> <td rowspan="2" style="font-size: 12px;border:1px solid;text-align:center;vertical-align: middle">' + data.responseValue.finalMarks[0].grade + '</td>');*/

                    $('#dtStudentMarksUpdate tbody grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td>');

                    $('#dtStudentMarksUpdate thead #head').append('<td style="font-size: 14px;border:1px solid;text-align:center;width: 17%;" >Division</td>');

                }

                else {
                    $('#dtStudentMarksUpdate thead #head').append('<td style="font-size: 14px;border:1px solid;text-align:center;width: 17%;">Grand Total</td>');

                    $('#dtStudentMarksUpdate thead #heading').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain +'</td>');

                    $('#dtStudentMarksUpdate thead #totalMarks').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalMark + '</td>');
                    $('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td>');


                }
            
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
            finalResult: allresult[i] || null
        }
        console.log(obj);
        //die();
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