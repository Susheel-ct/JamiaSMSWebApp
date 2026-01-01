var courseId = 0;
$(document).ready(function () {
    $('#txtStudentCode').focus();
    getAutoCompleteList();
    getSessionList();
    getSemList();
 
});
var getAutoCompleteList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    var arrAvailableTags = [];
    $.ajax({
        url: baseURL + "StudentMaster/GetAllStudent",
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
                $.each(response.responseValue.studentMaster, function (i) {
                    arrAvailableTags[i] = this.studentDetails;
                });
            }
        }, complete: function () {
            $("#txtStudentCode").autocomplete({
                source: arrAvailableTags
            });
            if ($("#txtStudentCode").val() != "") {
            }

        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getStudentDetails = function () {
    $('#studentDetails').show();
    var obj = {
        studentCode: $('#txtStudentCode').val().split('-')[0],

    }
    $.ajax({
        url: baseURL + "supplementryExamFee/GetStudentDetails",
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
                var val = response.responseValue.studentDetail[0];
                $('#txtStudentName').val(val.name);
                $('#txtFather').val(val.fatherName);
                $('#txtEnrollmentNumber').val(val.enrollmentNo);
                $('#txtCourse').val(val.courseName);
                $('#ddlSemester').val(val.semesterId);
                $('#ddlSession').val();
                courseId = val.courseId;
                getSemList();

                
            }
            else {
                alert('No Record Found');
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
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
            $('#ddlSession').append($('<option value="" >Select</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
var getSemList = function (semId) {
    var semObj = {
        courseId: courseId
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
            $('#ddlSemester').append($('<option value="">Semester</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            if (semId) {
                //alert("dfgh");
                $('#ddlSemester').val(semId);

            }
        }, complete: function () {
          /*  $('#studentMarksUpdate').hide();*/
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getSuppleSubjectDetails = function () {
    $('#subjectDetails').show();
    var $myForm = $('#frmSupplementryExamFee');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    var studentCode = $('#txtStudentCode').val().split('-')[0];
   /* var courseId = $('#ddlCourse option:selected').val();*/
   /* var sessionId = $('#ddlSession option:selected').val();*/
    var semesterId = $('#ddlSemester option:selected').val();

    if ($('#studentCode').val() == '') {
        studentCode = null;
    }
    //if ($('#ddlCourse option:selected').val() == '') {
    //    courseId = null;
    //}
    //if ($('#ddlSession option:selected').val() == '') {
    //    sessionId = null;
    //}
    if ($('#ddlSemester option:selected').val() == '') {
        semesterId = null;
    }

    var obj = {
        studentCode: studentCode,
        //courseId: courseId,
        //sessionId: sessionId,
        semesterId: semesterId
    }
    $.ajax({
        url: baseURL + "supplementryExamFee/GetSuppleSubjectDetails",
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
                $("#dtSubjectList tbody tr").remove();
                var row = $("#dtSubjectList thead tr").clone();
                
                $.each(response.responseValue.subjectDetails, function (i) {
                   
                    $('.td_srNo', row).text(i + 1);
                    $('.td_subjectId', row).text(this.subjectId);
                    $('.td_subjectCode', row).text(this.subjectCode);
                    $('.td_name', row).text(this.name);
                    $('.td_checkBox', row).html('<input type="checkbox" id="Check" />');
                    $("#dtSubjectList tbody").append(row);
                    row = $("#dtSubjectList thead tr:last").clone();
                });
                $('#checkAll').prop('checked', false);
            }
            else {
                alert('No Data Found!!');
                $("#dtSubjectList tbody tr").remove();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var saveSuppleSubjectDetails = function () {
    var $myForm = $('#frmSupplementryExamFee');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {

        /*var studentArray = [];*/
        var subjectArray = [];
        $('#dtSubjectList tbody tr').each(function () {
            if ($(this).find('#Check').is(":checked") == true)
                subjectArray.push({
                    subjectId: $(this).find('.td_subjectId').text(),
                    name: $(this).find('.td_name').text()
                });
        });
        if (subjectArray.length === 0) {
            alert('Select subject !! ');
            return;
        }
        var subjectDetails = JSON.stringify(subjectArray);
        var obj = {
            studentCode: $('#txtStudentCode').val().split('-')[0],
          /*  studentCode: $('#txtStudentCode').val().split('-')[0],*/
            sessionId: $('#ddlSession option:selected').val(),
            courseId: courseId,
            semesterId : $('#ddlSemester option:selected').val(),
           /* yearId: $('#ddlYear').val(),*/
          /*  studentWiseFeeMaster: JSON.stringify(subjectArray),*/
            /* feeTypeId: $('#ddlFeeType').val(),*/
            dtSubjectDetails: subjectDetails,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }

        $.ajax({
            url: baseURL + "supplementryExamFee/InsertsuppleSubject",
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
                    alert('Saved Successfully !!');
                    clearControls();
                  
                    $("#dtSubjectList tbody tr").remove();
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

}


