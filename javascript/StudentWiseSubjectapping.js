$(document).ready(function () {
    getSessionList();
    getCourseList();
    getBatchList();
});
//--FOR BATCH LIST--//
var getBatchList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {

            var sessionMaster = splitString(data.responseValue.sessionMaster);
            $('#ddlBatch option').remove();
            $('#ddlBatch').append($('<option value="">Batch</option>'));
            $.each(sessionMaster, function () {
                $('#ddlBatch').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
function splitString(list) {
    var sessionArr = [];
    $.each(list, function (i) {
        var arr = this.session.split('-');
        sessionArr.push({
            id: this.id,//session id
            session: arr[0]
        });
    });

    //console.log(sessionArr);
    return sessionArr;
}
//--FOR COURSE LIST--//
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
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">Course</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--FOR GROUP LIST--//
var getgroupList = function () {
    $('#group option').remove();
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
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
                $('#group').append($('<option value="" disabled selected>--Select Class Group--</option>'));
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
//--FOR SEMESTER LIST--//
var getSemesterList = function () {
    if ($('#ddlCourse option:selected').text() !== "Select Course") {
        var obj = {
            courseId: $('#ddlCourse').val() || 0,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        $.ajax({
            url: baseURL + "SemesterMaster/GetSemesterById",
            method: "POST",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            success: function (data, headers) {
                $('#ddlSemester option').remove();
                $('#ddlSemester').append($('<option value="">--Select Semester--</option>'));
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
    else {
        $('#ddlSemester option').remove();
    }
};
//--FOR SESSIONLIST--//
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
            $('#ddlSession').append($('<option value="">Session</option>'));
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
//--FOR RESET--//
var clearAllControls = function () {
    window.location.reload();
}
//--SHOW DATA IN TABLE--//
var count = 0;
var getAllSubject = function () {
    count++
    $("#subjectUpdate thead tr").remove();
    $("#subjectUpdate tbody tr").remove();
    if ($('#ddlBatch option:selected').val() == "") {
        alert("Please Provide Batch Detail!!");
        return false;
    }
    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#group option:selected').val() == "") {
        alert("Please Provide Group Detail!!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() == "") {
        alert("Please Provide Semester Detail!!");
        return false;
    }
    var getSubjects = {
        batchId: $('#ddlBatch').val() || null,
        sessionId: $('#ddlSession').val(),
        courseId: $('#ddlCourse').val(),
        groupId: $('#group').val() || null,
        semesterId: $('#ddlSemester').val(),
    }
    $.ajax({
        url: baseURL + "StudentWiseSubjectapping/GetSubject",
        method: "POST",
        data: JSON.stringify(getSubjects),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken

        },
        success: function (response) {
           
            if (response.responseValue != null) {
                
                if (response.status == 1) {
                    $("#divSubmit").show();
                    $("#subjectUpdate tbody tr").remove();
                    allData = response.responseValue.studentDetails;
                    var thead = '';
                    let count = 0;
                    if (allData.length > 0) {
                        var headObj = allData[0];
                        for (key in headObj) {
                            if (key !== 'studentId' && key !== 'enrollmentNo' && key !== 'studentName' && key !== 'fatherName') {
                                count += 1;
                                thead += '<th>' + key.toUpperCase(); + '</th>';
                            }
                        }
                        var fixedthead = '';
                        fixedthead += '<tr>';
                        fixedthead += '<Th rowspan="2">SNo</th>'
                        fixedthead += '<th rowspan="2" style="display:none">Student Id</th>'
                        fixedthead += '<th rowspan="2" class="Td_column">Enrollment No</th>'
                        fixedthead += '<th rowspan="2">Student Name</th>'
                        fixedthead += '<th rowspan="2">Father Name</th>'
                        fixedthead += '<th colspan=' + count + ' style="text-align:center" class="subname">Subject Name</th>'
                        thead = fixedthead + '<tr>' + thead + '</tr>';
                        $('#subjectUpdate thead').append(thead);
                        var fixedtbody;
                        var tbody = '';
                        var tbodyObj = '';
                        var finaltbody = '';
                        count = 0;
                        for (var i = 0; i < allData.length; i++) {
                            fixedtbody = '';
                            tbody = '';
                            count += 1;
                            fixedtbody += '<td>' + count + '</td>';
                            fixedtbody += '<td style="display:none" class="td_stud">' + allData[i].studentId + '</td>';
                            fixedtbody += '<td class="td_enrl Td_column">' + allData[i].enrollmentNo + '</td>';
                            fixedtbody += '<td class="td_std">' + allData[i].studentName + '</td>';
                            fixedtbody += '<td class="td_fthrn">' + allData[i].fatherName + '</td>';

                            tbodyObj = allData[i];
                            for (key in tbodyObj) {
                                if (key !== 'studentId' && key !== 'enrollmentNo' && key !== 'studentName' && key !== 'fatherName') {
                                    tbody += '<td style="color:black"><input  id = "mappingC' + tbodyObj[key] + '" type="radio" value="' + tbodyObj[key] + '" onchange="temp(' + tbodyObj[key] + ')" /></td>';
                                }
                            }
                            finaltbody += '<tr>' + fixedtbody + tbody + '</tr>'
                        }
                        $('#subjectUpdate tbody').append(finaltbody);

                    }
                    else {
                        alert("No data found");
                    }
                }
            }
            else {
                alert('No Record Found!!');
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var temp = function (temp) {
    console.log(temp);
}
//--FOR SUBMIT--//
var submitSubject = function () {
    var studentList = [];
    let sno = 0;
    var hasUncheckedRow = false;
    if ($('input[type=radio]:checked').length == 0) {
        alert("Please select checkbox!!");
        return false;
    }
    else {
        $("#subjectUpdate tbody tr ").each(function () {
            var ischecked = false;
            var subjectId = [];
            $(this).find('input[type=radio]:checked').each(function () {
                ischecked = true;
                subjectId.push($(this).val())
            })
            if (!ischecked) {
                hasUncheckedRow = true;
                return false;
            }
            studentList.push({
                studentId: parseInt($(this).closest("tr").find('.td_stud').text()),
                subjectId: subjectId
            });
          
        })
      
    }
    if (hasUncheckedRow)
    {
        alert("Please select atleast one subject from each student!!");
        return;
    }
    var obj = {
        studentList: JSON.stringify(studentList),
        studentId: $(".td_stud").val(),
        sessionId: $("#ddlSession").val(),
        courseId: $("#ddlCourse").val(),
        semesterId: $("#ddlSemester").val(),
        batchId: $("#ddlBatch").val(),
        groupId: $('#group').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "StudentWiseSubjectapping/AddSubject",
        method: "POST",
        data: JSON.stringify(obj),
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
                $("#subjectUpdate tbody tr").remove();
                $("#subjectUpdate thead tr").remove();
                $("#btnSubmit").remove();
                alert('Successfully Saved !!');
                clearControls();
            }
            else {
                alert('Not Submitted!!');
                $("#subjectUpdate tbody tr").remove();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--FOR GET REPORT--//
var studentname;
var enrollmentNo;
var getStudentWiseSubjectmappingReport = function () {
    if ($('#ddlBatch option:selected').val() == "") {
        alert("Please Provide Batch Detail!!");
        return false;
    }
    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#group option:selected').val() == "") {
        alert("Please Provide Group Detail!!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() == "") {
        alert("Please Provide Semester Detail!!");
        return false;
    }
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        batchId: $('#ddlBatch').val() || null,
        sessionId: $('#ddlSession').val(),
        courseId: $('#ddlCourse').val(),
        groupId: $('#group').val() || null,
        semesterId: $('#ddlSemester').val(),
    }
    $.ajax({
        url: baseURL + "StudentWiseSubjectapping/getStudentWiseSubjectmappingReport",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtAttendenceList tbody tr').remove();
                var row = $('#dtAttendenceList thead tr').clone();
                $.each(response.responseValue.studentreport, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_id', row).html(this.mappingId);
                    $('.td_stdName', row).html(this.studentName);
                    $('.td_session', row).html(this.session);
                    $('.td_course', row).html(this.courseName);
                    $('.td_group', row).html(this.groupName);
                    $('.td_stdName', row).html(this.studentName);
                    $('.td_enrollment_No', row).html(this.enrollmentNo);
                    $('.td_semester', row).html(this.semester);
                    $('.td_action', row).html('<a href="javascript:"; onclick="GetStudentSubjectlist(' + this.mappingId + ')" ><img src="../images/opened-eye.png" title="View Daily Attandance"></a>&nbsp;&nbsp;<a href="javascript:; " onclick="deleteStudentWiseSubjectapping(' + this.mappingId + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $('#dtAttendenceList tbody').append(row);
                    row = $('#dtAttendenceList tbody tr:last').clone();
                    studentname = this.studentName;
                    enrollmentNo = this.enrollmentNo;

                });
            }
            else {
                alert("No Record Found!!");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--FOR POP UP (SUBJECTLIST)--//
var GetStudentSubjectlist = function (mappingId ) {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        mappingId: mappingId,
    }
    $.ajax({
        url: baseURL + "StudentWiseSubjectapping/getSubjectList",
        method: "POST",
        data: JSON.stringify(obj),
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
                $('#dtSubbjectList tbody tr').remove();
                var row = $('#dtSubbjectList thead tr').clone();
                $.each(response.responseValue.subjectreport, function (i) {
                    $('#studentName').html(studentname);
                    $('#td_enrollmentNo').html(enrollmentNo);
                    $('.td_srno', row).text(i + 1);
                    $('.td_subjectName', row).html(this.subjectname);
                    $('#dtSubbjectList tbody').append(row);
                    row = $('#dtSubbjectList tbody tr:last').clone();
                });
                $('#modalStudentInfo').modal('show');
                console.log(response);
            }
            else {
                alert("No Record Found!!");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--FOR DELETE --//
var deleteStudentWiseSubjectapping = function (id) {
    $.confirm({
        title: 'Are you want to delete?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id,
                    userId: JSON.parse(localStorage.getItem("userDetails")).userId
                }
                $.ajax({
                    url: baseURL + "StudentWiseSubjectapping/deleteStudentSubjectapping",
                    method: "POST",
                    data: JSON.stringify(obj),
                    contentType: "application/json;charset=utf-8",
                    headers: {
                        accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
                    },
                    statusCode: {
                        401: function (response) {
                            window.location.href = "../index.html";
                        }
                    },
                    success: function (response) {
                        if (response.status == 1) {
                            alert(" Information Deleted Successfully !!");
                            getStudentWiseSubjectmappingReport();
                        }
                        getStudentWiseSubjectmappingReport();
                    }, complete: function () {
                    }, error: function (error) {
                        alert(error.responseJSON);
                    }, failure: function (data) {
                        console.log(data);
                    }
                });
            },
            cancel: function () {
            }
        }
    });
}