var courseid = 0;
$(document).ready(function () {
	getSessionList();
    $("#txtSearchBox").on("keyup", searchData1);
});
function searchData1() {
    var value = $(this).val().toLowerCase();
    $("#dtStudentList tbody tr").filter(function () {
        $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1)
    });
}
var GetStudentInfoById = function (id) {
    id = id;
    window.open("StudentIndex.html?stid=" + btoa(id));
}
// BIND ALL STUDENT INFORMATION IN TABLE ON PAGE LOAD //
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
            $('#ddlSession').append($('<option value="">-- Session--</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
		
				
        }, complete: function () {
		
        },
		error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getAllStudentList = function () {
    var dataObj = {
		sessionId: $('#ddlSession option:selected').val(),		
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
	//console.log(dataObj);
    $.ajax({
        url: baseURL + "StudentAdmissionMaster/GetBatchWiseStudentCount",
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
           // console.log(response);
            if (response.status == 1) {
                  courseid = response.responseValue.studentCount[0].courseId;
              
                $("#dtStudentInfoList tbody tr").remove();
                var row = $("#dtStudentInfoList thead tr").clone();
                $.each(response.responseValue.studentCount, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_courseId', row).text(this.courseId);
                    $('.td_course', row).text(this.course);
                    $('.td_stucount', row).text(this.studentCount);
                  /*  $('.td_view', row).html('<a href="javascript:" value="' + this.studentCount + '" id="btn" onclick="getAllStudentListByCourse(' + this.courseId + ' )">' + this.studentCount + '</a>');*/
                    $('.td_action', row).html('<u><a href="#"; onclick="getAllStudentListByCourse(' + this.courseId + ' )"><i class="fa fa-eye"></i></a></u>');
                    $("#dtStudentInfoList tbody").append(row);
                    row = $("#dtStudentInfoList thead tr:last").clone();
                });
            }
            else {
                $("#dtStudentInfoList tbody tr").remove();
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getAllStudentListByCourse = function (courseId) {
    $('#txtSearchBox').val('');
    var search = courseId;
    var dataObj = {
        sessionId: $('#ddlSession option:selected').val(),
        courseId: search,
        //semesterId: $('#ddlSemester option:selected').val() || null,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    //console.log(dataObj);
    $.ajax({
        url: baseURL + "StudentAdmissionMaster/GetAllStudentListByCourse",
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
                var tbodyMain = '';
                var val = response.responseValue.studentList[0];
                $('#lbl_course').html(val.course);
                $('#lbl_semester').html(val.semester);
                $('#lbl_session').html(val.session);
                $("#dtStudentList tbody tr").remove();
               
                var row = $("#dtStudentList thead tr").clone();
                $.each(response.responseValue.studentList, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_session', row).text(this.session);
                    $('.td_name', row).text(this.name);
                    $('.td_enroll', row).text(this.enrollmentNo);
                    $('.td_studentCode', row).text(this.studentCode);
                    $('.td_email', row).text(this.emailId);
                    $('.td_fathername', row).text(this.fatherName);
                    $('.td_age', row).text(this.age + '/' + this.gender);
                    $('.td_mobile', row).text(this.mobileNo);
                    $('.td_course', row).text(this.course);
                    $('.td_semester', row).text(this.semester);
                    $('.td_action', row).html('<u><a href="#"; onclick="GetStudentInfoById(' + this.id +');"><i class="fa fa-eye"></i></a></u>');
                  
                    $("#dtStudentList tbody").append(row);
                    //$("#dtStudentList tbody ").append('<tr><td onclick = "GetStudentInfoById('+this.id+');">'+row+'</td></tr>');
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
    $('#searchBox').hide();
    var divToPrint = document.getElementById('printarea');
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
    $('#searchBox').show();
  //  setTimeout(function () { newWin.close(); }, 10);
}

