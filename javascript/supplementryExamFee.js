var courseId = 0;
var noOfSubject = 0;
$(document).ready(function () {
    $('#txtStudentCode').focus();
    getAutoCompleteList();
    getTodayDate();
   // getCourseList();
    getSessionList();
    getSemList();
    totalPaidAmount();
   /* getSuppleSubject();*/
  //  document.getElementById("divdetails").style.display = "none";
    $('#divPaymentMode').hide();
    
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

                document.getElementById("feeDetail").style.display = "block";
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

var submitFee = function () {
    var securl = '';
    var $myForm = $('#frmSupplementryExamFee');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
       

            securl = "supplementryExamFee/InsertsupplementryExamFee"
            var obj = {
                studentCode: $('#txtStudentCode').val().split('-')[0],
             
                courseId: courseId,
                semesterName: $('#ddlSemester').val(),
                sessionYear: $('#ddlSession').val(),
                paymentMode: $('#ddlPaymentMode').val(),
                refrenceNo: $('#txtChequeNo').val(),
                totalFee: $('#txtTotalFeeAmount').val(),
                receiveFee: $('#txtTotalPaidAmount').val(),
                noOfSubject: noOfSubject,
                userId: JSON.parse(localStorage.getItem('userDetails')).userId
            }
           
    }


        $.ajax({
            url: baseURL + securl,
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
                    window.open('SupplementryFeeReceipt.html', '_blank','');
                   // window.location.href = 'SupplementryFeeReceipt.html';
                    $('#txtStudentCode').focus();
                    document.getElementById("divdetails").style.display = "none";
                 
                    clearControls();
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


var getSuppleSubject = function () {
    $('#subjectDetails').show();
    var obj = {
        studentCode: $('#txtStudentCode').val().split('-')[0],
        courseId: courseId,
        sessionId: $('#ddlSession option:selected').val(),
        semesterId: $('#ddlSemester option:selected').val()
    }
    $.ajax({
        url: baseURL + "supplementryExamFee/GetTotalSubject",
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
                   
                    $("#dtSubjectList tbody").append(row);
                    row = $("#dtSubjectList thead tr:last").clone();
                });

                var val = response.responseValue.subjectDetails[0];
                $('#txtTotalFeeAmount').val(val.totalFee);
                noOfSubject = val.noOfSubject;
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

var getCourseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "CourseMaster/getAllCourse",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="" disabled selected>Select</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option  value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};


var showHideDiv = function () {
    if ($("#ddlPaymentMode").val() === 'Cash') {
        $('#divPaymentMode').hide();
    }
    else if ($("#ddlPaymentMode").val() === 'Cheque') {
        $('#divPaymentMode').show();
        $('#chequeNo').html("Cheque No");
        $('#chequeName').html("Cheque Name");
        $('#chequeDate').html("Cheque Date");
    }
    else if ($("#ddlPaymentMode").val() === 'DD') {
        $('#divPaymentMode').show();
        $('#chequeNo').html("DD Reference No.");
        $('#chequeName').html("Account No.");
        $('#chequeDate').html("DD Date");
    }
    else if ($("#ddlPaymentMode").val() === 'NEFT') {
        $('#divPaymentMode').show();
        $('#chequeNo').html("NEFT Reference No.");
        $('#chequeName').html("Account No.");
        $('#chequeDate').html("NEFT Date");
    }
    else if ($("#ddlPaymentMode").val() === 'RTGS') {
        $('#divPaymentMode').show();
        $('#chequeNo').html("RTGS Reference No.");
        $('#chequeName').html("Account No.");
        $('#chequeDate').html("RTGS Date");
    }
}

var getTodayDate = function () {

    Date.prototype.toDateInputValue = (function () {
        var local = new Date(this);
        local.setMinutes(this.getMinutes() - this.getTimezoneOffset());
        return local.toJSON().slice(0, 10);
    });
    document.getElementById('submissionDate').value = new Date().toDateInputValue();

}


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
        success: function (data,headers) {
            $('#ddlSemester option').remove();
            $('#ddlSemester').append($('<option value="" >Select</option>'));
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
            $('#ddlSession').append($('<option value="" disabled selected>Select</option>'));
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

var totalPaidAmount = function () {
    $('#txtTotalFeeAmount').on('keyup', function () {
        $("#txtTotalPaidAmount").val($(this).val());
    });
}







