

$(document).ready(function () {   
   
    getStudentFeeReport();
});


var getStudentFeeReport = function () {   

   var obj = {
        studentId: JSON.parse(localStorage.getItem('userDetails')).userId,
		userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }

       
     $.ajax({
            url: baseURL + "MbbsStudentResultStatusReport/GetMbbsStudentMarksReportByStudent",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
			console.log(response);
                if (response.status == 1) {

                    $('#stuName').text(JSON.parse(localStorage.getItem('userDetails')).studentName);
                    $('#enroll').text(JSON.parse(localStorage.getItem('userDetails')).enrollmentNo);
                    $('#course').text(JSON.parse(localStorage.getItem('userDetails')).courseName);
                    $('#session').text(JSON.parse(localStorage.getItem('userDetails')).currentSession);

                    var row = $("#dtStudentFeeReport thead tr").clone();
                    $.each(response.responseValue[0].marksDetails, function (i) {
						
                        $('.td_semester', row).text(response.responseValue[0].semester);
                        $('.td_subject', row).text(this.subjectName);
                        $('.td_examtype', row).text(this.examType);
                        $('.td_obtmarks', row).text(this.obtainedMarks);

                        $("#dtStudentFeeReport tbody").append(row);
                        row = $("#dtStudentFeeReport thead tr:last").clone();
                        $('#studentFeeReport').show();
                    });
                }
            }, complete: function () {
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
}



var PrintFeeReceipt = function (button) {
    localStorage.setItem("receiptNumber", (button.getAttribute('value')));
    window.open('../pages/FeeReceiptReport.html', '_blank');
}





