var CourseWiseFeeInstallmentId = 0;
$(document).ready(function () {
    getBatchList();
    getSessionList(0);
    getCourseList();
    getCurrencyList();
    getInstallmentNo(0);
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
/*..... Session List ......*/
var getSessionList = function (i) {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSession  option').remove();
            $('#ddlSession').append($('<option value="" disabled selected>--Select--</option>'));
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
/*..... Bind Total Course Fees ......*/
var getTotalCourseFee = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourse option:selected').val() || null,
        batchId: $('#ddlBatch option:selected').val() || null,
        currencyId: $('#ddlcurrency option:selected').val() ||null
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
/*..... Installment No List.....*/
var getInstallmentNo = function (i) {
    if (i == null && i == "") {
        i = 0;
    }
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "CourseWiseFeeInstallment/getFeeInstallmentfeeList",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {

            $('#ddlInstallmentNo' + i + ' option').remove();
            $('#ddlInstallmentNo' + i).append($('<option value="" disabled selected>--Selct--</option>'));
            $.each(data.responseValue.courseWiseFeeInstallment, function () {

                $('#ddlInstallmentNo' + i).append($('<option  value="' + this.id + '">' + this.installmentName + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
/*..... Add new row.....*/
let count = 0;
$("#addRow").click(function () {
    // Create new row HTML
    ++count;
    var newRow = `
        <div class="fieldsec elogBook row-item" style="margin-top:1rem">
          <div class="col-md-2 installmentNo">
             <strong>Installment No<span style="color:red">*</span></strong>
             <select id="ddlInstallmentNo`+ count + `" class="col-md-12 inputFeild" required><option value="">--Selct--</option>
             </select>
         </div>
         <div class="col-md-2">
            <strong>Installment Amount</strong>
            <input type="number" min="0" class="col-md-12 inputFeild" id="installmentAmt`+ count + `" required="required" />
         </div>
         <div class="col-md-2" id="dateDue`+ count + `" >
            <strong>Due Date<span style="color:red">*</span></strong>
            <input type="date" class="col-md-12 inputFeild" id="txtDuedate`+ count + `" required />
         </div>
         <div class="col-md-2">
            <button type="button" class="btn btn-danger removeRow" style="margin-top: 20px;">Remove</button>
         </div>
       </div>
     `;
    $("#inputFormRow").append(newRow);

   /* getSessionList(count);*/
    getInstallmentNo(count);
});
/*..... Remove row on button click .....*/
$(document).on('click', '.removeRow', function () {
    $(this).closest('.row-item').remove();
});
/*..... Installment No List.....*/
var showDropdown = function (id) {
    if ($('#ddlInstallmentPlan option:selected').val() == 1) {
        $('.installmentNo').show();
        $('#ddlInstallmentNo' + id).show();
    }
    else {
        $('.installmentNo').hide();
    }
}
/*..... Save CourseWise Fee .....*/
var saveCourseWiseFee = function (i) {
    if ($('#ddlBatch option:selected').val() == "") {
        alert("Please Provide Batch Detail!!");
        return false;
    }
    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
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
        alert("Please Provide Total Course Fees !!!!");
        return false;
    }
    var dtFeeList = [];
    var dueDateMissing = false; 
    var installmentPlanMissing = false;
    var installmentAmtMissing = false;
    var sessionMissing = false;
    $('.elogBook').each(function (count) {
        var customData = $(this);
       /* var ddlSession = customData.find('#ddlSession' + count).val();*/
       /* var ddlInstallmentPlan = customData.find('#ddlInstallmentPlan' + count).val();*/
        var ddlInstallmentNo = customData.find('#ddlInstallmentNo' + count).val();
        var installmentAmt = customData.find('#installmentAmt' + count).val();
        var txtDuedate = customData.find('#txtDuedate' + count).val();
        //if (!ddlSession || ddlSession.trim() === "") {
        //    sessionMissing = true;
        //    return false;
        //}
        //if (!ddlInstallmentPlan || ddlInstallmentPlan.trim() === "") {
        //    installmentPlanMissing = true;
        //    return false; 
        //}
        if (!installmentAmt || installmentAmt.trim() === "") {
            installmentAmtMissing = true;
            return false;
        }
        if (!txtDuedate || txtDuedate.trim() === "") {
            dueDateMissing = true;
            return false;
        }
        dtFeeList.push({
            installmentId: ddlInstallmentNo,
            installmentFee: installmentAmt,
            dueDate: txtDuedate,
            //hasInstallmentPlan: ddlInstallmentPlan,
            //sessionId: ddlSession,
        });
    });
    if (sessionMissing) {
        alert("Please provide session details for all!!");
        return false;
    }
    //if (installmentPlanMissing) {
    //    alert("Please provide the Has installment details for all!!");
    //    return false;
    //}
    if (installmentAmtMissing) {
        alert("Please provide the Installment Amount for all!!");
        return false;
    }
    if (dueDateMissing) {
        alert("Please provide the due date for all!!");
        return false;
    }
    var loginObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        batchId: $('#ddlBatch option:selected').val(),
        courseId: $('#ddlCourse option:selected').val(),
        sessionId: $('#ddlSession option:selected').val(),
        hasInstallmentPlan: $('#ddlInstallmentPlan option:selected').val(),
        currencyId: $('#ddlcurrency option:selected').val(),
        totalCourseFee: $('#txttotalCourseFees').val(),
        feeJsonList: JSON.stringify(dtFeeList),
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
                alert('Successfully Saved !!');
                window.location.reload();
            } else {
                alert('No Data Found!!');
            }
        },
        error: function (error) {
            alert(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        }
    });
};

var saveCourseWiseFeeOld = function (i) {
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
        alert("Please Provide Total Course Fees !!!!");
        return false;
    }
    var dtFeeList = [];
    $('.elogBook').each(function (count) {
        var customData = $(this);
        var ddlSession = customData.find('#ddlSession' + count).val();
        var ddlInstallmentPlan = customData.find('#ddlInstallmentPlan' + count).val();
        var ddlInstallmentNo = customData.find('#ddlInstallmentNo' + count).val();
        var installmentAmt = customData.find('#installmentAmt' + count).val();
        var txtDuedate = customData.find('#txtDuedate' + count).val();
        
        dtFeeList.push({
            installmentId: ddlInstallmentNo,
            installmentFee: installmentAmt,
            dueDate: txtDuedate,
            hasInstallmentPlan: ddlInstallmentPlan,
            sessionId: ddlSession,
        })
    })
    var loginObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        batchId: $('#ddlBatch option:selected').val(),
        courseId: $('#ddlCourse option:selected').val(),
        currencyId: $('#ddlcurrency option:selected').val(),
        totalCourseFee: $('#txttotalCourseFees').val(),
        feeJsonList: JSON.stringify(dtFeeList),
    }
    console.log(JSON.stringify(dtFeeList))
    console.log(loginObj)
/*    return*/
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
                alert('Successfully Saved !!');
                window.location.reload();
            }
            else {
                alert('No Data Found!!');
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

$("#addRowold123").click(function () {
    // Create new row HTML
    ++count;
    var newRow = `
  <div class="fieldsec elogBook row-item" style="margin-top:1rem">
    <div class="col-md-2">
        <strong>Session<span style="color:red">*</span> </strong>
        <select id="ddlSession`+ count + `" style="height:32px;font-size:13px" class="col-md-12 form-control" required="required"><option value="">Session*</option></select>
    </div>
    <div class="col-md-2">
        <strong>Has Installment Plan<span style="color:red">*</span></strong>
        <select id="ddlInstallmentPlan`+ count + `" onchange="showDropdown(` + count + `)" class="col-md-12 inputFeild" required>
            <option value="" disabled selected>--Selct--</option>
            <option value="1">Yes</option>
            <option value="0">No</option>
        </select>
    </div>
    <div class="col-md-2" style="display:none;" id="installmentNo`+ count + `">
        <strong>Installment No<span style="color:red">*</span></strong>
        <select id="ddlInstallmentNo`+ count + `" class="col-md-12 inputFeild" required><option value="">--Selct--</option></select>
    </div>
    <div class="col-md-2">
        <strong>Installment Amount</strong>
        <input type="text" class="col-md-12 inputFeild" id="installmentAmt`+ count + `" required="required" />
    </div>
    <div class="col-md-2" id="dateDue`+ count + `" >
        <strong>Due Date<span style="color:red">*</span></strong>
        <input type="date" class="col-md-12 inputFeild" id="txtDuedate`+ count + `" required />
    </div>
    <div class="col-md-2">
        <button type="button" class="btn btn-danger removeRow" style="margin-top: 20px;">Remove</button>
    </div>
  </div>
                `;
    // Append the new row to inputFormRow

    /* <button  class="pure-button remove-btn  removeRow" style="margin-top: 20px;color: #fff;background-color: #d9534f;border: 2px solid #d43f3a;border-radius: 20px;"><i class="fa fa-times" ></i></button> */

    $("#inputFormRow").append(newRow);

    getSessionList(count);
    getInstallmentNo(count);
});
var getInstallmentNoold = function (i) {
    if (i == null && i == "") {
        i = 0;
    }
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "CourseWiseFeeInstallment/getFeeInstallmentfeeList",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {

            $('#ddlInstallmentNo' + i + ' option').remove();
            $('#ddlInstallmentNo' + i).append($('<option value="" disabled selected>--Selct--</option>'));
            $.each(data.responseValue.courseWiseFeeInstallment, function () {

                $('#ddlInstallmentNo' + i).append($('<option  value="' + this.id + '">' + this.installmentName + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};


























