

$(document).ready(function () {
   // getSemList();

});




//$("#ddlSession option:selected").text(session);
//$("#ddlCourse option:selected").text(course);
//$("#ddlSemester option:selected").text(semester);
//$("#ddlSubjectss option:selected").text(subject);		
//$('#ddlSubjectType option[value="'+subjectType+'"]').attr("selected", "selected");
//$('#ddlPassType option[value="'+passingType+'"]').attr("selected", "selected");
//$('#btnSubmit').css('display', 'none');
//$('#btnupdate').css('display', 'block');




var getStudentAttendance = function () {

    if ($('#dateFrom').val() == "" || $('#dateTo').val() == "") {
        alert("Please select dates!!");
        return false;
    }
    //alert();
    fromDate = $('#dateFrom').val();
    var newfromDate = fromDate.split("-").reverse().join("-");
    toDate = $('#dateTo').val();
    var newtoDate = toDate.split("-").reverse().join("-");
    //alert(newdate);

    var getAttendance = {
        studentId: JSON.parse(localStorage.getItem('userDetails')).userId || null,
        fromDate: newfromDate,
        toDate: newtoDate

    };
    console.log(getAttendance);

    $.ajax({
        url: baseURL + "AttendanceReport/getAllDailyAttendance",
        method: "POST",
        data: JSON.stringify(getAttendance),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        beforeSend: function () {
            $('#loader').show();
            $('#attendanceReport').hide();
        },
        success: function (response) {
            //console.log(response);

            $('#loader').hide();
            $('#attendanceReport').show();

            if (response.status == 1) {
                $(".error").hide();
                $("#attendanceReport tbody tr").remove();
                var row = $("#attendanceReport thead tr").clone();
                $.each(response.responseValue.attendanceReport, function (i) {

                    $('.td_date', row).html(this.date);
                    $('.td_intime', row).html(this.inTime);
                    $('.td_outtime', row).html(this.outTime);
                    $('.td_teacher', row).html(this.teacher);
                    $('.td_subject', row).html(this.subjectName);                    
                    $('.td_topic', row).html(this.topic);
                    $('.td_classintime', row).html(this.classInTime);
                    $('.td_classouttime', row).html(this.classOutTime);
                    $('.td_attendancestatus', row).html(this.attendanceStatus);

                    $("#attendanceReport tbody").append(row);
                    row = $("#attendanceReport thead tr:last").clone();

                });
            }
            if (response.status == 0) {
                // $("#attendanceReport tbody tr").remove();
                $(".table").hide();
                $(".error").show();
                $(".error").text("No data to display");
                return false;
            }
        }, error: function (error) {
            //alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}