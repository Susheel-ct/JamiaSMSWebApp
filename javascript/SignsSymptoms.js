
var feedbackFormMasterId = 0;

$(document).ready(function () {
    getAutoCompleteList();
    getFeedbackFormType();
    getSignsSymptomsHistory();
});

var checkboxCheckUncheck = function () {
    $("#dtFeedbackQuestion tbody tr").each(function () {
        $(this).find('.example').on('change', function () {
            $(this).find('.example').not(this).prop('checked', false);
        });
    });
};

var getAutoCompleteList = function () {
    var obj = {
        role: JSON.parse(localStorage.getItem('userDetails')).role,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    var arrAvailableTags = [];
    $.ajax({
        url: baseURL + "SignsSymptoms/getAllStudentDetails",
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
            console.log(response);
            if (response.status == 1) {
                $.each(response.responseValue.studentMaster, function (i) {
                    arrAvailableTags[i] = this.studentCode;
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

var getFeedbackFormType = function () {
    //alert(JSON.parse(localStorage.getItem('userDetails')).role);
    var obj = {
        feedbackBy: JSON.parse(localStorage.getItem('userDetails')).role
    }
    $.ajax({
        url: baseURL + "SignsSymptoms/GetSignsSymptomsFormType",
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
        success: function (data, headers) {
            if (data.status === 1) {
                $('#ddlFormType option').remove();
                $('#ddlFormType').append($('<option value="">--Select Feedback Form Type--</option>'));
                $.each(data.responseValue.signsSymptomsFormMaster, function () {
                    $('#ddlFormType').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                });
            }

        }, complete: function () {
        }, error: function (error) {
            console.log(error);
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log('--failure--');
            console.log(data);
        }
    });
}

var getFeedbackQuestion = function () {
    var $myForm = $('#frmSignsSymptomsForm');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            feedbackFormMasterId: $('#ddlFormType option:selected').val()
        };
        $.ajax({
            url: baseURL + "SignsSymptoms/GetAllFeedbackQuestion",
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
                    $("#dtFeedbackQuestion tbody tr").remove();
                    var row = $("#dtFeedbackQuestion thead tr").clone();
                    $.each(response.responseValue.feedbackQuestionMaster, function (i) {
                        $('.td_Id', row).text(this.id);
                        $('.td_Sno', row).text(i + 1);
                        $('.td_Question', row).text(this.name);
                        $('.td_Rating', row).html('<input type="radio" value="1" id="chkFeedback" name="ratings' + i + '">Yes&nbsp;&nbsp;&nbsp;<input type="radio" name="ratings' + i + '" value="0" id="chkFeedback">No');
                        $("#dtFeedbackQuestion tbody").append(row);
                        row = $("#dtFeedbackQuestion thead tr:last").clone();
                        $('#frmTeacherList').show();
                    });
                    if ($('#ddlFormType option:selected').val() === '3') {
                        $('#txtStudentCode').hide();
                        $('#stdname').hide();
                    }
                    else {
                        $('#txtStudentCode').show();
                        $('#stdname').show();
                    }
                }
                else {
                    if (response.responseValue == null) {
                        alert('No data found');
                        $('#frmTeacherList').hide();
                    }
                    else {
                        $('#frmTeacherList').show();
                    }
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

var radioValue = function (id) {
    alert(id);
    // parseInt($('#stars li.selected').last().data('value'), 10);
};

var submitFeedbackForm = function () {
    var student = null;
    var counter = 0;
    var $myForm = $('#frmSignsSymptomsForm');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var isExists = false;
        var arrFeedbackQuestion = [];
        $("#dtFeedbackQuestion tbody tr").each(function () {
            if ($(this).find('input[name="ratings' + counter + '"]:checked').length > 0) {
                isExists = true;
                arrFeedbackQuestion.push({
                    feedbackQuestionMasterId: $(this).find('.td_Id').text(),
                    rating: $(this).find('input[name="ratings' + counter + '"]:checked').val()
                });
            }
            counter++;
        });
        if (isExists == false) {
            alert('Select atleast one rating !!')
            return;
        }
        if ($('#ddlFormType option:selected').val() === '4' && $('#txtStudentCode').val() === '') {
            alert('Please enter student !!');
            $('#txtStudentCode').focus();
            return;
        }
        else {
            student = $('#txtStudentCode').val().split('-')[0];
        }
        var obj = {
            studentCode: student,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            feedbackBy: JSON.parse(localStorage.getItem('userDetails')).role,
            feedbackResultType: arrFeedbackQuestion
        };
        $.ajax({
            url: baseURL + "SignsSymptoms/InsertSignsSymptomsResult",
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
                    alert('Feedback Submitted Successfully !!');
                }
                else {
                    alert(response.message);
                }
                clearAllControls();
                clearControls();
            }, complete: function () {
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
};

var clearAllControls = function () {
    $('#frmTeacherList').hide();
};


var getSignsSymptomsHistory = function () {
        var obj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        $.ajax({
            url: baseURL + "SignsSymptoms/GetAllFeedbackList",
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
                    $("#dtFeedbackhistory tbody tr").remove();
                    var row = $("#dtFeedbackhistory thead tr").clone();
                    $.each(response.responseValue.feedbacklist, function (i) {
                        $('.td_srno', row).text(i+1);
                        $('.td_student', row).text(this.studentName);
                        $('.td_createdate', row).text(this.createDate);
                        $('.td_action', row).html('<a href="javascript:;" onclick="getSignsSymptomsdetails('+this.studentId+')">View details</a>');
                        $("#dtFeedbackhistory tbody").append(row);
                        row = $("#dtFeedbackhistory thead tr:last").clone();
                    });
                   
                }
                else {
                    if (response.responseValue == null) {
                        alert('No data found');
                    }
                }
            }, complete: function () {
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
}

var getSignsSymptomsdetails = function (studentId) {

    var obj = {
        studentId: studentId,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "SignsSymptoms/GetFeedbackDetailsById",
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
                $("#dtFeedbackDetails tbody tr").remove();
                var row = $("#dtFeedbackDetails thead tr").clone();
                $.each(response.responseValue.feedbackdetails, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_question', row).text(this.question);
                    $('.td_rating', row).text(this.rating);
                    $("#dtFeedbackDetails tbody").append(row);
                    row = $("#dtFeedbackDetails thead tr:last").clone();
                });

            }
            else {
                if (response.responseValue == null) {
                    alert('No data found');
                }
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
    $('#modalFeedbackDetails').modal("show");
   // alert(studentId);
    
};

