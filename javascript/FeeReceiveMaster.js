//var baseURL = "http://192.168.7.13:210/API/";
//var baseURL = "http://localhost:59136/API/";
var courseFeeId = 0;

$(document).ready(function () {
    getAllCourseWiseFeeMaster();
    getCourseList();
    getSessionList();
    //getYearList();
	getFeeType();
	//getCurrency();
    //$('#txtSemester').focus();
});



var getAllCourseWiseFeeMaster = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseWiseFeeMaster/GetAllCourseWiseFeeMaster",
        method: "POST",
        data: obj,
      //  contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status === 1) {
                $("#dtSemesterList tbody tr").remove();
                var row = $("#dtSemesterList thead tr").clone();
                $.each(response.responseValue.courseWiseFeeMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_Course', row).text(this.course);
                    $('.td_Session', row).text(this.session);
                    $('.td_FeeType', row).text(this.feeType);
					$('.td_Currency', row).text(this.currencyId);
                    $('.td_FeeAmount', row).text(this.feeAmount);
                    $('.td_year', row).text(this.semesterName);
					$('.td_action', row).html('<a href="javascript:;" onclick="getCourseFeeById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteCourseFeeMaster(' + this.id + ')" ><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtSemesterList tbody").append(row);
                    row = $("#dtSemesterList thead tr:last").clone();
					//getAllCourseWiseFeeMaster();
                });
				//getAllCourseWiseFeeMaster()
            } 
            else {
               // alert(response.responseValue);
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getCourseFeeById = function (id) {
	courseFeeId = id;
    id = id;
    var obj = {
        id: id,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseWiseFeeMaster/GetAllCourseWiseFeeMaster",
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
                var val = response.responseValue.courseWiseFeeMaster[0];
				$('#btnSave').html('Update');
				$('#hdnId').val(val.id);
                $('#ddlSession').val(val.sessionId);
                $('#ddlCourse').val(val.courseId);
                //$('#ddlYear').val(val.semesterId).change(getSemList(val.semesterId));
                $('#ddlYear').val(getSemList(val.semesterId));                 
             /*   $('#ddlCurrency').val(val.currencyId);*/
				$('#ddlFeeType').val(val.feeTypeId);
                $('#txtFeeAmount').val(val.feeAmount);
                getSemList();
				//var dateAr = val.dueDate.split('-');
				//var newDate = dateAr[2] + '-' + dateAr[1] + '-' + dateAr[0];
				//console.log(newDate);                 
                //$('#txtDueDate').val(val.dueDate);
                //$('#btnSave').html('Update');             
            }
          
        }, complete: function () {           
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var DeleteCourseFeeMaster = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id,
					userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                }
                $.ajax({
                    url: baseURL + "CourseWiseFeeMaster/DeleteCourseWiseFeeMaster",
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
                                $.alert('confirmed');
                            }
                            getAllCourseWiseFeeMaster();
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
            }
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
            $('#ddlCourse').append($('<option value="" disabled selected>Select</option>'));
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
            $('#ddlSession').append($('<option value="" disabled selected>Select</option>'));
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

var getFeeType = function () {
    $.ajax({
        url: baseURL + "FeeTypeMaster/GetAllFeeType",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlFeeType option').remove();
            $('#ddlFeeType').append($('<option value="" disabled selected>Select</option>'));
            $.each(data.responseValue.feeTypeMaster, function () {
                $('#ddlFeeType').append($('<option value="' + this.id + '">' + this.feeType + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

//var getCurrency = function () {
//    $.ajax({
//        url: baseURL + "CurrencyMaster/GetAllCurrency",
//        method: "POST",
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//        }, complete: function () {
//        },
//        success: function (data) {
//            $('#ddlCurrency option').remove();
//            $('#ddlCurrency').append($('<option value="" disabled selected>Select</option>'));
//            $.each(data.responseValue.currencyMaster, function () {
//                $('#ddlCurrency').append($('<option value="' + this.id + '">' + this.name + '</option>'));
//            });
//        }, error: function (error) {
//            alert(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });
//}

var saveCourseFee = function () {
    var $myForm = $('#feeRecieveMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    } else {
        var securl = '';
        if ($('#btnSave').html() == 'Save') {
            securl = "CourseWiseFeeMaster/InsertCourseWiseFeeMaster"
            var obj = {
                sessionId: $('#ddlSession').val(),
                courseId: $('#ddlCourse').val(),
                yearId : $('#ddlYear').val(),
           /*     currencyId: $('#ddlCurrency').val(),*/
                feeTypeId: $('#ddlFeeType').val(),
                feeAmount: $('#txtFeeAmount').val(),
                //dueDate: $('#txtDueDate').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            }
        } else {
            securl = "CourseWiseFeeMaster/UpdateCourseWiseFeeMaster"
            var obj = {
                sessionId: $('#ddlSession').val(),
                courseId: $('#ddlCourse').val(),
                yearId: $('#ddlYear').val(),
          /*      currencyId: $('#ddlCurrency').val(),*/
                feeTypeId: $('#ddlFeeType').val(),
                feeAmount: $('#txtFeeAmount').val(),
                //dueDate: $('#txtDueDate').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: courseFeeId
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
                    if ($('#btnSave').html() == 'Save') {
                        alert('Saved Successfully !!');
                        getAllCourseWiseFeeMaster();
                    } else {
                        alert('Updated Successfully !!');
                        getAllCourseWiseFeeMaster();
                    }
                    clearControls();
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
}