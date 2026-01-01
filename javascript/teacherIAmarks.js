$(document).ready(function () {
    getSessionList();
    getCourseList();
    getExamTypeMasterList();
    getAllExamType();
    getAllSubExamType();
});
// Get Session List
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
            $('#ddlSession').append($('<option value="">--</option>'));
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
var getExamTypeMasterList = function () {
    $.ajax({
        url: baseURL + "ExamTypeMaster/GetAllExamTypeMaster",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlExamType option').remove();
            $('#ddlExamType').append($('<option value="">--</option>'));
            $.each(data.responseValue.examTypeMaster, function () {
                $('#ddlExamType').append($('<option value="' + this.id + '">' + this.examType + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getAllExamType = function () {
    $.ajax({
        url: baseURL + "CopyDetails/GetAllExamType",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSubjectType option').remove();
            $('#ddlSubjectType').append($('<option value="">--</option>'));
            //AB
            if (JSON.parse(localStorage.getItem('userDetails')).role == "Teacher") {
                $.each(data.responseValue.examType, function () {
                    if (this.id == "1") {
                        $('#ddlSubjectType').append($('<option value="' + this.id + '">' + this.paperType + '</option>'));
                    }
                });
            }
            else {

                $.each(data.responseValue.examType, function () {
                    $('#ddlSubjectType').append($('<option value="' + this.id + '">' + this.paperType + '</option>'));
                });
            }
            // console.log(data);

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getAllSubExamType = function () {
    $.ajax({
        url: baseURL + "CopyDetails/GetAllSubExamType",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            // console.log(data);
            $('#ddlSubjectSubType option').remove();
            $('#ddlSubjectSubType').append($('<option value="">--</option>'));
            $.each(data.responseValue.examSubType, function () {
                $('#ddlSubjectSubType').append($('<option value="' + this.id + '">' + this.subPaperType + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// Get Course List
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
            $('#ddlCourse').append($('<option value="">--</option>'));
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
// Get Semester List
var getSemList = function (semId) {
    var semObj = {
        courseId: $('#ddlCourse option:selected').val()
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
// Get Subject List
var getSubjectList = function () {
    if ($('#ddlCourse option:selected').val() != "") {
        course = $('#ddlCourse option:selected').val();
    }
    if ($('#ddlSession option:selected').val() != "") {
        session = $('#ddlSession option:selected').val();
    }
    if ($('#ddlSemester option:selected').val() != "") {
        semester = $('#ddlSemester option:selected').val();
    }
    var obj = {
        courseId: $('#ddlCourse option:selected').val(),
        sessionId: $('#ddlSession option:selected').val(),
        semesterId: $('#ddlSemester option:selected').val(),
        collegeId: JSON.parse(localStorage.getItem('userDetails')).collegeId, //AB
        userId: JSON.parse(localStorage.getItem('userDetails')).userId, //AB
        role: JSON.parse(localStorage.getItem('userDetails')).role    //AB
    }
    $.ajax({
        url: baseURL + "SubjectPassingMarks/GetAssignedSubjectListBySemSession",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {

            $('#ddlSubjectss option').remove();
            $('#ddlSubjectss').append($('<option value="">--</option>'));
            //AB
            if (JSON.parse(localStorage.getItem('userDetails')).role == "Teacher") {

                $.each(data.responseValue.subjectMaster, function () {
                    $('#ddlSubjectss').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                });
            }
            else {
                $.each(data.responseValue.subjectMaster, function () {
                    $('#ddlSubjectss').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                });
            }

            //$('#ddlSubjectss option').remove();
            //$('#ddlSubjectss').append($('<option value="">--</option>'));
            //$.each(data.responseValue.subjectMaster, function () {
            //    $('#ddlSubjectss').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            //});
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// Get Search Button
var maxmarks;
var getStudentMarksReport = function () {
    var enroll = null;
    var session = null;
    var course = null;
    var semester = null;
    var professional = null;
    var subject = null;
    var examType = null;
    if ($('#ddlSession option:selected').val() != "") {
        session = $('#ddlSession option:selected').val();
    }
    else {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() != "") {
        course = $('#ddlCourse option:selected').val();
    }
    else {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() != "") {
        semester = $('#ddlSemester option:selected').val();
    }
    else {
        alert("Please Provide Semester Detail!!");
        return false;
    }
    if ($('#ddlSubjectss option:selected').val() != "") {
        subject = $('#ddlSubjectss option:selected').val();
    }
    else {
        alert("Please Provide Subject Detail!!");
        return false;
    }
    if ($('#ddlExamType option:selected').val() != "") {
        examStatus = $('#ddlExamType option:selected').val();
    }
    else {
        alert("Please Provide Exam Type Detail!!");
        return false;
    }
    if ($('#ddlSubjectSubType option:selected').val() != "") {
        examSubType = $('#ddlSubjectSubType option:selected').val();
    }
    else {
        alert("Please Provide Exam Sub Type Detail!!");
        return false;
    }
    if ($('#ddlSubjectType option:selected').val() != "") {
        examType = $('#ddlSubjectType option:selected').val();
    }
    else {
        alert("Please Provide Subject Exam Type Detail!!");
        return false;
    }
    if ($('#ddlProfessional option:selected').val() != "") {
        professional = $('#ddlProfessional option:selected').val();
    }
    var $myForm = $('#frmStudentMarksReport');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            role: JSON.parse(localStorage.getItem('userDetails')).role, //AB
            enrollmentNo: enroll,
            sessionId: session,
            courseId: course,
            semesterId: semester,
            professionalId: professional,
            examStatus: examStatus,
            examType: examType,
            subjectId: subject,
            examSubType: examSubType,
            fromDate: $('#txtFromDate').val() || null,
            toDate: $('#txtToDate').val() || null
        }
        $.ajax({
            url: baseURL + "CopyDetails/GetAllStudentList",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                if (response.status == 1) {
                    maxmarks = response.responseValue.studentList[0].maximumMarks;
                    if (maxmarks == 0) {
                        alert("Please fill Maximum Marks")
                    }
                    else {
                        $('.examdetailsubmit').show();
                        $('#StudentMarksReport').show();
                        $("#dtStudentMarksReport tbody tr").remove();
                        var row = $("#dtStudentMarksReport thead tr").clone();
                        var sno = 0;
                        $.each(response.responseValue.studentList, function (i) {
                            sno++;
                            $('.td_id', row).text(this.id);
                            $('.td_sno', row).text(sno);
                            $('.td_EnrollmentNo', row).text(this.enrollmentNo);
                            $('.td_StudentId', row).text(this.rollNumber);
                            $('.td_StudentIdText', row).html('<input  class="col-md-12 inputFeild" readonly name="stuId[]" value="' + this.id + '"/>');
                            $('.td_Name', row).text(this.name);
                            $('.td_absent', row).html('<select class="col-md-12 inputFeild" name="absent[]" id="ddlStatus' + i + '"><option value="P">Present</option></select>');
                            $('.td_selectAll', row).html('<input style="float:center;margin-left:32px;position: sticky;" type="checkbox" class="checkbox" name="radio" id="txtSelectAll' + i + '" />');
                            $('.td_marks', row).html('<input type="number" style="font-size: 13px;font-weight: bold;" class="col-md-12 inputFeild" name="marks[]" value="" id="stdmarks' + i + '" onchange="getmaximumMarks(' + i + ');"/>');
                            $('.message', row).html('<lable id="vldMsg' + i + '" style="display:none;color:red;">Marks Should be less than  ' + maxmarks + ' </lable>');
                            $('.td_makmarks', row).html(this.maximumMarks);
                            maxmarks = this.maximumMarks;
                            $("#dtStudentMarksReport tbody").append(row);
                            row = $("#dtStudentMarksReport thead tr:last").clone();
                            $('#studentMarksReport').show();
                        });
                    }
                    
                }
                else {
                    alert("No Record Found")
                    $("#dtStudentMarksReport tbody tr").remove();
                    $('#studentMarksReport').hide();
                }
            }, complete: function () {
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
}
// Check or Uncheck All checkboxes 
var checkall = function () {
    $("#checkall").change(function (i) {
        var checked = $(this).is(':checked');
        if (checked) {
            $(".checkbox").each(function () {
                $(this).prop("checked", true);
            });
        } else {
            $(".checkbox").each(function () {
                $(this).prop("checked", false);
            });
        }
    });
}
//For Submit (Student Internal Marks)
var updateStudentBarcode = function () {
    if ($('#txtExamDate').val() === "") {
        alert("Please Provide Exam Date Detail!!");
        return false;
    }
    if ($('#txtInTime').val() === "") {
        alert("Please Provide Exam In Time Detail!!");
        return false;
    } if ($('#txtoutTime').val() === "") {
        alert("Please Provide Exam Out Time Detail!!");
        return false;
    }
    var dtAttendenceList = [];
    var stuId = document.getElementsByName("stuId[]");
    var absent = document.getElementsByName("absent[]");
    var marks = document.getElementsByName("marks[]");
    for (var i = 0; i < stuId.length; i++) {
        if ($('#dtStudentMarksReport tbody tr').find('#txtSelectAll' + i + '').is(":checked") == true) {      
            dtAttendenceList.push({
                studentId: stuId[i].value,
                attendance: absent[i].value,
                isEligible: 1,
                marks: marks[i].value
            });
            if (marks[i].value == '') {
                alert("Please Provide Everyone Marks Details !!");
                return false;
            }
        }
        if ($('#dtStudentMarksReport tbody tr').find('#txtSelectAll' + i + '').is(":checked") == false) {         
            dtAttendenceList.push({
                studentId: stuId[i].value,
                attendance: absent[i].value,
                isEligible: 0,
                marks: marks[i].value
            });
            if (marks[i].value == '') {
                alert("Please Provide Everyone Marks Details !!");
                return false;
            }
        }    
    }
    $.confirm({
        title: 'Once you submit you can not update ',
        buttons: {
            confirm: function () {
                var obj = {
                    role: JSON.parse(localStorage.getItem('userDetails')).role,
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                    subjectId: $('#ddlSubjectss').val(),
                    courseId: $('#ddlCourse').val(),
                    sessionId: $('#ddlSession').val(),
                    semesterId: $('#ddlSemester').val(),
                    examStatus: $('#ddlExamType').val(),
                    paper: $('#txtPaperName').val(),
                    examType: $('#ddlSubjectType').val(),
                    examSubType: $('#ddlSubjectSubType').val(),
                    barcodeType: 0,
                    nameOfExam: $('#txtExamName').val(),
                    examInTime: $('#txtInTime').val(), 
                    examOutTime: $('#txtoutTime').val(), 
                    maxMarks: $('#txtMarks').val(),
                    dateOfExam: $('#txtExamDate').val(),
                    studentListB: JSON.stringify(dtAttendenceList),
                }
                $.ajax({
                    url: baseURL + "CopyDetails/InsertStudentIAmarks",
                    method: "POST",
                    data: JSON.stringify(obj),
                    contentType: "application/json; charset=utf-8",
                    headers: {
                        accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                    },
                    success: function (response) {
                        if (response.status == 1) {
                            alert('Updated Successfully !!');
                            $('#dtStudentMarksReport tbody tr').remove();
                            clearAllControls();
                        }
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
//For Maximum Marks
var getmaximumMarks = function (id) {
    var txtmxmarks = $('#stdmarks' + id + '').val();
    if (txtmxmarks > maxmarks) {
        $('#vldMsg' + id + '').show();
    }
    else {
        $('#vldMsg' + id + '').hide();
    }
}
//For Clear Controls
var clearAllControls = function () {
    window.location.reload();
}