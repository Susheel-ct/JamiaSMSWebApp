
var PunchingRulesById = 0;

$(document).ready(function () {
    getCourseList();
   
    getPunchingRulesList();
    $(".setMinPuchingRequriment").on("click", setMinPuchingRequriment);
});

var getCourseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseMaster/getAllCourse",
        method: "POST",
        data: obj,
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
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}


var savePunchingRules = function () {
    var $myForm = $('#frmPunchingRules');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            
            CourseId: $('#ddlCourse option:selected').val(),
            isTeacherInRequired: $('#ddlIsTeacherInRequired option:selected').val(),
            IsTeacherOutRequired: $('#ddlIsTeacheraOutRequired option:selected').val(),
            inTimeLimitFromMin: $('#txtInTimeLimitFromMin').val(),
            inTimeLimitToMin: $('#txtInTimeLimitToMin').val(),
            outTimeLimitFromMin: $('#txtOutTimeLimitFromMin').val(),
            outTimeLimitToMin: $('#txtOutTimeLimitToMin').val(),
            inExtraRelaxationMin: $('#txtInExtraRelaxationMin').val(),
            outExtraRelaxationMin: $('#txtOutExtraRelaxationMin').val(),
            minPuchingRequirent: $('#ddlMinPuchingRequriment option:selected').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        if ($('#btnSave').html() == 'Save') {
            securl = "PunchingRules/insertPunchingRules"

        }
        else {
            securl = "PunchingRules/updatePunchingRules";
            var id = "id";
            obj[id] = PunchingRulesById;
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
                window.PunchingRules.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                if ($('#btnSave').html() == 'Save') {
                    alert('Saved Sucessfully!!');

                }
                else {
                    alert('Updated Successfully !!');
                }
                getPunchingRulesList();
                $('#ddlCourse').focus();
                clearControls();
                obj = null;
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
var setMinPuchingRequriment = function () {
    if ($("#ddlIsTeacherInRequired").val() == "1" && $("#ddlIsTeacheraOutRequired").val() != "1") {
        $('#ddlMinPuchingRequriment').val('1');
        $('#ddlMinPuchingRequriment').prop("disabled", true);
    }
    else if ($("#ddlIsTeacherInRequired").val() != "1" && $("#ddlIsTeacheraOutRequired").val() == "1") {
        $('#ddlMinPuchingRequriment').val('2');
        $('#ddlMinPuchingRequriment').prop("disabled", true);
    }
    else if ($("#ddlIsTeacherInRequired").val() == "1" && $("#ddlIsTeacheraOutRequired").val() == "1") {
        $('#ddlMinPuchingRequriment').val('4');
        $('#ddlMinPuchingRequriment').prop("disabled", true);
    }
    else {
        $('#ddlMinPuchingRequriment').val('');
        $('#ddlMinPuchingRequriment').prop("disabled", false);
    }
}
var getPunchingRulesList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "PunchingRules/getAllPunchingRules",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.PunchingRules.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.responseValue != null) {
                if (response.status == 1) {
                    $("#dtPunchingRulesList tbody tr").remove();
                    var row = $("#dtPunchingRulesList thead tr").clone();
                    $.each(response.responseValue.punchingRules, function (i) {
                        $('.td_Srno', row).text(i + 1);
                        $('.td_Course', row).text(this.courseName);
                        
                        $('.td_IsTeacherInRequired', row).text(this.isTeacherInRequired);
                        $('.td_IsTeacherOutRequired', row).text(this.isTeacherOutRequired);
                        $('.td_InTimeLimitFromMin', row).text(this.inTimeLimitFromMin);
                        $('.td_InTimeLimitToMin', row).text(this.inTimeLimitToMin);
                        $('.td_OutTimeLimitFromMin', row).text(this.outTimeLimitFromMin);
                        $('.td_OutTimeLimitToMin', row).text(this.outTimeLimitToMin);
                        $('.td_InExtraRelaxationMin', row).text(this.inExtraRelaxationMin);
                        $('.td_OutExtraRelaxationMin', row).text(this.outExtraRelaxationMin);
                        $('.td_MinPuchingRequirent', row).text(this.minPuchingRequirent);
                        $('.td_Action', row).html('<a href="javascript:;" onclick="getPunchingRulesById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeletePunchingRules(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                        $("#dtPunchingRulesList tbody").append(row);
                        row = $("#dtPunchingRulesList thead tr:last").clone();
                    });
                }
                else {
                    alert(response.responseValue);
                }
            }
            else {
                $('#dtPunchingRulesList tbody').html("<tr><td colspan='4' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getPunchingRulesById = function (id) {
    PunchingRulesById = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "PunchingRules/getPunchingRulesById",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.PunchingRules.href = "../index.html";
            }
        },
        success: function (response) {

            if (response.status == 1) {
                var val = response.responseValue.punchingRules[0];
                
                $('#ddlCourse').val(val.courseId);
                $('#ddlIsTeacherInRequired').val(val.isTeacherInRequired.toString());
                $('#ddlIsTeacheraOutRequired').val(val.isTeacherOutRequired.toString());
                $('#txtInTimeLimitFromMin').val(val.inTimeLimitFromMin);
                $('#txtInTimeLimitToMin').val(val.inTimeLimitToMin);
                $('#txtOutTimeLimitFromMin').val(val.outTimeLimitFromMin);
                $('#txtOutTimeLimitToMin').val(val.outTimeLimitToMin);
                $('#txtInExtraRelaxationMin').val(val.inExtraRelaxationMin);
                $('#txtOutExtraRelaxationMin').val(val.outExtraRelaxationMin);
                $('#ddlMinPuchingRequriment').val(val.minPuchingRequirent);
                $('#btnSave').html('Update');
            }
            else {
                alert(response.responseValue);
            }
        }, complete: function () {
            setMinPuchingRequriment();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var DeletePunchingRules = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "PunchingRules/deletePunchingRules",
                    method: "POST",
                    data: JSON.stringify(obj),
                    contentType: "application/json; charset=utf-8",
                    headers: {
                        accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                    },
                    statusCode: {
                        401: function (response) {
                            window.PunchingRules.href = "../index.html";
                        }
                    },
                    success: function (response) {
                        if (response.status == 1) {
                            $.alert('Data Deleted Successfully !!');
                            getPunchingRulesList();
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