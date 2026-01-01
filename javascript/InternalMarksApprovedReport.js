$(document).ready(function () {
    getCollegeList();
    getSessionList();
    getExamTypeMasterList();
});
// BIND COLLEGE LIST IN DROPDOWN 
var getCollegeList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        collegeId: $('#ddlCollege Option:selected').val(),
        role: JSON.parse(localStorage.getItem('userDetails')).role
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
//  BIND SUBJECT LIST IN DROPDOWN
var getSubjectList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId, //AB
        role: JSON.parse(localStorage.getItem('userDetails')).role,   //AB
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
            if (JSON.parse(localStorage.getItem('userDetails')).role == "Teacher") {
                $.each(data.responseValue.subjectlist, function () {
                    $('#ddlsubject').append($('<option value="' + this.id + '">' + this.subjectName + '</option>'));
                });
            }
            else {
                $.each(data.responseValue.subjectlist, function () {
                    $('#ddlsubject').append($('<option value="' + this.id + '">' + this.subjectName + '</option>'));
                });
            }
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
//FOR PAGINATION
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
        url: baseURL + "InternalMarksApproved/getAllInternalMarksApprovedReport",
        method: "POST",
        data: JSON.stringify(objnull),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {

            var totalrows = response.responseValue.internalMarksApprovedReport[0].totalrow;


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
var courseId;
var getAllSubjectMarksReport = function () {
    if ($('#ddlCollege option:selected').val() == "") {
        alert("Please Provide College Detail!!");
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
    if ($('#ddlPaperType option:selected').val() == "") {
        alert("Please Provide Subject Sub Type Detail!!");
        return false;
    }
    if ($('#ddlExamType option:selected').val() == "") {
        alert("Please Provide Exam Type Detail!!");
        return false;
    }
    var searchObj = {
        courseId: $('#ddlCourse1 Option:selected').val(),
        semesterId: $('#ddlSemester Option:selected').val(),
        sessionId: $('#ddlSession Option:selected').val(),
        subjectId: $('#ddlsubject Option:selected').val(),
        examStatus: $('#ddlExamType Option:selected').val(),
        examSubType: $('#ddlPaperType Option:selected').val() || 0,
    }
    $.ajax({
        url: baseURL + "InternalMarksApproved/internalMarksApprovedReport",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtAttendenceList tbody tr').remove();
                var row = $('#dtAttendenceList thead tr').clone();
                $.each(response.responseValue.internalMarksApprovedReport, function (i) {
                  
                    if (this.attendanceStatus == 'Pendding') {
                        $('.td_status', row).html(this.attendanceStatus).css({ "color": "black", "font-weight": "bold" });
                        $('.td_action', row).html(' ');
                    }
                    if (this.attendanceStatus == 'Reject') {
                        $('.td_status', row).html(this.attendanceStatus).css({ "color": "red", "font-weight": "bold" });
                        $('.td_action', row).html('<a id="editbtn" href="javascript:;" onclick="showpersonalDetail(' + this.examId + ',' + this.courseId +')" ><img src="../images/edit.png" title="Edit"></a> ');
                    }
                    if (this.attendanceStatus == 'Approved') {
                        $('.td_status', row).html(this.attendanceStatus).css({ "color": "green", "font-weight": "bold" });
                        $('.td_action', row).html('<a href="javascript:"; onclick="viewAwardSheet(' + this.examId + ',' + this.courseId +')" ><img src="../images/opened-eye.png" title="View Award Sheet"></a>');
                    }
                    if (this.attendanceStatus == 'Send for Reapproved') {
                        $('.td_status', row).html(this.attendanceStatus).css({ "color": "#fa9600", "font-weight": "bold" });
                        $('.td_action', row).html(' ');
                    }

                    $('.td_Srno', row).text(i + 1);
                    $('.td_Batch', row).html(this.batch);
                    $('.td_Session', row).html(this.session);
                    $('.td_Course', row).html(this.course);
                    $('.td_examId', row).html(this.examId);
                    $('.td_courseId', row).html(this.courseId);
                    $('.td_Semester', row).html(this.semesterName);
                    $('.td_Subject', row).html(this.subjectName);
                    $('.td_subType', row).html(this.subPaperType);
                    $('.td_examType', row).html(this.examType);
                    $('.td_courseId', row).html(this.courseId);
                    $('.td_sessionId', row).html(this.sessionId);
                    $('.td_semesterId', row).html(this.semesterId);
                    $('.td_subjectId', row).html(this.subjectId);
                    $('.td_examStatus', row).html(this.examStatus);
                    $('.td_examSubType', row).html(this.examSubType);
                    $('.td_remark', row).html(this.remark);
                    courseId = this.courseId;
                    $('#dtAttendenceList tbody').append(row);
                    row = $('#dtAttendenceList tbody tr:last').clone();
                });
            
            }
            else {
                alert("No Record Found!!");
                $('#dtAttendenceList tbody tr').remove();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var viewAwardSheet = function (examId, courseId) {
    window.open("awardSheet.html?examId=" + examId + "&&courseId=" + courseId);
};
// Model
var showpersonalDetail = function (examId, courseId) {
    $('#modalUpdatePersonalInfo').modal('show');
    var searchObj = {
        examId: examId,
        courseId: courseId
    }
    console.log(searchObj)
    $.ajax({
        url: baseURL + "InternalMarksApproved/internalMarksById",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtStudentMarksUpdate tbody tr').remove();
                var row = $('#dtStudentMarksUpdate thead tr').clone();
                $.each(response.responseValue.internalMarksApprovedReport, function (i) {
                    $('.td_sno', row).text(i + 1);
                    $('.id', row).html(this.id);
                    $('.td_id', row).html(this.studentId);
                    $('.td_name', row).html(this.studentName);
                    $('.td_enroll', row).html(this.enrollmentNo);
                    $('.td_marks', row).html('<input type="text" class="col-md-12 inputFeild" class="marks"  id="txtApplication' + i + '"  value="' + this.marks + '"/ >');
                    if (this.isEligible == "1") {
                        $('.td_IsEligible', row).html('<input type="checkbox" class="checkbox" name="isEligible[]"  id="txtSelectAll' + i + '"  checked />')
                    }
                    else {
                        $('.td_IsEligible', row).html('<input  type="checkbox" class="checkbox" name="isEligible[]" id="txtSelectAll' + i + '" />')
                    }
                    $('#dtStudentMarksUpdate tbody').append(row);
                    row = $('#dtStudentMarksUpdate tbody tr:last').clone();
                });

            }
            else {
                alert("No Record Found!!");
                $('#dtStudentMarksUpdate tbody tr').remove();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// For Submit Attendance
var submitAttendance = function () {
    var dtAttendenceList = [];
    let sno = 0;
    $('#dtStudentMarksUpdate tbody tr').each(function (i) {
        sno++
        var isEligible = '';
        if ($('#dtStudentMarksUpdate tbody tr').find('#txtSelectAll' + i + '').is(":checked") == true) {
            isEligible = 1
        }
        else {
            isEligible = 0
        }
        console.log($(this).find('.marks').text())
            dtAttendenceList.push({
                id: parseInt($(this).find('.id').text()),               
                marks: $('#txtApplication' + i + '').val(),
                isEligible: isEligible
            });
       
    })
    //alert(JSON.stringify(dtAttendenceList))
    console.log((dtAttendenceList))
  /*  return;*/
    var loginObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        attendanceList: JSON.stringify(dtAttendenceList),
        courseId: courseId
    }
    console.log(loginObj)
    $.ajax({
        url: baseURL + "InternalMarksApproved/updateinternalMarksById",
        method: "POST",
        data: JSON.stringify(loginObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $("#dtAttendenceList tbody tr").remove();
                //$("#dtAttendenceList thead tr").remove();
                $("#btnSubmit").remove();
                alert('Successfully Saved !!');
                clearAllControls();
            }
            else {
                alert('No Data Found!!');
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
//GET ALL DATA START HERE
//var getAllSubjectMarks = function (examId, courseId) {
//    if (courseId == 64) {
//        var getSubjects = {
//            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
//            courseId: courseId,
//            examId: examId
//            //sessionId: sessionId,
//            //subjectId: subjectId,
//            //semesterId: semesterId,
//            //examStatus: examStatus,
//        };
//    }
//    else {
//        var getSubjects = {
//            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
//            courseId: courseId,
//            examId: examId
           
//        };
//    }
    
//    console.log(getSubjects)
//    $.ajax({
//        url: baseURL + "InternalMarksApproved/getAllInternalMarksApprovedReport",
//        method: "POST",
//        data: JSON.stringify(getSubjects),
//        contentType: "application/json; charset=utf-8",
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//        },
//        statusCode: {
//            401: function (response) {
//                window.internalMarksApprovedReport.href = "../index.html";
//            }
//        },
//        beforeSend: function () {
//            //$('#loader').show();
//        },
//        success: function (response) {
//            if (response.responseValue != null) {
//                if (response.status == 1) {
//                    $('#showdata').show();
//                    $('#detail1').show();
//                    var val = response.responseValue.internalMarksApprovedReport[0];
//                    //var table = response.responseValue.internalMarksApprovedReport.slice(start, end);
//                    var courseId = val.courseId
//                    $('.makMaksNo').html(val.maxMarks)
//                    $('.spnSubCId').html(val.subjectCode)
//                    $('.spnExamDate').html(val.dateOfExam)
//                    $('.maxviva').html(val.vivaMax)
//                    $('.minviva').html(val.vivaMin)
//                    $('.maxpract').html(val.practMax)
//                    $('.minpract').html(val.practMin)
//                    $('.spncollege').html(val.collegeName)
//                    $('.spnCoursId').html(val.course)
//                    $('.spnSemId').html(val.semesterName)
//                    $('.spnSubId').html(val.subjectName)
//                    $('.txtInTime').html(val.examInTime)
//                    $('.txtOutTime').html(val.examOutTime)
//                    var j
//                    if (courseId == '64' || courseId == '65' || courseId == '66' || courseId == '67' || courseId == '68') {
//                        $('#subjectUpdatebl2').show();
//                        $('#subjectUpdate').hide();
//                        $('.awardsheet2').show();
//                        $("#subjectUpdatebl2 tbody tr").remove();
//                        $.each(response.responseValue.internalMarksApprovedReport, function (i) {
//                            $('#subjectUpdatebl2 tbody').append('<tr style="text-align:center"><td> ' + (i + 1) + '</td><td> ' + this.rollNumber + '</td><td> ' + this.enrollmentNo + '</td><td> ' + this.vivaObtain + '</td><td> ' + this.practObtain + '</td><td> ' + '' + '</td></tr>')
//                            j = i + 1;
//                        });
//                        //for (i = j + 1; i <= 21; i++) {
//                        //    $('#subjectUpdatebl2 tbody').append('<tr style="text-align:center"><td> ' + (i + 1) + '</td><td> ' + '' + '</td><td> ' + '' + '</td><td> ' + '' + '</td><td> ' + '' + '</td><td> ' + '' + '</td></tr>')
//                        //}
//                    }
//                    else {
                        
//                        if (courseId == '45' || courseId == '46' || courseId == '47' || courseId == '48' || courseId == '52' || courseId == '53' || courseId == '55' || courseId == '56' || courseId == '57' || courseId == '58' || courseId == '61' || courseId == '63' || courseId == '83' || courseId == '101' || courseId == '102' || courseId == '106') {
//                            $('#subjectUpdatebl2').hide();
//                            $('#subjectUpdate').show();
//                            $('.awardsheet1').show();
//                            $("#subjectUpdate tbody tr").remove();

//                            $.each(response.responseValue.internalMarksApprovedReport, function (i) {

//                                $('#subjectUpdate tbody').append('<tr style="text-align:center"><td> ' + (i + 1) + '</td><td> ' + this.rollNumber + '</td><td> ' + this.enrollmentNo + '</td><td> ' + this.studentName + '</td><td> ' + this.marksInNumber + '</td><td> ' + this.marksInWord + '</td><td style="text-align:center">' + this.isEligible + '</td></tr>')
//                                j = i + 1;
//                            });
//                            for (i = j + 1; i <= 21; i++) {
//                                $('#subjectUpdate tbody').append('<tr style="text-align:center"><td> ' + (i + 1) + '</td><td> ' + '' + '</td><td> ' + '' + '</td><td> ' + '' + '</td><td> ' + '' + '</td><td> ' + '' + '</td><td> ' + '' + '</td></tr>')
//                            }
//                        }
//                    }


//                }
//            }
//        }, complete: function () {
//        }, error: function (error) {
//            console.log(error.responseJSON);
//            alert(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });
//};


//GET ALL DATA END HERE
//FOR CLEAR CONTROLS
var clearAllControls = function () {
    window.location.reload();
}
//For Hiding SubjectSub type For Basic Medical Science
var bscMedicalScience = function () {
    if ($('#ddlCourse1 Option:selected').val() == '64') {
        $('.subjectSubType').hide();
        $('.td_subType').hide();
    }
    if ($('#ddlCourse1 Option:selected').val() != '64') {
        $('.subjectSubType').show();
        $('.td_subType').show();
    }
}
// BIND PAPER TYPE LIST IN DROPDOWN  //
var getPaperType = function (paperType) {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourse1 Option:selected').val()
    }
    $.ajax({
        url: baseURL + "facultyAssignedSubject/getpaperType",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlPaperType option').remove();
            $('#ddlPaperType').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.paperType, function () {
                $('#ddlPaperType').append($('<option value="' + this.id + '">' + this.paperType + '</option>'));
            });
        }, complete: function () {
            if (paperType != null) {
                $('#ddlPaperType').val(paperType);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}











