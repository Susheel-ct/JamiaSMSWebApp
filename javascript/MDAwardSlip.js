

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
    $('#studentMarksUpdate').hide();

    if ($('#ddlSession').val() == "") {
        //alert("Please Provide Session!!");
        return false;
    }
    if ($('#ddlCourse').val() == "") {
      //  alert("Please Provide Course!!");
        return false;

    }
    if ($('#examType').val() == "") {
       // alert("Please Provide Exam Type!!");
        return false;
    }


    var obj = {
        courseId: $('#ddlCourse').val(),
        sessionId: $('#ddlSession').val(),
        examType: $('#examType').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }

    $.ajax({
        url: baseURL + "MdExaminationDetails/GetExaminationDetails",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlPaperList option').remove();
            $('#ddlPaperList').append($('<option value="">Select Paper*</option>'));
            $.each(data.responseValue.examinationDetails, function (i) {
                
                $('#ddlPaperList').append($('<option value="' + this.id + '">' + this.examName + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}



var getAwardSlip = function () {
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
        
    if ($('#ddlPaperList').val() == "") {
        alert("Please Provide Paper Tame!!");
        return false;
    }
            var obj = {
                courseId: $('#ddlCourse').val(),
                sessionId: $('#ddlSession').val(),
                examType: $('#examType').val(),
                examMainId: $('#ddlPaperList').val(),
                userId:JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $("#dtStudentMarksUpdate tbody tr").remove();
    $('#studentMarksUpdate').show();
            //console.log(obj);
            $.ajax({
                url: baseURL + "MdExaminationDetails/GetAwardList",
                method: "POST",
                data: JSON.stringify(obj),
                contentType: "application/json; charset=utf-8",
                headers: {
                    accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                },
                success: function (response) {
                    console.log(response);
                    if (response.status == 1) {

                        
                        var row = $("#dtStudentMarksUpdate thead tr:last").clone();
                        var sno = 0;
                        var val = response.responseValue.header[0];
                        $('#collegeName').text(val.college);
                        $('#courseName').text(val.course);
                        $('#session').text(val.session);
                        $('#paperName').text(val.paperName);

                        $.each(response.responseValue.awardList, function (i) {
                            
                            sno++;
                            $('.td_sno', row).text(sno);
                            $('.td_barcode', row).html('<p style="font-size: 12px;text-align:left">' + this.barcode + '</p>');
                            $('.td_enrolmentNo', row).html('<p style="font-size: 12px;text-align:left">' + this.enrollmentNo + '</p>');
                            $('.td_rollNo', row).html('<p style="font-size: 12px;text-align:left">' + this.rollNumber + '</p>');

                            $('.td_obtmark', row).html('<p style="font-size: 12px;text-align:left">' + this.obtainedMark + '</p>');
                            
                            $("#dtStudentMarksUpdate tbody").append(row);
                            row = $("#dtStudentMarksUpdate thead tr:last").clone();
                            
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



var printReport = function () {
  
    var divToPrint = document.getElementById('printarea');

    var newWin = window.open('', 'Print-Window');

    newWin.document.open();

    newWin.document.write('<html><body onload="window.print()">' + divToPrint.innerHTML + '</body></html>');
    // newWin.document.write('<table><tr><td>xdfd</td></tr></table>');


    //var contents = $("#printarea").html();
    //var frame1 = $('<iframe />');
    //frame1[0].name = "frame1";
    //frame1.css({ "position": "absolute", "top": "-1000000px" });
    //$("body").append(frame1);
    //var frameDoc = frame1[0].contentWindow ? frame1[0].contentWindow : frame1[0].contentDocument.document ? frame1[0].contentDocument.document : frame1[0].contentDocument;
    //frameDoc.document.open();
    ////Create a new HTML document.
    //frameDoc.document.write('<html><head><title>DIV Contents</title>');
    //frameDoc.document.write('</head><body>');
    ////Append the external CSS file.
    //frameDoc.document.write('<link href="style.css" rel="stylesheet" type="text/css" />');
    ////Append the DIV contents.
    //frameDoc.document.write(contents);
    //frameDoc.document.write('</body></html>');
    //frameDoc.document.close();
    //setTimeout(function () {
    //    window.frames["frame1"].focus();
    //    window.frames["frame1"].print();
    //    frame1.remove();
    //}, 500);

    newWin.document.close();

    setTimeout(function () { newWin.close(); }, 10);
}