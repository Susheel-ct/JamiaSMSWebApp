

$(document).ready(function () {   
   
    getStudentPendingFeeReport();
});


var getStudentPendingFeeReport = function () {   

   var obj = {
       
		userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
	       
     $.ajax({
            url: baseURL + "InternalAssessmentExamDetails/GetInternalAssessmentMarksDetailsByStudent",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
			//console.log(response);
                if (response.status == 1) {

				$('#stuName').text(JSON.parse(localStorage.getItem('userDetails')).studentName);
				$('#enroll').text(JSON.parse(localStorage.getItem('userDetails')).enrollmentNo);
				$('#course').text(JSON.parse(localStorage.getItem('userDetails')).courseName);
				$('#session').text(JSON.parse(localStorage.getItem('userDetails')).currentSession);

                    var row = $("#dtStudentFeeReport thead tr").clone();
                    $.each(response.responseValue.internalAssessment, function (i) {						
						
                        $('.td_semester', row).text(response.responseValue[0].semester);
                        $('.td_assessment', row).text(this.assessment);
                        $('.td_examtype', row).text(this.examType);
                        $('.td_examdate', row).text(this.examDate);
                        $('.td_subject', row).text(this.subjectName);
						$('.td_maxmark', row).text(this.maxMark);
						$('.td_obtmarks', row).text(this.obtainMarks);
						$('.td_papertype', row).text(this.paperType);
                       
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





