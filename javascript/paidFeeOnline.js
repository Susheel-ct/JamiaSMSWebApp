//var baseURL = "http://192.168.7.13:210/API/";
//var baseURL = "http://localhost:59136/API/";
var courseFeeId = 0;

$(document).ready(function () {

    getCourseList();
    getSessionList();
    getExamTypeList();
    
});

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

var getExamTypeList = function () {
    obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId

    }
    $.ajax({
        url: baseURL + "ExaminationForms/GetAllExamType",
        method: "POST",
        data: JSON.stringify(obj),
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlExamType option').remove();
            $('#ddlExamType').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.examType, function () {
                $('#ddlExamType').append($('<option value="' + this.id + '">' + this.examType + '</option>'));
            });
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};

var GetAllFeeMasterList = function () {
    $("#dtStudentList tbody tr").remove();
    $('#formStudentList').show();
        if ($('#ddlSession').val() === '' || $('#ddlCourse').val() === '' || $('#ddlSemester').val() === '') {
            return;
            alert('Please fill all details..');
        }
        var obj = {
            sessionId: $('#ddlSession').val(),
            courseId: $('#ddlCourse').val(),
            semesterId: $('#ddlSemester').val(),
            paymentMode: $('#payMode').val()|| null,
            fromDate: $('#fromDate').val()||null,
            toDate: $('#toDate').val()||null,
            examType: $('#ddlExamType').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        $.ajax({
            url: baseURL + "ExaminationForms/GetAllExaminationPaymentList",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (data, headers) {
                console.log(data);
                if (data.status === 1) {
                    // alert();
                    $("#dtStudentList tbody tr").remove();

                    var row = $("#dtStudentList thead tr").clone();
                    $.each(data.responseValue.studentList, function (i) {
                        $('.td_srno', row).text(i + 1);
                        $('.td_Enrollment', row).text(this.enrollmentNo);
                        $('.td_Student', row).text(this.name);
                        $('.td_roll', row).text(this.rollNumber);
                        $('.td_paymode', row).text(this.paymentMode);
                        $('.td_paid', row).text(this.paidAmount);
                        $('.td_paydate', row).text(this.paymentDate);
                        $('.td_transaction', row).text(this.transactionNo);
                        $('.td_branch', row).text(this.branchName);
                        $('.td_bank', row).text(this.bankName);
                        $('.td_FeeReceipt', row).html('<img src="' + this.feeReceipt + '" alt="NA" target="_blank" height="32" width="32">');

                        if (this.isVerifiedbyAccount == 0) {
                            $('.td_Action', row).html('<a class="approvbtnh"  href="javascript:"; onclick="approveStudent(' + this.id + ')">Approve</a>');
                        } if (this.isVerifiedbyAccount == 1) {
                            $('.td_Action', row).html('<a class="unapprovbtnh"  href="javascript:"; onclick="approveStudent(' + this.id + ')">UnApprove</a>');
                        }
                        $("#dtStudentList tbody").append(row);
                        row = $("#dtStudentList thead tr:last").clone();

                    });
                }
                else {

                }
            }, complete: function () {

            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
        //}
    };



var approveStudent = function (id) {
   // alert();
        var obj = {
            id: id,
            
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }

        $.ajax({
            url: baseURL + "ExaminationForms/ApprovePaymentDetails",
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
                    GetAllFeeMasterList();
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

