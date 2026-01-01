//var baseURL = "http://192.168.7.13:210/API/";
//var baseURL = "http://localhost:59136/API/";
var courseFeeId = 0;
$(document).ready(function () {
 
    getCourseList();
    getSessionList();
    //$("#blockHide").hide();
    //getYearList();
    $('#selectAll').click(function (e) {
        var table = $(e.target).closest('table');
        $('td input:checkbox', table).prop('checked', this.checked);
    });
});
var getCourseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
        data:obj,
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
var getSemList = function (semId) {

    var semObj = {
        courseId: $('#ddlCourse option:selected').val()
    }
    //alert($('#ddlCourse option:selected').val());
    $.ajax({
        url: baseURL + "SemesterMaster/GetSemesterById",
        method: "POST",
        data: JSON.stringify(semObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {

            $('#ddlYear option').remove();
            $.each(data.responseValue.semesterMaster, function () {

                $('#ddlYear').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                if (this.checkSemester == "Year") {
                    //alert('HELLO');
                    //$('#ddlYear').append($('<option value="">Year*</option>'));
                    document.getElementById('chckYear').innerHTML = "Year";
                }
                else {
                    //$('#ddlYear').append($('<option value="">Semester*</option>'));
                    document.getElementById('chckYear').innerHTML = "Semester";
                }
            });


            if (semId) {
                //alert("dfgh");
                $('#ddlYear').val(semId);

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


var GetAllFeeMasterList = function () {
    //var $myForm = $('#StudentWiseFeeMaster');
    //if (!$myForm[0].checkValidity()) {
    //    $('<input type="submit">').hide().appendTo($myForm).click().remove();
    //    return;
    //}
    //else {
    if ($('#ddlSession').val() === '' || $('#ddlCourse').val() === '' || $('#ddlYear').val() === '') {
        return;
    }
    var obj = {
        sessionId: $('#ddlSession').val(),
        courseId: $('#ddlCourse').val(),
        semesterId: $('#ddlYear').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    console.log(obj)
    $.ajax({
        url: baseURL + "StudentWiseFeeMaster/GetAllCourseWiseFeeType",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            if (data.status === 1) {
                $('#ddlFeeType option').remove();
                $('#ddlFeeType').append($('<option value="">--Please Select--</option>'));
                $.each(data.responseValue.courseWiseFeeMaster, function () {
                    $('#ddlFeeType').append($('<option value="' + this.feeTypeId + '">' + this.feeType + '</option>'));
                });
            }
            else {
                $('#divFeetype').addClass('hidden');
                $('#ddlFeeType option').remove();
            }
            ////////////
        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
    //}
};

var showMonth = function () {

    if ($('#ddlFeeType').val() == '1012') {
        $("#blockHide").show();
    }
}

var dbGetAllStudentList = function () {
    var $myForm = $('#StudentWiseFeeMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        $("#dtStudentList tbody tr").remove();
        var obj = {
            sessionId: $('#ddlSession').val(),
            courseId: $('#ddlCourse').val(),
            /* yearId: $('#ddlYear').val(),*/
             semesterId: $('#ddlYear').val(),
            feeTypeId: $('#ddlFeeType').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        $.ajax({
            url: baseURL + "StudentWiseFeeMaster/dbGetAllStudentList",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (data, headers) {
                if (data.status === 1) {
                    $('#divFeetype').removeClass('hidden');
                    var row = $("#dtStudentList thead tr").clone();
                    $.each(data.responseValue.studentList, function (i) {
                        $('.td_srno', row).text(i + 1);
                        $('.td_studentId', row).text(this.studentId);
                        $('.td_Student', row).text(this.name);
                        $('.td_StudentCode', row).text(this.studentCode);
                        $('.td_Enrollment', row).text(this.enrollmentNo);
                        $('.td_Action', row).html('<input type="checkbox" id="Check" name="' + this.studentId + '">');
                        $("#dtStudentList tbody").append(row);
                        row = $("#dtStudentList thead tr:last").clone();
                    });
                }
                else {
                    $('#divFeetype').addClass('hidden');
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
};

var saveStudentWiseFeeMaster = function () {
    var $myForm = $('#formStudentList');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {

        var studentArray = [];
        $('#dtStudentList tbody tr').each(function () {
            if ($(this).find('#Check').is(":checked") == true)
                studentArray.push({
                    studentId: $(this).find('.td_studentId').text()
                });
        });
        if (studentArray.length === 0) {
            alert('Select students !! ');
            return;
        }
        var obj = {
            sessionId: $('#ddlSession').val(),
            courseId: $('#ddlCourse').val(),
            yearId: $('#ddlYear').val(),
            studentWiseFeeMaster: JSON.stringify(studentArray),
            feeTypeId: $('#ddlFeeType').val(),
            hostelMonth: $('#ddlhostelMonth').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }

        $.ajax({
            url: baseURL + "StudentWiseFeeMaster/InsertStudentWiseFeeMaster",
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
                    $('#divFeetype').addClass('hidden');
                    $('#ddlFeeType option').remove();
                    $("#dtStudentList tbody tr").remove();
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

//var getSemList = function (semId) {
//    var semObj = {
//        courseId: $('#ddlCourse option:selected').val()
//    }
//    $.ajax({
//        url: baseURL + "SemesterMaster/GetSemesterById",
//        method: "POST",
//        data: JSON.stringify(semObj),
//        contentType: "application/json; charset=utf-8",
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//        },
//        success: function (data,headers) {
//            $('#ddlSemester option').remove();
//            $('#ddlSemester').append($('<option value="">--Please Select--</option>'));
//            $.each(data.responseValue.semesterMaster, function () {
//                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
//            });
//			if (semId) {
//                //alert("dfgh");
//                    $('#ddlSemester').val(semId);
               
//            }
//        }, complete: function () {
            
//        }, error: function (error) {
//            alert(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });
//}

