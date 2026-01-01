

$(document).ready(function () {

    getAllCourseList();
    getCollegeList();
   // getAllTeacherList();
   
});
var printReport = function () {
    var divToPrint = document.getElementById('printarea');

    var newWin = window.open('', 'Print-Window');

    newWin.document.open();

    newWin.document.write('<html><body onload="window.print()">' + divToPrint.innerHTML + '</body></html>');
    // newWin.document.write('<table><tr><td>xdfd</td></tr></table>');

    newWin.document.close();

    setTimeout(function () { newWin.close(); }, 10);
}

// BIND ALL STUDENT INFORMATION IN TABLE ON PAGE LOAD //
var getAllCourseList = function () {

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#ddlCourse option').remove();
                $('#ddlCourse').append($('<option value="">Course*</option>'));
                $.each(response.responseValue.courseMaster, function () {
                    $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                });
            }
        },
    });
}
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

var getSemester = function () {
    var semObj = {
        courseId: $('#ddlCourse option:selected').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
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
        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}


var getSubjectByCourseId = function () {
    var semObj = {
        courseId: $('#ddlCourse option:selected').val(),
        semesterId: $('#ddlSemester option:selected').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "SubjectPassingMarks/GetAssignedSubjectListBySemSession",
        method: "POST",
        data: JSON.stringify(semObj),
        context: {},
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlSubjectss option').remove();
            $('#ddlSubjectss').append($('<option value="">Subject*</option>'));
            $.each(data.responseValue.subjectMaster, function () {
                $('#ddlSubjectss').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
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
            $('#ddlFaculty option').remove();
            $('#ddlFaculty').append($('<option value="">Faculty*</option>'));
            $.each(data.responseValue.teacherList, function () {
                $('#ddlFaculty').append($('<option value="' + this.id + '">' + this.name + '</option>'));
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


var getFeedbackDetails = function () {

    var dataObj = {        
        collegeId: $('#ddlColleg option:selected').val(),
        courseId: $('#ddlCourse option:selected').val(),
        semesterId: $('#ddlSemester option:selected').val(),
        subjectId: $('#ddlSubjectss option:selected').val(),
        teacherId: $('#ddlFaculty option:selected').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "StudentFeedback/GetFeedbackReport",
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
                $("#dtStudentMarksUpdate thead tr  td").remove();
                $("#dtStudentMarksUpdate tbody tr").remove();

                $("#headerTop").append('<td colspan="' + Number(response.responseValue.questionList.length) + 4 + '" style="font-size: 14px;text-align: center;cursor: default;font-weight: bold;text-align: center;margin-top:10px">' + $('#ddlColleg option:selected').text() + '<br/> ' + $('#ddlCourse option:selected').text() + '<br/>Student Feedback Report<br>Semester :' + $('#ddlSemester option:selected').text() + '&nbsp;&nbsp;   Subject :' + $('#ddlSubjectss option:selected').text() + '(' + response.responseValue.studentList[0].subjectCode +')'+ ' &nbsp;&nbsp;  Faculty : ' + $('#ddlFaculty option:selected').text() + '</td>');


                $("#topheading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" colspan="2"></td>');

                $.each(response.responseValue.table2, function (i) {
                    $("#topheading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" colspan="' + (this.questionTypeCount) + '">' + this.category+'</td>');
                });
                $("#topheading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" colspan="2"></td>');


                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" >S.No</td>');
                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" >Enrollment No</td>');

                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Name</td>');

                $.each(response.responseValue.questionList, function (i) {
                    $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">' + this.question+'</td>');
                });

                $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;font-weight:bold" >Remark</td>');

                $.each(response.responseValue.studentList, function (j) {
                    var allAns = [];
                    var aaaa = JSON.parse(response.responseValue.studentList[j].studentAnswer);
                    console.log(aaaa);
                    $.each(JSON.parse(response.responseValue.studentList[j].studentAnswer), function (k) {
                        //console.log(JSON.parse(response.responseValue.studentList[j].studentAnswer));
                        allAns.push('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">' + this.optionText + '</td>');
                    })

                    $("#dtStudentMarksUpdate tbody").append('<tr style="font-size: 11px;" id="allMarks' + j + '"></tr>');

                    $("#allMarks" + j).append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold">' + (j+1) + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold">' + this.enrollmentNo + '</td><td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold;width: 13%;">' + this.studentName + '</td>' + allAns + '<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;font-weight:bold">' + this.remark + '</td>');

                });

               // $("#heading").append('<td style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: 1px groove;font-weight:bold" class="td_remark">Result</td>');

                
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



