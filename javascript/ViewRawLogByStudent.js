
var ViewRawLogById = 0;

$(document).ready(function () {
    getLocationList();
    getCourseList();
    getSessionList();
});

var getLocationList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "LocationMaster/getAllLocationMaster",
        method: "POST",
        data: obj,
        // contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        success: function (data, headers) {
            $('#ddlLocation option').remove();
            $('#ddlLocation').append($('<option value="0">Location</option>'));
            if (data.status === 1) {
                $.each(data.responseValue.locationMaster, function () {
                    $('#ddlLocation').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                });
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};

var getCourseList = function () {

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };

    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">Course*</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};

var getSessionList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSession option').remove();
            $('#ddlSession').append($('<option value="">Session*</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};

var getStudentList = function () {
    var obj = {
        courseId: $('#ddlCourse option:selected').val(),
        sessionId: $('#ddlSession option:selected').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "AttendanceReport/getAllStudentCourseSessionWise",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            // console.log(data);
            $('#ddlStudent option').remove();
            $('#ddlStudent').append($('<option value="">Student*</option>'));
            $.each(data.responseValue.studentList, function () {
                $('#ddlStudent').append($('<option value="' + this.studentId + '">' + this.studentName + '</option>'));
            });
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};

var viewRawLog = function () {
    var $myForm = $('#frmViewRawLog');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    var obj = {
        locationId: $('#ddlLocation option:selected').val(),
        fromDate: convertDate($('#txtFromDate').val()),
        toDate: convertDate($('#txtToDate').val()),
        studentId: $('#ddlStudent option:selected').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };

    $.ajax({
        url: baseURL + "ViewRawLog/getViewRawLogById",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.ViewRawLog.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.responseValue != null) {
                if (response.status == 1) {
                    //console.log(response.responseValue.viewRawLog)
                    $("#dtViewRawLogList tbody tr").remove();
                    var row = $("#dtViewRawLogList thead tr").clone();
                    $.each(response.responseValue.viewRawLog, function (i) {
                        $('.td_Srno', row).text(i + 1);
                        $('.td_Location', row).text(this.locationName);
                        $('.td_Date', row).text(this.date);
                        $('.td_Time', row).text(this.time);
                        $("#dtViewRawLogList tbody").append(row);
                        row = $("#dtViewRawLogList thead tr:last").clone();
                    });
                }
                else {
                    alert(response.responseValue);
                }
            }
            else {
                $('#dtViewRawLogList tbody').html("<tr><td colspan='4' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};

var emptyControls = function () {
    $("select#ddlLocation").val('0');
    $('input').val('');
    $("#dtViewRawLogList tbody tr").remove();
};


function convertDate(inputFormat) {
    function pad(s) { return (s < 10) ? '0' + s : s; }
    var d = new Date(inputFormat);
    return [pad(d.getDate()), pad(d.getMonth() + 1), d.getFullYear()].join('/');
}
