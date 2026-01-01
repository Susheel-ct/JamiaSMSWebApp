var course = '';
var college = '';
var semester = '';
var session = '';
var payMode = '';
var collegeId = null;
$(document).ready(function () {
    getAutoCompleteList();
    getCollegeList();
	getSessionList();
   // getCourseList();
    ddlPaymentModeMultiselect();
  //  getCollectionFeeList();
       
});
 
var clearCont = function () {
    $("#ddlCollege").multiselect("clearSelection");
    $("#ddlCourse").multiselect('clearSelection');
    $('#ddlSession').multiselect('clearSelection');
    $('#paymentMode').multiselect('clearSelection');
    $('#ddlSemester').multiselect('clearSelection');
    $('#ddlCourse').multiselect('refresh');
    $('#ddlSemester').multiselect('refresh');
   /* $("#ddlCollege").multiselect('refresh');*/

}
var initMultiselect = function () {
    $("#ddlCourse").multiselect('destroy');
        $('#ddlCourse').multiselect({
            buttonWidth: '100%',
            includeSelectAllOption: true,
            nonSelectedText: 'Select Course',
            enableCaseInsensitiveFiltering: true,
            filterPlaceholder: 'Search Here...',
            maxHeight: 300

        });
    $("#ddlCourse").prop('selectedIndex', -1);
    $('#ddlCourse').multiselect('refresh');
    //$('#ddlCollege').change(function () {
    //    location.reload();
    //});
};
var ddlCollegeMultiselect = function () {
 //   $("#ddlCollege").multiselect('destroy');
    $('#ddlCollege').multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: true,
        nonSelectedText: 'Select College',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300

    });
    
  //  $("#ddlCollege").prop('selectedIndex', -1);
  //  $('#ddlCollege').multiselect('refresh');
};
var ddlSessionMultiselect = function () {
    $('#ddlSession').multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: true,
        nonSelectedText: 'Select Session',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300

    });
    $("#ddlSession").prop('selectedIndex', -1);
    $('#ddlSession').multiselect('refresh');
};
var ddlSemesterMultiselect = function () {
    $("#ddlSemester").multiselect('destroy');
    $('#ddlSemester').multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: true,
        nonSelectedText: 'Select Semester ',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300

    });
    $("#ddlSemester").prop('selectedIndex', -1);
    $('#ddlSemester').multiselect('refresh');

};
var ddlPaymentModeMultiselect = function () {
    $("#paymentMode").multiselect('destroy');
    $('#paymentMode').multiselect({
            buttonWidth: '100%',
            includeSelectAllOption: true,
            nonSelectedText: 'Select PaymentMode',
            enableCaseInsensitiveFiltering: true,
            filterPlaceholder: 'Search Here...',
            maxHeight: 300

    });
    $("#paymentMode").prop('selectedIndex', -1);
    $('#paymentMode').multiselect('refresh');
};
// BIND COLLEGE LIST IN DROPDOWN //
var getCollegeList = function () {

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CollegeMaster/GetAllCollege",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCollege option').remove();

            $.each(data.responseValue.collegeMaster, function () {
                $('#ddlCollege').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });

            ddlCollegeMultiselect();
        }, complete: function () {

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log('--failure--');
            console.log(data);
        }
    });
}
// BIND ALL STUDENT INFORMATION IN TABLE ON PAGE LOAD //

