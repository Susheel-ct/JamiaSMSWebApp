

$(document).ready(function () {
    getSessionList();
    getCourseList();
  
});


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
            $('#ddlSession').append($('<option value="">Session*</option>'));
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
var getCourseList = function () {

	var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }

    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
		data : obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">Course*</option>'));
            $.each(data.responseValue.courseMaster, function (i) {
                if (data.responseValue.courseMaster[i].courseType == 2 || data.responseValue.courseMaster[i].courseType == 3) {
                    $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                }
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getExamList = function () {
    $("#dtStudentMarksUpdate tbody tr").remove();
   
    var session = null;
    var course = null;
    var examType = null;


    if ($('#ddlSession').val() == "") {
        alert("Please Provide Session!!");
        return false;
    }
    if ($('#ddlCourse').val() == "") {
        alert("Please Provide Course!!");
        return false;

    }
        if ($('#examType').val() == "") {
            alert("Please Provide Exam Type!!");
            return false;
        }
        

            var obj = {
                courseId: $('#ddlCourse').val(),
                sessionId: $('#ddlSession').val(),
                examType: $('#examType').val(),
                userId:JSON.parse(localStorage.getItem('userDetails')).userId
            }
            //console.log(obj);
            $.ajax({
                url: baseURL + "MdExaminationDetails/GetExaminationDetails",
                method: "POST",
                data: JSON.stringify(obj),
                contentType: "application/json; charset=utf-8",
                headers: {
                    accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                },
                success: function (response) {
                    console.log(response);
                    if (response.status == 1) {

                        $("#dtStudentMarksUpdate tbody tr").remove();
                        var row = $("#dtStudentMarksUpdate thead tr").clone();
                        var sno = 0;

                        $.each(response.responseValue.examinationDetails, function (i) {

                            if (this.barcodeStatus == true) {
                                var barcode = "Yes";
                            }
                            else var barcode = "No";

                            sno++;
                            $('.td_sno', row).text(sno);
                            $('.td_barcode', row).html('<p style="font-size: 12px;text-align:left">' + barcode + '</p>');
                                $('.td_examname', row).html('<p style="font-size: 12px;text-align:left">' + this.examName + '</p>');
                                $('.td_papername', row).html('<p style="font-size: 12px;text-align:left">' + this.paperName + '</p>');

                                $('.td_maxmark', row).html('<p style="font-size: 12px;text-align:left">' + this.maxMark + '</p>');

                                $('.td_minmark', row).html('<p style="font-size: 12px;text-align:left">' + this.minMark + '</p>');
                               
                             //   $('.td_action', row).html('<a target="_blank" href="MDStudentList.html?id=' + btoa(this.id) + '">Student List</a>');
                            if (barcode === "Yes") {
                                $('.td_action', row).html('<a target="_blank" href="MDAddMarks.html?id=' + btoa(this.id) + '">Add Marks</a>');
                            }
                            else {
                                $('.td_action', row).html('<a target="" href="#"></a>');
                            }

                            $("#dtStudentMarksUpdate tbody").append(row);
                            row = $("#dtStudentMarksUpdate thead tr:last").clone();
                            $('#studentMarksUpdate').show();
                        });
                    }
                    else {
                        $("#dtStudentMarksUpdate tbody tr").remove();
                        $('#studentMarksUpdate').hide();
                    }
                }, complete: function () {
                }, error: function (error) {
                    alert(error.responseJSON);
                }, failure: function (data) {
                    console.log(data);
                }
            });
        }
   


    var clearAllControls = function () {
        $('#studentMarksUpdate').hide();
        $('#dtStudentMarksUpdate tbody tr').remove();
        $('#dtStudentMarksUpdate tbody tr').remove();
        clearControls();
    }
