// JavaScript source code


var fifthSem = ""; var examType = ""; var totalObt2 = ""; var totalMarks2 = ""; var totalObt = ""; var totalMarks = ""; var grandresult = ""; var result = ""; var result2 = ""; var sixthsem = ""; var SGPA1 = ""; var SGPA2 = ""; var creditSum1 = ""; var creditSum2 = "";
var studentId = "";

var getStudentMarksDetails = function () {
   //var url_string = window.location.href; //window.location.href
    //var url = new URL(url_string);
    //var enr = url.searchParams.get("enr");
    //var s = url.searchParams.get("s");
    //var c = url.searchParams.get("c");
    //var year = url.searchParams.get("yr");
    //alert(enr);
    //alert(s);
    //alert(c);
    //alert(sem);
    //var enr = 2019080101004;
    //var c = 58;
    //var s = 28;
    //var batch = 8;
    // var year= 3;
    var obj = {
        enrollmentNo: enr,
        yearId: year,
        sessionId: s,
        courseId: c,
        batchId: batch 
    }
    //console.log(obj);
    $.ajax({
        url: baseURL + "MarksheetLibreralArts/GetLibrealArtMarksheetThird",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            console.log(data);
            fifthSem = data.responseValue.studentDetails[0].fifthSemId;
            sixthsem = data.responseValue.studentDetails[0].sixthSemId;
            examType = data.responseValue.studentDetails[0].examType; totalObt
            totalMarks = data.responseValue.studentDetails[0].totalMarks;
            totalObt = data.responseValue.studentDetails[0].totalObt;
            totalMarks2 = data.responseValue.studentDetails[0].totalMarks2;
            totalObt2 = data.responseValue.studentDetails[0].totalObt2;
            grandresult = data.responseValue.studentDetails[0].grandresult;
            result = data.responseValue.studentDetails[0].result;
            result2 = data.responseValue.studentDetails[0].result2;
            SGPA1 = data.responseValue.marksDetails1[0].SGPA;
            SGPA2 = data.responseValue.marksDetails2[0].SGPA;
            creditSum1 = data.responseValue.marksDetails1[0].creditSum;
            creditSum2 = data.responseValue.marksDetails2[0].creditSum;
            studentId = data.responseValue.studentDetails[0].id;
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
            $('#carryover1').html(data.responseValue.studentDetails[0].fifthSemFailCount);
            $('#carryover2').html(data.responseValue.studentDetails[0].sixthSemFailCount);
            $('#carrycode1').html(data.responseValue.studentDetails[0].fifthSemFailCode);
            $('#carrycode2').html(data.responseValue.studentDetails[0].sixthSemFailCode);
            $('#gracemarks').html(data.responseValue.studentDetails[0].graceMarks);
            $('#gracemarkscode').html(data.responseValue.studentDetails[0].graceSubjectCode);
            $('#fifthSem').html(data.responseValue.studentDetails[0].fifthSemester);
            $('#sixthsem').html(data.responseValue.studentDetails[0].sixthSemester);
            $('#result1').html(data.responseValue.studentDetails[0].result);
            $('#result2').html(data.responseValue.studentDetails[0].result2);
            $('#grandresult').html(data.responseValue.studentDetails[0].grandresult);
            $('#course').html(data.responseValue.studentDetails[0].course);
            $('#collegeName').html(data.responseValue.studentDetails[0].collegeName);
            $('#semester').html(data.responseValue.studentDetails[0].semester);
            //$('#batch').html(data.responseValue.studentDetails[0].examMonthYear);
            $('#batch').html(data.responseValue.studentDetails[0].batch);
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
             //---COMPULSORY SUBJECT---//
            $(".tableTop").append('<tr class="custom_borderheading" style="text-align: left;text-decoration: underline;font-weight: bold!important;"><td style="width:30%;padding:2px;"><span style="font-size:12px!important">Compulsory Course:</span></td><td></td><td style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td  style="display:none;"></td><td  style="display:none;"></td></tr>');
            $.each(data.responseValue.marksDetails1, function (i, val) {
                var tbody = $('#table').children('tbody');
                thPaperCode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prPaperCode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                var table = tbody.length ? tbody : $('#table');
                //var thLG = '';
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
                        //if (val.thGradepoint == '10') {
                        //    thLG = 'O';
                        //}
                        //if (val.thGradepoint == '9') {
                        //    thLG = 'A+';
                           
                        //}
                        //if (val.thGradepoint == '8') {
                        //    thLG = 'A';
                        //}
                        //if (val.thGradepoint == '7') {
                        //    thLG = 'B+';
                        //}
                        //if (val.thGradepoint == '6') {
                        //    thLG = 'B';
                        //}
                        //if (val.thGradepoint == '5') {
                        //    thLG = 'C';
                        //}
                        //if (val.thGradepoint == '0') {
                        //    thLG = 'F';
                        //}
                        $("#table").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: 1px solid;padding-left: 5px;">' +val.subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thPaperCode + '</td><td style="width:5%;border: none;border-left: 1px solid;display: none;">' + val.thCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + val.thMax + '</td><td style="width:5%;border:none">' + val.thIAMax + '</td><td style="width:5%;border:none">' + (val.thMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:5%;">' + thIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid; text-align:left; padding-left:8px;">' + (val.thTotal + ' ' + val.thd) + '</td><td style="width:3%;border:none;display: none">' + val.thGradepoint + '</td><td style="width:3%;border: none;border-left: 1px solid;display: none;">' + 'thLG' + '</td></tr>');
                    }
                }
            });
            //---CORE THEORY MAJOR---//
            var flag = false;
            var flag1 = false;
            $.each(data.responseValue.marksDetails1, function (i, val) {
                var tbody = $('#table').children('tbody');
                thpapercode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prpapercode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                var table = tbody.length ? tbody : $('#table');
                //var thLG = '';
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
                        //if (val.thGradepoint == '10') {
                        //    thLG = 'O';
                        //}
                        //if (val.thGradepoint == '9') {
                        //    thLG = 'A+';

                        //}
                        //if (val.thGradepoint == '8') {
                        //    thLG = 'A';
                        //}
                        //if (val.thGradepoint == '7') {
                        //    thLG = 'B+';
                        //}
                        //if (val.thGradepoint == '6') {
                        //    thLG = 'B';
                        //}
                        //if (val.thGradepoint == '5') {
                        //    thLG = 'C';
                        //}
                        //if (val.thGradepoint == '0') {
                        //    thLG = 'F';
                        //}
                        if (flag == false) {
                            flag = true;
                            $(".tableTop").append('<tr class="custom_border"  style="text-align: left;text-decoration: underline;font-weight: bold;"><td style="width:34%;padding: 3px;"><span style="font-size:12px!important">Core Course:</span></td><td></td><td  style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');

                            $(".tableTop").append('<tr class="custom_border"><td style="width:34%;padding: 3px;text-align:center;text-align:center;text-align:center;text-align:center;">Theory</td><td></td><td style="display:none;" ></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');
                        }
                        if (val.isMajor == 1) {
                          if (flag1 == false) {
                              flag1 = true;
                              $(".tableTop").append('<tr class="custom_border"><td style="width:34%;padding: 3px;"> ' + "Major: " + val.courseGroupName + '</td><td></td><td style="display:none;" ></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');
                              
                          }
                            $("#table").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: 1px solid;padding-left: 5px;">' + val.subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thPaperCode + '</td><td style="width:5%;border: none;border-left: 1px solid;display: none">' + val.thCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + val.thMax + '</td><td style="width:5%;border:none">' + val.thIAMax + '</td><td style="width:5%;border:none">' + (val.thMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:5%;">' + thIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid;  text-align:left; padding-left:8px;">' + (val.thTotal + ' ' + val.thd) + '</td><td style="width:3%;border:none;display: none">' + val.thGradepoint + '</td><td style="width:3%;border: none;border-left: 1px solid;display: none;">' + 'A' + '</td></tr>');
                        }
                    }
                }
            });
            //---CORE THEORY MINOR---//
            var flag = false;
            var j = 0;
            var flag4 = false;
            $.each(data.responseValue.marksDetails1, function (i, val) {
                var tbody = $('#table').children('tbody');
                thpapercode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prpapercode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                var table = tbody.length ? tbody : $('#table');
                //var thLG = '';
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
                        //if (val.thGradepoint == '10') {
                        //    thLG = 'O';
                        //}
                        //if (val.thGradepoint == '9') {
                        //    thLG = 'A+';

                        //}
                        //if (val.thGradepoint == '8') {
                        //    thLG = 'A';
                        //}
                        //if (val.thGradepoint == '7') {
                        //    thLG = 'B+';
                        //}
                        //if (val.thGradepoint == '6') {
                        //    thLG = 'B';
                        //}
                        //if (val.thGradepoint == '5') {
                        //    thLG = 'C';
                        //}
                        //if (val.thGradepoint == '0') {
                        //    thLG = 'F';
                        //}
                        if (val.isMajor == 0) {
                            $(".tableTop").append('<tr class="custom_border"><td style="width:34%;padding: 3px;">  ' + "Minor " + (j + 1) + ":" + " " + val.courseGroupName + '</td><td></td><td style="display:none;" ></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');
                           
                            $("#table").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: 1px solid;padding-left: 5px;">' + val.subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thPaperCode + '</td><td style="width:5%;border: none;border-left: 1px solid;display: none">' + val.thCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + val.thMax + '</td><td style="width:5%;border:none">' + val.thIAMax + '</td><td style="width:5%;border:none">' + (val.thMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:5%;">' + thIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid;  text-align:left; padding-left:8px;">' + (val.thTotal + ' ' + val.thd) + '</td><td style="width:3%;border:none;display: none">' + val.thGradepoint + '</td><td style="width:3%;border: none;border-left: 1px solid;display: none;">' + 'thLG' + '</td></tr>');
                            j++;
                        }
                        
                    }
                }
            });
            //--CORE PRACTICAL MAJOR--//
            var j = 0;
            var flag = false;
            $.each(data.responseValue.marksDetails1, function (i, val) {
                thpapercode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prpapercode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                //var prLG = '';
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
                        //if (val.prGradepoint == '10') {
                        //    prLG = 'O';
                        //}
                        //if (val.prGradepoint == '9') {
                        //    prLG = 'A+';

                        //}
                        //if (val.prGradepoint == '8') {
                        //    prLG = 'A';
                        //}
                        //if (val.prGradepoint == '7') {
                        //    prLG = 'B+';
                        //}
                        //if (val.prGradepoint == '6') {
                        //    prLG = 'B';
                        //}
                        //if (val.prGradepoint == '5') {
                        //    prLG = 'C';
                        //}
                        //if (val.prGradepoint == '0') {
                        //    prLG = 'F';
                        //}

                        if (flag == false) {
                            flag = true;
                            $(".tableTop").append('<tr class="custom_border"><td style="width:34%;padding: 3px;text-align:center;">Practical</td><td></td><td style="display:none;" ></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');
                        }
                        if (val.isMajor == 1) {
                            if (flag4 == false) {
                                flag4 = true;
                                $(".tableTop").append('<tr class="custom_border"><td style="width:34%;padding: 3px;"> ' + "Major: " + val.courseGroupName + '</td><td></td><td style="display:none;" ></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');
                            }
                            $(".tableTop").append('<tr class="marks"><td style="width:34%;border: none;border-left: 1px solid;text-align: left;padding-left: 5px;">' + val.subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + prPaperCode + '</td><td style="width:5%;border: none;border-left: 1px solid;display: none">' + val.prCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + prMax + '</td><td style="width:5%">' + prIAMax + '</td><td style="width:5%;border-right-color: black">' + (val.prMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + prObt + '</td><td style="width:5%;">' + prIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid; text-align:left; padding-left:8px;">' + (val.prTotal + ' ' + val.prd) + '</td><td style="width:3%;border:none;display: none">' + val.prGradepoint + '</td><td style="width:3%;border: none;border-left: 1px solid;display: none">' + 'prLG' + '</td></tr>');
                        }
                    }
                }
            });
            //--CORE PRACTICAL MINOR--//
            var flag = false;
            var a = 0;
            $.each(data.responseValue.marksDetails1, function (i, val) {
                thpapercode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prpapercode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                //var prLG = '';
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
                        //if (val.prGradepoint == '10') {
                        //    prLG = 'O';
                        //}
                        //if (val.prGradepoint == '9') {
                        //    prLG = 'A+';

                        //}
                        //if (val.prGradepoint == '8') {
                        //    prLG = 'A';
                        //}
                        //if (val.prGradepoint == '7') {
                        //    prLG = 'B+';
                        //}
                        //if (val.prGradepoint == '6') {
                        //    prLG = 'B';
                        //}
                        //if (val.prGradepoint == '5') {
                        //    prLG = 'C';
                        //}
                        //if (val.prGradepoint == '0') {
                        //    prLG = 'F';
                        //}
                        if (val.isMajor == 0) {
                            $(".tableTop").append('<tr class="custom_border"><td style="width:34%;padding: 3px;">  ' + "Minor " + (a + 1) + ":" + " " + val.courseGroupName +'</td><td></td><td style="display:none;" ></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');
                            
                            $(".tableTop").append('<tr class="marks"><td style="width:34%;border: none;border-left: 1px solid;text-align: left;padding-left: 5px;">' + val.subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + prPaperCode + '</td><td style="width:5%;border: none;border-left: 1px solid;display: none">' + val.prCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + prMax + '</td><td style="width:5%">' + prIAMax + '</td><td style="width:5%;border-right-color: black">' + (val.prMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + prObt + '</td><td style="width:5%;">' + prIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid; text-align:left; padding-left:8px;">' + (val.prTotal + ' ' + val.prd) + '</td><td style="width:3%;border:none;display: none">' + val.prGradepoint + '</td><td style="width:3%;border: none;border-left: 1px solid;display: none">' + 'A' + '</td></tr>');
                            a++;
                        }
                    }
                }
            });
            //--START CREATIVE SUBJECT--//
            var flag = false;
            $.each(data.responseValue.marksDetails1, function (i, val) {
                thpapercode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prpapercode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                //var thLG = '';
                if (val.subjectSubType == "3") {
                    if (val.isTheory > 0) {
                        if (val.thMax == "0") {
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
                        //if (val.thGradepoint == '10') {
                        //    thLG = 'O';
                        //}
                        //if (val.thGradepoint == '9') {
                        //    thLG = 'A+';

                        //}
                        //if (val.thGradepoint == '8') {
                        //    thLG = 'A';
                        //}
                        //if (val.thGradepoint == '7') {
                        //    thLG = 'B+';
                        //}
                        //if (val.thGradepoint == '6') {
                        //    thLG = 'B';
                        //}
                        //if (val.thGradepoint == '5') {
                        //    thLG = 'C';
                        //}
                        //if (val.thGradepoint == '0') {
                        //    thLG = 'F';
                        //}
                        if (flag == false) {
                            flag = true;
                            $(".tableTop").append('<tr class="custom_border" style="text-align: left;text-decoration: underline;font-weight: bold;"><td style="width:34%;padding: 3px;"><span style="font-size:12px!important">Creative Course:</span></td><td></td><td  style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');
                        }
                        $("#table").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: 1px solid;padding-left: 5px;">' + val.subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thPaperCode + '</td><td style="width:5%;border: none;border-left: 1px solid;display: none">' + val.thCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thMax + '</td><td style="width:5%;border:none">' + val.thIAMax + '</td><td style="width:5%;border:none">' + (val.thMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:5%;">' + thIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid;  text-align:left;padding-left:8px;">' + (val.thTotal + ' ' + val.thd) + '</td><td style="width:3%;border:none;display: none">' + val.thGradepoint + '</td><td style="width:3%;border: none;border-left: 1px solid;display: none">' + 'thLG' + '</td></tr>');
                    }
                }
            });
            //--END CREATIVE SUBJECT--//
            //--START LIFE SKILL--//
            var flag = false;
            $.each(data.responseValue.marksDetails1, function (i, val) {
                thpapercode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prpapercode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                //var thLG = '';
                if (val.subjectSubType == "4") {
                    if (val.isTheory > 0) {
                        if (val.thMax != "0") {
                            var thMax = val.thMax
                        }
                        else {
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
                        //if (val.thGradepoint == '10') {
                        //    thLG = 'O';
                        //}
                        //if (val.thGradepoint == '9') {
                        //    thLG = 'A+';

                        //}
                        //if (val.thGradepoint == '8') {
                        //    thLG = 'A';
                        //}
                        //if (val.thGradepoint == '7') {
                        //    thLG = 'B+';
                        //}
                        //if (val.thGradepoint == '6') {
                        //    thLG = 'B';
                        //}
                        //if (val.thGradepoint == '5') {
                        //    thLG = 'C';
                        //}
                        //if (val.thGradepoint == '0') {
                        //    thLG = 'F';
                        //}
                        if (flag == false) {
                            flag = true;
                            $(".tableTop").append('<tr class="custom_border" style="text-align: left;text-decoration: underline;font-weight: bold;"><td style="width:34%;padding: 3px;"><span style="font-size:12px!important;">Life Skill:</span></td><td></td><td   style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');
                        }
                        $("#table").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: 1px solid;padding-left: 5px;">' + val.subjectName + ' </td><td style="width:5%;border: none;border-left: 1px solid;">' + thPaperCode + '</td><td style="width:5%;border: none;border-left: 1px solid;display: none">' + val.thCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thMax + '</td><td style="width:5%;border:none">' + val.thIAMax + '</td><td style="width:5%;border:none">' + (val.thMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:5%;">' + thIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid;  text-align:left; padding-left:8px;">' + (val.thTotal + ' ' + val.thd) + '</td><td style="width:3%;border:none;display: none;">' + val.thGradepoint + '</td><td style="width:3%;border: none;border-left: 1px solid;display: none;">' + 'thLG' + '</td></tr>');
                    }
                }
            });
            //--END LIFE SKILL--//
            //---TOTAL( FIFTH SEMESTER )---//
            $(".tableTop").append('<tr class="custom_borderheading" style="height:25px;"><td style="width:34%;padding: 3px;" colspan="2">Total</td><td style="display:none;">' + data.responseValue.marksDetails1[0].creditSum + '</td><td>' + data.responseValue.studentDetails[0].externalTotal + '</td><td>' + data.responseValue.studentDetails[0].internalTotal + '</td><td>' + (data.responseValue.studentDetails[0].internalTotal + data.responseValue.studentDetails[0].externalTotal) + '</td><td>' + data.responseValue.studentDetails[0].externalObt + '</td><td>' + data.responseValue.studentDetails[0].internalObt + '</td><td>' + (data.responseValue.studentDetails[0].externalObt + data.responseValue.studentDetails[0].internalObt) + '</td><td colspan="2" style="display:none;"></td></tr>');
         //--------------------------------------------------SECOND SEMESTER----------------------------------------------------------//
            $(".tableTop1").append('<tr class="custom_borderheading" style="text-align: left;text-decoration: underline;font-weight: bold!important;"><td style="width:30%;padding:2px;padding-left:1%!important"><span style="font-size:12px!important;padding-left:3%">Compulsory Course:</span></td><td ></td><td style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');
             //---COMPULSORY SUBJECT---//
            $.each(data.responseValue.marksDetails2, function (i, val) {
                var tbody = $('#table1').children('tbody');
                thPaperCode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prPaperCode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                var table = tbody.length ? tbody : $('#table1');
                //var thLG = '';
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
                        //if (val.thGradepoint == '10') {
                        //    thLG = 'O';
                        //}
                        //if (val.thGradepoint == '9') {
                        //    thLG = 'A+';
                           
                        //}
                        //if (val.thGradepoint == '8') {
                        //    thLG = 'A';
                        //}
                        //if (val.thGradepoint == '7') {
                        //    thLG = 'B+';
                        //}
                        //if (val.thGradepoint == '6') {
                        //    thLG = 'B';
                        //}
                        //if (val.thGradepoint == '5') {
                        //    thLG = 'C';
                        //}
                        //if (val.thGradepoint == '0') {
                        //    thLG = 'F';
                        //}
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

                       $("#table1").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: none;padding-left: 2%;">' + val.subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thPaperCode + '</td><td style="width:5%;border: none;border-left: 1px solid;display: none">' + val.thCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thMax + '</td><td style="width:5%;border:none">' + val.thIAMax + '</td><td style="width:5%;border:none">' + (val.thMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:5%;">' + thIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid;text-align:left; padding-left:8px;">' + (val.thTotal + ' ' + val.thd) + '</td><td style="width:3%;border:none;display: none">' + val.thGradepoint + '</td><td style="width:3%;border: none;border-left: 1px solid;display: none">' + 'thLG' + '</td></tr>');

                    }
                }
            });
            //--CORE-THEORY-MAJOR--//
            var flag = false;
            var flag3 = false;
            $.each(data.responseValue.marksDetails2, function (i, val) {
                var tbody = $('#table1').children('tbody');
                thPaperCode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prPaperCode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                var table = tbody.length ? tbody : $('#table1');
                //var thLG = '';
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
                        //if (val.thGradepoint == '10') {
                        //    thLG = 'O';
                        //}
                        //if (val.thGradepoint == '9') {
                        //    thLG = 'A+';

                        //}
                        //if (val.thGradepoint == '8') {
                        //    thLG = 'A';
                        //}
                        //if (val.thGradepoint == '7') {
                        //    thLG = 'B+';
                        //}
                        //if (val.thGradepoint == '6') {
                        //    thLG = 'B';
                        //}
                        //if (val.thGradepoint == '5') {
                        //    thLG = 'C';
                        //}
                        //if (val.thGradepoint == '0') {
                        //    thLG = 'F';
                        //}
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
                        if (flag == false) {
                            flag = true;
                            $(".tableTop1").append('<tr class="custom_border" style="text-align: left;text-decoration: underline;font-weight: bold;"><td style="width:30%;padding: 3px;padding-left:1%!important"><span style="font-size:12px!important;padding-left:3%">Core Course:</span></td><td></td><td style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');
                            $(".tableTop1").append('<tr class="custom_border"><td style="width:34%;padding: 3px;text-align:center;text-align:center;text-align:center; text-align:center;">Theory</td><td></td><td style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');
                        }
                        if (val.isMajor == 1) {
                            if (flag3 == false) {
                                flag3 = true;
                                $(".tableTop1").append('<tr class="custom_border"><td style="width:34%;padding: 3px;"> '+ "Major: " + val.courseGroupName + '</td><td></td><td style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');
                            } 
                            $("#table1").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: none;padding-left: 2%;">' + val.subjectName + ' </td><td style="width:5%;border: none;border-left: 1px solid;">' + thPaperCode + '</td><td style="width:5%;border: none;border-left: 1px solid;display: none">' + val.thCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thMax + '</td><td style="width:5%;border:none">' + val.thIAMax + '</td><td style="width:5%;border:none">' + (val.thMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:5%;">' + thIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid;text-align:left; padding-left:8px;">' + (val.thTotal + ' ' + val.thd) + '</td><td style="width:3%;border:none;display: none">' + val.thGradepoint + '</td><td style="width:3%;border: none;border-left: 1px solid;display: none">' + 'thLG' + '</td></tr>');
                        }

                    }
                }
            });
            //--CORE-THEORY-MINOR--//
            var b = 0;
            $.each(data.responseValue.marksDetails2, function (i, val) {
                var tbody = $('#table1').children('tbody');
                thPaperCode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prPaperCode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                var table = tbody.length ? tbody : $('#table1');
                //var thLG = '';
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
                        //if (val.thGradepoint == '10') {
                        //    thLG = 'O';
                        //}
                        //if (val.thGradepoint == '9') {
                        //    thLG = 'A+';

                        //}
                        //if (val.thGradepoint == '8') {
                        //    thLG = 'A';
                        //}
                        //if (val.thGradepoint == '7') {
                        //    thLG = 'B+';
                        //}
                        //if (val.thGradepoint == '6') {
                        //    thLG = 'B';
                        //}
                        //if (val.thGradepoint == '5') {
                        //    thLG = 'C';
                        //}
                        //if (val.thGradepoint == '0') {
                        //    thLG = 'F';
                        //}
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
                        if (val.isMajor == 0) {
                            
                            $(".tableTop1").append('<tr class="custom_border"><td style="width:34%;padding: 3px;">   ' + "Minor: " + (b + 1) + ":" + " " + val.courseGroupName + ' </td><td></td><td style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');
                          
                            $("#table1").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: none;padding-left: 2%;">' + val.subjectName + ' </td><td style="width:5%;border: none;border-left: 1px solid;">' + thPaperCode + '</td><td style="width:5%;border: none;border-left: 1px solid;display: none">' + val.thCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thMax + '</td><td style="width:5%;border:none">' + val.thIAMax + '</td><td style="width:5%;border:none">' + (val.thMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:5%;">' + thIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid;text-align:left; padding-left:8px;">' + (val.thTotal + ' ' + val.thd) + '</td><td style="width:3%;border:none;display: none">' + val.thGradepoint + '</td><td style="width:3%;border: none;border-left: 1px solid;display: none">' + 'thLG' + '</td></tr>');
                            b++;
                        }
                    }
                }
            });
           //--CORE-PRACTICAL MAJOR --//
            var flag = false;
            var flag5 = false;
            $.each(data.responseValue.marksDetails2, function (i, val) {
                thPaperCode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prPaperCode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                //var prLG = '';
                if (val.subjectSubType == "2") {
                    if (val.isPractical > 0) {
                        //console.log(data.responseValue);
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
                        if (val.prIAStatus == 'A') {
                            var prIAObt = "A"
                        }
                        if (val.prIAStatus == 'D') {
                            var prIAObt = "D"
                        }
                        //if (val.prGradepoint == '10') {
                        //    prLG = 'O';
                        //}
                        //if (val.prGradepoint == '9') {
                        //    prLG = 'A+';

                        //}
                        //if (val.prGradepoint == '8') {
                        //    prLG = 'A';
                        //}
                        //if (val.prGradepoint == '7') {
                        //    prLG = 'B+';
                        //}
                        //if (val.prGradepoint == '6') {
                        //    prLG = 'B';
                        //}
                        //if (val.prGradepoint == '5') {
                        //    prLG = 'C';
                        //}
                        //if (val.prGradepoint == '0') {
                        //    prLG = 'F';
                        //}
                        if (flag == false) {

                            flag = true;
                            //alert();
                            $(".tableTop1").append('<tr class="custom_border"><td style="width:30%;padding: 3px;text-align:center;">Practical</td><td></td><td style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');
                        }
                        if (val.isMajor == 1) {
                            if (flag5 == false) {
                                flag5 = true;
                                $(".tableTop1").append('<tr class="custom_border"><td style="width:30%;padding: 3px;">' + "Major " + val.courseGroupName + '</td><td></td><td style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');
                               
                            }
                            $("#table1").append('<tr class="marks"><td style="width:30%;border: none;border-left: none;text-align: left;padding-left: 2%;">' + val.subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + prPaperCode + '</td><td style="width:5%;border: none;border-left: 1px solid;display: none">' + val.prCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + prMax + '</td><td style="width:5%">' + val.prIAMax + '</td><td style="width:5%;border-right-color: black">' + (val.prMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + prObt + '</td><td style="width:5%;">' + prIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid;text-align:left; padding-left:8px;">' + (val.prTotal + ' ' + val.prd) + '</td><td style="width:3%;border:none;display: none">' + val.prGradepoint + '</td><td style="width:3%;border: none;border-left: 1px solid;display: none">' + 'prLG' + '</td></tr>');
                        }
                    }
                }
            });
             //--CORE-PRACTICAL MINOR --//
            var flag = false;
            var c = 0;
            $.each(data.responseValue.marksDetails2, function (i, val) {
                thPaperCode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prPaperCode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                var prLG = '';
                if (val.subjectSubType == "2") {
                    if (val.isPractical > 0) {
                        //console.log(data.responseValue);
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
                        if (val.prIAStatus == 'A') {
                            var prIAObt = "A"
                        }
                        if (val.prIAStatus == 'D') {
                            var prIAObt = "D"
                        }
                        //if (val.prGradepoint == '10') {
                        //    prLG = 'O';
                        //}
                        //if (val.prGradepoint == '9') {
                        //    prLG = 'A+';

                        //}
                        //if (val.prGradepoint == '8') {
                        //    prLG = 'A';
                        //}
                        //if (val.prGradepoint == '7') {
                        //    prLG = 'B+';
                        //}
                        //if (val.prGradepoint == '6') {
                        //    prLG = 'B';
                        //}
                        //if (val.prGradepoint == '5') {
                        //    prLG = 'C';
                        //}
                        //if (val.prGradepoint == '0') {
                        //    prLG = 'F';
                        //}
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
                        if (val.isMajor == 0) {
                           
                            $(".tableTop1").append('<tr class="custom_border"><td style="width:34%;padding: 3px;">   ' + "Minor: " + (c + 1) + ":" + " " + val.courseGroupName + ' </td><td></td><td style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');
                           
                            $("#table1").append('<tr class="marks"><td style="width:30%;border: none;border-left: none;text-align: left;padding-left: 2%;">' + val.subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + prPaperCode + '</td><td style="width:5%;border: none;border-left: 1px solid;display: none">' + val.prCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + prMax + '</td><td style="width:5%">' + val.prIAMax + '</td><td style="width:5%;border-right-color: black">' + (val.prMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + prObt + '</td><td style="width:5%;">' + prIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid;text-align:left; padding-left:8px;">' + (val.prTotal + ' ' + val.prd) + '</td><td style="width:3%;border:none;display: none">' + val.prGradepoint + '</td><td style="width:3%;border: none;border-left: 1px solid;display: none">' + 'prLG' + '</td></tr>');
                            c++;
                        }
                    }
                }
            });
            //--START CREATIVE SUBJECT--//
            var flag = false;
            $.each(data.responseValue.marksDetails2, function (i, val) {
                thPaperCode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prPaperCode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                //var thLG = '';
                if (val.subjectSubType == "3") {
                    if (val.isTheory > 0) {
                        if (val.thMax == "0") {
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
                        //if (val.thGradepoint == '10') {
                        //    thLG = 'O';
                        //}
                        //if (val.thGradepoint == '9') {
                        //    thLG = 'A+';

                        //}
                        //if (val.thGradepoint == '8') {
                        //    thLG = 'A';
                        //}
                        //if (val.thGradepoint == '7') {
                        //    thLG = 'B+';
                        //}
                        //if (val.thGradepoint == '6') {
                        //    thLG = 'B';
                        //}
                        //if (val.thGradepoint == '5') {
                        //    thLG = 'C';
                        //}
                        //if (val.thGradepoint == '0') {
                        //    thLG = 'F';
                        //}
                        if (flag == false) {
                            flag = true;
                            $(".tableTop1").append('<tr class="custom_border" style="text-align: left;text-decoration: underline;font-weight: bold;"><td style="width:30%;padding: 3px;padding-left:1%!important"><span style="font-size:12px!important; padding-left:3%">Creative Course:</span></td><td></td><td style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');
                        }
                        $("#table1").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: none solid;padding-left: 2%;">' + val.subjectName + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thPaperCode + '</td><td style="width:5%;border: none;border-left: 1px solid;display: none">' + val.thCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thMax + '</td><td style="width:5%;border:none">' + val.thIAMax + '</td><td style="width:5%;border:none">' + (val.thMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:5%;">' + thIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid;text-align:left; padding-left:8px;">' + (val.thTotal + ' ' + val.thd) + '</td><td style="width:3%;border:none;display: none">' + val.thGradepoint + '</td><td style="width:3%;border: none;border-left: 1px solid;display: none">' + 'A' + '</td></tr>');
                    }
                }
            });
            //--END CREATIVE SUBJECT--//
          //--START LIFE SKILL--//
            var flag = false;
            $.each(data.responseValue.marksDetails2, function (i, val) {
                thPaperCode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                prPaperCode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                //var thLG = '';
                if (val.subjectSubType == "4") {
                    if (val.isTheory > 0) {
                        if (val.thMax != "0") {
                            var thMax = val.thMax
                        }
                        else {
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
                        //if (val.thGradepoint == '10') {
                        //    thLG = 'O';
                        //}
                        //if (val.thGradepoint == '9') {
                        //    thLG = 'A+';

                        //}
                        //if (val.thGradepoint == '8') {
                        //    thLG = 'A';
                        //}
                        //if (val.thGradepoint == '7') {
                        //    thLG = 'B+';
                        //}
                        //if (val.thGradepoint == '6') {
                        //    thLG = 'B';
                        //}
                        //if (val.thGradepoint == '5') {
                        //    thLG = 'C';
                        //}
                        //if (val.thGradepoint == '0') {
                        //    thLG = 'F';
                        //}
                        if (flag == false) {
                            flag = true;
                            $(".tableTop1").append('<tr class="custom_border" style="text-align: left;text-decoration: underline;font-weight: bold;"><td style="width:30%;padding: 3px;padding-left:1%!important"><span style="font-size:12px!important;padding-left:3%">Life Skill:</span></td><td ></td><td style="display:none;"></td><td colspan="3"></td><td colspan="3"></td><td style="display:none;"></td><td style="display:none;"></td></tr>');
                        }
                        $("#table1").append('<tr class="marks"><td style="width:34%;text-align: left;border: none;border-left: none solid;padding-left: 2%;">' + val.subjectName + ' </td><td style="width:5%;border: none;border-left: 1px solid;">' + thPaperCode + '</td><td style="width:5%;border: none;border-left: 1px solid;display: none">' + val.thCreditPoint + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thMax + '</td><td style="width:5%;border:none">' + val.thIAMax + '</td><td style="width:5%;border:none">' + (val.thMaxTotal) + '</td><td style="width:5%;border: none;border-left: 1px solid;">' + thObt + '</td><td style="width:5%;">' + thIAObt + '</td><td style="width:5%;border-right-color: black;border-right: 1px solid;text-align:left; padding-left:8px;">' + (val.thTotal + ' ' + val.thd) + '</td><td style="width:3%;border:none;display: none">' + val.thGradepoint + '</td><td style="width:3%;border: none;border-left: 1px solid;display: none">' + 'prLG' + '</td></tr>');
                    }
                }
            });
           //--END LIFE SKILL--//
            //---TOTAL( SIXTH SEMESTER )---//
            $(".tableTop1").append('<tr class="custom_borderheading" style="height:25px;"><td colspan="2" style="width:30%;padding: 3px;">Total</td><td style="display:none;">' + data.responseValue.marksDetails2[0].creditSum + '</td><td>' + data.responseValue.studentDetails[0].externalTotal2 + '</td><td>' + data.responseValue.studentDetails[0].internalTotal2 + '</td><td>' + (data.responseValue.studentDetails[0].internalTotal2 + data.responseValue.studentDetails[0].externalTotal2) + '</td><td>' + data.responseValue.studentDetails[0].externalObt2 + '</td><td>' + data.responseValue.studentDetails[0].internalObt2 + '</td><td>' + (data.responseValue.studentDetails[0].externalObt2 + data.responseValue.studentDetails[0].internalObt2) + '</td><td colspan="2" style="display:none;"></td></tr>');

            //--- GRAND TOTAL---//
            $("#dtStudentMarksUpdate thead #head").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Semester</td>');
            $("#dtStudentMarksUpdate tbody #heading").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Marks Obt.</td>');
            $("#dtStudentMarksUpdate tbody #totalMarks").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Max. Marks</td>');
            $("#dtStudentMarksUpdate tbody #sgpa").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">SGPA</td>');
            $('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Result</td>');

            $.each(data.responseValue.finalMarks, function (i, val) {
                // $(".prevExam").append('<tr><td>' + data.responseValue.finalMarks[0].semester + '</td></tr><tr><td>' + data.responseValue.finalMarks[0].totalObtain + '</td></tr>');

                var lastword = this.semesterId;

                let sem = this.semester;
                const mySem = sem.split(" ");
                let semester = mySem[0];
                var columns = '<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="td' + lastword + '">' + semester + '</td>';

                $("#dtStudentMarksUpdate thead #head").append(columns);

                var totalObt = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center">' + this.totalObtain + '</td>';
                var totalMarks = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center">' + this.totalMarks + '</td>';
                var sgpa = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center">' + this.sgpa + '</td>';
                $('#dtStudentMarksUpdate tbody #heading').append(totalObt);
                $('#dtStudentMarksUpdate tbody #totalMarks').append(totalMarks);
                $('#dtStudentMarksUpdate tbody #sgpa').append(sgpa);

                var finalResult = '<td style="font-size: 12px;border:1px solid;font-weight: bold;text-align:center;padding: 6px;">' + this.finalResult + '</td>';
                $('#dtStudentMarksUpdate tbody #grandResult').append(finalResult);


            });
           

            //$("#dtStudentMarksUpdate thead #head").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class=""> Grand Total</td>');
            //$('#dtStudentMarksUpdate thead #heading').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + '</td>');

            //$('#dtStudentMarksUpdate thead #totalMarks').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalMark + '</td>');

            //$('#dtStudentMarksUpdate thead #sgpa').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].sgpa + '</td>');

            //$('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td>');

            //$('#dtStudentMarksUpdate thead #head').append('<td  style="font-size: 14px;border:1px solid;text-align:center;width: 17%; margin-top:4px;" >Division</td>');
            //$('#dtStudentMarksUpdate tbody #grandResult').append('<td rowspan="4"  style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grade + '</td>');


            //When year  is final year then show division option otherwise division option will not show


            if (data.responseValue.studentDetails[0].isFinalYear == "1") {
                $('#dtStudentMarksUpdate thead #head').append('<td style="font-size: 14px;border:1px solid;text-align:center;width: 17%;">Grand Total</td>');

                $('#dtStudentMarksUpdate tbody #heading').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + '</td> <td rowspan="5" style="font-size: 12px;border:1px solid;text-align:center;vertical-align: middle">' + data.responseValue.finalMarks[0].grade + '</td>');

                $('#dtStudentMarksUpdate tbody #totalMarks').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalMark +  '</td>');

                $('#dtStudentMarksUpdate tbody #sgpa').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].sgpa + '</td>');

                $('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td> ');

                $('#dtStudentMarksUpdate tbody grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td>');

                $('#dtStudentMarksUpdate thead #head').append('<td style="font-size: 14px;border:1px solid;text-align:center;width: 17%;" >Division</td>');

            }

            else {
                $('#dtStudentMarksUpdate thead #head').append('<td style="font-size: 14px;border:1px solid;text-align:center;width: 17%;">Grand Total</td>');

                $('#dtStudentMarksUpdate thead #heading').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + '</td>');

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
//--FOR FINAL CONFIRM--//
var finalConfirm = function () {
      var allSem = []; var allCreditSum = []; var allSGPA = []; //var allresult = [];
      allSem = [fifthSem, sixthsem];
      allCreditSum = [creditSum1, creditSum2];
      allSGPA = [ , SGPA2];
     $.each(allSem, function (i, val) {
      var url_string = window.location.href; //window.location.href
        var url = new URL(url_string);
        var enr = url.searchParams.get("enr");
        var s = url.searchParams.get("s");
        var obj = {
            sessionId: s,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            //courseId: c,
            semesterId: val,
            studentId: studentId,
            examType: examType,
            totalCreditPoint: allCreditSum[i],
            SGPA: allSGPA[i]
        }
        $.ajax({
            url: baseURL + "subjectCreditHour/saveSGPA",
            method: "POST",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken,
            },
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",

            success: function (response) {
                if (response.status == 1) {
                    alert('SGPA Save Successfully !!');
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





























