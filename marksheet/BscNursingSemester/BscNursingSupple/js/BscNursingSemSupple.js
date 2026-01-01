
var baseURL = " http://localhost:59136/API/";
//    var totalMarks = "";   
var firstSem = "";
var secondSem = "";
var examType = "";
var totalObt2 = "";
var totalMarks2 = "";
var totalObt = "";
var totalMarks = "";
var grandresult = "";
var result = "";
var result2 = "";
var creditSum1 = "";
var creditSum2 = "";
var SGPA1 = "";
var SGPA2 = "";
var studentId = "";

var getStudentMarksDetails = function () {
    //var enr = 2021020100029;
    //var yr = 1;
    //var s = 28;
    //var c = 53;
    //var b = 28;
    //var st = 6712;
    ////@sessionId=28,@yearId=1,@courseId=53,@semesterId=329,@studentId=6712,@enrollmentNo=2021020100029

     var url_string = window.location.href; //window.location.href
    var url = new URL(url_string);
    var enr = url.searchParams.get("enr");
    var s = url.searchParams.get("s");
    var c = url.searchParams.get("c");
    var yr = url.searchParams.get("yr");
    var b = url.searchParams.get("b");
    $('#printMe').addClass('loading');
    var obj = {
        enrollmentNo: enr,
        yearId: yr,
        sessionId: s,
        courseId: c,
        batchId: b
        //studentId:st,
    }
    $.ajax({
        url: baseURL + "MarksheetNursingSemester/GetNursingMarksheetSupple", //controller and action
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        beforeSend: function () {
           
                $('#loader').show();
           
        },
        complete: function () {
        },
        success: function (data) {
            $('#printMe').removeClass('loading');
            $('#loader').hide();
            //console.log(data);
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
            studentId = data.responseValue.studentDetails[0].id;
            SGPA1 = data.responseValue.marksDetails1[0].sgpa;
            SGPA2 = data.responseValue.marksDetails2[0].sgpa;
            creditSum1 = data.responseValue.marksDetails1[0].creditSum;
            creditSum2 = data.responseValue.marksDetails2[0].creditSum;
            if (yr == "1") {
                $('#yearFirst').show();
            }
            if (yr == "2") {
                $('#yearSecond').show();
            }
            if (yr == "3") {
                $('#yearThird').show();
            }
            //SGPA = data.responseValue.studentDetails[0].SGPA;
            $('#fatherName').text(data.responseValue.studentDetails[0].fatherName);
            $('#mothername').text(data.responseValue.studentDetails[0].motherName);
            $('#enrollNo').text(data.responseValue.studentDetails[0].enrollmentNo);
            $('#rollNo').text(data.responseValue.studentDetails[0].rollNumber);
            $('#name').text(data.responseValue.studentDetails[0].name);
            $('#college').html(data.responseValue.studentDetails[0].collegeName);
            $('#course').html(data.responseValue.studentDetails[0].course);
            $('#sem1').html(data.responseValue.studentDetails[0].yearName);
            $('.first_sem').html(data.responseValue.studentDetails[0].firstSemester);
            $('.second_sem').html(data.responseValue.studentDetails[0].secondSemester);
            //$('.second_sem').html(data.responseValue.studentDetails[0].secondSemester);
            $('#resultDate').html(data.responseValue.studentDetails[0].resultDeclarationDate);
            $('#batch').html(data.responseValue.studentDetails[0].session);
            $('#noticeNo').html(data.responseValue.studentDetails[0].noticeNo); result2;
             //---FOR THEORY (START here)--//
          
         
            console.log(data.responseValue.marksDetails1.length);
           
          
            $.each(data.responseValue.marksDetails1, function (i, val) {
                var isNonUniversitySubject = this.isNonUniversitySubject
                console.log("val.thSubCredit1:-",val.thSubCredit1)
                var tbody = $('#table').children('tbody');
                if (val.isTheory == 1 && val.isPractical == 1) {
                    thpapercode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                    var thLG = '';
                    if (val.thGradePoint == '10') {
                        thLG = 'O';
                    }
                    if (val.thGradePoint == '9') {
                        thLG = 'A+';
                    }
                    if (val.thGradePoint == '8') {
                        thLG = 'A';
                    }
                    if (val.thGradePoint == '7') {
                        thLG = 'B+';
                    }
                    if (val.thGradePoint == '6') {
                        thLG = 'B';
                    }
                    if (val.thGradePoint == '5') {
                        thLG = 'C';
                    }
                    if (val.thGradePoint == '0') {
                        thLG = 'F';
                    }
                    if (val.thpapercode == '') {
                        if (val.thMax == "0") {
                            thMax = (val.thMax == "") ? 'NA' : val.thMax;
                            thObt = (val.thObt == "") ? 'NA' : val.thObt;
                            thIAMax = (val.thIAMax == "") ? 'NA' : val.thIAMax;
                            thIAObt = (val.thIAObt == "") ? 'NA' : val.thIAObt;
                            thTotal = (val.thTotal == "") ? 'NA' : val.thTotal;
                            var thMaxTotal = (val.thMaxTotal == "") ? 'NA' : val.thMaxTotal;

                            var thCP = (val.thCreditPoint == "") ? 'NA' : val.thCreditPoint;
                            var thGP = (val.thGradePoint == "") ? 'NA' : val.thGradePoint;
                        } else {
                            thMax = val.thMax;
                            if (val.thStatus == 'A') {
                                var thObt = "A"
                            }
                            if (val.thStatus == 'D') {
                                var thObt = "D"
                            }
                            if (val.thStatus == '' || val.thStatus == 'P') {

                                var thObt = val.thObt
                            }
                            if (val.thIAStatus == 'A') {
                                var thIAObt = "A"
                            }
                            if (val.thIAStatus == 'D') {
                                var thIAObt = "D"
                            }
                            if (val.thIAStatus == '' || val.thIAStatus == 'P') {
                                var thIAObt = val.thIAObt
                            }
                            thIAMax = val.thIAMax;
                            thTotal = val.thTotal;
                        }
                    }
                    else {
                        thMax = val.thMax;
                        thMaxTotal = val.thMaxTotal
                        thCP = val.thCreditPoint;
                        thGP = val.thGradePoint;

                        if (val.thStatus == 'A') {
                            var thObt = "A"
                        }
                        if (val.thStatus == 'D') {
                            var thObt = "D"
                        }
                        if (val.thStatus == '' || val.thStatus == 'P') {

                            var thObt = val.thObt
                        }

                        if (val.thIAStatus == 'A') {
                            var thIAObt = "A"
                        }
                        if (val.thIAStatus == 'D') {
                            var thIAObt = "D"
                        }
                        if (val.thIAStatus == '' || val.thIAStatus == 'P') {
                            var thIAObt = val.thIAObt
                        }

                        thIAMax = val.thIAMax;

                        thTotal = val.thTotal;
                    }
                    prpapercode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                    var prLG = '';
                    if (val.prGradePoint == '10') {
                        prLG = 'O';
                    }
                    if (val.prGradePoint == '9') {
                        thLG = 'A+';
                    }
                    if (val.prGradePoint == '8') {
                        prLG = 'A';
                    }
                    if (val.prGradePoint == '7') {
                        prLG = 'B+';
                    }
                    if (val.prGradePoint == '6') {
                        prLG = 'B';
                    }
                    if (val.prGradePoint == '5') {
                        prLG = 'C';
                    }
                    if (val.prGradePoint == '0') {
                        prLG = 'F';
                    }
                    if (val.prPaperCode == '') {
                        if (val.prMax == "0") {
                            prMax = (val.prMax == "") ? 'NA' : val.prMax;
                            prObt = (val.prObt == "") ? 'NA' : val.prObt;
                            prIAMax = (val.prIAMax == "") ? 'NA' : val.prIAMax;
                            prIAObt = (val.prIAObt == "") ? 'NA' : val.prIAObt;
                            prTotal = (val.prTotal == "") ? 'NA' : val.prTotal;
                            var prCP = (val.prCreditPoint == "") ? 'NA' : val.prCreditPoint;
                            var prGP = (val.prGradePoint == "") ? 'NA' : val.prGradePoint;
                            var prMaxTotal = (val.prMaxTotal == "") ? 'NA' : val.prMaxTotal;
                            var prLG = (val.prGradePoint == "") ? 'NA' : val.prGradePoint;
                        }
                        else {
                            prMax = val.prMax;
                            prMaxTotal = val.prMaxTotal
                            prGP = val.prGradePoint;
                            prCP = val.prCreditPoint;
                            // prObt = val.prObt;

                            if (val.prStatus == 'A') {
                                var prObt = "A"
                            }
                            if (val.prStatus == 'D') {
                                var prObt = "D"
                            }
                            if (val.prStatus == '' || val.prStatus == 'P') {
                                var prObt = val.prObt
                            }
                            if (val.prIAStatus == 'A') {
                                var prIAObt = "A"
                            }
                            if (val.prIAStatus == 'D') {
                                var prIAObt = "D"
                            }
                            if (val.prIAStatus == '' || val.prIAStatus == 'P') {
                                var prIAObt = val.prIAObt
                            }
                            prIAMax = val.prIAMax;
                            // prIAObt = val.prIAObt;
                            prTotal = val.prTotal;
                        }
                    }
                    else {
                        prMax = val.prMax;
                        if (val.prStatus == 'A') {
                            var prObt = "A"
                        }
                        if (val.prStatus == 'D') {
                            var prObt = "D"
                        }
                        if (val.prStatus == '' || val.prStatus == 'P') {
                            var prObt = val.prObt
                        }
                        if (val.prIAStatus == 'A') {
                            var prIAObt = "A"
                        }
                        if (val.prIAStatus == 'D') {
                            var prIAObt = "D"
                        }
                        if (val.prIAStatus == '' || val.prIAStatus == 'P') {
                            var prIAObt = val.prIAObt
                        }
                        prIAMax = val.prIAMax;
                        prTotal = val.prTotal;
                    }

                    if (val.thIsCredit == "2" && val.prIsCredit == "2") {
                        var subjectName = '<sup style="display:none">#</sup>' + val.subjectName;
                    }
                    else {
                        var subjectName = val.subjectName;
                    }
                    
                   
                    if (val.thSubCredit1 == "0" || val.thSubCredit1 == "") {
                        var thCreditPoint = val.thCreditPoint;
                    }
                    else {
                        var thCreditPoint = val.thCreditPoint + ' ' + '(' + val.thSubCredit1 + '+' + val.thSubCredit2 + ')';
                    }
                   

                    if (val.prSubCredit1 == "0" || val.prSubCredit1=="") {
                        var prCreditPoint = val.prCreditPoint;
                    }
                    else {
                        var prCreditPoint = val.prCreditPoint + ' ' + '(' + val.prSubCredit1 + '+' + val.prSubCredit2 + ')';
                    }
                    if (isNonUniversitySubject == 1) {
                       /* $('#clgExam').show();*/
                        $('.spnCollegeExam').text(thpapercode)
                    }

                    $('#table').append('<tr class="marks" style="height:10px!important;"><td rowspan="2">' + thpapercode + '</td><td rowspan="2">' + subjectName + '</td><td>' + 'T-' + thCreditPoint + '</td><td>' + val.thIAMax + '</td><td>' + val.thIAMin + '</td><td>' + thIAObt + '</td><td>' + val.thMax + '</td><td>' + val.thMin + '</td><td>' + thObt + '</td><td>' + val.thPer + '</td><td>' + thLG + '</td><td>' + thGP + '</td></tr> <tr class="marks"><td>' + 'P-' + prCreditPoint + '</td><td>' + val.prIAMax + '</td><td>' + val.prIAMin + '</td><td>' + prIAObt + '</td><td>' + val.prMax + '</td><td>' + val.prMin + '</td><td>' + prObt + '</td><td>' + val.prPer + '</td><td>' + prLG + '</td><td>' + prGP + '</td></tr>')

                }

                else if (val.isTheory == 1 && val.isPractical == 0) {
                    thpapercode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                    var thLG = '';
                    if (val.thGradePoint == '10') {
                        thLG = 'O';
                    }
                    if (val.thGradePoint == '9') {
                        thLG = 'A+';
                    }
                    if (val.thGradePoint == '8') {
                        thLG = 'A';
                    }
                    if (val.thGradePoint == '7') {
                        thLG = 'B+';
                    }
                    if (val.thGradePoint == '6') {
                        thLG = 'B';
                    }
                    if (val.thGradePoint == '5') {
                        thLG = 'C';
                    }
                    if (val.thGradePoint == '0') {
                        thLG = 'F';
                    }
                    if (val.thpapercode == '') {
                        if (val.thMax == "0") {
                            thMax = (val.thMax == "") ? 'NA' : val.thMax;
                            thObt = (val.thObt == "") ? 'NA' : val.thObt;
                            thIAMax = (val.thIAMax == "") ? 'NA' : val.thIAMax;
                            thIAObt = (val.thIAObt == "") ? 'NA' : val.thIAObt;
                            thTotal = (val.thTotal == "") ? 'NA' : val.thTotal;
                            var thMaxTotal = (val.thMaxTotal == "") ? 'NA' : val.thMaxTotal;

                            var thCP = (val.thCreditPoint == "") ? 'NA' : val.thCreditPoint;
                            var thGP = (val.thGradePoint == "") ? 'NA' : val.thGradePoint;
                        } else {
                            thMax = val.thMax;
                            if (val.thStatus == 'A') {
                                var thObt = "A"
                            }
                            if (val.thStatus == 'D') {
                                var thObt = "D"
                            }
                            if (val.thStatus == '' || val.thStatus == 'P') {

                                var thObt = val.thObt
                            }
                            if (val.thIAStatus == 'A') {
                                var thIAObt = "A"
                            }
                            if (val.thIAStatus == 'D') {
                                var thIAObt = "D"
                            }
                            if (val.thIAStatus == '' || val.thIAStatus == 'P') {
                                var thIAObt = val.thIAObt
                            }
                            thIAMax = val.thIAMax;
                            thTotal = val.thTotal;
                        }
                    }
                    else {
                        thMax = val.thMax;
                        thMaxTotal = val.thMaxTotal
                        thCP = val.thCreditPoint;
                        thGP = val.thGradePoint;

                        if (val.thStatus == 'A') {
                            var thObt = "A"
                        }
                        if (val.thStatus == 'D') {
                            var thObt = "D"
                        }
                        if (val.thStatus == '' || val.thStatus == 'P') {

                            var thObt = val.thObt
                        }

                        if (val.thIAStatus == 'A') {
                            var thIAObt = "A"
                        }
                        if (val.thIAStatus == 'D') {
                            var thIAObt = "D"
                        }
                        if (val.thIAStatus == '' || val.thIAStatus == 'P') {
                            var thIAObt = val.thIAObt
                        }

                        thIAMax = val.thIAMax;

                        thTotal = val.thTotal;
                    }
                    if (val.thIsCredit == "2") {
                        var subjectName = '<sup style="display:none">#</sup>' + val.subjectName;
                    }
                    else {
                        var subjectName = val.subjectName;
                    }

                    var table = tbody.length ? tbody : $('#table');
                    /*  $("#table").append('<tr id="' + val.id + '" class="marks"><td style="width:30%;border-right-color: black;text-align: left">' + val.subjectName + '</td><td style="width:7%;border: none;border-left: 1px solid; text-align:center;">' + thpapercode + '</td><td style="width:7%;border: none;border-left: 1px solid; ">' + val.thCreditPoint + '</td><td style="width:7%;border: none;border-left: 1px solid;">' + val.thMax + '</td><td style="width:7%;">' + val.thMin + '</td><td style="width:7%;">' + thObt + '</td><td style="width:7%;border: none;border-left: 1px solid;"">' + val.thIAMax + '</td><td style="width:7%;" >' + val.thIAMin + '</td><td style="width:7%;">' + thIAObt + '</td><td style="width:7%;border: none;border-left: 1px solid;">' + thGP + '</td ><td style="width:7%;border: none;border-left: 1px solid;">' + thLG + '</td><td style="width:10%;border: none;border-left: 1px solid;">' + val.grandTotal + '</td></tr>');*/
                    if (val.thSubCredit1 == "0" || val.thSubCredit1 =="") {

                        var thCreditPoint = val.thCreditPoint;
                    }
                    else {
                        var thCreditPoint = val.thCreditPoint + ' ' + '(' + val.thSubCredit1 + '+' + val.thSubCredit2 + ')';
                    }
                    if (isNonUniversitySubject == 1) {
                        /*$('#clgExam').show();*/
                        $('.spnCollegeExam').text(thpapercode)
                    }

                    $('#table').append('<tr class="marks" style="height:10px!important;"><td>' + thpapercode + '</td><td>' + subjectName + '</td><td>' + thCreditPoint + '</td><td>' + val.thIAMax + '</td><td>' + val.thIAMin + '</td><td>' + thIAObt + '</td><td>' + val.thMax + '</td><td>' + val.thMin + '</td><td>' + thObt + '</td><td>' + val.thPer + '</td><td>' + thLG + '</td><td>' + thGP + '</td></tr>')
                }

                else if (val.isTheory == 0 && val.isPractical == 1) {
                     prpapercode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                    var prLG = '';
                    if (val.prGradePoint == '10') {
                        prLG = 'O';
                    }
                    if (val.prGradePoint == '9') {
                        thLG = 'A+';
                    }
                    if (val.prGradePoint == '8') {
                        prLG = 'A';
                    }
                    if (val.prGradePoint == '7') {
                        prLG = 'B+';
                    }
                    if (val.prGradePoint == '6') {
                        prLG = 'B';
                    }
                    if (val.prGradePoint == '5') {
                        prLG = 'C';
                    }
                    if (val.prGradePoint == '0') {
                        prLG = 'F';
                    }
                    if (val.prPaperCode == '') {
                        if (val.prMax == "0") {
                            prMax = (val.prMax == "") ? 'NA' : val.prMax;
                            prObt = (val.prObt == "") ? 'NA' : val.prObt;
                            prIAMax = (val.prIAMax == "") ? 'NA' : val.prIAMax;
                            prIAObt = (val.prIAObt == "") ? 'NA' : val.prIAObt;
                            prTotal = (val.prTotal == "") ? 'NA' : val.prTotal;
                            var prCP = (val.prCreditPoint == "") ? 'NA' : val.prCreditPoint;
                            var prGP = (val.prGradePoint == "") ? 'NA' : val.prGradePoint;
                            var prMaxTotal = (val.prMaxTotal == "") ? 'NA' : val.prMaxTotal;
                            var prLG = (val.prGradePoint == "") ? 'NA' : val.prGradePoint;
                        }
                        else {
                            prMax = val.prMax;
                            prMaxTotal = val.prMaxTotal
                            prGP = val.prGradePoint;
                            prCP = val.prCreditPoint;
                            // prObt = val.prObt;

                            if (val.prStatus == 'A') {
                                var prObt = "A"
                            }
                            if (val.prStatus == 'D') {
                                var prObt = "D"
                            }
                            if (val.prStatus == '' || val.prStatus == 'P') {
                                var prObt = val.prObt
                            }
                            if (val.prIAStatus == 'A') {
                                var prIAObt = "A"
                            }
                            if (val.prIAStatus == 'D') {
                                var prIAObt = "D"
                            }
                            if (val.prIAStatus == '' || val.prIAStatus == 'P') {
                                var prIAObt = val.prIAObt
                            }
                            prIAMax = val.prIAMax;
                            // prIAObt = val.prIAObt;
                            prTotal = val.prTotal;
                        }
                    }
                    else {
                        prMax = val.prMax;
                        if (val.prStatus == 'A') {
                            var prObt = "A"
                        }
                        if (val.prStatus == 'D') {
                            var prObt = "D"
                        }
                        if (val.prStatus == '' || val.prStatus == 'P') {
                            var prObt = val.prObt
                        }
                        if (val.prIAStatus == 'A') {
                            var prIAObt = "A"
                        }
                        if (val.prIAStatus == 'D') {
                            var prIAObt = "D"
                        }
                        if (val.prIAStatus == '' || val.prIAStatus == 'P') {
                            var prIAObt = val.prIAObt
                        }
                        prIAMax = val.prIAMax;
                        prTotal = val.prTotal;
                    }

                    if ( val.prIsCredit == "2") {
                        var subjectName = '<sup style="display:none">#</sup>' + val.subjectName;
                    }
                    else {
                        var subjectName = val.subjectName;
                    }
                    if (val.prSubCredit1 == "0") {
                        var prCreditPoint = val.prCreditPoint;
                    }
                    else {
                        var prCreditPoint = val.prCreditPoint + ' ' + '(' + val.prSubCredit1 + '+' + val.prSubCredit2 + ')';
                    }
                    if (isNonUniversitySubject == 1) {
                        /*$('#clgExam').show();*/
                        $('.spnCollegeExam').text(prpapercode)
                    }

                    $('#table').append('<tr class="marks" style="height:10px!important;"><td rowspan="2">' + prpapercode + '</td><td rowspan="2">' + subjectName + '</td><td>' + 'P-' + prCreditPoint + '</td><td>' + val.prIAMax + '</td><td>' + val.prIAMin + '</td><td>' + prIAObt + '</td><td>' + val.prMax + '</td><td>' + val.prMin + '</td><td>' + prObt + '</td><td>' + val.prPer + '</td><td>' + prLG + '</td><td>' + prGP + '</td></tr>')
                }
            });
          /*--Second Semester Marksheet-- */
            $.each(data.responseValue.marksDetails2, function (i, val) {
                var isNonUniversitySubject = this.isNonUniversitySubject
                var tbody = $('#table1').children('tbody');
               
                 if (val.isTheory == 1 && val.isPractical == 1) {

                     thpapercode1 = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                     //prpapercode1 = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                     var thLG = '';
                     if (val.thGradePoint1 == '10') {
                         thLG = 'O';
                     }
                     if (val.thGradePoint1 == '9') {
                         thLG = 'A+';
                     }
                     if (val.thGradePoint1 == '8') {
                         thLG = 'A';
                     }
                     if (val.thGradePoint1 == '7') {
                         thLG = 'B+';
                     }
                     if (val.thGradePoint1 == '6') {
                         thLG = 'B';
                     }
                     if (val.thGradePoint1 == '5') {
                         thLG = 'C';
                     }
                     if (val.thGradePoint1 == '0') {
                         thLG = 'F';
                     }
                     if (val.thpapercode == '') {
                         if (val.thMax == "0") {
                             thMax1 = (val.thMax == "") ? 'NA' : val.thMax;
                             thObt1 = (val.thObt == "") ? 'NA' : val.thObt;
                             thIAMax1 = (val.thIAMax == "") ? 'NA' : val.thIAMax;
                             thIAObt1 = (val.thIAObt == "") ? 'NA' : val.thIAObt;
                             thTotal1 = (val.thTotal == "") ? 'NA' : val.thTotal;
                             var thMaxTotal1 = (val.thMaxTotal == "") ? 'NA' : val.thMaxTotal;

                             var thCP = (val.thCreditPoint == "") ? 'NA' : val.thCreditPoint;
                             var thGP = (val.thGradePoint1 == "") ? 'NA' : val.thGradePoint1;
                             var thLG = (val.thGradePoint1 == "") ? 'NA' : val.thGradePoint1;
                         } else {
                             thMax1 = val.thMax;
                             if (val.thStatus == 'A') {
                                 var thObt1 = "A"
                             }
                             if (val.thStatus == 'D') {
                                 var thObt1 = "D"
                             }
                             if (val.thStatus == '' || val.thStatus == 'P') {
                                 // alert(val.thStatus + ' ' + val.subjectName + ' ' + val.thObt);
                                 var thObt1 = val.thObt
                             }
                             if (val.thIAStatus == 'A') {
                                 var thIAObt1 = "A"
                             }
                             if (val.thIAStatus == 'D') {
                                 var thIAObt1 = "D"
                             }
                             if (val.thIAStatus == '' || val.thIAStatus == 'P') {
                                 var thIAObt1 = val.thIAObt
                             }
                             thIAMax1 = val.thIAMax;
                             thTotal1 = val.thTotal;
                         }
                     }
                     else {
                         thMax1 = val.thMax;
                         thMaxTotal1 = val.thMaxTotal
                         thGP = val.thGradePoint1;
                         thCP = val.thCreditPoint;
                         if (val.thStatus == 'A') {
                             var thObt1 = "A"
                         }
                         if (val.thStatus == 'D') {
                             var thObt1 = "D"
                         }
                         if (val.thStatus == '' || val.thStatus == 'P') {
                             //  alert(val.thObt);
                             var thObt1 = val.thObt
                         }
                         if (val.thIAStatus == 'A') {
                             var thIAObt1 = "A"
                         }
                         if (val.thIAStatus == 'D') {
                             var thIAObt1 = "D"
                         }
                         if (val.thIAStatus == '' || val.thIAStatus == 'P') {
                             var thIAObt1 = val.thIAObt
                         }
                         thIAMax1 = val.thIAMax;
                         thTotal1 = val.thTotal;
                     }
                     prpapercode1 = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                     var prLG = '';
                     if (val.prGradePoint1 == '10') {
                         prLG = 'O';
                     }
                     if (val.prGradePoint1 == '9') {
                         thLG = 'A+';
                     }
                     if (val.prGradePoint1 == '8') {
                         prLG = 'A';
                     }
                     if (val.prGradePoint1 == '7') {
                         prLG = 'B+';
                     }
                     if (val.prGradePoint1 == '6') {
                         prLG = 'B';
                     }
                     if (val.prGradePoint1 == '5') {
                         prLG = 'C';
                     }
                     if (val.prGradePoint1 == '0') {
                         prLG = 'F';
                     }
                     if (val.prPaperCode == '') {
                         var prGP = (val.prGradePoint1 == "" || val.prGradePoint1 == "0") ? 'NA' : val.prGradePoint1;
                         if (val.prMax == "0") {

                             prMax1 = (val.prMax == "") ? 'NA' : val.prMax;
                             prObt1 = (val.prObt == "") ? 'NA' : val.prObt;
                             prIAMax1 = (val.prIAMax == "") ? 'NA' : val.prIAMax;
                             prIAObt1 = (val.prIAObt == "") ? 'NA' : val.prIAObt;
                             prTotal1 = (val.prTotal == "") ? 'NA' : val.prTotal;
                             var prCP = (val.prCreditPoint == "") ? 'NA' : val.prCreditPoint;
                             var prGP = (val.prGradePoint1 == "" || val.prGradePoint1 == "0") ? 'NA' : val.prGradePoint1;
                             alert(prGP); var prMaxTotal = (val.prMaxTotal == "") ? 'NA' : val.prMaxTotal;
                             var prLG = (val)
                         } else {
                             prMax1 = val.prMax;
                             // prObt = val.prObt;
                             if (val.prGradePoint1 == "" || val.prGradePoint1 == "0") {
                                 var prGP = (val.prGradePoint1 == "" || val.prGradePoint1 == "0") ? 'NA' : val.prGradePoint1;
                             }
                             if (val.prStatus == 'A') {
                                 var prObt1 = "A"
                             }
                             //ab//
                             //ab//
                             if (val.prStatus == 'D') {
                                 var prObt1 = "D"
                             }
                             if (val.prStatus == '' || val.prStatus == 'P') {
                                 var prObt1 = val.prObt
                             }
                             if (val.prIAStatus == 'A') {
                                 var prIAObt1 = "A"
                             }
                             if (val.prIAStatus == 'D') {
                                 var prIAObt1 = "D"
                             }
                             if (val.prIAStatus == '' || val.prIAStatus == 'P') {
                                 var prIAObt1 = val.prIAObt
                             }
                             prIAMax1 = val.prIAMax;
                             // prIAObt = val.prIAObt;
                             prTotal1 = val.prTotal;
                         }
                     }
                     else {
                         prMax1 = val.prMax;
                         prMaxTotal = val.prMaxTotal
                         prGP = val.prGradePoint1;
                         prCP = val.prCreditPoint;
                         if (val.prStatus == 'A') {
                             var prObt1 = "A"
                         }
                         if (val.prStatus == 'D') {
                             var prObt1 = "D"
                         }
                         if (val.prStatus == '' || val.prStatus == 'P') {
                             var prObt1 = val.prObt
                         }
                         if (val.prIAStatus == 'A') {
                             var prIAObt1 = "A"
                         }
                         if (val.prIAStatus == 'D') {
                             var prIAObt1 = "D"
                         }
                         if (val.prIAStatus == '' || val.prIAStatus == 'P') {
                             var prIAObt1 = val.prIAObt
                         }
                         prIAMax1 = val.prIAMax;
                         prTotal1 = val.prTotal;
                     }

                     if (val.thIsCredit == "2" && val.prIsCredit == "2") {
                         var subjectName = '<sup style="display:none">#</sup>' + val.subjectName;
                     }
                     else {
                         var subjectName = val.subjectName;
                     }

                     if (val.thSubCredit1 == "0" || val.thSubCredit1 == "") {
                         var thCreditPoint = val.thCreditPoint;
                     }
                     else {
                         var thCreditPoint = val.thCreditPoint + ' ' + '(' + val.thSubCredit1 + '+' + val.thSubCredit2 + ')';
                     }
                     if (val.prSubCredit1 == "0" || val.prSubCredit1 == "") {
                         var prCreditPoint = val.prCreditPoint;
                     }
                     else {
                         var prCreditPoint = val.prCreditPoint + ' ' +'(' + val.prSubCredit1 + '+' + val.prSubCredit2 + ')';
                     }
                     if (isNonUniversitySubject == 1) {
                         /*$('#clgExam1').show();*/
                         $('.spnCollegeExam1').text(thpapercode1)
                     }
                     $('#table1').append('<tr class="marks" style="height:10px!important;"><td  rowspan="2">' + thpapercode1 + '</td><td rowspan="2">' + subjectName + '</td><td>' + 'T-' + thCreditPoint + '</td><td>' + val.thIAMax + '</td><td>' + val.thIAMin + '</td><td>' + thIAObt1 + '</td><td>' + val.thMax + '</td><td>' + val.thMin + '</td><td>' + thObt1 + '</td><td>' + val.thPer + '</td><td>' + thLG + '</td><td>' + thGP + '</td></tr><tr class="marks" ><td>' + 'P-' + prCreditPoint + '</td><td>' + val.prIAMax + '</td><td>' + val.prIAMin + '</td><td>' + prIAObt1 + '</td><td>' + val.prMax + '</td><td>' + val.prMin + '</td><td>' + prObt1 + '</td><td>' + val.prPer + '</td><td>' + prLG + '</td><td>' + prGP + '</td></tr>')
                 }

                 else if (val.isTheory == 1 && val.isPractical == 0) {
                     thpapercode1 = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
                     //prpapercode1 = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                     var thLG = '';
                     if (val.thGradePoint1 == '10') {
                         thLG = 'O';
                     }
                     if (val.thGradePoint1 == '9') {
                         thLG = 'A+';
                     }
                     if (val.thGradePoint1 == '8') {
                         thLG = 'A';
                     }
                     if (val.thGradePoint1 == '7') {
                         thLG = 'B+';
                     }
                     if (val.thGradePoint1 == '6') {
                         thLG = 'B';
                     }
                     if (val.thGradePoint1 == '5') {
                         thLG = 'C';
                     }
                     if (val.thGradePoint1 == '0') {
                         thLG = 'F';
                     }
                     if (val.thpapercode == '') {
                         if (val.thMax == "0") {
                             thMax1 = (val.thMax == "") ? 'NA' : val.thMax;
                             thObt1 = (val.thObt == "") ? 'NA' : val.thObt;
                             thIAMax1 = (val.thIAMax == "") ? 'NA' : val.thIAMax;
                             thIAObt1 = (val.thIAObt == "") ? 'NA' : val.thIAObt;
                             thTotal1 = (val.thTotal == "") ? 'NA' : val.thTotal;
                             var thMaxTotal1 = (val.thMaxTotal == "") ? 'NA' : val.thMaxTotal;

                             var thCP = (val.thCreditPoint == "") ? 'NA' : val.thCreditPoint;
                             var thGP = (val.thGradePoint1 == "") ? 'NA' : val.thGradePoint1;
                             var thLG = (val.thGradePoint1 == "") ? 'NA' : val.thGradePoint1;
                         } else {
                             thMax1 = val.thMax;
                             if (val.thStatus == 'A') {
                                 var thObt1 = "A"
                             }
                             if (val.thStatus == 'D') {
                                 var thObt1 = "D"
                             }
                             if (val.thStatus == '' || val.thStatus == 'P') {
                                 // alert(val.thStatus + ' ' + val.subjectName + ' ' + val.thObt);
                                 var thObt1 = val.thObt
                             }
                             if (val.thIAStatus == 'A') {
                                 var thIAObt1 = "A"
                             }
                             if (val.thIAStatus == 'D') {
                                 var thIAObt1 = "D"
                             }
                             if (val.thIAStatus == '' || val.thIAStatus == 'P') {
                                 var thIAObt1 = val.thIAObt
                             }
                             thIAMax1 = val.thIAMax;
                             thTotal1 = val.thTotal;
                         }
                     }
                     else {
                         thMax1 = val.thMax;
                         thMaxTotal1 = val.thMaxTotal
                         thGP = val.thGradePoint1;
                         thCP = val.thCreditPoint;
                         if (val.thStatus == 'A') {
                             var thObt1 = "A"
                         }
                         if (val.thStatus == 'D') {
                             var thObt1 = "D"
                         }
                         if (val.thStatus == '' || val.thStatus == 'P') {
                             //  alert(val.thObt);
                             var thObt1 = val.thObt
                         }
                         if (val.thIAStatus == 'A') {
                             var thIAObt1 = "A"
                         }
                         if (val.thIAStatus == 'D') {
                             var thIAObt1 = "D"
                         }
                         if (val.thIAStatus == '' || val.thIAStatus == 'P') {
                             var thIAObt1 = val.thIAObt
                         }
                         thIAMax1 = val.thIAMax;
                         thTotal1 = val.thTotal;
                     }
                     if (val.thIsCredit == "2") {
                         var subjectName = '<sup style="display:none">#</sup>' + val.subjectName;
                     }
                     else {
                         var subjectName = val.subjectName;
                     }

                     if (val.thSubCredit1 == "0" || val.thSubCredit1 == "") {
                         var thCreditPoint = val.thCreditPoint;
                     }
                     else {
                         var thCreditPoint = val.thCreditPoint + ' ' + '(' + val.thSubCredit1 + '+' + val.thSubCredit2 + ')';
                     }
                     if (isNonUniversitySubject == 1) {
                         /*$('#clgExam1').show();*/
                         $('.spnCollegeExam1').text(thpapercode1)
                     }
                     $('#table1').append('<tr class="marks" style="height:10px!important;"><td>' + thpapercode1 + '</td><td>' + val.subjectName + '</td><td>' + thCreditPoint + '</td><td>' + val.thIAMax + '</td><td>' + val.thIAMin + '</td><td>' + thIAObt1 + '</td><td>' + val.thMax + '</td><td>' + val.thMin + '</td><td>' + thObt1 + '</td><td>' + val.thPer + '</td><td>' + thLG + '</td><td>' + thGP + '</td></tr>')
                 }

                 else if (val.isTheory == 0 && val.isPractical == 1) {
                     prpapercode1 = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;
                     var prLG = '';
                     if (val.prGradePoint1 == '10') {
                         prLG = 'O';
                     }
                     if (val.prGradePoint1 == '9') {
                         thLG = 'A+';
                     }
                     if (val.prGradePoint1 == '8') {
                         prLG = 'A';
                     }
                     if (val.prGradePoint1 == '7') {
                         prLG = 'B+';
                     }
                     if (val.prGradePoint1 == '6') {
                         prLG = 'B';
                     }
                     if (val.prGradePoint1 == '5') {
                         prLG = 'C';
                     }
                     if (val.prGradePoint1 == '0') {
                         prLG = 'F';
                     }
                     if (val.prPaperCode == '') {
                         var prGP = (val.prGradePoint1 == "" || val.prGradePoint1 == "0") ? 'NA' : val.prGradePoint1;
                         if (val.prMax == "0") {

                             prMax1 = (val.prMax == "") ? 'NA' : val.prMax;
                             prObt1 = (val.prObt == "") ? 'NA' : val.prObt;
                             prIAMax1 = (val.prIAMax == "") ? 'NA' : val.prIAMax;
                             prIAObt1 = (val.prIAObt == "") ? 'NA' : val.prIAObt;
                             prTotal1 = (val.prTotal == "") ? 'NA' : val.prTotal;
                             var prCP = (val.prCreditPoint == "") ? 'NA' : val.prCreditPoint;
                             var prGP = (val.prGradePoint1 == "" || val.prGradePoint1 == "0") ? 'NA' : val.prGradePoint1;
                             alert(prGP); var prMaxTotal = (val.prMaxTotal == "") ? 'NA' : val.prMaxTotal;
                             var prLG = (val)
                         } else {
                             prMax1 = val.prMax;
                             // prObt = val.prObt;
                             if (val.prGradePoint1 == "" || val.prGradePoint1 == "0") {
                                 var prGP = (val.prGradePoint1 == "" || val.prGradePoint1 == "0") ? 'NA' : val.prGradePoint1;
                             }
                             if (val.prStatus == 'A') {
                                 var prObt1 = "A"
                             }
                             //ab//
                             //ab//
                             if (val.prStatus == 'D') {
                                 var prObt1 = "D"
                             }
                             if (val.prStatus == '' || val.prStatus == 'P') {
                                 var prObt1 = val.prObt
                             }
                             if (val.prIAStatus == 'A') {
                                 var prIAObt1 = "A"
                             }
                             if (val.prIAStatus == 'D') {
                                 var prIAObt1 = "D"
                             }
                             if (val.prIAStatus == '' || val.prIAStatus == 'P') {
                                 var prIAObt1 = val.prIAObt
                             }
                             prIAMax1 = val.prIAMax;
                             // prIAObt = val.prIAObt;
                             prTotal1 = val.prTotal;
                         }
                     }
                     else {
                         prMax1 = val.prMax;
                         prMaxTotal = val.prMaxTotal
                         prGP = val.prGradePoint1;
                         prCP = val.prCreditPoint;
                         if (val.prStatus == 'A') {
                             var prObt1 = "A"
                         }
                         if (val.prStatus == 'D') {
                             var prObt1 = "D"
                         }
                         if (val.prStatus == '' || val.prStatus == 'P') {
                             var prObt1 = val.prObt
                         }
                         if (val.prIAStatus == 'A') {
                             var prIAObt1 = "A"
                         }
                         if (val.prIAStatus == 'D') {
                             var prIAObt1 = "D"
                         }
                         if (val.prIAStatus == '' || val.prIAStatus == 'P') {
                             var prIAObt1 = val.prIAObt
                         }
                         prIAMax1 = val.prIAMax;
                         prTotal1 = val.prTotal;
                     }

                     if ( val.prIsCredit == "2") {
                         var subjectName = '<sup style="display:none">#</sup>' + val.subjectName;
                     }
                     else {
                         var subjectName = val.subjectName;
                     }
                     if (val.prSubCredit1 == "0") {
                         var prCreditPoint = val.prCreditPoint;
                     }
                     else {
                         var prCreditPoint = val.prCreditPoint +' ' +'(' + val.prSubCredit1 + '+' + val.prSubCredit2 + ')';
                     }
                     if (isNonUniversitySubject == 1) {
                         /*$('#clgExam1').show();*/
                         $('.spnCollegeExam1').text(prpapercode1)
                     }
                     $('#table1').append('<tr class="marks" style="height:10px!important;"><td  rowspan="2">' + prpapercode1 + '</td><td rowspan="2">' + subjectName + '</td><td>' + 'P-' + prCreditPoint + '</td><td>' + val.prIAMax + '</td><td>' + val.prIAMin + '</td><td>' + prIAObt1 + '</td><td>' + val.prMax + '</td><td>' + val.prMin + '</td><td>' + prObt1 + '</td><td>' + val.prPer + '</td><td>' + prLG + '</td><td>' + prGP + '</td></tr>')
                 }

             });
          
             //GRAND TOTAL OF BOTH SEMESTER//
            $("#dtStudentMarksUpdate thead #head").append('<td style="font-size: 11px;border:1px solid;text-align:center;width: 100rem;" class=""> Semester </td>');
            $("#dtStudentMarksUpdate tbody #heading").append('<td style="font-size: 11px;border:1px solid;text-align:center;width: 100rem;" class="">Marks Obt.</td>');
            $("#dtStudentMarksUpdate tbody #totalMarks").append('<td style="font-size: 11px;border:1px solid;text-align:center;width: 100rem;" class="">Total Marks</td>');
            $("#dtStudentMarksUpdate tbody #tr_sgpa").append('<td style="font-size: 11px;border:1px solid;text-align:center;width: 100rem;" class="">SGPA</td>');
            $("#dtStudentMarksUpdate tbody #grandResult").append('<td style="font-size: 11px;border:1px solid;text-align:center;width: 100rem;" class="">Result</td>');
            
            $.each(data.responseValue.finalMarks, function (i, val) {


                var lastword = this.semesterId;
                let sem = this.semester;
                const mySem = sem.split(" ");
                let semester = mySem[0];
                var columns = '<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="td' + lastword + '">' + semester + '</td>';

             
                //FIRST SEMESTER RESULT BIND HERE ///
                $("#dtStudentMarksUpdate thead #head").append(columns);
                var totalobt = '<td style="font-size: 11px;border:1px solid;font-weight: bold;text-align:center">' + this.totalObtain + '</td>';
                $('#dtStudentMarksUpdate tbody #heading').append(totalobt);
                var totalMarks = '<td style="font-size: 11px;border:1px solid;font-weight: bold;text-align:center">' + this.totalMarks + '</td>';
                $('#dtStudentMarksUpdate tbody #totalMarks').append(totalMarks);
                var sgpa = '<td style="font-size: 11px;border:1px solid;font-weight: bold;text-align:center">' + this.sgpa + '</td>';
                $('#dtStudentMarksUpdate tbody #tr_sgpa').append(sgpa);
                var finalResult = '<td style="font-size: 11px;border:1px solid;font-weight: bold;text-align:center;padding: 6px;">' + this.finalResult + '</td>';
                $('#dtStudentMarksUpdate tbody #grandResult ').append(finalResult);
                
              
            });

          //SECOND SEMESTER RESULT BIND HERE ///
            $("#dtStudentMarksUpdate thead #head").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class=""> Grand Total</td>');
            $('#dtStudentMarksUpdate tbody #heading').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + '</td>');
            $('#dtStudentMarksUpdate tbody #totalMarks').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalMark + '</td>');

       /*     $('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center" COLSPAN="2">' + data.responseValue.finalMarks[0].grandResult + '</td>');*/
            $('#dtStudentMarksUpdate tbody #tr_sgpa').append('<td style="font-size: 12px;border:1px solid;text-align:center;vertical-align:middle" rowspan="2">' + data.responseValue.finalMarks[0].grandResult + '</td>');

            //$('#dtStudentMarksUpdate tbody').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.marksDetails1[0].sgpa + '</td>');
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }

    });
}
//Confirm Marksheet
var finalConfirm = function () {

    var allSem = []; var allCreditSum = []; var allSGPA = []; //var allresult = [];
    allSem = [firstSem, secondSem];
    allCreditSum = [creditSum1, creditSum2];
    allSGPA = [SGPA1, SGPA2];
    //allresult = [result, result2];
   
    //alert(allCreditSum )
    //console.log(allSem);

    $.each(allSem, function (i, val) {
        // alert(i);


        var url_string = window.location.href; //window.location.href

        var url = new URL(url_string);
        var enr = url.searchParams.get("enr");
        var s = url.searchParams.get("s");
        //var c = url.searchParams.get("c");   

        var obj = {
            sessionId: s,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            //courseId: c,
            semesterId: val,
            studentId: studentId,
            examType: examType,
            totalCreditPoint: allCreditSum[i],
            SGPA: allSGPA[i]
            //finalResult: allresult[i] || null
        }
        //alert(JSON.stringify(obj));
      
        //console.log(obj);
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

            

            




          

       





                          

    







































