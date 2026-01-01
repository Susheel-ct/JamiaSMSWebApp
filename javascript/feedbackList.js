

$(document).ready(function () {


    getCollegeList();
   // getAllTeacherList();
   
});

// BIND ALL STUDENT INFORMATION IN TABLE ON PAGE LOAD //

var getCollegeList = function () {
    $('.noData').hide();
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CollegeMaster/GetAllCollege",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },

        success: function (data, headers) {
            $('#ddlColleg option').remove();
            $('#ddlColleg').append($('<option value="" disabled selected>College*</option>'));
            $.each(data.responseValue.collegeMaster, function () {
                $('#ddlColleg').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            SelectCollege();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log('--failure--');
            console.log(data);
        }
    });
}



var getAllTeacherList = function () {
    var semObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        collegeId: $('#ddlColleg').val()
    }
    //alert($('#ddlCollege option:selected').val());
    $.ajax({
        url: baseURL + "FeedbackResult/GetTeacherDetailsByCollegeId",
        method: "POST",
        data: JSON.stringify(semObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
           // console.log(data);
            $('#ddlTeacher option').remove();
            $('#ddlTeacher').append($('<option value="" disabled selected>Teacher*</option>'));
            $.each(data.responseValue.teacherList, function () {
                $('#ddlTeacher').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });

           // getAllStudentList();
            
        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}


var getAllFeedbackList = function () {

    var dataObj = {        
        teacherId: $('#ddlTeacher option:selected').val() || null,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    //console.log(dataObj);
    $.ajax({
        url: baseURL + "FeedbackResult/GetAllFeedbackByTeacherId",
        method: "POST",
        data: JSON.stringify(dataObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                $('.noData').hide();
                $("#dtStudentInfoList tbody tr").remove();
                var row = $("#dtStudentInfoList thead tr").clone();
                $.each(response.responseValue.feedbackList, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_studentName', row).text(this.studentName);
                    $('.td_courseName', row).text(this.courseName);
                    $('.td_teacherName', row).text(this.teacherName);
                    $('.td_feedbackDate', row).text(this.feedbackDate);
                    $('.td_gender', row).text(this.gender);
                    $('.td_avgRate', row).text(this.avgRate);
                    $('.td_remark', row).text(this.remark);

                    $("#dtStudentInfoList tbody").append(row);
                    row = $("#dtStudentInfoList thead tr:last").clone();
                });
            }
            else {               
                $("#dtStudentInfoList tbody tr").remove();
                $('.noData').show();
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

