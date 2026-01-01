
$(document).ready(function () {

    getSessionList();
    getCourseList();
    getBatchList();
    getAllSubExamType();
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
            $('#ddlSession').append($('<option value="">Session*</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
            $('#btnSearch').attr("disabled", false);
            $('#dtStudentMarksUpdate').hide();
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
            // getSupplementryFee();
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
            $('#ddlSemester').append($('<option value="">Semester</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            if (semId) {
                //alert("dfgh");
                $('#ddlSemester').val(semId);

            }
        }, complete: function () {
            $('#studentMarksUpdate').hide();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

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
            id: this.id,
            session: arr[0]
        });
    });

    console.log(sessionArr);
    return sessionArr;
}

var getSubjectDetail = function () {
    
    var session = null;
    var course = null;
    var semester = null;
    var batch = null;
    var subjectType = null;
    if ($('#ddlCourse option:selected').val() != "") {
        course = $('#ddlCourse option:selected').val();
    }
    else {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlBatch option:selected').val() != "") {
       // session = $('#ddlBatch option:selected').val();
        batch = $('#ddlBatch option:selected').val();
    }
    else {
        alert("Please Provide Batch Detail!!");
        return false;
    }
    if ($('#ddlSession option:selected').val() != "") {
        session = $('#ddlSession option:selected').val();
    }
    else {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() != "") {
        semester = $('#ddlSemester option:selected').val();
    }
    else {
        alert("Please Provide Semester Detail!!");
        return false;
    }
    if ($('#ddlSubjectSubType option:selected').val() != "") {
        subjectType = $('#ddlSubjectSubType option:selected').val();
    }
    else {
        alert("Please Provide Subject Type !!");
        return false;
    }
    var $myForm = $('#frmSubjectCreditHour');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {

        if ($('#ddlCourse option:selected').val() == "53") {
            $('.td_creditHour').show();
            $('.td_Subcredit1').show();
            $('.td_Subcredit2').show();
        }
        else if ($('#ddlCourse option:selected').val() !== "53") {
            $('.td_creditHour').show();
            $('.td_Subcredit1').hide();
            $('.td_Subcredit2').hide();
        }
        var obj = {
            courseId: course,
            sessionId: session,
            batchId:batch,
            semesterId: semester,
            subjectType: subjectType
            
        }
        $.ajax({
            url: baseURL + "subjectCreditHour/GetSubjectList",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },

            success: function (response) {
                if (response.status == 1) {
                    $('#dtSubjectCreditHour').show();
                    $("#dtSubjectCreditHour tbody tr").remove();
                    var row = $("#dtSubjectCreditHour thead tr").clone();
                    //console.log(response);
                    var sno = 0;
                    $.each(response.responseValue.subjectList, function (i) {
                        sno++;
                        $('.td_id', row).text(this.id);
                        $('.td_sno', row).text(sno);
                        $('.td_subjectName', row).text(this.subjectName);
                        $('.td_subjectCode', row).text(this.subjectCode);

                        $('.td_SubjectIdText', row).html('<input type="hidden" class="col-md-12 inputFeild" name="subId[]" value="' + this.id + '"/>');
                        $('.td_SubCode', row).html('<input type="hidden" class="col-md-12 inputFeild" name="subCode[]" value="' + this.subjectCode + '"/>');
                        $('.td_Subcredit1', row).html('<input type="number" id="txtSubCredit1" class="col-md-12  inputFeild" onchange="calSubCredit()" name="subCreditPoint1[]" value=""/>');
                        $('.td_Subcredit2', row).html('<input type="number" id="txtSubCredit2" class="col-md-12  inputFeild" onchange="calSubCredit()" name="subCreditPoint2[]" value=""/>');
                        $('.td_creditHour', row).html('<input type="number" id="txtcreditHour" class="col-md-12  inputFeild" name="creditHour[]" value=""/>');
                        $('.td_IsCredit', row).html('<select  id="ddlIsCredit" class="col-md-12  inputFeild" name="IsCredit[]" ><option value="1" selected="selected">Yes</option><option value="2">No</option></select>');
                 //       subCode = $('.td_subjectCode', row).text(this.subjectCode);
                        $("#dtSubjectCreditHour tbody").append(row);
                        row = $("#dtSubjectCreditHour thead tr:last").clone();
                        $('#subjectCreditHour').show();
                    });
                }
                else {
                    $("#dtSubjectCreditHour tbody tr").remove();
                    $('#subjectCreditHour').hide();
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

var insertStudentGrade = function () {
  
    var subId = document.getElementsByName("subId[]");
    var subCode = document.getElementsByName("subCode[]");
    var creditHour = document.getElementsByName("creditHour[]");
    var IsCredit = document.getElementsByName("IsCredit[]");
    var subCreditPoint1 = document.getElementsByName("subCreditPoint1[]"); //AB
    var subCreditPoint2 = document.getElementsByName("subCreditPoint2[]");  //AB
    var jsonArr = [];

    for (var i = 0; i < subId.length; i++) {
        jsonArr.push({
            subjectId: subId[i].value,
            subjectCode: subCode[i].value,
            subCreditPoint1: subCreditPoint1[i].value, //AB
            subCreditPoint2: subCreditPoint2[i].value, //AB
            creditHour: creditHour[i].value,
            isCredit: IsCredit[i].value,

        });

        console.log(jsonArr);
        if (creditHour[i].value == '') {
            alert("Please Provide Credit Hour Details !!");
            return false;
        }
    }
    var creditHourDetails = JSON.stringify(jsonArr);
    
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
       // subjectId: $('#ddlSubjectss').val(),
        courseId: $('#ddlCourse').val(),
        sessionId: $('#ddlSession').val(),
        semesterId: $('#ddlSemester').val(),
        batchId: $('#ddlBatch').val(),
        subjectType: $('#ddlSubjectSubType').val(),
        dtcreditHour: creditHourDetails,
    }
    $.ajax({
        url: baseURL + "subjectCreditHour/InsertSubjectCreditHour",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                alert('Submitted Successfully !!');
                $('#subjectCreditHour').hide();
                $('#dtSubjectCreditHour tbody tr').remove();
                clearControls();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });

}

var calSubCredit = function () {
    
    var subId = document.getElementsByName("subId[]");
    var subCreditPoint1 = document.getElementsByName("subCreditPoint1[]"); 
    var subCreditPoint2 = document.getElementsByName("subCreditPoint2[]");
    var creditHour = document.getElementsByName("creditHour[]");
    for (let i = 0; i < subId.length; i++) {
        var sub1, sub2;
        if (isNaN(parseInt(subCreditPoint2[i].value))) {
            sub2 = 0;
        }
        else {
            sub2 = parseInt(subCreditPoint2[i].value);
        }
        if (isNaN(parseInt(subCreditPoint1[i].value))) {
            sub1 = 0;
        }
        else {
            sub1 = parseInt(subCreditPoint1[i].value);
        }

        creditHour[i].value = sub1 + sub2;

    }

}
