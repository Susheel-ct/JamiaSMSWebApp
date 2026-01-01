

$(document).ready(function () {
    getSessionList();
    getCourseList();
    getExamTypeMasterList();
   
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
            $('#ddlSession').append($('<option value="">--Select Session--</option>'));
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
            $('#examType option').remove();
            $('#examType').append($('<option value="">--Select Exam Type--</option>'));
            $.each(data.responseValue.examTypeMaster, function () {
                $('#examType').append($('<option value="' + this.id + '">' + this.examType + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var DissAllowAllStudent = function (id) {
    var arrAllowAllStudent = [];
    $("#dtStudentMarksReport tbody tr").each(function () {
        arrAllowAllStudent.push({
            rowId: $(this.cells[0]).text(),
            //  isAllowed: $(this.cells[1]).text()
        });

    });
    console.log(arrAllowAllStudent);
    if (arrAllowAllStudent.length === 0) {
        alert('Please DissAllow all  !!');
        return;
    }
    var obj = {
        dtAllowAllStudent: arrAllowAllStudent,
        id:id
    }
    $.ajax({
        url: baseURL + "ExaminationForms/AllowAllStudent",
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
            console.log(response);
            if (response.status == 1) {

                alert('Saved Successfully !!');
                searchStudents();

            }
            else {
                alert(response.message);
            }
        }, complete: function () {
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
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">--Select Course--</option>'));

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

var searchStudents = function () {
    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() == "") {
        alert("Please Provide Semester Detail!!");
        return false;
    }

    if ($('#groupname').val() == "") {
        alert("Please Provide Group Name!!");
        return false;
    }
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,       
        courseId: $('#ddlCourse').val(),
        sessionId: $('#ddlSession').val(),      
        semesterId: $('#ddlSemester').val(),
        examType: $('#examType').val(),
        fromDate: $('#txtFromDate').val()||null,
        toDate: $('#txtToDate').val() || null,
        pageCall: 2,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    //console.log(obj);

    $.ajax({
        url: baseURL + "ExaminationForms/GetExaminationFormList",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
           // console.log(response);
            if (response.status == 1) {
                $("#dtStudentMarksReport tbody tr").remove();
                var row = $("#dtStudentMarksReport thead tr").clone();
                var sno = 0;
                $.each(response.responseValue.examinationFormList, function (i) {
                    sno++;
                    $('.td_Id', row).text(this.id);
                    $('.td_isAllowed', row).text(this.isAllowed);
                    $('.td_sno', row).text(sno);
                    $('.td_enroll', row).text(this.enrollmentNo);
                    $('.td_roll', row).text(this.rollNumber);
                    $('.td_batch', row).text(this.batch);
                    $('.td_name', row).text(this.name);
                    $('.td_examtype', row).text(this.examType);
                    $('.td_mobile', row).text(this.mobileNo);
                    $('.td_date', row).text(this.entryDate);
                    $('.td_image', row).html('<img src="' + this.photo + '" alt="NA" target="_blank" height="32" width="32">');

                    if (this.isVerifiedbyAccount == 0) {
                        var feeStatus = "<span style='color:red'>Pending</span>";
                    }
                    if (this.isVerifiedbyAccount == 1) {
                        var feeStatus = "<span style='color:green'>No Dues</span>";
                    }

                    if (this.isAllowed==0) { 
                        $('.td_action', row).html('<u><a style="color:green" href="javascript:"; onclick="allow(' + this.id + ')">For Allow</a></u>&nbsp;&nbsp; <a href="javascript:;" onclick="printForm(' + this.id + ')" ><img src="../images/print.png" title="Show Student Details"></a>&nbsp;<a title="Detain Form" style="margin-left:5px;display: inline-block;" href="javascript:;" onclick="GetStudentSubjectDetained(' + this.id + ')" ><div style="border-radius: 50%;font-size: 13px;color: hsl(0, 0%, 100%);width: 17px;text-align: center;background-color: #772a31e6;">D</div></a>&nbsp;<a title="Opted Subjects" style="margin-left:5px;display: inline-block;" href="javascript:;" onclick="GetStudentSubjectFilled(' + this.id + ')" ><div style="border-radius: 50%;font-size: 13px;color: hsl(0, 0%, 100%);width: 17px;text-align: center;background-color: #772a31e6;">O</div></a>&nbsp;<a title="Update Previous marks" style="margin-left:5px;display: inline-block;" href="javascript:;" onclick="GetPreviousMarks(' + this.id + ')" >UpdateMarks</a>')
                    };
                    if (this.isAllowed ==1) {
                        $('.td_action', row).html('<u><a style="color:red" href="javascript:"; onclick="allow(' + this.id + ')">DisAllow</a></u> &nbsp;&nbsp;&nbsp;<a href="javascript:;" onclick="printForm(' + this.id + ')" ><img src="../images/print.png" title="Show Student Details"></a>&nbsp;<a title="Detain Form" style="margin-left:5px;display: inline-block;" href="javascript:;" onclick="GetStudentSubjectDetained(' + this.id + ')" ><div style="border-radius: 50%;font-size: 13px;color: hsl(0, 0%, 100%);width: 17px;text-align: center;background-color: #772a31e6;">D</div></a>&nbsp;<a title="Opted Subjects" style="margin-left:5px;display: inline-block;" href="javascript:;" onclick="GetStudentSubjectFilled(' + this.id + ')" ><div style="border-radius: 50%;font-size: 13px;color: hsl(0, 0%, 100%);width: 17px;text-align: center;background-color: #772a31e6;">O</div></a>&nbsp;<a title="Update Previous marks" style="margin-left:5px;display: inline-block;" href="javascript:;" onclick="GetPreviousMarks(' + this.id + ')" >UpdateMarks</a>');
                    };

                    $('.td_feeStatus', row).html(feeStatus);
                    
                    $("#dtStudentMarksReport tbody").append(row);
                    row = $("#dtStudentMarksReport thead tr:last").clone();
                    $('#studentMarksReport').show();
                });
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

var GetStudentSubjectDetained = function (id) {
    //studentCode = id;
    $("#dtStudentAllSubjectList tbody tr").remove();
    $("#dtStudentAllSubjectList").show();
    $("#dtStudentAllSubject").hide();
    $("#dtPreviousMarks").hide();
    $("#heading1").hide();
    $("#heading").show();

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: id
    }
    $.ajax({
        url: baseURL + "ExaminationForms/GetExaminationFormDetailsById",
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
        }, complete: function () {
        },
        success: function (response) {
            if (response.status == 1) {

                var path = response.responseValue.examinationFormDetails[0];

                $('#courseName').html(path.courseName);               
                $('#enrollmentNo').html(path.enrollmentNo);
                $('#rollNumber').html(path.rollNumber);
                $('#name').html(path.name);               
                $('#semester').html(path.semester);                
             
                var row = $("#dtStudentAllSubjectList thead tr").clone();

                $.each(response.responseValue.subjectList, function () {
                   // console.log(response);

                    if (this.isfilled == 1) {

                        $('.td_subjects', row).html(this.subjectName);
                        if (this.isDetained == 1) {
                            $('.td_detained', row).html('<input onclick="detain(this,' + this.id + ',1)" type="checkbox"  checked/>');
                        }
                        if (this.isDetained == 0) {
                            $('.td_detained', row).html('<input onclick="detain(this,' + this.id + ',1)" type="checkbox"  />');
                        }
                        if (this.isPrDetained == 1) {
                            $('.td_detainedPractical', row).html('<input onclick="detain(this,' + this.id + ',0)" type="checkbox"  checked/>');
                        }
                        if (this.isPrDetained == 0) {
                            $('.td_detainedPractical', row).html('<input onclick="detain(this,' + this.id + ',0)" type="checkbox"  />');
                        }
                   
                    $("#dtStudentAllSubjectList tbody").append(row);
                    row = $("#dtStudentAllSubjectList thead tr:last").clone();
                    }
                });
                $('#modalStudentInfo').modal('show');
            }
            else {
                if (response.responseValue != null) {
                    alert(response.responseValue);
                }
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var GetStudentSubjectFilled = function (id) {
    //studentCode = id;
    $("#dtStudentAllSubject tbody tr").remove(); 
    $("#dtStudentAllSubjectList").hide();
    $("#dtPreviousMarks").hide();
    $("#heading1").hide();
    $("#heading").show();
    $("#dtStudentAllSubject").show();

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: id
    }
    $.ajax({
        url: baseURL + "ExaminationForms/GetAllSubjectListByExamId",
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
        }, complete: function () {
        },
        success: function (response) {
            console.log(response);
            if (response.status == 1) {

                var path = response.responseValue.subjectList[0];

                $('#courseName').html(path.courseName);
                $('#enrollmentNo').html(path.enrollmentNo);
                $('#rollNumber').html(path.rollNumber);
                $('#name').html(path.name);
                $('#semester').html(path.semester);

                var row = $("#dtStudentAllSubject thead tr").clone();

                $.each(response.responseValue.subjectList, function () {
                    
                   // console.log(response);

                    if (this.subjectTypeName == 'Mandatory' && $('#examType').val() == 1) {
                        if (this.subPaperType == "0" || this.subPaperType == "" || this.subPaperType == undefined)  {
                            $('.td_subjects', row).html(this.subjectName);
                        }
                        else {
                            $('.td_subjects', row).html(this.subjectName + '(' + this.subPaperType + ')');
                        }
                         
                       
                            $('.td_detained', row).html('<input type="checkbox" disabled  checked/>');                     
                       

                        $("#dtStudentAllSubject tbody").append(row);
                        row = $("#dtStudentAllSubject thead tr:last").clone();
                    }
                    if (this.subjectTypeName == 'Mandatory' && $('#examType').val() != 1) {

                      //  $('.td_subjects', row).html(this.subjectName + '(' + this.subPaperType+')');
                        if (this.subPaperType == "0" || this.subPaperType == ""|| this.subPaperType == undefined) {
                            $('.td_subjects', row).html(this.subjectName);
                        }
                        else {
                            $('.td_subjects', row).html(this.subjectName + '(' + this.subPaperType + ')');
                        }

                        if (this.isfilled == '1') {
                            $('.td_detained', row).html('<input onclick="updateSubject(' + response.responseValue.subjectList[0].examinationFormId + ',' + this.subjectId + ',' + this.subjectSubType+')" type="checkbox" checked />');
                        }
                        if (this.isfilled == '0') {
                            $('.td_detained', row).html('<input onclick="updateSubject(' + response.responseValue.subjectList[0].examinationFormId + ',' + this.subjectId + ',' + this.subjectSubType +')" type="checkbox"  />');
                        }


                        $("#dtStudentAllSubject tbody").append(row);
                        row = $("#dtStudentAllSubject thead tr:last").clone();
                    }
                     if (this.subjectTypeName == 'Optional') {
                         if (this.isfilled == '1') {
                            // $('.td_subjects', row).html(this.subjectName + '(' + this.subPaperType + ')');
                             if (this.subPaperType == "0" || this.subPaperType == "" || this.subPaperType == undefined) {
                                 $('.td_subjects', row).html(this.subjectName);
                             }
                             else {
                                 $('.td_subjects', row).html(this.subjectName + '(' + this.subPaperType + ')');
                             }

                             $('.td_detained', row).html('<input onclick="updateSubject(' + response.responseValue.subjectList[0].examinationFormId + ',' + this.subjectId + ',' + this.subjectSubType +')" type="checkbox" checked/>');
                         }
                         if (this.isfilled == '0') {
                             $('.td_subjects', row).html(this.subjectName + '(' + this.subPaperType + ')');

                             $('.td_detained', row).html('<input onclick="updateSubject(' + response.responseValue.subjectList[0].examinationFormId + ',' + this.subjectId + ',' + this.subjectSubType +')" type="checkbox"/>');
                         }

                         $("#dtStudentAllSubject tbody").append(row);
                         row = $("#dtStudentAllSubject thead tr:last").clone();
                     }
                });
                $('#modalStudentInfo').modal('show');
            }
            else {
                if (response.responseValue != null) {
                    alert(response.responseValue);
                }
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var GetPreviousMarks = function (id) {
    //studentCode = id;
    $("#dtPreviousMarks tbody tr").remove();
    $("#dtStudentAllSubjectList").hide();
    $("#dtStudentAllSubject").hide();
    $("#heading").hide();
    $("#heading1").show();
    $("#dtPreviousMarks").show();

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: id
    }
    $.ajax({
        url: baseURL + "ExaminationForms/GetExaminationFormDetailsById",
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
        }, complete: function () {
        },
        success: function (response) {
            console.log(response);
            if (response.status == 1) {

                var path = response.responseValue.examinationFormDetails[0];

                $('#courseName').html(path.courseName);
                $('#enrollmentNo').html(path.enrollmentNo);
                $('#rollNumber').html(path.rollNumber);
                $('#name').html(path.name);
                $('#semester').html(path.semester);
                $('#txtExaminationName').val(path.nameOfExamination);
                $('#txtPassingYear').val(path.passingYear);
                $('#txtBoardUniversity').val(path.board);
                $('#txtRollNo').val(path.preRollNumber);
                $('#txtMarksObtained').val(path.marksObtained);
                $('#txtMaxMarks').val(path.maximumMarks);
                $('#updateBtn').html('<a href="javascript:void(0)" onclick="updateMarks(' + path.id + ')" style="float: right; margin-top: 4%;" class="btn btn-info btn-sm">Update</a>');

               
                $('#modalStudentInfo').modal('show');
            }
            else {
                if (response.responseValue != null) {
                    alert(response.responseValue);
                }
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}



var detain = function (status, id, type) {
    //alert(status.checked);
    //alert(type);
  
    if (status.checked == true) {
        detainStatus = 1
    }
    if (status.checked == false) {
        detainStatus = 0
    }
  
    var obj = {
       
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        
        isDetained: detainStatus,
        isDetainedType: type,
        id: id
    }   
             
        console.log(obj);
      
                $.ajax({
                    url: baseURL + "ExaminationForms/DetainStudent",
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
                            console.log("success");
                        }
                        else {
                            alert(response.responseValue);
                        }
                    }, complete: function () {
                    }, error: function (error) {
                        alert(error.responseJSON);
                    }, failure: function (data) {
                        console.log(data);
                    }
                });
}

var updateSubject = function (rowid,subjectid,subjectSubType) {
    //alert(status.checked);
    //alert(type);    

    var obj = {
        id: rowid,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        subjectId: subjectid,
        subjectSubType: subjectSubType
    }

    console.log(obj);
    //die();
    $.ajax({
        url: baseURL + "ExaminationForms/UpdateExaminationFormDetails",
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
                console.log("success");
            }
            else {
                alert(response.responseValue);
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
    

var updateMarks = function (id) {
   // alert(id);
    //alert(type);    

    var obj = {

        id: id,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        nameOfExamination: $('#txtExaminationName').val(),
        passingYear: $('#txtPassingYear').val(),
        board: $('#txtBoardUniversity').val(),
        rollNumber: $('#txtRollNo').val(),
        marksObtained: $('#txtMarksObtained').val(),
        maximumMarks: $('#txtMaxMarks').val()

    }

    console.log(obj);
    //die();
    $.ajax({
        url: baseURL + "ExaminationForms/UpdateFormDetails",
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
                $("#updated").fadeIn('slow').delay(1000).fadeOut('slow');
                console.log("success");
            }
            else {
                alert(response.responseValue);
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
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
                $('#ddlSemester').val(semId);
            }
        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}// JavaScript source code

var allow = function (id) {
    $.confirm({
        title: 'Are You Confirm ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id,
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId
                }
                $.ajax({
                    url: baseURL + "ExaminationForms/VerifyExaminationForm",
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
                            confirm: function abc() {
                                $.alert('Confirmed!');
                            }
                            searchStudents();
                        }
                        else {
                            alert(response.responseValue);
                        }
                    }, complete: function () {
                    }, error: function (error) {
                        alert(error.responseJSON);
                    }, failure: function (data) {
                        console.log(data);
                    }
                });
            }, cancel: function () {
            },
        }
    });
}

var printForm = function (id) {
   
    window.open("veriExamForm.html?id="+id);
   
}

var AllowAllStudent = function () {
    var arrAllowAllStudent = [];
    $("#dtStudentMarksReport tbody tr").each(function () {
        arrAllowAllStudent.push({
            rowId: $(this.cells[0]).text(),
          //  isAllowed: $(this.cells[1]).text()
        });

    });
    console.log(arrAllowAllStudent);
    if (arrAllowAllStudent.length === 0) {
        alert('Please allow all  !!');
        return;
    }
    var obj = {
        dtAllowAllStudent: arrAllowAllStudent
    }
    $.ajax({
        url: baseURL + "ExaminationForms/AllowAllStudent",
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
            console.log(response);
            if (response.status == 1) {
               
                alert('Saved Successfully !!');
                searchStudents();
            
            }
            else {
                alert(response.message);
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}


