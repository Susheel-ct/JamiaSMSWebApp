var course = '';
var college = '';
var session = '';
var collegeId = null;
var studentId = null;
var dataTable;
$(document).ready(function () {
    getAutoCompleteList();
   // getCourseList();
    getCollegeList();
    getSessionList();
    //if ($("#ddlCollege").selectedIndex = -1) {
    //    debugger
    //    $('#lstweeks').multiselect('deselectAll', false);
    //    $('#ddlCourse').multiselect('refresh');
    //}

});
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
   
};
var ddlCollegeMultiselect = function () {
  
 /*   $("#ddlCollege").multiselect('destroy');*/
    $("#ddlCollege").multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: true,
        nonSelectedText: 'Select College',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300

    });
  
    //$("#ddlCollege").prop('selectedIndex', -1);
    //$('#ddlCollege').multiselect('refresh');

};
var ddlSessionMultiselect = function () {
    $('#ddlSession').multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: true,
        nonSelectedText: 'Select ',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300

    });

};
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


var getFeePortfolio = function () {
    
   
    var courseId = null;
    var sessionId = null;
    
    course = $("#ddlCourse").val();
     session = $("#ddlSession").val();
    if (course == null) {
        courseId = '';
    }
    else {
        courseId = course.toString();
    }
    if (session == null) {
        sessionId = '';
    }
    else {
        sessionId = session.toString();
    }
    if (sessionId == "") {
        alert("Please Select Session !!");
        return false;
        
    }

    var dataObj = {

        collegeId: collegeId,
       // courseId: $('#ddlCourse option:selected').val() || null,
        courseId: courseId  ,
        //sessionId: $('#ddlSession option:selected').val() || null,
        sessionId: sessionId,
        studentCode: $('#txtStudentCode').val().split('-')[0] || null,

        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }

    $('.totalAmount').hide();
  //  alert($('#txtStudentCode').val().split('-')[0]);
    //console.log(dataObj);
    
    $.ajax({
        url: baseURL + "feePortfolio/GetAllFeePortfolio",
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

            
            if (response.status == 1) {
                $('#feeDetails').show();
                $('.totalAmount').show();
                $('#totalReceived').html(response.responseValue.totalFee[0].totalFeeCollection+".00");
                $("#dtCourseWiseFeeList tbody tr").remove();
                var row = $("#dtCourseWiseFeeList thead tr").clone();
                var trString = '';
                var tbody = '';
                var tbodyMain = '';
                $.each(response.responseValue.feePortfolio, function (j) {
                    tbody = '';
                    var studentId = this.studentId
					var feeDetails=[];
					if(this.feeDetails!=null && this.feeDetails!=''){
                     feeDetails = JSON.parse(this.feeDetails);
					}
                   
                    var sno = Number(j + 1);

                    for (var i = 0; i < feeDetails.length; i++) {
                        //onclick = "showPopUp(' + this.studentId + ' )"
                        trString = '';
                        if (i == 0) {
                            trString += '<td>' + sno + '</td>';
                            trString += '<td>' + this.studentName + '</td>';
                           trString += '<td>' + this.studentId + '</td>';
                           trString += '<td>' + this.courseName + '</td>';
                            trString += '<td>' + this.totalFee + '</td>';

                            trString += '<td>' + feeDetails[i].semesterName  + '</td>';
                            trString += '<td>' + feeDetails[i].installmentNo + '</td>';
                            trString += '<td>' + feeDetails[i].installmentFee + '</td>';
                            trString += '<td>' + feeDetails[i].dueDate + '</td>';

                            //trString += '<tr> <td style="width:25%;">' + feeDetails[i].semesterName + '</td> <td style="width:25%;">' + feeDetails[i].installmentNo + '</td> <td style="width:25%;text-align: center;">' + feeDetails[i].installmentFee + '</td> <td style="width:25%;text-align: center;">' + feeDetails[i].dueDate + '</td> </tr>';
                        }
                        else {
                            trString += '<td colspan="5" style="border: none;"></td>';
                            trString += '<td>' + feeDetails[i].semesterName + '</td>';
                            trString += '<td>' + feeDetails[i].installmentNo + '</td>';
                            trString += '<td>' + feeDetails[i].installmentFee + '</td>';
                            trString += '<td>' + feeDetails[i].dueDate + '</td>';
                        }
                        tbodyMain += '<tr onclick = "showPopUp(' + this.studentId + ' )">' + trString + '</tr>';
                    }
                   

                    //tbody += '<td>' + sno + '</td>';
                    //tbody += '<td>' + this.studentName + '</td>';
                    //tbody += '<td>' + this.studentId + '</td>';
                    //tbody += '<td>' + this.session + '</td>';
                    //tbody += '<td>' + this.courseName + '</td>';
                    //tbody += '<td colspan="4">' + trString + '</td>';

                   // tbody += '<tr>' + tbody + '<tr>';


                    //tbodyMain += '<tr>' + tbody + '<tr>';
                   // console.log(tbodyMain);
                   //tbody += '<td>' + i + 1 + '</td>';

                    //$('.td_srno', row).text(i + 1);
                    //$('.td_name', row).text(this.studentName);
                    //$('.td_studentCode', row).text(this.studentCode);
                    //$('.td_Enroll', row).text(this.enrollmentNo);
                    //$('.td_session', row).text(this.session);
                    //$('.td_Course', row).text(this.courseName);
                    //row.append('<td colspan="4">' + trString+'</td>');
                  //  $('.td_feeDetails', row).html(trString);
                    //$('.td_semester', row).text(this.semesterName);
                    //$('.td_installmentNo', row).text(this.installmentNo);
                    //$('.td_installmentFee', row).text(this.installmentFee);
                    //$('.td_dueDate', row).text(this.dueDate);
                   /// $("#dtCourseWiseFeeList tbody").append(row);
                   // row = $("#dtCourseWiseFeeList thead tr:last").clone();
                   
                });
                console.log(tbodyMain);
                $("#dtCourseWiseFeeList tbody").append(tbodyMain);
            }
            else {
                $("#dtCourseWiseFeeList tbody tr").remove();
            }
        },
       
        complete: function () {
           
        },
        error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
         
    });
}

