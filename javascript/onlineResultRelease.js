
$(document).ready(function () {
    
    getSessionList();
    getCourseList();
    getBatchList();
    getExamTypeMasterList();
   
   // getStudentDetails();
});

var getValueOnChange = function (sno) {
    if ($("#ddlResultRelease" + sno + " option:selected").val() == "ResultAwaited") {
            $("#divTxtRemarks" + sno + "").show();
        }
        else {
            $("#divTxtRemarks" + sno + "").hide();
            $("txtRemark" + sno + "").val('');
        }
}



//get sessionlist from sessionMaster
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
//---START BATCH LIST----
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
            //$('#btnSearch').attr("disabled", false);
            //$('#dtStudentMarksUpdate').hide();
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
//---END BATCH LIST----


//get courselist from CourseMaster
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
                $('#ddlSemester').append($('<option value="select">Semester*</option>'));
                $.each(data.responseValue.semesterMaster, function () {
                    $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                });
            }, complete: function () {
                if (semId) {
                    $('#ddlSemester').val(semId);
                }
              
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
            $('#ddlExamType').append($('<option value="">--Select Exam Type--</option>'));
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

var getStudentDetails = function () {
    var obj = {
        batchId: $("#ddlBatch").val() || null,
        sessionId: $("#ddlSession").val() || null,
        courseId: $("#ddlCourse").val() || null,
        semesterId: $("#ddlSemester").val() || null,
        examType: $("#ddlExamType").val() || null,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
   // console.log(obj);
    $.ajax({
        url: baseURL+"onlineResultRelease/GetStudentDetails",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        complete: function () {
        },
        success: function (response) {
            if (response.status === 1) {
                $("#divSubmit").show();
                $("#dtStudentList  tbody tr").remove();
                var row = $("#dtStudentList thead tr").clone();
                var sno = 0;
                $.each(response.responseValue.studentDetails, function (i) {
                    sno++
                    $(".td_id", row).html(sno);
                    $(".td_Enroll", row).text(this.enrollmentNo);
                    $(".td_name", row).text(this.studentName);
                    $('.td_studentId', row).text(this.studentId);
                    $(".td_course", row).text(this.courseName);
                    $(".td_semester", row).text(this.semesterName);
                    $(".td_batch", row).text(this.batch);
                    $(".td_session", row).text(this.session);
                    $(".td_ExamType", row).text(this.examType);
                    $('.td_action', row).html('<div style="display:flex;"><div><select id="ddlResultRelease' + sno + '" class="col-md-12 inputFeild" onchange="getValueOnChange(' + sno + ');"  name="absent[]"><option value="ResultReleased">Result Released</option><option value="ResultAwaited">Result Awaited</option></select></div><div id="divTxtRemarks' + sno + '" style="display:none; padding-left: 15px;"> <input placeholder="Remark" type="text" class="col-md-12 inputFeild" id="txtRemark'+sno+'"   /></div></div>');
                    $("#dtStudentList tbody").append(row);
                    row = $("#dtStudentList thead tr:last").clone();
                });
                $('#checkAll').prop('checked', false);
            }
            else {
                $("#dtStudentList tbody tr").remove();
                alert("Record not found");
            }
        },
        error: function (error) {
            console.log(error.responseJSON);
        },
        failure: function () {
            console.log(data);
        }
    });
    
}
//Insert Marksheet Details
var insertMarksheetDetails = function () {
    var studentList = [];
    let sno = 0;
    $('#dtStudentList tbody tr').each(function () {
        sno += 1;
        var result = $(this).find('#ddlResultRelease' + sno + '').val();
        studentList.push({
            studentId: parseInt($(this).find('.td_studentId').text()),
            isReleased: $(this).find('#ddlResultRelease' + sno + '').val(),
            remark: $(this).find('#txtRemark' + sno + '').val()
        });

        
       
        //if ($(this).find('#chkPromoteStudent').is(":checked") == true)
            //studentIds = studentIds+','+ $(this).find('.td_studentId').text();
    });
    console.log(JSON.stringify(studentList));
   

    //if (studentIds.length === 0) {
    //    alert('Select students !! ');
    //    return;
    //}
    if ($("#ddlCourse option:selected").val() == "" || $("#ddlCourse option:selected").val() == null) {
        alert("Please Select Course!!");
        return;
    }
    if ($("#ddlSemester option:selected").val() == "" || $("#ddlSemester option:selected").val() ==  null) {
        alert("Please Select Semester!! ");
        return;
    }
    if ($("#ddlSession option:selected").val() == "" || $("#ddlSession option:selected").val() ==  null) {
        alert("Please Select Session!!");
        return;
    }
    if ($("#ddlBatch option:selected").val() == "" || $("#ddlBatch option:selected").val() ==  null) {
        alert("Please Select Batch!!");
        return;
    }
    if ($("#ddlExamType option:selected").val() == "" || $("#ddlExamType option:selected").val == null) {
        alert("Please Select Exam Type!!");
        return;
    }
    if ($("#txtdeclarationDate").val() == "" || $("#txtdeclarationDate").val() ==  null) {
        alert("Please Enter Declaration Date!!");
        return;
    }
    if ($("#txtexamStartDate").val() ==  "" || $("#txtexamStartDate").val() ==  null) {
        alert("Please Enter Exam Start Date!!");
        return;
    }
    if ($("#txtvalidDate").val() == "" || $("#txtvalidDate").val() == null) {
        alert("Please Enter Valid Date!! ");
        return;
    }
        var obj = {
            studentList: JSON.stringify(studentList),
            sessionId: $("#ddlSession").val(),
            courseId: $("#ddlCourse").val(),
            semesterId: $("#ddlSemester").val(),
            batchId: $("#ddlBatch").val(),
            examType: $("#ddlExamType").val(),
            resultDeclarationDate: $("#txtdeclarationDate").val(),
            examStartDate: $("#txtexamStartDate").val(),
            noticeNo: $("#txtnoticeno").val(),
            remark: $("#txtRemark").val(),
            validDate: $("#txtvalidDate").val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    console.log(obj);
    $.ajax({
        url: baseURL + "onlineResultRelease/InsertResultRelease",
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
                $("#dtStudentList tbody tr").remove();
                alert('Successfully Saved !!');
                clearControls();
            }
            else {
                alert('No Data Found!!');
                $("#dtStudentList tbody tr").remove();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var clearControls = function () {
    $("#ddlCourse").val("");
    $("#ddlSemester").val("");
    $("#ddlSession").val("");
    $("#ddlBatch").val("");
    $("#ddlExamType").val("");
    $("#txtdeclarationDate").val("");
    $("#txtexamStartDate").val("");
    $("#txtnoticeno").val("");
    $("#txtRemark").val("");
    $("#txtvalidDate").val("");
    $("#dtStudentList tbody tr").remove();
}