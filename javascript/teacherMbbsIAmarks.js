$(document).ready(function () {
    getSessionList();
    getCourseList();
    getExamTypeMasterList();
});
// Session List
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
// Exam Type List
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
// Paper Type List
var getPaperType = function () {
    var obj = {
        courseId: $('#ddlCourse option:selected').val()
    }
    $.ajax({
        url: baseURL + "MbbsAssignSubjectAndMarks/GetPaperTypeList",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlPaperType option').remove();
            $('#ddlPaperType').append($('<option value="">--</option>'));
            $.each(data.responseValue.paperTypeMaster, function () {
                $('#ddlPaperType').append($('<option value="' + this.id + '">' + this.paperType + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// Course List
var getCourseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">--</option>'));

            $.each(data.responseValue.courseMaster, function () {

                if (this.name.toUpperCase() == "MBBS" || this.id == "64" || this.id == "65" || this.id == "66" || this.id == "67" || this.id == "68") {
                    $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                }
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// Session List
var getSubjectList = function () {
    var course = null;
    var session = null;
    var semester = null;
    if ($('#ddlCourse option:selected').val() != "") {
        course = $('#ddlCourse option:selected').val();
    }
    if ($('#ddlSession option:selected').val() != "") {
        session = $('#ddlSession option:selected').val();
    }
    if ($('#ddlSemester option:selected').val() != "") {
        semester = $('#ddlSemester option:selected').val();
    }
    if ($('#ddlProfessional option:selected').val() != "") {
        professional = $('#ddlProfessional option:selected').val();
    }
    var obj = {
        courseId: course,
        sessionId: session,
        semesterId: semester,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    //console.log(obj);
    $.ajax({
        url: baseURL + "MbbsInternalMarksApproved/GetMbbsSubjectBySemesterAndCourse",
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
            $.each(data.responseValue.subjectList, function () {
                $('#ddlSubjectss').append($('<option value="' + this.subjectId + '">' + this.subjectName + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//For Submit (Student Internal Marks)
var updateStudentBarcodeIA = function () {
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
                //marks: marks[i].value
                obtainedMark: marks[i].value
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
                obtainedMark: marks[i].value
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
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                    subjectId: $('#ddlSubjectss').val(),
                    courseId: $('#ddlCourse').val(),
                    sessionId: $('#ddlSession').val(),
                    semesterId: $('#ddlSemester').val(),
                    paperTypeId: $('#ddlPaperType').val(),
                    examType: $('#ddlExamType').val(),
                    barcodeStatus: 0,
                    dateOfExam: $('#txtExamDate').val(),
                    barcodeType: 0,
                    examInTime: $('#txtInTime').val(),
                    examOutTime: $('#txtoutTime').val(),
                    studentList: JSON.stringify(dtAttendenceList),
                }
                $.ajax({
                    url: baseURL + "MbbsInternalMarksApproved/InsertStudentIAmarks",
                    method: "POST",
                    data: JSON.stringify(obj),
                    contentType: "application/json; charset=utf-8",
                    headers: {
                        accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                    },
                    success: function (response) {
                        if (response.status == 1) {
                            alert('Updated Successfully !!');
                            clearAllControls();
                            $("#dtStudentMarksReport tbody tr").remove();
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
// Student Marks 
var maxmarks;
var getStudentMarksReport = function () {
    var session = null;
    var course = null;
    var semester = null;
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
        examType = $('#ddlExamType option:selected').val();
    }
    else {
        alert("Please Provide Exam Type Detail!!");
        return false;
    }
    if ($('#ddlPaperType option:selected').val() != "") {
        paperTypeId = $('#ddlPaperType option:selected').val();
    }
    else {
        alert("Please Provide Paper Type Detail!!");
        return false;
    }

    var $myForm = $('#frmStudentMarksReport');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            sessionId: session,
            courseId: course,
            semesterId: semester,
            examType: examType,
            paperTypeId: paperTypeId,
            subjectId: subject,
            fromDate: $('#txtFromDate').val() || null,
            toDate: $('#txtToDate').val() || null
        }
        console.log(obj);
        $.ajax({
            url: baseURL + "MbbsInternalMarksApproved/GetAllMbbsStudentList",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                if (response.status == 1) {
                    maxmarks = response.responseValue.subjectList[0].maximumMarks;
                    if (maxmarks == 0) {
                        alert("Please fill Maximum Marks")
                    }
                   
                    else {
                        $('.examdetailsubmit').show();
                        $('#StudentMarksReport').show();
                        $("#dtStudentMarksReport tbody tr").remove();
                        var row = $("#dtStudentMarksReport thead tr").clone();
                        var sno = 0;
                        $.each(response.responseValue.subjectList, function (i) {
                            sno++;
                            $('.td_id', row).text(this.id);
                            $('.td_sno', row).text(sno);
                            $('.td_EnrollmentNo', row).text(this.enrollmentNo);
                            $('.td_StudentId', row).text(this.rollNumber);
                            $('.td_StudentIdText', row).html('<input type="hidden" class="col-md-12 inputFeild" name="stuId[]" value="' + this.id + '"/>');
                            $('.td_Name', row).text(this.name);
                            /*  $('.td_absent', row).html('<select class="col-md-12 inputFeild" name="absent[]"><option value="P">Present</option><option value="A">Absent</option><option value="D">Detained</option></select>');*/
                            if (this.isPrDetained == 1) {
                                $('.td_absent', row).html('<select class="col-md-12 inputFeild" name="absent[]" id="ddlStatus' + i + '"><option value="D">Detained</option></select>');
                            }
                            else if (this.isDetained == 1) {
                                $('.td_absent', row).html('<select class="col-md-12 inputFeild" name="absent[]" id="ddlStatus' + i + '"><option value="D">Detained</option></select>');
                            }
                            else {
                                $('.td_absent', row).html('<select class="col-md-12 inputFeild" name="absent[]" id="ddlStatus' + i + '"><option value="P">Present</option></select>');
                            }
                            $('.td_CourseName', row).text(this.courseName);
                            $('.td_Session', row).text(this.session);
                            $('.td_Subject', row).text(this.subjectName);
                            $('.td_selectAll', row).html('<input style="float:center;margin-left:32px;position: sticky;" type="checkbox" class="checkbox" name="radio" id="txtSelectAll' + i + '" />');

                            $('.td_marks', row).html('<input type="number" style="font-size: 13px;font-weight: bold;" class="col-md-12 inputFeild" name="marks[]" value="" id="stdmarks' + i + '" onchange="getmaximumMarks(' + i + ',' + this.maximumMarks + ');"/>');

                            $('.message', row).html('<lable id="vldMsg' + i + '" style="display:none;color:red;">Marks Should be less than or equal to   '+this.maximumMarks+' </lable>');
                            $('.td_makmarks', row).html('<lable id="maxMark' + i + '" style="color:red;">' + this.maximumMarks + ' </lable>');
                        
                            $("#dtStudentMarksReport tbody").append(row);
                            row = $("#dtStudentMarksReport thead tr:last").clone();
                            $('#studentMarksReport').show();
                        });
                    }
                   
                }
                else {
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
// clearAllControls
var clearAllControls = function () {
    clearControls();
    $('#studentMarksReport').hide();
}
// Semester List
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
//For Maximum Marks
var getmaximumMarks = function (id, maxMarks) {

    var txtmxmarks = $('#stdmarks' + id + '').val();
  /*  var txtmaximumMark = $('#maxMark' + id + '').val();*/
    console.log('w'+txtmxmarks)
    /*console.log('m' + txtmaximumMark)*/
    console.log(maxMarks)
    if (txtmxmarks > maxMarks) {
        $('#vldMsg' + id + '').show();
    }
    else {
        $('#vldMsg' + id + '').hide();
    }
}





