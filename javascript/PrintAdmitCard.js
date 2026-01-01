

$(document).ready(function () {
    getAdmitCardDtails();
});

var getAdmitCardDtails = function () {
    var obj = {
        examinationMasterId: localStorage.getItem('examinationMasterId')
    }
    $.ajax({
        url: baseURL + "AdmitCard/PrintAdmitCard",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                var val = response.responseValue.examinationMaster[0];
                $('#lblEnrollmentNo').text(val.enrollmentNo);
                $('#lblRollNo').text(val.allotedRollNo);
                $('#lblCandidateName').text(val.studentName);
                $('#lblFatherName').text(val.fatherName);
                $('#lblGender').text(val.gender);
                $('#lblStudentType').text(val.examType);
                $('#lblCourse').text(val.courseName);
                $('#lblExamTime').text(val.examTime);
                $('#lblMonthOfExam').text(val.monthOfExamination);
                $('#lblCollegeStudying').text(val.collegeStudying);
                $('#lblCenterOfExamination').text(val.centreOfExamination);
                $('#studentPhoto').html('<img src="' + val.photo + '" style="height:100px; width:130px;">');
                $('#studentSignature').html('<img src="' + val.signature + '" style="height:28px; width:130px;">');

                $("#dtSubjectList tbody tr").remove();
                var row = $("#dtSubjectList thead tr").clone();
                $.each(response.responseValue.examinationDetails, function (i) {
                    $('.td_Subject', row).text(this.subjectName);
                    $("#dtSubjectList tbody").append(row);
                    row = $("#dtSubjectList thead tr:last").clone();
                });
            }
        }
    });
}

