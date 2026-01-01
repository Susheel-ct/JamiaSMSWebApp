$(document).ready(function () {
    getCollegeList();
    getSessionList();
    getBatchList();   
    getAllSubjectSabType();
    getExamTypeMasterList();
});
// BIND COLLEGE LIST IN DROPDOWN 
var getCollegeList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        collegeId: $('#ddlCollege Option:selected').val(),
    }
    $.ajax({
        url: baseURL + "CollegeMaster/GetAllCollege",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCollege option').remove();
            $('#ddlCollege').append($('<option value="">College*</option>'));
            $.each(data.responseValue.collegeMaster, function () {
                $('#ddlCollege').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log('--failure--');
            console.log(data);
        }
    });
}
// BIND SESSION LIST IN DROPDOWN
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
}
// BIND COURSE LIST IN DROPDOWN  
var getCourseList1 = function (id) {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        collegeId: $('#ddlCollege Option:selected').val(),
    }
    $.ajax({
        url: baseURL + "facultyAssignedSubject/getCourseList",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCourse1 option').remove();
            $('#ddlCourse1').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.courseList, function () {
                $('#ddlCourse1').append($('<option value="' + this.courseId + '">' + this.courseName + '</option>'));
            });
        }, complete: function () {
            if (id != null) {
                $('#ddlCourse1').val(id);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND SEMESTER LIST IN DROPDOWN
var getSemList = function (semid, id) {
    if ($('#ddlCourse1 option:selected').val() !== 'select' && $('#ddlCourse1 option:selected').val() !== 0) {
        var semObj = {
            courseId: $('#ddlCourse1 option:selected').val() || id,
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
                if (semid) {
                    $('#ddlSemester').val(semid);
                }
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
}
// BIND BATCH LIST IN DROPDOWN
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
            $('#ddlBatch').append($('<option value="">Batch*</option>'));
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

    console.log(sessionArr);
    return sessionArr;
}
//  BIND SUBJECT LIST IN DROPDOWN
var getSubjectList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        //batchId: $('#ddlBatch Option:selected').val() || null,
        sessionId: $('#ddlSession Option:selected').val() || null,
        courseId: $('#ddlCourse1 Option:selected').val(),
        semesterId: $('#ddlSemester Option:selected').val(),

    }
    $.ajax({
        url: baseURL + "InternalMarksApproved/getallSubject",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlsubject option').remove();
            $('#ddlsubject').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.subjectlist, function () {
                $('#ddlsubject').append($('<option value="' + this.id + '">' + this.subjectName + '</option>'));
            });
        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log('--failure--');
            console.log(data);
        }
    });
}
// BIND EXAM TYPE LIST IN DROPDOWN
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
            $('#ddlExamType').append($('<option value="">Exam Type*</option>'));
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
// BIND SUBJECT SUB TYPE LIST IN DROPDOWN
var getAllSubjectSabType = function () {
    $.ajax({
        url: baseURL + "CopyDetails/GetAllSubExamType",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            // console.log(data);
            $('#subjectSubType option').remove();
            $('#subjectSubType').append($('<option value="">Subject Sub Type*</option>'));
            $.each(data.responseValue.examSubType, function () {
                $('#subjectSubType').append($('<option value="' + this.id + '">' + this.subPaperType + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var numberofrows = function () {

    $('#numofrows option').remove();
    $('#numofrows').append($('<option value="20">Number of rows</option>'));

    var originalNumber = 20;
    for (multiple = originalNumber; multiple <= 1000; multiple += originalNumber) {
     
        $('#numofrows').append($('<option value="' + multiple + '">' + multiple + '</option>'));
    }

}
var objnull = {
    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    PageSize: null,
    PageIndex: null
}
var numberoftotalrows = function () {
    $.ajax({
        url: baseURL + "ExaminationAttendanceSheet/GetAllStudentList",
        method: "POST",
        data: JSON.stringify(objnull),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
          
            var totalrows = response.responseValue.studentList[0].totalrow;
       

            $('.pagination').bootpag({
                total: Math.ceil(totalrows / $('#numofrows option:selected').val()), //
                page: 1,
                maxVisible: 15,
                leaps: true,
                firstLastUse: true,
                first: 'First',
                last: 'Last',
                prev: 'Prev',
                next: 'Next',
                wrapClass: 'pagination',
                activeClass: 'active',
                disabledClass: 'disabled',
                nextClass: 'next',
                prevClass: 'prev',
                lastClass: 'last',
                firstClass: 'first'
            }).on("page", function (event, num) {
           
                getAllSubjectMarks(num);

               
            });
        },
    });
}
//GET ALL DATA START HERE//
var getAllSubjectMarks = function (num) {
    if ($('#ddlCollege option:selected').val() == "") {
        alert("Please Provide College Detail!!");
        return false;
    }
    if ($('#ddlBatch option:selected').val() == "") {
        alert("Please Provide Batch Detail!!");
        return false;
    }
    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlCourse1 option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() == "") {
        alert("Please Provide Semester Detail!!");
        return false;
    }
    if ($('#ddlsubject option:selected').val() == "") {
        alert("Please Provide Subject Detail!!");
        return false;
    }
    if ($('#ddlExamType option:selected').val() == "") {
        alert("Please Provide Exam Type Detail!!");
        return false;
    }
    if ($('#subjectSubType option:selected').val() == "") {
        alert("Please Provide Subject Sub Type Detail!!");
        return false;
    }
    if (!num) {
        $('#pagination').empty();
    }
    $("#subjectUpdateMarks tbody tr").remove();
    var getSubjects = {
        batchId: $('#ddlBatch').val() ,
        sessionId: $('#ddlSession Option:selected').val(),
        courseId: $('#ddlCourse1 Option:selected').val(),
        subjectId: $('#ddlsubject Option:selected').val(),
        semesterId: $('#ddlSemester Option:selected').val(),
        paperType: $('#subjectSubType Option:selected').val(),
        examType: $('#ddlExamType Option:selected').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        PageSize: $('#numofrows option:selected').val(),
        PageIndex: num || 1
    };
   
    $.ajax({
        url: baseURL + "ExaminationAttendanceSheet/GetAllStudentList",
        method: "POST",
        data: JSON.stringify(getSubjects),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.ExaminationAttendenceSheet.href = "../index.html";
            }
        },
        beforeSend: function () {
            $('#loader').show();
        },
        success: function (response) {
            var spncolleges = $('#ddlCollege option:selected').text();
            var courseName = $('#ddlCourse1 Option:selected').text();
            var SubjectName = $('#ddlsubject Option:selected').text();
            var semester = $('#ddlSemester Option:selected').text();
            var subType = $('#subjectSubType Option:selected').text();
            $('#loader').hide();
            if (response.responseValue != null) {
                if (response.status == 1) {
                    $('#showdata').show();
                    $('.spncollege').text(spncolleges)
                    $('.spnCoursId').text(courseName);
                    $('.spnSubId').text(SubjectName);
                    $('.spnSemId').text(semester);
                    $('#exampaperType').text(subType);
                    var val = response.responseValue.studentList[0];
                    $('#spnSubCId').html(val.subjectCode)
                    $("#subjectUpdate tbody tr").remove();
                    var row = $("#subjectUpdate thead tr").clone();
                    var abc = '';
                    var xyz = '';
                    $.each(response.responseValue.studentList, function (i) {
                       $('.td_id', row).html(this.id);
                       $('.td_Srno', row).text(i + 1);
                       $('.td_rollNumber', row).html(this.rollNumber);
                       $('.td_enrollmentNo', row).html(this.enrollmentNo);
                       $('.td_name', row).html(this.name);
                       $('.td_answer', row).html(abc);
                       $('.td_noab', row).html(xyz);
                       $('.td_candsing', row).html(this.studentDetained);
                    $("#subjectUpdate tbody").append(row);
                    row = $("#subjectUpdate thead  tr:last").clone();
                    });
                    var totalrows = response.responseValue.studentList[0].totalrow; 
                    if (!num) {
                   // alert("Please Wait Your Data Is Loaded");
                    $('.pagination').bootpag({
                        total: Math.ceil(totalrows / ($('#numofrows option:selected').val() || 25)), //
                        page: 1,
                        maxVisible: 15,
                        leaps: true,
                        firstLastUse: true,
                        first: 'First',
                        last: 'Last',
                        prev: 'Prev',
                        next: 'Next',
                        wrapClass: 'pagination',
                        activeClass: 'active',
                        disabledClass: 'disabled',
                        nextClass: 'next',
                        prevClass: 'prev',
                        lastClass: 'last',
                        firstClass: 'first'
                    }).on("page", function (event, num) {
                        getAllSubjectMarks(num);
                    });
                }
                }
            }
            else {
                alert("No Record Found!!");
                $('#showdata').hide();
              
            }
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
            $('#loader').hide();
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
//clearAllControls//
var clearAllControls = function () {
    window.location.reload();
}












































