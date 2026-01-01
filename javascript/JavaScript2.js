
var feedbackFormMasterId = 0;

$(document).ready(function () {

    getFeedbackFormType();
    getTeacherList();
    getFeedbackHistory();
});

var checkboxCheckUncheck = function () {
    $("#dtFeedbackQuestion tbody tr").each(function () {
        $(this).find('.example').on('change', function () {
            $(this).find('.example').not(this).prop('checked', false);
        });
    });
}


var getTeacherList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        collegeId: JSON.parse(localStorage.getItem('userDetails')).collegeId,

    };
    $.ajax({
        url: baseURL + "FeedbackResult/GetTeacherDetailsByCollegeId",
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
            $('#txtTeacherCode option').remove();
            $('#txtTeacherCode').append($('<option value="">--Select Teacher--</option>'));
            $.each(data.responseValue.teacherList, function () {
                $('#txtTeacherCode').append($('<option value="' + this.teacherId + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};

var getFeedbackFormType = function () {
    //alert(JSON.parse(localStorage.getItem('userDetails')).role);
    var obj = {
        feedbackBy: JSON.parse(localStorage.getItem('userDetails')).role
    }
    $.ajax({
        url: baseURL + "FeedbackResult/GetFeedbackFormType",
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
                $('#ddlFeedbackFormType option').remove();
                $('#ddlFeedbackFormType').append($('<option value="">--Select Feedback Form Type--</option>'));
                $.each(data.responseValue.feedbackFormMaster, function () {
                    $('#ddlFeedbackFormType').append($('<option value="' + this.id + '">' + this.name + '</option>'));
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
    var $myForm = $('#frmFeedbackForm');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            feedbackFormMasterId: $('#ddlFeedbackFormType option:selected').val()
        }
        $.ajax({
            url: baseURL + "FeedbackResult/GetAllFeedbackQuestion",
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
                //console.log(response.responseValue[1].category);
                // console.log(response);
                if (response.statusCode == 1) {
                    //console.log(response);
                    //JSON.parse(localStorage.getItem('userDetails')).studentName
                    $('#stuName').html(JSON.parse(localStorage.getItem('userDetails')).studentName);
                    $('#enroll').html(JSON.parse(localStorage.getItem('userDetails')).enrollmentNo);
                    $('#session').html(JSON.parse(localStorage.getItem('userDetails')).currentSession);
                    $('#course').html(JSON.parse(localStorage.getItem('userDetails')).courseName);
                    $("#dtFeedbackQuestion tbody tr").remove();
                    var row = $("#dtFeedbackQuestion thead tr").clone();
                    var row1 = $('<tr><td class="category"><td/></tr>').clone();
                    $.each(response.responseValue, function (i) {
                        //alert(this.category);
                        // $('.category', row1).html(this.category);
                        $.each(this.question, function (k) {
                            //alert(response.responseValue[i].category);
                            //$('.category', row).html(response.responseValue[i].category);
                            $('.td_Id', row).text(this.id);
                            $('.td_Sno', row).text(k + 1);
                            $('.td_Question', row).text(response.responseValue[i].question[k].question);
                            if (this.ratingType === 'Yes/No') {
                                $('.td_Rating', row).html('<input type="radio" value="1" id="chkFeedback" name="ratings' + k + '">Yes&nbsp;&nbsp;&nbsp;<input type="radio" name="ratings' + k + '" value="0" id="chkFeedback">No');
                            }
                            else {
                                $('.td_Rating', row).html('<input type="radio" value="1" id="chkFeedback" name="ratings' + k + '">&nbsp;&nbsp;&nbsp;<input type="radio" name="ratings' + k + '" value="2" id="chkFeedback">&nbsp;&nbsp;&nbsp;<input type="radio" name="ratings' + k + '" value="3" id="chkFeedback">&nbsp;&nbsp;&nbsp;<input type="radio" name="ratings' + k + '" value="4" id="chkFeedback">&nbsp;&nbsp;&nbsp;<input type="radio" value="5" name="ratings' + k + '" id="chkFeedback">');
                            }

                            //$('.td_Rating', row).html('<fieldset class="rating"><input type="radio" id="star5" name="rating" value="5" onclick="radioValue('+this.value+')"/><label class = "full" for="star5" title="Awesome - 5 stars"></label><input type="radio" id="star4" name="rating" value="4" /><label class = "full" for="star4" title="Pretty good - 4 stars"></label><input type="radio" id="star3" name="rating" value="3" /><label class = "full" for="star3" title="Meh - 3 stars"></label><input type="radio" id="star2" name="rating" value="2" /><label class = "full" for="star2" title="Kinda bad - 2 stars"></label><input type="radio" id="star1" name="rating" value="1" /><label class = "full" for="star1" title="Sucks big time - 1 star"></label></fieldset>');
                            // $("#dtFeedbackQuestion tbody").append(row1);
                            $("#dtFeedbackQuestion tbody").append(row);
                            row = $("#dtFeedbackQuestion thead tr:last").clone();
                            $('#frmTeacherList').show();
                        });
                    });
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
}

var radioValue = function (id) {
    alert(id)
    // parseInt($('#stars li.selected').last().data('value'), 10);
}

var submitFeedbackForm = function () {

    var counter = 0;
    var $myForm = $('#frmTeacherList');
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

        var obj = {
            teacherCode: $('#txtTeacherCode').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            feedbackBy: JSON.parse(localStorage.getItem('userDetails')).role,
            feedbackResultType: arrFeedbackQuestion,
            remark: $('#txtremark').val()
        }
        $.ajax({
            url: baseURL + "FeedbackResult/InsertFeedbackResult",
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
                    getFeedbackHistory();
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
}

var clearAllControls = function () {
    $('#frmTeacherList').hide();
}


//Start Feedback History

var getFeedbackHistory = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "FeedbackResult/GetAllFeedbackList",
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
                    $('.td_srno', row).text(i + 1);
                    $('.td_teacher', row).text(this.teacherName);
                    $('.td_createdate', row).text(this.createDate);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getFeedbackDetails(' + this.teacherId + ')">View details</a>');
                    $("#dtFeedbackhistory tbody").append(row);
                    row = $("#dtFeedbackhistory thead tr:last").clone();
                });

            }
            else {
                if (response.responseValue == null) {
                    // alert('No data found');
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

var getFeedbackDetails = function (teacherId) {

    var obj = {
        teacherId: teacherId,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "FeedbackResult/GetFeedbackDetailsById",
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
            //console.log(response);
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
                $('#avgRating').html(response.responseValue.feedbackdetails[0].avgRating);
                $('#remark').html(response.responseValue.feedbackdetails[0].remark);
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

//End Feedback History

//var submitFeedbackForm = function () {
//    var $myForm = $('#frmTeacherList');
//    if (!$myForm[0].checkValidity()) {
//        $('<input type="submit">').hide().appendTo($myForm).click().remove();
//        return;
//    }
//    else {
//        var arrFeedbackQuestion = [];
//        $("#dtFeedbackQuestion tbody tr").each(function () {
//            if ($(this).find('.example').is(":checked") == true) {
//                arrFeedbackQuestion.push({
//                    feedbackQuestionMasterId: $(this).find('.td_Id').text(),
//                    rating: $(this).find('.example').val()
//                });
//            }
//        });

//        var obj = {
//            teacherCode: $('#txtTeacherCode').val().split('-')[0],
//            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
//            feedbackBy: JSON.parse(localStorage.getItem('userDetails')).role,
//            feedbackResultType: arrFeedbackQuestion
//        }
//        $.ajax({
//            url: baseURL + "FeedbackResult/InsertFeedbackResult",
//            method: "POST",
//            data: JSON.stringify(obj),
//            contentType: "application/json; charset=utf-8",
//            headers: {
//                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//            },
//            statusCode: {
//                401: function (response) {
//                    window.location.href = "../index.html";
//                }
//            },
//            success: function (response) {
//                if (response.status == 1) {
//                    alert('Feedback Submitted Successfully !!');
//                }
//                else {
//                    alert(response.message);
//                }
//                clearAllControls();
//                clearControls();
//            }, complete: function () {
//            }, error: function (error) {
//                alert(error.responseJSON);
//            }, failure: function (data) {
//                console.log(data);
//            }
//        });
//    }
//}