///POP UP FUNCTION
var showPopUp = function (studentId) {

    var search = studentId;
    var dataObj = {
        studentCode: search,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    //console.log(dataObj);
    $.ajax({
        url: baseURL + "feePortfolio/getPortfolioPopUpData",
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
            if (response.status == 1) {
                $("#dtStudentList tbody tr").remove();
                var row = $("#dtStudentList thead tr").clone();
                $.each(response.responseValue.feePortfolio, function (i) {
                    $('#courseName').html(this.courseName);
                    $('#studentId').html(this.studentId);
                    $('#name').html(this.studentName);
                    $('#session').html(this.session);
                    $('#totalStudentfee').html(this.totalfee);
                    $('.td_srno', row).text(i + 1);
                    $('.td_enroll', row).text(this.installmentFee);
                    $('.td_name', row).text(this.installmentNo);
                    $('.td_studentCode', row).text(this.dueDate);
                    $('.td_semester', row).text(this.semesterName);
                    $("#dtStudentList tbody").append(row);
                    row = $("#dtStudentList thead tr:last").clone();
                });
                $('#modalStudentInfo').modal('show');
            }
            else {
                $("#dtStudentList tbody tr").remove();
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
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
    newWin.document.write(style);
    newWin.document.write('<html><body onload="window.print()">' + divToPrint.innerHTML + '</body></html>');
    newWin.document.close();

    setTimeout(function () { newWin.close(); }, 200);
}
var printPopUp = function () {
    var divToPrint = document.getElementById('printPopUp');
    //  $("#img").show;
    var style = "<style>";

    style = style + "table {width: 100%;font: 0.7rem Calibri;}";
    style = style + "thead { font-weight:bold;}";
    style = style + "table, tr, td {border: solid 1px #DDD; border-collapse: collapse;";
    style = style + "padding: 1px 3px;text-align: center;}";
    style = style + "</style>";
    var newWin = window.open('', 'Print-Window');
    newWin.document.open();
    newWin.document.write(style);
    newWin.document.write('<html><body onload="window.print()">' + divToPrint.innerHTML + '</body></html>');
    newWin.document.close();

    //setTimeout(function () { newWin.close(); }, 200);
}
   

   

