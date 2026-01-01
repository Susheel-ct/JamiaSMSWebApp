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

    $('#formStudentList').show();
    if ($('#ddlSession').val() === '' || $('#ddlCourse').val() === '' || $('#ddlSemester').val() === '') {
        return;
        alert('Please fill all details..');
    }
    var obj = {
        sessionId: $('#ddlSession').val(),
        courseId: $('#ddlCourse').val(),
        semesterId: $('#ddlSemester').val(),
        //paymentMode: $('#payMode').val(),
        //paidDateFrom: $('#fromDate').val(),
        //paidDateTo: $('#toDate').val(),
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
          //  console.log(data);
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

                    $('.td_Action', row).html('<a style="margin-left:5px;display: inline-block;" href="javascript:;" onclick="GetFeeDetails(' + this.id + ')"><img src="../images/edit.png" title="Update Fee Details"></a>');
                    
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

var GetFeeDetails = function (id) {
    //studentCode = id;   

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

                $('#payMode').val(path.paymentMode);
                var dateSplit = path.paymentDate.split('/');
                $('#payDate').val(dateSplit[2] + '-' + dateSplit[1] +'-'+ dateSplit[0]);//"2020/29/06"
                $('#paidAmount').val(path.paidAmount);
                $('#transactNo').val(path.transactionNo);
                $('#bankName').val(path.bankName);
                $('#branchName').val(path.branchName);
                $('#updateBtn').html('<div onclick="updateFee(' + path.id + ')"  class="savebtn1"><i class="fa fa-check-circle-o"></i> Update</div>');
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


var updateFee = function (id) {
    // alert();
    var obj = {

        id: id,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        paymentMode: $('#payMode').val(),
        paymentDate: $('#payDate').val(),
        paidAmount: $('#paidAmount').val(),
        transactionNo: $('#transactNo').val(),
        bankName: $('#bankName').val(),
        branchName: $('#branchName').val()

    }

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
                alert("Update Sucessfully !!")
              /*  $("#updated").fadeIn('slow').delay(1000).fadeOut('slow');*/
                console.log("success");
                $('#modalStudentInfo').modal('hide');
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

