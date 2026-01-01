// JavaScript source code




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
	    url: baseURL + "MarksheetNursing/GetNursingSuppleMarksheet",
		data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
           // console.log(data);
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

			$.each(data.responseValue.marksDetails, function (i, val) {

			//console.log(data.responseValue);	
                var tbody = $('#table').children('tbody');

                var table = tbody.length ? tbody : $('#table');

                var thObt = (val.thObt == "") ? '' : val.thObt;
                var prObt = (val.prObt == "") ? '' : val.prObt;

                if (val.thPaperType == "Theory") {
                    IaMax = val.thIAMax;
                    IaMin = val.thIAMin;   
                    IAObt = val.thIAObt;
                    thMax = val.thMax;
                    Total = val.thTotal;
   
                } if (val.thPaperType == "Practical") {
                    IaMax = val.prIAMax;
                    IaMin = val.prIAMin;   
                    IAObt = val.prIAObt;
                    thMax = val.prMax;
                    Total = val.prTotal;
                }
	
$("#table").append('<tr class="marks"><td style="width:30%;border-left-color: black;border-right-color: black;">' + val.subjectName + '</td><td style="width:6%">' + thMax + '</td><td style="width:6%">' + val.thMin + '</td><td style="width:6%">' + thObt + '</td><td style="width:6%;border-right-color: black">' + prObt + '</td><td style="width:6%;">' + IaMax + '</td><td style="width:6%">' + IaMin + '</td><td style="width:6%;border-right-color: black">' + IAObt + '</td><td style="width:6%;border-right-color: black">' + Total + '</td><td style="width:6%;border-right-color: black">' + val.subjectResult + '</td></tr>');
			});  
            

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });

    
}