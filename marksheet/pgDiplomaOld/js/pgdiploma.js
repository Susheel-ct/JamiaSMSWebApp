// JavaScript source code
//var baseURL = "http://192.168.7.13:210/API/";

var getStudentMarksDetails = function () {		

		var url_string = window.location.href; //window.location.href
		var url = new URL(url_string);
		var enr = url.searchParams.get("enr");
		var s = url.searchParams.get("s");
		var c = url.searchParams.get("c");
		var se = url.searchParams.get("se");
		var yr = url.searchParams.get("yr");
		//alert(enr);
		//alert(s);
		//alert(c);
		//alert(sem);

	var obj={
		enrollmentNo:enr,
		yearId:yr,
		sessionId: s,
		courseId: c,
		semesterId:se
		}
		console.log(obj);
	$.ajax({
       // url: baseURL + "StudentMarksheet/GetDiplomaMarksheet",
        url: baseURL + "MdExaminationDetails/GetMarksheetDetails",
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
		   $('#exam').text(data.responseValue.studentDetails[0].course);
		  $('#college').html(data.responseValue.studentDetails[0].collegeName);
		 
			$.each(data.responseValue.marksDetails, function(i, val) {				

			console.log(data.responseValue.marksDetails[i]);	
var tbody = $('#table').children('tbody');

var table = tbody.length ? tbody : $('#table');
				$( "#table" ).append('<tr id="'+val.id+'" class="marks"><td style="width:70%;text-align: left;">'+ val.subjectName +'</td><td style="width:10%;">'+ val.thMax +'</td><td style="width:10%;"></td><td style="width:10%;">'+ val.thObt +'</td></tr>');	
			}); 

			$( ".table1" ).append('<tr class="mark_head"><td style="width:70%;text-align: left;">THEORY TOTAL</td><td style="width:15%">'+data.responseValue.studentDetails[0].totalTheoryMax+'</td><td style="width:15%">'+data.responseValue.studentDetails[0].totalTheoryMin+'</td><td style="width:15%">'+data.responseValue.studentDetails[0].totalTheoryObt+'</td></tr><tr class="mark_head"><td style="width:70%;text-align: left;">PRACTICAL TOTAL </td><td style="width:15%">'+data.responseValue.studentDetails[0].totalPracticalMax+'</td><td style="width:15%">'+data.responseValue.studentDetails[0].totalPracticalMin+'</td><td style="width:15%">'+data.responseValue.studentDetails[0].totalPracticalObt+'</td></tr>');	
			
				
			$( "#table1" ).append('<tr><td style="width:10%;text-align: left;">TOTAL</td><td style="width:40%">'+data.responseValue.studentDetails[0].marksInWords+'</td><td style="width:15%">'+data.responseValue.studentDetails[0].grandTotal+'</td><td style="width:15%">'+data.responseValue.studentDetails[0].grandObt+'</td></tr><tr><td style="width:20%;text-align: left;">TOTAL MARKS OBTAINED MARKS</td><td style="width:40%">GRAND TOTAL : '+data.responseValue.studentDetails[0].grandObt+'/'+data.responseValue.studentDetails[0].grandTotal+'</td><td style="width:30%" colspan="2">RESULT : '+data.responseValue.studentDetails[0].result+' </td></tr>');			

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });

    
}