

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
    $('#datatable tbody tr').remove();
    $('#datatable1 tbody tr').remove();
    var dataObj = {        
        collegeId: $('#ddlColleg option:selected').val(),
        courseId: $('#ddlCourse option:selected').val(),
        semesterId: $('#ddlSemester option:selected').val(),
        subjectId: $('#ddlSubjectss option:selected').val(),
        teacherId: $('#ddlFaculty option:selected').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "StudentFeedback/GetFeedbackReportForChart",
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
                var tr = ''; var td = '';
              //  alert(response.responseValue.fbReport.length);
                for (var i = 0; i < response.responseValue.fbReport.length; i++) {
                    tr = '';
                 
                     td = '<td>' + response.responseValue.fbReport[i].question + '</td>';
                    if (JSON.parse(response.responseValue.fbReport[i].studentAnswer).length === 4) {

                        $.each(JSON.parse(response.responseValue.fbReport[i].studentAnswer), function (k) {

                            td += '<td>' + this.result + '</td>';
                        });
                        tr = '<tr>' + td + '</tr>';
                        $('#datatable tbody').append(tr);
                    }
                    else {
                        $.each(JSON.parse(response.responseValue.fbReport[i].studentAnswer), function (k) {

                            td += '<td>' + this.result + '</td>';
                        });
                        tr = '<tr>' + td + '</tr>';
                        $('#datatable1 tbody').append(tr);
                    }
                }

                Highcharts.chart('container', {
                    data: {
                        table: 'datatable'
                    },
                    credits: {
                        enabled: false
                    },
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: 'Student feedback result by questions.'
                    },
                    yAxis: {
                        allowDecimals: false,
                        title: {
                            text: 'Units'
                        }
                    },
                //    colors: [
                //    "#283593",
                //    "#388e3c",
                //    "#bf360c",
                //    "#ce1494",
                //    "#077f80",
                //    "#9c0536"
                //],
                    tooltip: {
                        formatter: function () {
                            //alert(this.series.name);
                            return '<b>' + this.series.name + '</b><br/>' +
                                this.point.y + ' ' + this.point.name.toLowerCase();
                        }
                    }
                });


                Highcharts.chart('container1', {
                    data: {
                        table: 'datatable1'
                    },
                    credits: {
                        enabled: false
                    },
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: 'Student feedback result by questions.'
                    },
                    yAxis: {
                        allowDecimals: false,
                        title: {
                            text: 'Units'
                        }
                    },
                    tooltip: {
                        formatter: function () {
                            return '<b>' + this.series.name + '</b><br/>' +
                                this.point.y + ' ' + this.point.name.toLowerCase();
                        }
                    }
                });
            }
            else {       
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}



