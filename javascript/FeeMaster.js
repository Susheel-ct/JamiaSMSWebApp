var feeId = 0;
$(document).ready(function () {
    getBatchList();
    getCourseList();
    getCurrencyList();
    getYearList();
    feeList();
    getfeeListDetail();
    $('#tableDiv').hide();
   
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
            $('#ddlSession option').remove();
            $('#ddlSession').append($('<option value="" disabled selected>--Selct--</option>'));
            console.log("session:", data.responseValue.sessionMaster)
            $.each(data.responseValue.sessionMaster, function (inxex,item) {
                $('#ddlSession').append($('<option value="' + item.id + '">' + item.session + '</option>'));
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
/*..... Bind Table here (For Submit) ......*/
var feeList = function () {
    $.ajax({
        url: baseURL + "FeeTypeMaster/GetAllFeeType",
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
                $('#tableDiv').show();
                $("#dtFeeMasterList tbody tr").remove();
                var row = $("#dtFeeMasterList thead tr").clone();
                $.each(response.responseValue.feeTypeMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_feeType', row).text(this.feeType);
                    $('.td_feeTypeId', row).text(this.id);
               /*     $('.td_fee', row).text(this.fee);*/
                    $('.td_fee', row).html('<input type="text" class="feeAmount" id="txtfee' + i + '" ></input>');
                    $('.td_selectAll', row).html('<input style="margin-left:15px;position: sticky;" type="checkbox" class="checkbox" name="radio"/>');
                    $('.td_isRefundable', row).html('<input style="margin-left:43px;position: sticky;" type="checkbox" class="checkboxRefundable" name="radioRefundable"/>');
                    $('.td_isAnnually', row).html('<input style="margin-left:43px;position: sticky;" type="checkbox" class="checkboxAnnually" name="radioAnnually"/>');
                    $("#dtFeeMasterList tbody").append(row);
                    row = $("#dtFeeMasterList thead tr:last").clone();
                });
            }
            else {
                $('#tableDiv').hide();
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
/*.....For Insert Fee Master ......*/
var saveFee = function () {
    if ($('#ddlBatch option:selected').val() == "") {
        alert("Please Provide Batch Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlcurrency option:selected').val() == "") {
        alert("Please Provide Currency Detail!!");
        return false;
    }
    //if ($('#ddlyear_semesterWise option:selected').val() == 1) {
    //    if ($('#ddlyear option:selected').val() == "") {
    //        alert("Please Provide Semester Detail!!");
    //        return false;
    //    }
    //}
    
    var dtFeeList = [];
    let sno = 0;
    var chk = $('#dtFeeMasterList').find('.checkbox').is(":checked");
    if (chk == false) {
        alert(' Please select checkbox!!')
        $("#dtFeeMasterList tbody tr").show();
        return;
    }
    $('#dtFeeMasterList tbody tr').each(function (i) {
        sno++
        if ($(this).find('.checkbox').is(":checked") == true) {
            dtFeeList.push({
                feeTypeId: $(this).find('.td_feeTypeId').text(),
                fee: $('#txtfee' + i + '').val(),
                isRefundable: $(this).find('.checkboxRefundable').is(":checked") ? 1 : 0 ,
                isAnnually: $(this).find('.checkboxAnnually').is(":checked") ? 1 : 0
            });
        }
    })
    //console.log(JSON.stringify(dtFeeList))
    //return;
    var loginObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        batchId: $('#ddlBatch option:selected').val(),
        courseId: $('#ddlCourse option:selected').val(),
        sessionId: $('#ddlSession option:selected').val(),
        semesterId: $('#ddlyear option:selected').val(),
        currencyId: $('#ddlcurrency option:selected').val(),
        isSemesterWise: 0,
        feeJsonList: JSON.stringify(dtFeeList),
    }
    console.log(loginObj)
    //return;
    $.ajax({
        url: baseURL + "FeeMaster/InsertFeeMaster",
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
            }
            else {
                alert('No Data Found!!');
                $("#dtFeeMasterList tbody tr").remove();
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
/*..... Bind Table here (For Get)......*/
var getfeeListDetail = function () {
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        // courseId: $('#ddlCourse Option:selected ').val(),
        // batchhId: $('#ddlBatch Option:selected').val(),
        // currencyId: $('#ddlcurrency option:selected').val(),
    }
    $.ajax({
        url: baseURL + "FeeMaster/GetAllFee",
        method: "POST",
        data: searchObj,
        /*contentType: "application/json; charset=utf-8",*/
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
                $("#dtFeeMasterListDetails tbody tr").remove();
                var row = $("#dtFeeMasterListDetails thead tr").clone();
                $.each(response.responseValue.feeMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_id', row).text(this.id);
                    $('.td_feeAmount', row).text(this.feeAmount);
                    $('.td_batch', row).text(this.batch);
                    $('.td_sessionName', row).text(this.sessionName);
                    $('.td_courseName', row).text(this.courseName);
                    $('.td_semesterName', row).text(this.semesterName);
                    $('.td_currencyName', row).text(this.currencyName);
                    $('.td_isSemesterWise', row).text(this.isSemesterWise);
                    $('.td_feeType', row).text(this.feeType);
                    $('.td_feeAmount', row).html('<input type="text" class="feeAmountDetails" id="txtfeeAmount' + i + '" value="' + this.feeAmount + '"></input>');
                    $('.td_action', row).html('<a href="javascript:;" onclick="GetFeeById(' + this.id + ')" ><img src="../images/opened-eye.png"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeletefeeMaster(' + this.id + ')" ><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtFeeMasterListDetails tbody").append(row);
                    row = $("#dtFeeMasterListDetails thead tr:last").clone();
                });
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
/*..... For Delete......*/
var DeletefeeMaster = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = {
                            id: id,
                            userId: JSON.parse(localStorage.getItem('userDetails')).userId
                        };
                        $.ajax({
                            url: baseURL + "FeeMaster/DeleteFeeMaster",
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
                                    showSnackbar();
                                    resolve(response); // Resolve the promise with the response
                                    getfeeListDetail();

                                } else {
                                    reject(response.responseValue); // Reject with the error message
                                }
                            },
                            error: function (error) {
                                reject('Error deleting item.'); // Reject with a generic error message
                                console.error(error);
                            }
                        });
                    }
                },
                No: {
                    text: 'No',
                    action: function () {
                        reject('User cancelled'); // Reject with a cancellation message
                    }
                }
            }
        });
    });
};
/*..... For Delete......*/
var DeletefeeAmount = function (id) {
    var obj = {
        id: id,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "FeeMaster/DeleteFeeMasterDetails",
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
            } else {
                reject(response.responseValue); // Reject with the error message
            }
        },
        error: function (error) {
            reject('Error deleting item.'); // Reject with a generic error message
            console.error(error);
        }
    });
};
/*..... Get By id ......*/
var feeMasterId;
var GetFeeById = function (id) {
    feeMasterId = id;
    console.log(id)
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "FeeMaster/GetFeeById",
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
        },complete: function () {
        },
        success: function (response) {
            if (response.status == 1) {
                $('#feeReceipt').modal('show');
                $("#dtFeeAmountMasterListDetails tbody tr").remove();
                var row = $("#dtFeeAmountMasterListDetails thead tr").clone();
                $.each(response.responseValue.feeMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_id', row).text(this.id);
                    $('.td_feeType', row).text(this.feeType);
                    $('.td_feeTypeId', row).text(this.feeTypeId);
                    $('.td_feeId', row).text(this.feeId);
                    $('.td_feeAmount', row).html('<input type="text" class="feeAmountDetails" id="txtfeeAmount' + i + '" value="' + this.feeAmount + '"></input>');
                    $('.td_action', row).html('<a href="javascript:;" onclick="DeletefeeAmount(' + this.id + ')" ><img src="../images/dustbin.png" title="Delete"></a>');
                    if (this.isNotFilled == 1) {
                        $('.td_Allselect', row).html('<input style="float:center;margin-left:32px;position: sticky;" type="checkbox" class="checkbox" name="radio"/>');
                    }
                    else {
                        $('.td_Allselect', row).html('<input style="float:center;margin-left:32px;position: sticky;" onclick="DeletefeeAmount(' + this.id+')" type="checkbox" class="checkbox" name="radio" checked/>');
                    }
                    // For Refundable
                    if (this.isRefundable == 1) {
                        $('.td_isRefundable', row).html('<input style="float:center;margin-left:32px;position: sticky;" type="checkbox" class="checkboxRefundable" name="radioRefundable" checked/>');
                    }
                    else {
                        $('.td_isRefundable', row).html('<input style="float:center;margin-left:32px;position: sticky;" type="checkbox" class="checkboxRefundable" name="radioRefundable" />');
                    }
                    // For Annually
                    if (this.isAnnually == 1) {
                        $('.td_isAnnually', row).html('<input style="float:center;margin-left:32px;position: sticky;" type="checkbox" class="checkboxAnnually" name="radioAnnually" checked/>');
                    }
                    else {
                        $('.td_isAnnually', row).html('<input style="float:center;margin-left:32px;position: sticky;" type="checkbox" class="checkboxAnnually" name="radioAnnually" />');
                    }
                    $("#dtFeeAmountMasterListDetails tbody").append(row);
                    row = $("#dtFeeAmountMasterListDetails thead tr:last").clone();
                });
              
                $('#btnSave').html('Update');
            }
            //else {
            //    alert(response.responseValue);
            //}
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
/*..... For Update Fee Master ......*/
var UpdateFee = function () {
    var dtFeeListDetails = [];
    let sno = 0;
    var chk = $('#dtFeeAmountMasterListDetails').find('.checkbox').is(":checked");
    if (chk == false) {
        alert(' Please select checkbox!!')
        $("#dtFeeAmountMasterListDetails tbody tr").show();
        return;
    }
    $('#dtFeeAmountMasterListDetails tbody tr').each(function (i) {
        sno++
        if ($(this).find('.checkbox').is(":checked") == true) {
            dtFeeListDetails.push({
                id: parseInt($(this).find('.td_id').text()),
                feeId: feeMasterId,
                feeTypeId: parseInt($(this).find('.td_feeTypeId').text()),
                fee: $('#txtfeeAmount' + i + '').val(),
                isRefundable: $(this).find('.checkboxRefundable').is(":checked") ? 1 : 0,
                isAnnually: $(this).find('.checkboxAnnually').is(":checked") ? 1 : 0
            });
        }
    })
    var loginObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        feeJsonList: JSON.stringify(dtFeeListDetails),
    }
    //console.log(JSON.stringify(dtFeeListDetails))
    //console.log(loginObj)
    //return;
    $.ajax({
        url: baseURL + "FeeMaster/UpdateFeeMaster",
        method: "POST",
        data: JSON.stringify(loginObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $("#dtFeeMasterListDetails tbody tr").remove();
                alert('Successfully Saved !!');
                window.location.reload();
            }
            else {
                alert('No Data Found!!');
                $("#dtFeeMasterListDetails tbody tr").remove();
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}









