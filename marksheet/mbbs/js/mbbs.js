

var getStudentMarksDetails = function () {		

		var url_string = window.location.href; //window.location.href
		var url = new URL(url_string);
		var enr = url.searchParams.get("enr");
		var s = url.searchParams.get("s");
		var c = url.searchParams.get("c");
        var se = url.searchParams.get("se");
        var batch = url.searchParams.get("batch");

		//alert(enr);
		//alert(s);
		//alert(c);
		//alert(sem);

	var obj={
	    enrollmentNo: enr,
		semesterId:se,
		sessionId: s,
        courseId: c,
        batchId: batch
		}
		console.log(obj);
	$.ajax({
        url: baseURL + "MbbsMarksheet/GetMbbsMarksheet",
		data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
		 if ((batch >= 28) || (batch == 8 && se >= 3)) {
              		  $('#specialNote').hide();
           		 }
           	 else{
                	$('#specialNote').show();
           	     }
           	   console.log(data);
		    $('#fatherName').text(data.responseValue.studentDetails[0].fatherName);
		    $('#enrollNo').text(data.responseValue.studentDetails[0].enrollmentNo);
		    $('#rollNo').text(data.responseValue.studentDetails[0].rollNumber);
		    $('#name').text(data.responseValue.studentDetails[0].name);		
			$('#college').html(data.responseValue.studentDetails[0].collegeName);
			//$('#course').html(data.responseValue.studentDetails[0].course);
			//$('#semester').html(data.responseValue.studentDetails[0].semester);
			$('#sem2').html(data.responseValue.studentDetails[0].secondSemester);
			//$('#batch').html(data.responseValue.studentDetails[0].batch);

            $('#course').html(data.responseValue.studentDetails[0].course);
            $('#resultDate').html(data.responseValue.studentDetails[0].resultDeclarationDate);
            $('#semester').html(data.responseValue.studentDetails[0].semester);
            //$('#batch').html(data.responseValue.studentDetails[0].examMonthYear);
            $('#year').html(data.responseValue.studentDetails[0].examMonthYear);

				$( ".cols" ).append('<td style="font-size: 14px;width: 20%;padding:2px;" rowspan="2">Name of Subjects</td>');
		 
			 $.each(data.responseValue.markDetails, function(i, val) {	

				$( ".cols" ).append('<td style="font-size: 14px;" colspan="3">'+ val.subjectName +'</td>');

			});


			if ((data.responseValue.markDetails).length == 4) {
				$('#threeCols').hide();
                $('#fourCols').show();
                $('#IAfourCols').show();
                $('#IAthreeCols').hide();
				$.each(data.responseValue.subjectList, function (i, val) {

					var tbody = $('#table').children('tbody');
					if (val.maxMark1 == 0) { var maxMark1 = "NA"; var obtMark1 = "NA" } else { var maxMark1 = val.maxMark1; var obtMark1 = val.obtMark1 }
					if (val.maxMark2 == 0) { var maxMark2 = "NA"; var obtMark2 = "NA" } else { var maxMark2 = val.maxMark2; var obtMark2 = val.obtMark2 }
					if (val.maxMark3 == 0) { var maxMark3 = "NA"; var obtMark3 = "NA" } else { var maxMark3 = val.maxMark3; var obtMark3 = val.obtMark3 }
					if (val.maxMark4 == 0) { var maxMark4 = "NA"; var obtMark4 = "NA" } else { var maxMark4 = val.maxMark4; var obtMark4 = val.obtMark4 }
					  //Adding for minmarks 
                 			  // if (val.minMark1 == "0") { var minMark1 = "NA"; }
                  			  // if (val.minMark2 == "0") { var minMark2 = "NA"; }
                			  // if (val.minMark3 == "0") { var minMark3 = "NA"; }
                 			  // if (val.minMark4 == "0") { var minMark4 = "NA"; }
					var table = tbody.length ? tbody : $('#table');
					$("#table").append('<tr class="marks"><td style="text-align: left">' + val.paperType + '</td><td>' + maxMark1 + '</td><td>' + val.minMark1 + '</td><td>' + obtMark1 + '</td><td>' + maxMark2 + '</td><td>' + val.minMark2 + '</td><td>' + obtMark2 + '</td><td>' + maxMark3 + '</td><td>' + val.minMark3 + '</td><td>' + obtMark3 + '</td><td>' + maxMark4 + '</td><td>' + val.minMark4 + '</td><td>' + obtMark4 + '</td></tr>');
				});

				$(".table1").append('<tr class="marks"><td style="text-align: left">Remark</td><td colspan="3">' + data.responseValue.studentDetails[0].subResult1 + '</td><td colspan="3">' + data.responseValue.studentDetails[0].subResult2 + '</td><td colspan="3">' + data.responseValue.studentDetails[0].subResult3 + '</td><td colspan="3">' + data.responseValue.studentDetails[0].subResult4 + '</td></tr><tr><td colspan="13">Result : ' + data.responseValue.studentDetails[0].grandResult + '</td></tr>');

			 // added by AR  01-06-2023 

                //to show internal marks
                if (batch != "7" && batch != "6" && batch != "5") {
                    $('#IAShow').show();

                    $.each(data.responseValue.iaMarksList, function (i, val) {

                        var tbody = $('#IAMarks').children('tbody');
                        if (val.maxMark1 == 0) { var maxMark1 = "NA"; var minMark1 = "NA"; var obtMark1 = "NA" } else { var maxMark1 = val.maxMark1; var minMark1 = val.minMark1; var obtMark1 = val.obtMark1 }
                        if (val.maxMark2 == 0) { var maxMark2 = "NA"; var minMark2 = "NA"; var obtMark2 = "NA" } else { var maxMark2 = val.maxMark2; var minMark2 = val.minMark2; var obtMark2 = val.obtMark2 }
                        if (val.maxMark3 == 0) { var maxMark3 = "NA"; var minMark3 = "NA"; var obtMark3 = "NA" } else { var maxMark3 = val.maxMark3; var minMark3 = val.minMark3; var obtMark3 = val.obtMark3 }
                        if (val.maxMark4 == 0) { var maxMark4 = "NA"; var minMark4 = "NA"; var obtMark3 = "NA" } else { var maxMark4 = val.maxMark4; var minMark4 = val.minMark4; var obtMark4 = val.obtMark4 }
                        var table = tbody.length ? tbody : $('#IAMarks');
                        if (minMark1 && minMark2 && minMark3 && minMark4 == '0') {
                           // alert();
                            $("#IAMarks").append('<tr class="marks"><td style="text-align: left">' + val.paperType + '</td><td>' + val.maxMark1 + '</td><td>' + '-' + '</td><td>' + val.obtMark1 + '</td><td>' + val.maxMark2 + '</td><td>' + '-' + '</td><td>' + val.obtMark2 + '</td><td>' + val.maxMark3 + '</td><td>' + '-' + '</td><td>' + val.obtMark3 + '</td><td>' + val.maxMark4 + '</td><td>' + '-' + '</td><td>' + val.obtMark4 + '</td></tr>');

                        }
                        else {

                            $("#IAMarks").append('<tr class="marks"><td style="text-align: left">' + val.paperType + '</td><td>' + maxMark1 + '</td><td>' + minMark1 + '</td><td>' + obtMark1 + '</td><td>' + maxMark2 + '</td><td>' + minMark2 + '</td><td>' + obtMark2 + '</td><td>' + maxMark3 + '</td><td>' + minMark3 + '</td><td>' + obtMark3 + '</td><td>' + maxMark4 + '</td><td>' + minMark4 + '</td><td>' + obtMark4 + '</td></tr>');
                        }

                       
                    });
                }

                $(".table2").append('<tr class="marks"><td style="text-align: left">Remark</td><td colspan="3">' +  data.responseValue.studentDetails[0].iAsubResult1 + '</td><td colspan="3">' +  data.responseValue.studentDetails[0].iAsubResult2 + '</td><td colspan="3">' +  data.responseValue.studentDetails[0].iAsubResult3 + '</td> <td colspan="3">' +  data.responseValue.studentDetails[0].iAsubResult4 + '</td></tr><tr></tr>');


			}

            if ((data.responseValue.markDetails).length == 3) {
              //  alert()
				$('#fourCols').hide();
                $('#threeCols').show();
                $('#IAthreeCols').show();
                //$('#IAfourCols').hide();
				$.each(data.responseValue.subjectList, function (i, val) {

					var tbody = $('#table').children('tbody');
                    if (val.maxMark1 == 0) { var maxMark1 = "NA"; var obtMark1 = "NA" } else { var maxMark1 = val.maxMark1; var obtMark1 = val.obtMark1 }
                    if (val.maxMark2 == 0) { var maxMark2 = "NA"; var obtMark2 = "NA" } else { var maxMark2 = val.maxMark2; var obtMark2 = val.obtMark2 }
					if (val.maxMark3 == 0) { var maxMark3 = "NA"; var obtMark3 = "NA" } else { var maxMark3 = val.maxMark3; var obtMark3 = val.obtMark3 }
                    if (val.paperStatus1 == "A") { var obtMark1 = "A" } //else { var obtMark1 = val.obtMark1 }
                    if (val.paperStatus2 == "A") { var obtMark2 = "A" } //else { var obtMark2 = val.obtMark2 }
                    if (val.paperStatus3 == "A") { var obtMark3 = "A" } //else { var obtMark3 = val.obtMark3 }

                    if (val.paperStatus1 == "D") { var obtMark1 = "D" } //else { var obtMark1 = val.obtMark1 }
                    if (val.paperStatus2 == "D") { var obtMark2 = "D" } //else { var obtMark2 = val.obtMark2 }
                    if (val.paperStatus3 == "D") { var obtMark3 = "D" } //else { var obtMark3 = val.obtMark3 }

                    var table = tbody.length ? tbody : $('#table');
                    if (val.minMark1 && val.minMark2 && val.minMark3=='0') {
                        $("#table").append('<tr class="marks"><td style="text-align: left">' + val.paperType + '</td><td>' + maxMark1 + '</td><td>' + '-' + '</td><td>' + obtMark1 + '</td><td>' + maxMark2 + '</td><td>' + '-' + '</td><td>' + obtMark2 + '</td><td>' + maxMark3 + '</td><td>' + '-' + '</td><td>' + obtMark3 + '</td></tr>');

                    }
                    else {
                        $("#table").append('<tr class="marks"><td style="text-align: left">' + val.paperType + '</td><td>' + maxMark1 + '</td><td>' + val.minMark1 + '</td><td>' + obtMark1 + '</td><td>' + maxMark2 + '</td><td>' + val.minMark2 + '</td><td>' + obtMark2 + '</td><td>' + maxMark3 + '</td><td>' + val.minMark3 + '</td><td>' + obtMark3 + '</td></tr>');
                    }
                   
                });
                
                $(".table1").append('<tr class="marks"><td style="text-align: left">Remark</td><td colspan="3">' + data.responseValue.studentDetails[0].subResult1 + '</td><td colspan="3">' + data.responseValue.studentDetails[0].subResult2 + '</td><td colspan="3">' + data.responseValue.studentDetails[0].subResult3 + '</td></tr><tr><td colspan="10">Result : ' + data.responseValue.studentDetails[0].grandResult + '</td></tr>');
                //alert((batchId);
              
                if (batch != "7" && batch != "6" && batch != "5") {
                    $('#IAShow').show();
                    
                    $.each(data.responseValue.iaMarksList, function (i, val) {
                        
                        var tbody = $('#IAMarks').children('tbody');
                        if (val.maxMark1 == 0) { var maxMark1 = "NA"; var minMark1 = "NA"; var obtMark1 = "NA" } else { var maxMark1 = val.maxMark1; var minMark1 = val.minMark1; var obtMark1 = val.obtMark1 }
                        if (val.maxMark2 == 0) { var maxMark2 = "NA"; var minMark2 = "NA"; var obtMark2 = "NA" } else { var maxMark2 = val.maxMark2; var minMark2 = val.minMark2; var obtMark2 = val.obtMark2 }
                        if (val.maxMark3 == 0) { var maxMark3 = "NA"; var minMark3 = "NA"; var obtMark3 = "NA" } else { var maxMark3 = val.maxMark3; var minMark3 = val.minMark3; var obtMark3 = val.obtMark3 }

                        var table = tbody.length ? tbody : $('#IAMarks');
                        if (minMark1 && minMark2 && minMark3 == '0') {
                           
                            $("#IAMarks").append('<tr class="marks"><td style="text-align: left">' + val.paperType + '</td><td>' + val.maxMark1 + '</td><td>' + '-' + '</td><td>' + val.obtMark1 + '</td><td>' + val.maxMark2 + '</td><td>' + '-' + '</td><td>' + val.obtMark2 + '</td><td>' + val.maxMark3 + '</td><td>' + '-' + '</td><td>' + val.obtMark3 + '</td></tr>');

                        }
                        else {

                            $("#IAMarks").append('<tr class="marks"><td style="text-align: left">' + val.paperType + '</td><td>' + maxMark1 + '</td><td>' + minMark1 + '</td><td>' + obtMark1 + '</td><td>' + maxMark2 + '</td><td>' + minMark2 + '</td><td>' + obtMark2 + '</td><td>' + maxMark3 + '</td><td>' + minMark3 + '</td><td>' + obtMark3 + '</td></tr>');
                        }

                    });
                }
               
                $(".table2").append('<tr class="marks"><td style="text-align: left">Remark</td><td colspan="3">' +  data.responseValue.studentDetails[0].iAsubResult1 + '</td><td colspan="3">' +  data.responseValue.studentDetails[0].iAsubResult2 + '</td><td colspan="3">' +  data.responseValue.studentDetails[0].iAsubResult3 + '</td></tr><tr></tr>');
			}			

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
    
}