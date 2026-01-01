// JavaScript source code
var baseURL = "http://192.168.7.13:210/API/";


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
		console.log(obj);
	$.ajax({
        url: baseURL + "StudentMarksheet/GetStudentMarksDetailsDoubleSemseter",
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
		 // $('#first_sem').val(data.responseValue.studentDetails[0].totalObt);
		  // $('#second_sem').val(data.responseValue.studentDetails[0].totalObt2);
		   // $('#grand_sem').val(data.responseValue.studentDetails[0].grandObt);
			$('#college').html(data.responseValue.studentDetails[0].collegeName);
			$('#course').html(data.responseValue.studentDetails[0].course);
			$('#sem1').html(data.responseValue.studentDetails[0].firstSemester);
			$('#sem2').html(data.responseValue.studentDetails[0].secondSemester);
			$('.first_sem').html(data.responseValue.studentDetails[0].firstSemester);
			$('.second_sem').html(data.responseValue.studentDetails[0].secondSemester);
			
			$('#batch').html(data.responseValue.studentDetails[0].batch);
		 
			$.each(data.responseValue.marksDetails1, function(i, val) {				

			
var tbody = $('#table').children('tbody');

var table = tbody.length ? tbody : $('#table');
				$( "#table" ).append('<tr id="'+val.id+'" class="marks"><td style="width:32%;border-right-color: black">'+ val.subjectName +'</td><td style="width:6%">'+ val.thMax +'</td><td style="width:6%">'+ val.thObt +'</td><td style="width:6%">'+ val.thIAMax +'</td><td style="width:6%;border-right-color: black">'+ val.thIAObt +'</td><td style="width:6%;border-right-color: black">'+ val.thTotal +'</td><td style="width:6%">'+ val.prMax +'</td><td style="width:6%">'+ val.prObt +'</td><td style="width:6%">'+ val.prIAMax +'</td><td style="width:6%;border-right-color: black">'+ val.prIAObt +'</td><td style="width:6%;border-right-color: black">'+ val.prTotal +'</td><td style="width:10%;border-right-color: black">'+ val.grandTotal +'</td></tr>');	
			}); 
			
			$( ".table1" ).append('<tr><td style="font-size: 12px;text-align: center;" colspan="11">Total Marks Of Semester-'+ data.responseValue.studentDetails[0].firstSemester +' (Max 750)</td><td style="font-size: 12px;text-align: center;">'+ data.responseValue.studentDetails[0].totalObt +'</td></tr>');
			

			$.each(data.responseValue.marksDetails2, function(i, val) {				

				
var tbody = $('#table1').children('tbody');

var table = tbody.length ? tbody : $('#table1');
				$( "#table1" ).append('<tr id="'+val.id+'" class="marks"><td style="width:32%;border-right-color: black">'+ val.subjectName +'</td><td style="width:6%">'+ val.thMax +'</td><td style="width:6%">'+ val.thObt +'</td><td style="width:6%">'+ val.thIAMax +'</td><td style="width:6%;border-right-color: black">'+ val.thIAObt +'</td><td style="width:6%;border-right-color: black">'+ val.thTotal +'</td><td style="width:6%">'+ val.prMax +'</td><td style="width:6%">'+ val.prObt +'</td><td style="width:6%">'+ val.prIAMax +'</td><td style="width:6%;border-right-color: black">'+ val.prIAObt +'</td><td style="width:6%;border-right-color: black">'+ val.prTotal +'</td><td style="width:10%;border-right-color: black">'+ val.grandTotal +'</td></tr>');	
			}); 
			
			$( ".table2" ).append('<tr><td style="font-size: 12px;text-align: center;" colspan="11">Total Marks Of Semester-'+ data.responseValue.studentDetails[0].secondSemester +' (Max 725)</td><td style="font-size: 12px;text-align: center;">'+ data.responseValue.studentDetails[0].totalObt2 +'</td></tr>');



			var tbody = $('#table2').children('tbody');

var table = tbody.length ? tbody : $('#table2');
				$( "#table2" ).append('<tr style="border:1px solid"><td>'+data.responseValue.studentDetails[0].totalObt+'/'+data.responseValue.studentDetails[0].totalMarks+' </td><td>'+data.responseValue.studentDetails[0].totalObt2+'/'+data.responseValue.studentDetails[0].totalMarks2+'</td><td>'+data.responseValue.studentDetails[0].grandObt+'/'+data.responseValue.studentDetails[0].grandTotal+'</td></tr><tr><td>Result</td><td>'+data.responseValue.studentDetails[0].result+'</td><td>'+data.responseValue.studentDetails[0].result2+'</td><td>'+data.responseValue.studentDetails[0].grandresult+'</td></tr>');

			

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });

    
}