var getCourseList = function () {

    college = $("#ddlCollege").val();
    if (college == null) {
        collegeId = '';
    }
    else {
        collegeId = college.toString();
    }
    var obj = {
        collegeId: collegeId
        //   userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "feePortfolio/GetCourseById",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').val('');
            //$("#ddlCourse option[value]").remove();
            // $('#ddlCourse').append($('<option value="">Course*</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            //  alert();


            initMultiselect();

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getSessionList = function () {
    //  session = $("#ddlSession").val();

    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSession option').remove();
            //  $('#ddlSession').append($('<option value="">Session*</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
            ddlSessionMultiselect();
            //  $('#btnSearch').attr("disabled", false);
            //   $('#dtStudentMarksUpdate').hide();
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
        success: function (data,headers) {
            $('#ddlSemester option').remove();
          
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });

            ddlSemesterMultiselect();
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
var getAutoCompleteList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    var arrAvailableTags = [];
    $.ajax({
        url: baseURL + "StudentMaster/GetAllStudent",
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
                $.each(response.responseValue.studentMaster, function (i) {
                    arrAvailableTags[i] = this.studentDetails;
                });

            }
        },
        complete: function () {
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

var getCollectionFeeList = function () {
    $('#feeDetails').show();
   // var collegeId = null;
    var courseId = null;
    var semesterId = null;
    var sessionId = null;
    var paymentMode = null;
   // college = $("#ddlCollege").val();
    course = $("#ddlCourse").val();
    semester = $("#ddlSemester").val();
    session = $("#ddlSession").val();
    payMode = $("#paymentMode").val();
    if (course == null) {
        courseId = '';
    }
    else {
        courseId = course.toString();
    }
    if (semester == null) {
        semesterId = '';
    }
    else {
        semesterId = semester.toString();
    }
    if (session == null) {
        sessionId = '';
    }
    else {
        sessionId = session.toString();
    }
    if (payMode == null) {
        paymentMode = '';
    }
    else {
        paymentMode = payMode.toString();
    }
    

if ($('#fromDate').val()!='' && $('#toDate').val()!=''){
	
	$('#toDate').css("border-color","#ccc");
	
}

    var dataObj = {
		
        collegeId:collegeId,
		 courseId: courseId,
        semesterId: semesterId,
        sessionId: sessionId,
        paymentMode: paymentMode ,
        studentCode: $('#txtStudentCode').val().split('-')[0] || null,
        fromDate: $('#fromDate').val() || null,
        toDate: $('#toDate').val() || null,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
	//console.log(dataObj);
	$('.totalAmount').hide();
    $.ajax({
        url: baseURL + "feePortfolio/GetAllFeeReceived",
        method: "POST",
        data: JSON.stringify(dataObj),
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
				
				$('.totalAmount').show();
                $('#totalReceived').html(response.responseValue.feePortfolio[0].totalReceivedAmount+".00");

                $("#dtStudentFeeList tbody tr").remove();
                var row = $("#dtStudentFeeList thead tr").clone();
                $.each(response.responseValue.feePortfolio, function (i) {
				
                    $('.td_srno', row).text(i + 1);
                    $('.td_name', row).text(this.studentName);
                    $('.td_studentCode', row).text(this.studentCode);
                    $('.td_enroll', row).text(this.enrollmentNo);
					 $('.td_session', row).text(this.session);
                    $('.td_course', row).text(this.course);
                    $('.td_semester', row).text(this.semester);
                    $('.td_feeType', row).text(this.feetype);
					 $('.td_paymentMode', row).text(this.paymentMode);
                    $('.td_paymentDate', row).text(this.paymentDate);
					 
                    $('.td_fee', row).text(this.paymentAmount).css("background-color","#a2ffe0");
                    $('.td_receiptNo', row).html('<a href="javascript:" value="' + this.receiptNo + '" id="btn" onclick="PrintFeeReceipt(this)">' + this.receiptNo + '</a>');
					 
                   
                    $("#dtStudentFeeList tbody").append(row);
                    row = $("#dtStudentFeeList thead tr:last").clone();
                });
            }
            else {

                

                if (collegeId != null && courseId != null && semesterId != null && sessionId != null && paymentMode != null) {
                    alert('No Record Found!!!');
                    $("#dtStudentFeeList tbody tr").remove();
                    return;
                }
                $("#dtStudentFeeList tbody tr").remove();
                var obj = {
                    studentCode: $('#txtStudentCode').val().split('-')[0] 
                }
                $.ajax({
                    url: baseURL + "feePortfolio/GetNotPaidFeeStudent",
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
                            $('.totalAmount').show();
                            $('#totalReceived').html(response.responseValue.feePortfolio[0].totalReceivedAmount + ".00");

                            $("#dtStudentFeeList tbody tr").remove();
                            var row = $("#dtStudentFeeList thead tr").clone();
                            if (response.responseValue.feePortfolio.length > 0) {
                                $.each(response.responseValue.feePortfolio, function (i) {

                                    $('.td_srno', row).text(i + 1);
                                    $('.td_name', row).text(this.studentName);
                                    $('.td_studentCode', row).text(this.studentCode);
                                    $('.td_enroll', row).text(this.enrollmentNo);
                                    $('.td_session', row).text(this.session);
                                    $('.td_course', row).text(this.course);
                                    $('.td_semester', row).text(this.semester);
                                    $('.td_feeType', row).text(this.feetype);
                                    $('.td_paymentMode', row).text(this.paymentMode);
                                    $('.td_paymentDate', row).text(this.paymentDate);

                                    $('.td_fee', row).text(this.paymentAmount).css("background-color", "#a2ffe0");
                                    $('.td_receiptNo', row).html('<a href="javascript:" value="' + this.receiptNo + '" id="btn" onclick="PrintFeeReceipt(this)">' + this.receiptNo + '</a>');


                                    $("#dtStudentFeeList tbody").append(row);
                                    row = $("#dtStudentFeeList thead tr:last").clone();
                                });

                            }
                            else {
                                $("#dtStudentFeeList tbody tr").remove();
                                alert('No Record Found!!');
                            }
                        
                        }
                    },

                    error: function (error) {
                        alert(error.responseJSON);
                    }, failure: function (data) {
                        console.log(data);
                    }
                });
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}


var PrintFeeReceipt = function (button) {
    localStorage.setItem("receiptNumber", (button.getAttribute('value')));
    window.open('../pages/FeeReceiptReport.html', '_blank');
}

var printReport = function () {
    var divToPrint = document.getElementById('printarea');
    //  $("#img").show;
    var style = "<style>";
    
    style = style + "table {width: 100%;font: 0.7rem Calibri;}";
    style = style + "thead { font-weight:bold;}";
    style = style + "table, tr, td {border: solid 1px #DDD; border-collapse: collapse;";
    style = style + "padding: 1px 3px;text-align: center;}";
    style = style + "</style>";
    var newWin = window.open('', 'Print-Window');
    newWin.document.open();
    // newWin.document.write('<img src="' +images/Eraprint.png + '" />');
    newWin.document.write(style);
    newWin.document.write('<html><body onload="window.print()">' + divToPrint.innerHTML + '</body></html>');
    // newWin.document.write('<table><tr><td>xdfd</td></tr></table>');

    newWin.document.close();


}
