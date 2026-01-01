var CourseWiseFeeInstallmentId = 0;
$(document).ready(function () {
    getBatchList();
    getCourseList();
    getCurrencyList();
    getYearList();
    getFeeInstallmentfeeList();
});
/*..... Batch List......*/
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
            $('#ddlBatch').append($('<option value="" disabled selected>--Selct--</option>'));
            $.each(sessionMaster, function () {
                $('#ddlBatch').append($('<option value="' + this.id + '">' + this.session + '</option>'));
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
function splitString(list) {
    var sessionArr = [];
    $.each(list, function (i) {
        var arr = this.session.split('-');

        sessionArr.push({
            id: this.id,
            session: arr[0]
        });
    });
    /*   console.log(sessionArr);*/
    return sessionArr;
}
/*..... Course List ......*/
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
            $('#ddlCourse').append($('<option value="" disabled selected>--Select--</option>'));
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
/*..... Currency List.....*/
var getCurrencyList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "CurrencyMaster/GetAllCurrency",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlcurrency option').remove();
            $('#ddlcurrency').append($('<option value="" disabled selected>--Selct--</option>'));
            $.each(data.responseValue.currencyMaster, function () {
                $('#ddlcurrency').append($('<option  value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
/*..... Year List ......*/
var getYearList = function () {
    $.ajax({
        url: baseURL + "StudentMarksheet/GetYearList",
        method: "POST",
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlyear option').remove();
            $('#ddlyear').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.yearMaster, function () {
                $('#ddlyear').append($('<option value="' + this.id + '">' + this.yearName + '</option>'));
            });
        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
/*..... Semester List ......*/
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
            $('#ddlSemester').append($('<option value="" disabled selected>--Selct--</option>'));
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
/*..... Bind Total Course Fees ......*/
var getTotalCourseFee = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourse option:selected').val(),
        batchId: $('#ddlBatch option:selected').val(),
        semesterId: $('#ddlyear option:selected').val() || null
    }
    $.ajax({
        url: baseURL + "CourseWiseFeeInstallment/totalCourseFee",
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
                var val = response.responseValue.course[0].totalCourseFee;
                $('#txttotalCourseFees').val(val);
            }
            else {
                $('#txttotalCourseFees').val('');
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });

}
/*..... For Check All ......*/
var checkall = function () {
    $("#checkall").change(function (i) {
        var checked = $(this).is(':checked');
        if (checked) {
            $(".checkbox").each(function () {
                if ($(this).prop("checked", true)) {
                }
            });
        }
        else {
            $(".checkbox").each(function (i) {
                if ($(this).prop("checked", false)) {
                }
            });
        }

    });
}
/*..... Bind Table here (For Submit) ......*/
var getFeeInstallmentfeeList = function () {
    $.ajax({
        url: baseURL + "CourseWiseFeeInstallment/getFeeInstallmentfeeList",
        method: "POST",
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
                $("#dtFeeMasterList tbody tr").remove();
                var row = $("#dtFeeMasterList thead tr").clone();
                $.each(response.responseValue.courseWiseFeeInstallment, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_id', row).text(this.id);
                    $('.td_installmentName', row).text(this.installmentName);
                    $('.td_DueDate', row).html('<input type="date" class="dueDate" id="txtDueDate' + i + '" ></input>');
                    $('.td_InstallmentAmount', row).html('<input type="text" class="feeAmount" id="txtfee' + i + '" ></input>');
                    $('.td_selectAll', row).html('<input style="float:center;margin-left:32px;position: sticky;" type="checkbox" class="checkbox" name="radio"/>');
                    $("#dtFeeMasterList tbody").append(row);
                    row = $("#dtFeeMasterList thead tr:last").clone();
                });

                // Call the function to calculate the sum of checked fees
                calculateCheckedFees();
            }
        },
        complete: function () { },
        error: function (error) {
            alert(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        }
    });
};
/*..... Function to calculate the sum of checked fees ......*/
var calculateCheckedFees = function () {
    var totalCheckedFee = 0;
    $('#dtFeeMasterList tbody tr').each(function () {
        if ($(this).find('.checkbox').is(":checked")) {
            var feeValue = $(this).find('.feeAmount').val();
            totalCheckedFee += parseFloat(feeValue) || 0;
        }
    });
    $('#totalCheckedFee').text(totalCheckedFee);
    console.log("Total Checked Fee: " + totalCheckedFee);
};
/*..... Insert Course Wise Fee In Installment ......*/
var saveCourseWiseFee = function () {
    if ($('#ddlBatch option:selected').val() == "") {
        alert("Please Provide Batch Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlcurrency option:selected').val() == "") {
        alert("Please Provide Currency Detail!!");
        return false;
    }
    if ($('#txttotalCourseFees').val() == "") {
        alert("No Total Fees assigned for this course !!!!");
        return false;
    }
    if ($('#ddlInstallmentPlan option:selected').val() == 0) {
        var dtFeeList = [];
        var totalCourseFee = parseFloat($('#txttotalCourseFees').val());
        var dueDate = $('#txtdate').val();
        if (!dueDate) {
            alert('Please provide the due date.');
            return;
        }
        dtFeeList.push({
            installmentId: '0',
            installmentFee: totalCourseFee,
            dueDate: dueDate
        });

        var loginObj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            batchId: $('#ddlBatch option:selected').val(),
            courseId: $('#ddlCourse option:selected').val(),
            semesterId: $('#ddlyear option:selected').val(),
            currencyId: $('#ddlcurrency option:selected').val(),
            hasInstallmentPlan: $('#ddlInstallmentPlan option:selected').val(),
            isSemesterWise: $('#ddlyear_semesterWise option:selected').val(),
            feeJsonList: JSON.stringify(dtFeeList),
            totalCourseFee: totalCourseFee
        };
        $.ajax({
            url: baseURL + "CourseWiseFeeInstallment/InsertCourseWiseFeeInstallment",
            method: "POST",
            data: JSON.stringify(loginObj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                if (response.status == 1) {
                    $("#dtFeeMasterList tbody tr").remove();
                    alert('Successfully Saved !!');
                    window.location.reload();
                } else {
                    alert('No Data Found!!');
                    $("#dtFeeMasterList tbody tr").remove();
                }
            },
            error: function (error) {
                alert(error.responseJSON);
            }
        });
    }
    else {
        var dtFeeList = [];
        var totalFeeSum = 0;
        var totalCourseFee = parseFloat($('#txttotalCourseFees').val());
        var chk = $('#dtFeeMasterList').find('.checkbox').is(":checked");
        if (chk == false) {
            alert('Please select checkbox!!');
            $("#dtFeeMasterList tbody tr").show();
            return;
        }
        $('#dtFeeMasterList tbody tr').each(function (i) {
            if ($(this).find('.checkbox').is(":checked")) {
                var feeValue = $('#txtfee' + i).val();
                var feeAmount = parseFloat(feeValue) || 0;
                totalFeeSum += feeAmount;

                dtFeeList.push({
                    installmentId: $(this).find('.td_id').text(),
                    installmentFee: feeAmount,
                    dueDate: $('#txtDueDate' + i).val(),
                });
            }
        });

        if (totalFeeSum > totalCourseFee) {
            alert('Total installment fees cannot be greater than the total course fee.');
            return;
        }

        var loginObj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            batchId: $('#ddlBatch option:selected').val(),
            courseId: $('#ddlCourse option:selected').val(),
            semesterId: $('#ddlyear option:selected').val(),
            currencyId: $('#ddlcurrency option:selected').val(),
            hasInstallmentPlan: $('#ddlInstallmentPlan option:selected').val(),
            isSemesterWise: $('#ddlyear_semesterWise option:selected').val(),
            feeJsonList: JSON.stringify(dtFeeList),
            totalCourseFee: totalCourseFee
        };

        $.ajax({
            url: baseURL + "CourseWiseFeeInstallment/InsertCourseWiseFeeInstallment",
            method: "POST",
            data: JSON.stringify(loginObj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                if (response.status == 1) {
                    $("#dtFeeMasterList tbody tr").remove();
                    alert('Successfully Saved !!');
                    window.location.reload();
                } else {
                    alert('No Data Found!!');
                    $("#dtFeeMasterList tbody tr").remove();
                }
            },
            error: function (error) {
                alert(error.responseJSON);
            }
        });
    }
};





















var getCourseWiseFeeInstallment = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseWiseFeeInstallment/GetAllCourseWiseFeeInstallment",
        method: "POST",

        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },

        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                $("#dtCourseWiseFeeList tbody tr").remove();
                var row = $("#dtCourseWiseFeeList thead tr").clone();
                $.each(response.responseValue.courseWiseFeeInstallment, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_Course', row).text(this.courseName);
                    $('.td_yearName', row).text(this.name);
                    $('.td_session', row).text(this.session);
                    $('.td_batch', row).text(this.batch);
                    $('.td_installmentNo', row).text(this.installmentNo);
                    $('.td_installmentFee', row).text(this.installmentFee);
                    $('.td_dueDate', row).text(this.dueDate);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getCourseWiseFeeInstallmentById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteCourseWiseFeeInstallment(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtCourseWiseFeeList tbody").append(row);
                    row = $("#dtCourseWiseFeeList thead tr:last").clone();
                });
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
var getCourseWiseFeeInstallmentById = function (id) {
    CourseWiseFeeInstallmentId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "CourseWiseFeeInstallment/GetCourseWiseFeeInstallmentById",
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
                var val = response.responseValue.courseWiseFeeInstallment[0];

                $('#txtTotalFee').val(response.responseValue.course[0].feeAmount);
                $('#ddlCourse').val(val.courseId);
                $('#ddlYear').val(getSemList(val.yearId));
                $('#ddlSession').val(val.sessionId);
                $('#ddlBatch').val(val.batchId);
                $('#ddlInstallmentNo').val(val.installmentNo);
                $('#txtInstallmentFee').val(val.installmentFee);
                $('#txtDueDate').val(val.dueDate);
                $('#btnSave').html('Update');
                //getSemList();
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
var DeleteCourseWiseFeeInstallment = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "CourseWiseFeeInstallment/DeleteCourseWiseFeeInstallment",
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
                                getCourseWiseFeeInstallment();
                            }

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





