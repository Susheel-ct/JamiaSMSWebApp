

$(document).ready(function () {
    getSessionList();
    getCourseList();
    $('#divStdList').hide();
    // getSemesterList();
    //getProfessionalList();
    //getAutoCompleteList();
    
});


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

var getSemesterList = function () {
    $.ajax({
        url: baseURL + "SemesterMaster/GetAllSemester",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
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

var insertStudentTitle = function () {
    if ($('#txtTitle').val() == "") {
        alert("Please Fill All Student Thesis Title!!");
        return false;
    }
    var jsonArr = [];
    $('#dtstudentList tbody tr').each(function () {
       
        jsonArr.push({
            title: $(this).find('#txtTitle').val(),
            studentId: $(this).find('#txtStudentId').val()
            });
    });
    if (jsonArr.length === 0) {
        alert('Title Name Cannot be Blank !! ');
        return;
    }
    var title = JSON.stringify(jsonArr);

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        //examId: $('#ddlExam').val(),
        titleName: title,
        courseId: $('#ddlCourse').val(),
        sessionId: $('#ddlSession').val(),
        semesterId: $('#ddlSemester').val(),
    }
    console.log(obj);
    //return;
    $.ajax({
        url: baseURL + "CopyDetails/InsertStudentThesis",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            console.log(response);
            if (response.status == 1) {
                $("#dtStudentMarksReport tbody tr").remove();
                alert('Inserted Successfully !!');
                $('#dtStudentMarksReport').hide();
                $('#btnSubmit').hide();

            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};

var getStudentMarksReport = function () {
    var enroll = null;
    var session = null;
    var course = null;
    var semester = null;
    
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
    
    var $myForm = $('#frmStudentMarksReport');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            enrollmentNo: enroll,
            sessionId: session,
            courseId: course,
            semesterId: semester
        }
        $.ajax({
            url: baseURL + "CopyDetails/GetAllStudentListThesis",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                if (response.status == 1) {
                    $('#divStdList').show();
                    $("#dtstudentList tbody tr").remove();
                    var row = $("#dtstudentList thead tr").clone();
                    //console.log(response);
                    var sno = 0;
                    $.each(response.responseValue.studentTitleList, function (i) {
                        sno++;
                        $('.td_id', row).text(this.id);
                        $('.td_sno', row).text(sno);
                        $('.td_EnrollmentNo', row).text(this.enrollmentNo);
                        $('.td_StudentId', row).text(this.rollNumber);
                       
                        $('.td_StudentIdText', row).html('<input type="hidden" id="txtStudentId" class="col-md-12 inputFeild" name="stuId[]" value="' + this.id + '">');
                        $('.td_TitleName', row).html('<textarea name="title[]" id="txtTitle" cols="60" rows="3" value="">' + this.titleName + '</textarea>')
                        //alert(this.titleName)
                        $('.td_Name', row).text(this.name);
                        $('.td_CourseName', row).text(this.courseName);
                        $('.td_Session', row).text(this.session);

                        //$('.td_Subject', row).text(this.subjectName);
                        //$('.td_MaxMarks', row).text(this.maxMarks);

                        $("#dtstudentList tbody").append(row);
                        row = $("#dtstudentList thead tr:last").clone();
                       
                    });
                }
                else {
                    alert("No Student Found!!");
                    $("#dtstudentList tbody tr").remove();
                    $('#divStdList').hide();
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

var clearAllControls = function () {
    clearControls();
    $('#studentMarksReport').hide();
}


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
                //alert("dfgh");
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