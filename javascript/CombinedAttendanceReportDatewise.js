$(document).ready(function () {
    getSessionList();
    getCourseList();
});
var initMultiselect = function () {
    $("#ddlSubjectss").multiselect('destroy');
    $('#ddlSubjectss').multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: true,
        nonSelectedText: 'Select Subject',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300
    });
    $("#ddlSubjectss").prop('selectedIndex', -1);
    $('#ddlSubjectss').multiselect('refresh');
};
//--For Session List--//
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
            $('#ddlSession').append($('<option value="" disabled selected>Session</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND COURSE IN DROPDOWN LIST //
var getCourseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">Course*</option>'));

            $.each(data.responseValue.courseMaster, function () {

                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

// BIND SEMESTER LIST IN DROPDOWN// (04-10-2023)
var getSemList = function () {
    if ($('#ddlCourse option:selected').val() !== 'select' && $('#ddlCourse option:selected').val() !== 0) {
        var semObj = {
            courseId: $('#ddlCourse option:selected').val() || id,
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
                $('#ddlSemester').append($('<option value="">Semester*</option>'));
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
}

//--Get Group list--//
var getgroupList = function () {
    $('#group option').remove();
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        //courseId: $('#ddlCourses').val()
        courseId: $('#ddlCourse Option:selected').val(),
    }
    $.ajax({
        url: baseURL + "DailyAttendanceReport/getgroupList",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {

                $('#group option').remove();
                $('#group').append($('<option value="" disabled selected>Group</option>'));

                $.each(response.responseValue.groupList, function () {

                    $('#group').append($('<option value="' + this.groupId + '">' + this.groupName + '</option>'));
                });

            }
            else {

            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--Get Lecture List--//
var getLectureList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        groupId: $('#group Option:selected').val(),
        semesterId: $('#ddlSemester Option:selected').val(),
    }
    $.ajax({
        url: baseURL + "DailyAttendanceReport/getSubjectList",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#ddlSubjectss option').remove();
                //$('#ddlSubjectss').append($('<option value="" disabled selected>Subject</option>'));
                $.each(response.responseValue.subjectList, function () {
                    $('#ddlSubjectss').append($('<option value="' + this.subjectId + '">' + this.subjectName + '</option>'));
                });
                initMultiselect();
            }
            else {

            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//FOR SUBJECT TYPE //
var getSubjectType = function () {
    var semObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    $.ajax({
        url: baseURL + "AddAndSubtractAttendance/getAllSubjectType",
        method: "POST",
        data: JSON.stringify(semObj),
        context: {},
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {

            $('#subjectType option').remove();
            $('#subjectType').append($('<option value="" disabled selected>All</option>'));
            $.each(data.responseValue.subjectType, function () {
                $('#subjectType').append($('<option value="' + this.id + '">' + this.type + '</option>'));
            });
            
        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--For Reset--//
var clearAllControls = function () {
    window.location.reload();
}
var getDateWiseAttendance = function () {
    var dtSubjectList = [];
    var dtSubjectListName = [];

    // Collect selected subjects and their names
    $('#ddlSubjectss option:selected').each(function (i, data) {
        dtSubjectList.push({ sno: i + 1, subjectId: data.value });
        dtSubjectListName.push({ sno: i + 1, subjectId: data.text });
    });

    // Validation for mandatory fields
    var fields = [
        { field: '#ddlSession', message: "Please provide session detail!!" },
        { field: '#ddlCourse', message: "Please provide course detail!!" },
        { field: '#ddlSemester', message: "Please provide semester detail!!" },
        { field: '#dateFrom', message: "Please provide from date detail!!" },
        { field: '#dateTo', message: "Please provide to date detail!!" },
        { field: '#ddlSubjectss', message: "Please provide subject detail!!" }
    ];

    // Perform validation
    for (var i = 0; i < fields.length; i++) {
        if ($(fields[i].field).is('select')) {
            // Check if it's a <select> element
            if ($(fields[i].field).val() === null || $(fields[i].field).val().length === 0) {
                alert(fields[i].message);
                return false;
            }
        }
        else if ($(fields[i].field).is('input[type="date"]')) {
            // Check if it's an <input type="date"> element
            if ($(fields[i].field).val() === "") {
                alert(fields[i].message);
                return false;
            }
        }
    }

    // Additional specific check for multiselect
    if ($('#ddlSubjectss').is('select') && $('#ddlSubjectss').prop('multiple')) {
        // Check if it's a multiselect <select> element
        if ($('#ddlSubjectss').val() === null || $('#ddlSubjectss').val().length === 0) {
            alert("Please provide subject detail!!");
            return false;
        }
    }
    // Validation for maximum subject selection
    if (dtSubjectList.length > 6) {
        alert("You can't select more than six subjects");
        return false;
    }

    var isExtra = $('#isextra').is(":checked") ? 1 : 0;

    // Prepare search object with selected filters
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        sessionId: $('#ddlSession option:selected').val(),
        courseId: $('#ddlCourse option:selected').val(),
        groupId: $('#group option:selected').val(),
        subjectId: $('#ddlSubjectss option:selected').val(),
        semesterId: $('#ddlSemester option:selected').val(),
        subjectSubType: $('#subjectType option:selected').val(),
        fromdate: $('#dateFrom').val(),
        todate: $('#dateTo').val(),
        isExtraClass: isExtra,
        subjectListB: JSON.stringify(dtSubjectList),
    };

    // AJAX request to fetch attendance data
    $.ajax({
        url: baseURL + "CombinedAttendanceReportDatewise/getCombinedAttendanceReportDatewise",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        beforeSend: function () {
            $('#loader').show(); // Show loader before request
        },
        success: function (response) {
            $('#loader').hide(); // Hide loader after request

            if (response.status === 1) {
                $('#studentAttendendenceReport').show(); // Show attendance report section

                // Determine number of subjects
                var numSubjects = dtSubjectListName.length;
                var footerColspan = numSubjects > 5 ? 10 : numSubjects > 4 ? 9 : numSubjects > 3 ? 8 : 7;
                $('.tfoot_colspan').attr('colspan', footerColspan);
               

                // Construct headers for subjects dynamically
                var subjectHeaders = '<th rowspan="2">S.No</th><th rowspan = "2"> Student Punching ID</th><th rowspan="2">Student Name</th>';
                var subSubjectHeaders = '';
                // Iterate through each subject and construct headers
                $.each(dtSubjectListName, function (index, subject) {
                    subjectHeaders += `<th colspan="4" style="text-align:center;">${subject.subjectId}</th>`;
                    subSubjectHeaders += '<th>TC</th><th>TP</th><th>%</th><th>RC</th>';
                });

                // Add tc, tp, per, required headers under each subject


                // Append headers to the table
                $('#dtAttendenceList thead tr.header-row').html(subjectHeaders);
                $('#bindTotalClass').html(subSubjectHeaders);
                // Clear existing table body
                $('#dtAttendenceList tbody').empty();

                updateInfo('nameLeft-ft', $('#nameLeft').val());
                updateInfo('footerLeft_ft', $('#footerLeft').val());
                updateInfo('nameright_ft', $('#nameRight').val());
                updateInfo('footeright_ft', $('#footerRight').val());


                // Iterate through attendance data and populate the table
                $.each(response.responseValue.attendanceReport, function (i) {
                    var fromDate = $('#dateFrom').val().split("-");
                    var toDate = $('#dateTo').val().split("-");
                    var groupName = $('#group option:selected').text();
                    var sess = $('#ddlSession option:selected').text();
                    var semester = $('#ddlSemester option:selected').text();
                    var courseName = $('#ddlCourse option:selected').text();
                    var subjectType = $('#subjectType option:selected').text();

                    // Update session, semester, date range, and other details
                    updateInfo('sesssion', sess);
                    updateInfo('sem', semester);
                    updateInfo('fromdate2', `${fromDate[2]}-${fromDate[1]}-${fromDate[0]}`);
                    updateInfo('todate2', `${toDate[2]}-${toDate[1]}-${toDate[0]}`);
                    updateInfo('td_groupName', groupName);
                    updateInfo('coursename', courseName);
                    updateInfo('td_subjectType', subjectType);

                    // Construct HTML for each row (student attendance data)
                    var rowHTML = `<tr style="text-align:center">
                        <td>${i + 1}</td>
                        <td>${this.studentPunchingId}</td>
                        <td>${this.studentName}</td>`;

                    // Append attendance data for each subject
                    for (var j = 1; j <= numSubjects; j++) {
                        rowHTML += `<td>${this['tc' + j]}</td>
                                    <td>${this['tp' + j]}</td>
                                    <td>${this['per' + j]}</td>
                                    <td>${this['requiredClass' + j]}</td>`;
                    }

                    rowHTML += `</tr>`;

                    // Append row to the table body
                    $('#dtAttendenceList tbody').append(rowHTML);
                });
            } else {
                // Handle error scenarios if needed
                alert('Failed to fetch attendance data.');
            }
        },
        error: function (error) {
            $('#loader').hide(); // Hide loader on error
            alert('Error fetching attendance data: ' + error.responseJSON.message);
        }
    });
};

// Function to update specific elements in the HTML
function updateInfo(field, value) {
    $('#' + field).text(value);
}



















































