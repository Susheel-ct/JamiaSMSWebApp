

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
           	   
		   $('#fatherName').text(data.responseValue.studentDetails[0].fatherName);
		   $('#enrollNo').text(data.responseValue.studentDetails[0].enrollmentNo);
		   $('#rollNo').text(data.responseValue.studentDetails[0].id);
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
			$('.batch').html(data.responseValue.studentDetails[0].batch);

			$.each(data.responseValue.marksDetails, function(i, val) {				

			//console.log(data.responseValue);	
var tbody = $('#table').children('tbody');

var table = tbody.length ? tbody : $('#table');
	
				$( "#table" ).append('<tr class="marks"><td style="width:37%;border-left-color: black;border-right-color: black;">'+ val.subjectName +'</td><td style="width:7%">'+ val.thMax +'</td><td style="width:7%">'+ val.thObt +'</td><td style="width:7%">'+ val.thIAMax +'</td><td style="width:7%`;">'+ val.thIAObt +'</td><td style="width:6%;border-right-color: black">'+ val.thTotal +'</td><td style="width:7%">'+ val.prMax +'</td><td style="width:7%">'+ val.prObt +'</td><td style="width:7%">'+ val.prIAMax +'</td><td style="width:7%;">'+ val.prIAObt +'</td><td style="width:7%;border-right-color: black">'+ val.prTotal +'</td><td style="width:13%;border-right-color: black">'+ val.grandTotal +'</td></tr>');	
			});  


        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });

    
}