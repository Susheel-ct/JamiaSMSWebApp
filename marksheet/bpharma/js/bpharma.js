// JavaScript source code


var firstSem = ""; var secondSem = ""; var examType = ""; var totalObt2 = ""; var totalMarks2 = ""; var totalObt = ""; var totalMarks = ""; var grandresult = ""; var result = ""; var result2 = ""; var SGPA1 = ""; var SGPA2 = ""; var creditSum1 = ""; var creditSum2 = "";var studentId = ""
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
		enrollmentNo:enr,
		yearId:yr,
		sessionId: s,
		courseId: c
		}
		//console.log(obj);
	$.ajax({
	    url: baseURL + "StudentMarksheet/GetBpharmMainMarksDetails",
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
            examType = data.responseValue.studentDetails[0].examType; totalObt    
            totalMarks = data.responseValue.studentDetails[0].totalMarks;
            totalObt = data.responseValue.studentDetails[0].totalObt;
            totalMarks2 = data.responseValue.studentDetails[0].totalMarks2;
            totalObt2 = data.responseValue.studentDetails[0].totalObt2;
            grandresult = data.responseValue.studentDetails[0].grandresult;
            result = data.responseValue.studentDetails[0].result;
            result2 = data.responseValue.studentDetails[0].result2;
            studentId = data.responseValue.studentDetails[0].id;

		   $('#fatherName').text(data.responseValue.studentDetails[0].fatherName);
		   $('#enrollNo').text(data.responseValue.studentDetails[0].enrollmentNo);
		   $('#rollNo').text(data.responseValue.studentDetails[0].rollNumber);
		   $('#name').text(data.responseValue.studentDetails[0].name);
		 // $('#first_sem').val(data.responseValue.studentDetails[0].totalObt);
		  // $('#second_sem').val(data.responseValue.studentDetails[0].totalObt2);
		   // $('#grand_sem').val(data.responseValue.studentDetails[0].grandObt);
			$('#college').html(data.responseValue.studentDetails[0].collegeName);
			$('#course').html(data.responseValue.studentDetails[0].course);
			$('#sem1').html(data.responseValue.studentDetails[0].yearName);
			//$('#sem2').html(data.responseValue.studentDetails[0].secondSemester);
			$('.first_sem').html(data.responseValue.studentDetails[0].firstSemester);
			$('.second_sem').html(data.responseValue.studentDetails[0].secondSemester);
			//if (s >= 28) {
			//	$('#showSgpa').hide();
			//}
			//else {
			//	$('#showSgpa').show();
			//	$('#spnCgpa').html(data.responseValue.finalMarks[0].cgpa);
   //         }
			//if (data.responseValue.studentDetails[0].isFinalYear == "1") {
			//	$('#showSgpa').show();
			//	$('#spnCgpa').html(data.responseValue.finalMarks[0].cgpa);
			//}

			$('#resultDate').html(data.responseValue.studentDetails[0].resultDeclarationDate);
			$('#batch').html(data.responseValue.studentDetails[0].session);
			$('#noticeNo').html(data.responseValue.studentDetails[0].noticeNo); 

			if (data.responseValue.studentDetails[0].batchType == "New" && (yr == "1" || yr == "2" || yr == "3")) {
				$('#showSgpa').hide();
			}
			else {
				$('#showSgpa').show();
				$('#spnCgpa').html(data.responseValue.finalMarks[0].cgpa);
			}
			$.each(data.responseValue.marksDetails1, function (i, val) {
				
			    var tbody = $('#table').children('tbody');

			    thpapercode = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
			    prpapercode = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;

				if (val.thPaperCode == '') {
					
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
						thMaxTotal = val.thMaxTotal
						thCP = val.thCreditPoint;
						thGP = val.thGradePoint;
			           // prObt = val.prObt;
			            if (val.thStatus == 'A') {
			                var thObt = "A"
			            }
			            if (val.thStatus == 'D') {
			                var thObt = "D"
			            }
			            if (val.thStatus == '' || val.thStatus == 'P') {
			               // alert(val.thStatus + ' ' + val.subjectName + ' ' + val.thObt);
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
			           // prIAObt = val.prIAObt;
			            thTotal = val.thTotal+' '+val.thd;
			        }
			    }

				else {
					
                    thMax = val.thMax;
                    thMaxTotal = val.thMaxTotal
                    thCP =  val.thCreditPoint;
                    thGP =  val.thGradePoint;
			        // prObt = val.prObt;
			        if (val.thStatus == 'A') {
			            var thObt = "A"
			        }
			        if (val.thStatus == 'D') {
			            var thObt = "D"
			        }
			        if (val.thStatus == '' || val.thStatus == 'P') {
			          //  alert(val.thObt);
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
			       // prIAObt = val.prIAObt;
			        thTotal = val.thTotal+' '+val.thd;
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
			        } else {
                        prMax = val.prMax;
                        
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
                    prMaxTotal = val.prMaxTotal
                    prGP = val.prGradePoint;
                    prCP = val.prCreditPoint;
				if (val.prMax == "0" || val.prMax=="") {
						var prMax ="NA"
					}
			        if (val.prStatus == 'A') {
			            var prObt = "A"
			        }
			        if (val.prStatus == 'D') {
			            var prObt = "D"
			        }
			        if (val.prStatus == '' || val.prStatus == 'P') {
			           if (val.prObt == "0" || val.prObt == "") {
							var prObt = "NA"
						}
					   else {
						   if (val.prPaperCode == "BP706PS") {
							   var prObt = "NA"
						   }
						   else {
							   var prObt = val.prObt
						   }
							//var prObt = val.prObt
                        		}
				// var prObt = val.prObt
			        }			       
			        if (val.prIAStatus == 'A') {
			            var prIAObt = "A"
			        }
			        if (val.prIAStatus == 'D') {
			            var prIAObt = "D"
			        }
					if (val.prIAStatus == '' || val.prIAStatus == 'P') {
						if (val.prPaperCode == "BP706PS") {
							var prIAObt = val.prIAObt + val.prObt;
						}
						else {
							var prIAObt = val.prIAObt
						}
			            //var prIAObt = val.prIAObt
			        }
			        prIAMax = val.prIAMax;
			        // prIAObt = val.prIAObt;
			        prTotal = val.prTotal;
			    }




                SGPA1 = val.sgpa;
                creditSum1 = val.creditSum

		var table = tbody.length ? tbody : $('#table');
				$("#table").append('<tr id="' + val.id + '" class="marks"><td style="width:45%;border-right-color: black;text-align: left">' + val.subjectName + '</td><td style="width:6%;border-right-color: black">' + thpapercode + '</td><td style="width:6%;border-right-color: black">' + thCP + '</td><td style="width:6%">' + thMax + '</td><td style="width:6%;border-right-color: black">' + thIAMax + '</td><td style="width:6%;border-right-color: black">' + thMaxTotal + '</td><td style="width:6%">' + thObt + '</td><td style="width:6%;border-right-color: black">' + thIAObt + '</td><td style="width:6%;border-right-color: black">' + thTotal + '</td><td style="width:6%;border-right-color: black">' + thGP + '</td><td style="width:6%">' + prpapercode + '</td><td style="width:6%;border-right-color: black;border-left-color: black">' + prCP + '</td><td style="width:6%">' + prMax + '</td><td style="width:6%;border-right-color: black">' + prIAMax + '</td><td style="width:6%;border-right-color: black">' + prMaxTotal + '</td><td style="width:6%">' + prObt + '</td><td style="width:6%;border-right-color: black">' + prIAObt + '</td><td style="width:6%;border-right-color: black">' + prTotal + '</td><td style="width:6%;border-right-color: black">' + prGP + '</td><td style="width:10%;border-right-color: black">' + val.grandTotal + '</td></tr>');
			}); 
			
			$(".table1").append('<tr></td><td style="font-size: 12px;text-align: end;" colspan="9">SGPA Of ' + data.responseValue.studentDetails[0].firstSemester + '</td><td style="font-size: 12px;text-align: center;border-left:hidden">' + data.responseValue.studentDetails[0].sgpa + '</td><td style="font-size: 12px;text-align: center;" colspan="9">Total Marks Of ' + data.responseValue.studentDetails[0].firstSemester + ' (Max ' + data.responseValue.studentDetails[0].totalMarks + ')</td><td style="font-size: 12px;text-align: center;">' + data.responseValue.studentDetails[0].totalObt + '</td></tr>');
			

			$.each(data.responseValue.marksDetails2, function(i, val) {				

				
			    var tbody = $('#table1').children('tbody');

			    thpapercode1 = (val.thPaperCode == "") ? 'NA' : val.thPaperCode;
			    prpapercode1 = (val.prPaperCode == "") ? 'NA' : val.prPaperCode;

			    if (val.thPaperCode== '') {
			        if (val.thMax == "0") {
			            thMax1 = (val.thMax == "") ? 'NA' : val.thMax;
			            thObt1 = (val.thObt == "") ? 'NA' : val.thObt;
			            thIAMax1 = (val.thIAMax == "") ? 'NA' : val.thIAMax;
			            thIAObt1 = (val.thIAObt == "") ? 'NA' : val.thIAObt;
                        thTotal1 = (val.thTotal == "") ? 'NA' : val.thTotal;
                        var thMaxTotal1 = (val.thMaxTotal == "") ? 'NA' : val.thMaxTotal;

                        var thCP = (val.thCreditPoint == "") ? 'NA' : val.thCreditPoint;
                        var thGP = (val.thGradePoint1 == "") ? 'NA' : val.thGradePoint1;
			        } else {
			            thMax1 = val.thMax;
			            // prObt = val.prObt;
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
			            // prIAObt = val.prIAObt;
			            thTotal1 = val.thTotal+' '+thd;
			        }
			    }

			    else {
                    thMax1 = val.thMax;
                    thMaxTotal1 = val.thMaxTotal
                    thGP = val.thGradePoint1;
                    thCP = val.thCreditPoint;
			        // prObt = val.prObt;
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
			        // prIAObt = val.prIAObt;
			        thTotal1 = val.thTotal+' '+val.thd;
			    }
                

			    if (val.prPaperCode == '') {
			        if (val.prMax == "0") {
			            prMax1 = (val.prMax == "") ? 'NA' : val.prMax;
			            prObt1 = (val.prObt == "") ? 'NA' : val.prObt;
			            prIAMax1 = (val.prIAMax == "") ? 'NA' : val.prIAMax;
			            prIAObt1 = (val.prIAObt == "") ? 'NA' : val.prIAObt;
                        prTotal1 = (val.prTotal == "") ? 'NA' : val.prTotal;
                        var prCP = (val.prCreditPoint == "") ? 'NA' : val.prCreditPoint;
                        var prGP = (val.prGradePoint1 == "") ? 'NA' : val.prGradePoint1;
                        var prMaxTotal = (val.prMaxTotal == "") ? 'NA' : val.prMaxTotal;
			        } else {
			            prMax1 = val.prMax;
			            // prObt = val.prObt;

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
			            // prIAObt = val.prIAObt;
			            prTotal1 = val.prTotal;
			        }
			    }

			    else {
                    prMax1 = val.prMax;
                    prMaxTotal = val.prMaxTotal
                    prGP = val.prGradePoint1;
                    prCP = val.prCreditPoint;
			        // prObt = val.prObt;
			if (val.prMax == "0" || val.prMax == "") {
						var prMax1="NA"
                    		}

			        if (val.prStatus == 'A') {
			            var prObt1 = "A"
			        }
			        if (val.prStatus == 'D') {
			            var prObt1 = "D"
			        }
			        if (val.prStatus == '' || val.prStatus == 'P') {
			            //var prObt1 = val.prObt
					if (val.prObt == "0" || val.prObt == "") {
							var prObt1 = "NA"
						}
						else {
							var prObt1 = val.prObt
						}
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

                SGPA2 = val.sgpa;
                creditSum2 = val.creditSum

                var table = tbody.length ? tbody : $('#table1'); thGP
				$("#table1").append('<tr id="' + val.id + '" class="marks"><td style="width:42%;border-right-color: black;text-align: left">' + val.subjectName + '</td><td style="width:6%;border-right-color: black">' + thpapercode1 + '</td>><td style="width:6%;border-right-color: black">' + thCP + '</td><td style="width:6%">' + thMax1 + '</td><td style="width:6%;border-right-color: black">' + thIAMax1 + '</td><td style="width:6%;border-right-color: black">' + thMaxTotal1 + '</td><td style="width:6%">' + thObt1 + '</td><td style="width:6%;border-right-color: black">' + thIAObt1 + '</td><td style="width:6%;border-right-color: black">' + thTotal1 + '</td><td style="width:6%;border-right-color: black">' + thGP + '</td><td style="width:6%">' + prpapercode1 + '</td><td style="width:6%">' + prCP + '</td><td style="width:6%">' + prMax1 + '</td><td style="width:6%">' + prIAMax1 + '</td><td style="width:6%">' + prMaxTotal + '</td><td style="width:6%">' + prObt1 + '</td><td style="width:6%;border-right-color: black">' + prIAObt1 + '</td><td style="width:6%;border-right-color: black">' + prTotal1 + '</td><td style="width:6%;border-right-color: black">' + prGP + '</td><td style="width:10%;border-right-color: black">' + val.grandTotal + '</td></tr>');
			}); 
			
            //$(".table2").append('<tr><td style="font-size: 12px;text-align: center;" colspan="13">SGPA Of ' + data.responseValue.studentDetails[0].secondSemester + ' (Max ' + data.responseValue.studentDetails[0].totalMarks2 + ')</td><td style="font-size: 12px;text-align: center;">' + data.responseValue.studentDetails[0].totalObt2 + '</td></tr>');

			$(".table2").append('<tr></td><td style="font-size: 12px;text-align: end;" colspan="9">SGPA Of ' + data.responseValue.studentDetails[0].secondSemester + '</td><td style="font-size: 12px;text-align: center;border-left:hidden">' + data.responseValue.studentDetails[0].sgpA1 + '</td><td style="font-size: 12px;text-align: center;" colspan="9">Total Marks Of ' + data.responseValue.studentDetails[0].secondSemester + ' (Max ' + data.responseValue.studentDetails[0].totalMarks2 + ')</td><td style="font-size: 12px;text-align: center;">' + data.responseValue.studentDetails[0].totalObt2 + '</td></tr>');

//			var tbody = $('#table2').children('tbody');

//var table = tbody.length ? tbody : $('#table2');
//$("#table2").append('<tr style="border:1px solid"><td>' + data.responseValue.studentDetails[0].totalObt + '/' + data.responseValue.studentDetails[0].totalMarks + ' </td><td>' + data.responseValue.studentDetails[0].totalObt2 + '/' + data.responseValue.studentDetails[0].totalMarks2 + '</td><td>' + data.responseValue.studentDetails[0].grandObt + '/' + data.responseValue.studentDetails[0].grandTotal + '</td></tr><tr><td>' + data.responseValue.studentDetails[0].result + '</td><td>' + data.responseValue.studentDetails[0].result2 + '</td><td>' + data.responseValue.studentDetails[0].grandresult + '</td></tr>');

            //<tr style="border:1px solid"><td colspan="2">' + data.responseValue.finalMarks[0].yearName + ' </td></tr>

			$("#dtStudentMarksUpdate thead #head").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Year</td>');
			$("#dtStudentMarksUpdate thead #heading").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Semester</td>');
			$("#dtStudentMarksUpdate tbody #grandResult").append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Marks Obtained</td>');
			$('#dtStudentMarksUpdate tbody ').append('<td style="font-size: 12px;border:1px solid;text-align:center;width: 100rem;" class="">Result</td>');

			$.each(data.responseValue.yearList, function (i, val) {
			    var lastword = this.semesterId;
			    var columnss = '<td colspan="2" style="font-size: 13px;border:1px solid;text-align:center" class="td' + lastword + '">' + this.yearName + '</td>';

			    $("#dtStudentMarksUpdate thead #head").append(columnss);
			});
			//add row name



			$.each(data.responseValue.finalMarks, function(i, val) {	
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
			if (data.responseValue.studentDetails[0].isFinalYear == "1") {
				$('#dtStudentMarksUpdate thead #head').append('<td rowspan="2" style="font-size: 14px;border:1px solid;text-align:center">Grand Total</td>');

				$('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + "/" + data.responseValue.finalMarks[0].grandTotalMark + '</td><td rowspan="2" style="font-size: 12px;border:1px solid;text-align:center;vertical-align: middle">' + data.responseValue.finalMarks[0].grade + '</td>');
				$('#dtStudentMarksUpdate tbody').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td>');
				$('#dtStudentMarksUpdate thead #head').append('<td rowspan="2" style="font-size: 14px;border:1px solid;text-align:center;width: 12%;" >Division</td>');
			}
			else {
				$('#dtStudentMarksUpdate thead #head').append('<td rowspan="2" style="font-size: 14px;border:1px solid;text-align:center">Grand Total</td>');

				$('#dtStudentMarksUpdate tbody #grandResult').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandTotalObtain + "/" + data.responseValue.finalMarks[0].grandTotalMark + '</td>');
				$('#dtStudentMarksUpdate tbody').append('<td style="font-size: 12px;border:1px solid;text-align:center">' + data.responseValue.finalMarks[0].grandResult + '</td>');
            }

			//alert(document.documentElement.outerHTML)
			console.log(document.documentElement.outerHTML)

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });

    
}

var finalConfirm = function () {
   
    var allSem = []; var allCreditSum = []; var allSGPA = []; //var allresult = [];
    allSem = [firstSem, secondSem];
    allCreditSum = [creditSum1, creditSum2];
    allSGPA = [SGPA1, SGPA2];
    //allresult = [result, result2];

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
        examType:examType,
        totalCreditPoint: allCreditSum[i],
        SGPA: allSGPA[i]
        //finalResult: allresult[i] || null
    }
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