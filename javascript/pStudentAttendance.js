

$(document).ready(function () {
    getSemList();
    
});



var getSemList = function (semId) {
    var semObj = {
        courseId: JSON.parse(localStorage.getItem('userDetails')).courseId
    }
    $.ajax({
        url: baseURL + "SemesterMaster/GetSemesterById",
        method: "POST",
        data: JSON.stringify(semObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlSemester option').remove();
            $('#ddlSemester').append($('<option value="">--Please Select--</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            if (semId) {
                $('#ddlSemester').val(semId);

            }
        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//$("#ddlSession option:selected").text(session);
//$("#ddlCourse option:selected").text(course);
//$("#ddlSemester option:selected").text(semester);
//$("#ddlSubjectss option:selected").text(subject);		
//$('#ddlSubjectType option[value="'+subjectType+'"]').attr("selected", "selected");
//$('#ddlPassType option[value="'+passingType+'"]').attr("selected", "selected");
//$('#btnSubmit').css('display', 'none');
//$('#btnupdate').css('display', 'block');




var getStudentAttendance = function () {
    
    if ($('#ddlSemester').val() == "") {
        alert("Please select a semester!!");
        return false;
    }    

    var getAttendance = {
        studentId: JSON.parse(localStorage.getItem('userDetails')).userId || null,
        semesterId: $('#ddlSemester option:selected').val(),
        courseId: JSON.parse(localStorage.getItem('userDetails')).courseId
       
    };
    //console.log(getAttendance);

    $.ajax({
        url: baseURL + "AttendanceReport/getAllStudentWiseSubjectAttendance",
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

                    $('.td_subject', row).html(this.subject);
                    $('.td_topic', row).html(this.topic);
                    $('.td_total', row).html(this.totalClass);
                    $('.td_present', row).html(this.totalPresent);
                    $('.td_absent', row).html(this.totalAbsent);                    
                    $('.td_require', row).html(this.requiredClass);
                    $('.td_percent', row).html(this.percent);
                    $('.td_remark', row).html(this.remark);
                    $('.td_date', row).html(this.date);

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