// JavaScript source code
//var baseURL = "http://192.168.7.13:168/API/";



var getStudentMarksDetails = function () {		

		var url_string = window.location.href; //window.location.href
		var url = new URL(url_string);
		var enr = url.searchParams.get("enr");
		var s = url.searchParams.get("s");
		var c = url.searchParams.get("c");
		var t = url.searchParams.get("t");
		
		//alert(enr);
		//alert(s);
		//alert(c);
		//alert(sem);


	var obj={
		enrollmentNo:enr,
		
		sessionId: s,
		courseId: c,
	    examType:t
		
		}
		console.log(obj);
	$.ajax({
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
		   $('#rollNo').text(data.responseValue.studentDetails[0].rollNumber);
		   $('#name').text(data.responseValue.studentDetails[0].studentName);
		   $('#exam').text(data.responseValue.studentDetails[0].course);
		   $('#college').html(data.responseValue.studentDetails[0].collegeName); 
		   $('#resultDate').html(data.responseValue.studentDetails[0].dated); 
		   $('#session').html(data.responseValue.studentDetails[0].session);
		 
		   $.each(data.responseValue.marksheetDetails, function (i, val) {

		       if (val.minMark == 0) {
		           var minMark = "-"
		       }
		       else { var minMark = val.minMark; }
		       if (val.attendance == "A") {
		           var obtainedMark = "<span style='color:red'>A</span>"
		       }
		       else { var obtainedMark = val.obtainedMark; }
		       console.log(data.responseValue.marksheetDetails[i]);
var tbody = $('#table').children('tbody');

var table = tbody.length ? tbody : $('#table');
$("#table").append('<tr id="' + val.id + '" class="marks"><td style="width:70%;text-align: left;text-transform:uppercase">' + val.paperName + '</td><td style="width:10%;">' + val.maxMark + '</td><td style="width:10%;">' + minMark + '</td><td style="width:10%;">' + obtainedMark + '</td></tr>');
			}); 

				
			$( "#table1" ).append('<tr><td colspan="4" style="width:30%;text-transform:uppercase" colspan="2">RESULT : '+data.responseValue.studentDetails[0].result+' </td></tr>');			

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });

    
}