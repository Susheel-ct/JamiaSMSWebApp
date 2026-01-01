
var feedbackFormMasterId = 0;

$(document).ready(function () {
   
    getFeedbackFormType();
    getTeacherList();
    //getFeedbackQuestion();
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
    //var $myForm = $('#frmFeedbackForm');
    //if (!$myForm[0].checkValidity()) {
    //    $('<input type="submit">').hide().appendTo($myForm).click().remove();
    //    return;
    //}
    //else {

    if ($('#ddlFeedbackFormType option:selected').val() == "") {
        alert("Please select Feedback Type");
        return false;
    }
    if ($('#txtTeacherCode option:selected').val() == "") {
        alert("Please select Teacher");
        return false;
    }

    $('#frmTeacherList').show();
        var obj = {
            
            feedbackFormMasterId: $('#ddlFeedbackFormType option:selected').val()
        }
        $.ajax({
            url: baseURL + "FeedbackResult/GetAllFeedbackQuestion",
            method: "POST",
            data:JSON.stringify(obj),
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
                  
                    var finalCount = 0;
                    $(".category").remove();
                   $(".tableBody table").remove();
                    $.each(response.responseValue, function (i) {
                       

                       // alert(response.responseValue[i].category);

                        $('.tableBody').append('<div class="category" style="background-color: hsla(0, 0%, 50%, 0.42);margin-bottom: -19px;height: 50px;padding: 6px 10px 10px 10px;font-weight: bold;">' + response.responseValue[i].category + '<p style="float: right;margin-right: 3%;"><span >1</span>&nbsp;&nbsp;&nbsp;<span>2</span>&nbsp;&nbsp;&nbsp;&nbsp;<span>3</span>&nbsp;&nbsp;&nbsp;&nbsp;<span>4</span>&nbsp;&nbsp;&nbsp;<span>5</span></p></div>');
                        
                        $.each(response.responseValue[i].question, function (k) {
                            var countSno = k + 1;
                            
                            if (response.responseValue[i].question[k].ratingType === 'Yes/No') {
                                var toggle = ('<input type="radio" value="1" id="chkFeedback" name="ratings' + finalCount + '">Yes&nbsp;&nbsp;&nbsp;<input type="radio" name="ratings' + finalCount + '" value="0" id="chkFeedback">No');
                            }
                            else {
                                var toggle = ('<input type="radio" value="1" id="chkFeedback" name="ratings' + finalCount + '">&nbsp;&nbsp;&nbsp;<input type="radio" name="ratings' + finalCount + '" value="2" id="chkFeedback">&nbsp;&nbsp;&nbsp;<input type="radio" name="ratings' + finalCount + '" value="3" id="chkFeedback">&nbsp;&nbsp;&nbsp;<input type="radio" name="ratings' + finalCount + '" value="4" id="chkFeedback">&nbsp;&nbsp;&nbsp;<input type="radio" value="5" name="ratings' + finalCount + '" id="chkFeedback">');
                            } 
                           
                            $('.tableBody').append('<table class="table table-bordered table-striped table-hover rowdata" style="margin-bottom: 0px;"><tr><td style="display:none" class="td_Id">' + +response.responseValue[i].question[k].id + '</td><td style="width:5rem;">' + countSno + '</td><td style="width:80%;">' + response.responseValue[i].question[k].question + '</td><td style="text-align: center;">' + toggle + '</td></tr></table>');
                            //console.log(response.responseValue[i].question[k].question);

                            finalCount++;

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
    //}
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
        $(".rowdata").each(function () {
          //  alert(counter);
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
            feedbackResultType: JSON.stringify(arrFeedbackQuestion),
            remark: $('#txtremark').val()
        }
       // console.log(obj);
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
           // console.log(response);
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

