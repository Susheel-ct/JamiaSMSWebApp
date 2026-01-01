

var feedbackFormMasterId = 0;

$(document).ready(function () {

    //getFeedbackHistory();
});

var checkboxCheckUncheck = function () {
    $("#dtFeedbackQuestion tbody tr").each(function () {
        $(this).find('.example').on('change', function () {
            $(this).find('.example').not(this).prop('checked', false);
        });
    });
}

var rollnumberBox = function (val) {
   // alert(val);
    if (val == "") {
        //alert('blank');
        document.getElementById('rollnumber').readOnly = false;
        
    }
    if (val != "") {
        $('.rollnumber').attr('readonly', 'true');
    }
}



var studentId = "";
var validRoll = function (val) {
   //alert(val);
    var obj = {
        rollNumber: val
    }
    
   // alert(val);
    $.ajax({
        url: baseURL+"FeedbackResult/GetStudentDetailsByRollNumber",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",        
        
        success: function (response) {
            if (response.status == 1) {

                //var studentId = response;
                
                //alert('Feedback Submitted Successfully !!');
                $('.rollnumber').css('border', '2px solid lightgreen');
                $('#txtTeacherCode option').remove();
                $('#txtTeacherCode').append($('<option value="">--Select Teacher--</option>'));
                 studentId=response.responseValue.studentDetail[0].id;

                $.each(response.responseValue.teacherList, function () {
                   
                    $('#txtTeacherCode').append($('<option value="' + this.teacherId + '">' + this.name + '</option>'));
                });
            }
            else {
                alert(response.message);
            }
            
        }, complete: function () {
        }, error: function (error) {
            //alert(error.responseJSON);
            +$('#txtTeacherCode option').remove();
            $('.rollnumber').css('border', '2px solid red');
        }, failure: function (data) {
            console.log(data);
        }
    });

}

var getFeedbackQuestion = function () {
    
    if ($('#rollnumber').val() == "") {
        alert('Please Provide Correct RollNumber!');
        return false;
    }
    if ($('#txtTeacherCode option:selected').val() == "") {
        alert('Please Select A Teacher!');
        return false;
    }

    $('#frmTeacherList').show();
        var obj = {
            feedbackFormMasterId:   1
        }
        //console.log(obj);
        $.ajax({
            url: baseURL+"FeedbackResult/GetAllFeedbackQuestion",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
           
            success: function (response) {
                //console.log(response.responseValue[1].category);
                // console.log(response);
                if (response.statusCode == 1) {
                    //console.log(response);
                    //JSON.parse(localStorage.getItem('userDetails')).studentName
                    
                    $("#dtFeedbackQuestion tbody tr").remove();

                    var finalCount = 0;
                    $(".category").remove();
                    $(".tableBody table").remove();
                    $.each(response.responseValue, function (i) {

                        // alert(response.responseValue[i].category);

                        $('.tableBody').append('<div class="category" style="background-color: hsla(0, 54%, 4%, 0.77);margin-bottom: -19px;height: 50px;padding: 6px 10px 10px 10px;font-weight: bold;color: hsl(182, 43%, 62%);">' + response.responseValue[i].category + '<p style="float: right;margin-right: 3%;"><span >1</span>&nbsp;&nbsp;&nbsp;<span>2</span>&nbsp;&nbsp;&nbsp;&nbsp;<span>3</span>&nbsp;&nbsp;&nbsp;&nbsp;<span>4</span>&nbsp;&nbsp;&nbsp;<span>5</span></p></div>');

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
  
}

var radioValue = function (id) {
    alert(id)
    // parseInt($('#stars li.selected').last().data('value'), 10);
}

var submitFeedbackForm = function () {
    //alert(studentId);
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
            userId: studentId,
            feedbackBy: "student Outside",
            feedbackResultType: JSON.stringify(arrFeedbackQuestion),
            remark: $('#txtremark').val()
        }
        $.ajax({
            url: baseURL+"FeedbackResult/InsertFeedbackResult",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
           
            success: function (response) {
                if (response.status == 1) {
                    alert('Feedback Submitted Successfully !!');
                    window.close();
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







