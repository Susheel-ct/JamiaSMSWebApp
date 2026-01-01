

$(document).ready(function () {
    getSessionList();
    getCourseList();    
    
    getAllExamType();
  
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
            $('#ddlSession').append($('<option value="">--</option>'));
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

var getAllExamType = function () {

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "MdExaminationDetails/GetPaperType",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            // console.log(data);
            $('#paperType option').remove();
            $('#paperType').append($('<option value="">--</option>'));
            $.each(data.responseValue.paperType, function () {
                $('#paperType').append($('<option value="' + this.id + '">' + this.paperName + '</option>'));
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
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">--</option>'));
            $.each(data.responseValue.courseMaster, function (i) {
                if (data.responseValue.courseMaster[i].courseType == 2 || data.responseValue.courseMaster[i].courseType == 3 || data.responseValue.courseMaster[i].id == 2) {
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


var updateStudentBarcode = function () {

    if ($('#ddlSession option:selected').val() == "") {       
        alert("Please Provide Session Detail!!");
        return false;
    }

    if ($('#ddlCourse option:selected').val() == "") {       
        alert("Please Provide Course Detail!!");
        return false;
    }


    if ($('#ddlExamType option:selected').val() == "") {       
        alert("Please Provide Exam Type Detail!!");
        return false;
    }

    if ($('#paperType option:selected').val() == "") {       
        alert("Please Provide Paper Type Detail!!");
        return false;
    }
    if ($('#minMark').val() == "") {       
        alert("Please Provide Min Marks!!");
        return false;
    }
    if ($('#maxMark').val() == "") {
        alert("Please Provide Max Marks!!");
        return false;
    }
    //if ($('#txtPaperName').val() === "") {
    //    alert("Please Provide Paper Name!!");
    //    return false;
    //}
    if ($('#txtExamDate').val() === "") {
        alert("Please Provide Exam Date Detail!!");
        return false;
    }
    
   
    var stuId = document.getElementsByName("stuId[]");
    var barcode = document.getElementsByName("barcode[]");
    var absent = document.getElementsByName("absent[]");
    var marks = document.getElementsByName("marks[]");

    var jsonArr = [];

    if ($("input[name='ddlBarCode']:checked").val() == "1") {

        for (var i = 0; i < stuId.length; i++) {
            jsonArr.push({
                studentId: stuId[i].value,
                barcode: barcode[i].value || null,
                attendance: absent[i].value,
                mark: marks[i].value
                
            });
            console.log(jsonArr);
            if (barcode[i].value == '' && absent[i].value == 'P') {
                alert("Please Provide Everyone Barcode Details OR Assign Absent OR Assign Not Held !!");
                return false;
            }
            //if (marks[i].value == '') {
            //    alert("Please Provide Everyone Obtained Marks Details !!");
            //    return false;
            //}
        }
    }

    if ($("input[name='ddlBarCode']:checked").val() == "0") {

        for (var i = 0; i < stuId.length; i++) {
            jsonArr.push({
                studentId: stuId[i].value,               
                barcode: null,
                attendance: absent[i].value,
                mark: marks[i].value ||null
            });
            //if (marks[i].value == '') {
            //    alert("Please Provide Everyone Obtained Marks Details !!");
            //    return false;
            //}
        }
    }

    var barcodeDetails = JSON.stringify(jsonArr);

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,       
        courseId: $('#ddlCourse').val(),
        sessionId: $('#ddlSession').val(),
        paperTypeId: $('#paperType').val(),
        minMark: $('#minMark').val(),
        maxMark: $('#maxMark').val(),
        paperName: $('#txtPaperName').val()||null,
        examType: $('#ddlExamType').val(),
        barcodeStatus: $("input[name='ddlBarCode']:checked").val(),        
        dateOfExam: $('#txtExamDate').val(),
        dtBarcodeDetails: barcodeDetails

    }
    console.log(obj);
   // die();
    $.ajax({
        url: baseURL + "MdExaminationDetails/InsertExaminationDetails",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                alert('Updated Successfully !!');

                $('#dtStudentMarksReport tbody tr').remove();
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getStudentMarksReport = function () {
   
    var session = null;
    var course = null;  
    var examType = null;

    if ($('#ddlSession option:selected').val() != "") {
        session = $('#ddlSession option:selected').val();
    }
    else {
        alert("Please Provide Session Detail!!");
        return false;
    }

    if ($('#ddlCourse option:selected').val() != "") {
        course = $('#ddlCourse option:selected').val();
    }
    else {
        alert("Please Provide Course Detail!!");
        return false;
    }
  

    if ($('#ddlExamType option:selected').val() != "") {
        examType = $('#ddlExamType option:selected').val();
    }
    else {
        alert("Please Provide Exam Type Detail!!");
        return false;
    }
    
    var $myForm = $('#frmStudentMarksReport');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {         
            sessionId: session,
            courseId: course,          
            examType: examType            
        }
        $.ajax({
            url: baseURL + "MdExaminationDetails/GetAllStudentList",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (response) {
                console.log(response);
                if (response.status == 1) {
                    $('#dtStudentMarksReport').show();
                    $("#dtStudentMarksReport tbody tr").remove();
                    var row = $("#dtStudentMarksReport thead tr").clone();
                    //console.log(response);
                    var sno = 0;
                    $.each(response.responseValue.studentList, function (i) {
                        sno++;
                        $('.td_id', row).text(this.id);
                        $('.td_sno', row).text(sno);
                        $('.td_EnrollmentNo', row).text(this.enrollmentNo);
                        $('.td_StudentId', row).text(this.rollNumber);

                        $('.td_StudentIdText', row).html('<input type="hidden" class="col-md-12 inputFeild" name="stuId[]" value="' + this.id + '"/>');

                        $('.td_Name', row).text(this.name);
                        $('.td_barcode', row).html('<input type="password" class="col-md-12 inputFeild" name="barcode[]" value=""/>');
                        $('.td_obtMarks', row).html('<input type="number" class="col-md-12 inputFeild" name="marks[]" value=""/>');
                        $('.td_absent', row).html('<select class="col-md-12 inputFeild" name="absent[]"><option value="P">Present</option><option value="A">Absent</option><option value="D">Detained</option><option value="NH">Not Held</option></select>');

                       
                        //$('.td_Subject', row).text(this.subjectName);
                        //$('.td_MaxMarks', row).text(this.maxMarks);

                        $("#dtStudentMarksReport tbody").append(row);
                        row = $("#dtStudentMarksReport thead tr:last").clone();
                        $('#studentMarksReport').show();
                    });
                }
                else {
                    $("#dtStudentMarksReport tbody tr").remove();
                    $('#studentMarksReport').hide();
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

var clearAllControls = function () {
    clearControls();
    $('#studentMarksReport').hide();
}


