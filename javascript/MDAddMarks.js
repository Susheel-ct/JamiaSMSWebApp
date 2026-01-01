

$(document).ready(function () {
   
    getAllExamType();
   // getDetails();
    getExamList();
});


var url_string = window.location.href;
var url = new URL(url_string);
var encryptedsubId = url.searchParams.get("id");
var examId = atob(encryptedsubId);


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

var getExamList = function () {
    $("#dtStudentMarksUpdate tbody tr").remove();

            var obj = {               
                examMainId: examId,
                userId:JSON.parse(localStorage.getItem('userDetails')).userId
            }
            //console.log(obj);
            $.ajax({
                url: baseURL + "MdExaminationDetails/GetExaminationDetailsById",
                method: "POST",
                data: JSON.stringify(obj),
                contentType: "application/json; charset=utf-8",
                headers: {
                    accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                },
                success: function (response) {
                    //console.log(response);
                    if (response.status == 1) {

                        $("#dtStudentMarksUpdate tbody tr").remove();
                        var row = $("#dtStudentMarksUpdate thead tr").clone();
                        var sno = 0;

                        $.each(response.responseValue.studentDetails, function (i) { 
                         
                            sno++;
                            $('.td_sno', row).text(sno);
                            $('.td_barcode', row).html('<p style="font-size: 12px;text-align:left">' + this.barcode + '</p>');
                            //$('.td_stuname', row).html('<p style="font-size: 12px;text-align:left">' + this.studentName + '</p>');
                            //$('.td_rollno', row).html('<p style="font-size: 12px;text-align:left">' + this.rollNumber + '</p>');
                            //$('.td_StudentIdText', row).html('<input type="hidden" class="col-md-12 inputFeild" name="stuId[]" value="' + this.studentId + '"/>');
                            //$('.td_enrol', row).html('<p style="font-size: 12px;text-align:left">' + this.enrollmentNo + '</p>');
                            
                            // $('.td_barcode', row).html('<input type="password" class="col-md-12 inputFeild" value="' + this.barcode + '" name="barcode[]" value=""/>');
                            //$('.td_obtmark', row).html('<input type="number" class="col-md-12 inputFeild" value="' + this.obtainedMark + '" name="marks[]" value=""/>');

                            $('.td_barcode', row).html('<input type="password" class="col-md-12 inputFeild" value="" name="barcode[]" value=""/>');
                            $('.td_obtmark', row).html('<input type="number" class="col-md-12 inputFeild" value="" name="marks[]" value=""/>');
                            //$('.td_attendance', row).html('<select id="attendance'+this.id+'" class="col-md-12 inputFeild" name="absent[]"><option value="P">Present</option><option value="A">Absent</option><option value="D">Detained</option><option value="NH">Not Held</option></select>');
                            
                            $("#dtStudentMarksUpdate tbody").append(row);
                            row = $("#dtStudentMarksUpdate thead tr:last").clone();
                            $('#studentMarksUpdate').show();
                            $('#attendance' + this.id).val(this.attendance);
                        });

                        $.each(response.responseValue.examinationDetails, function (i) {

                            $('#paperType').val(this.paperTypeId);
                            $('#minMark').val(this.minMark);
                            $('#maxMark').val(this.maxMark);
                            $('#txtExamDate').val(this.dateOfExam);

                            //$('#dateofexam').html("<input id='txtExamDate' type='text' title='From date (DD/MM/YYYY)' onchange='dateCalender()' onmouseover='(this.type=`date`)' onmouseout='(this.type=`text`)' class='col-md-12 form-control' value='" + this.dateOfExam + "' />");

                            if (this.barcodeStatus == false) {
                                $('#no').prop("checked", true);
                                $('.td_barcode').hide();
                            }
                            if (this.barcodeStatus == true) {

                                $('#yes').prop("checked", true);
                                $('.td_barcode').show();
                            }


                            $('#txtPaperName').val(this.paperName);
                            $('#remark').val(this.remark);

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
   
var getDetails = function () {

    var obj = {
        examMainId: examId,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    //console.log(obj);
    $.ajax({
        url: baseURL + "MdExaminationDetails/GetExaminationDetailsById",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
          //  console.log(response);

            if (response.status == 1) {

                $.each(response.responseValue.examinationDetails, function (i) {
                  
                    $('#paperType').val(this.paperTypeId);
                    $('#minMark').val(this.minMark);
                    $('#maxMark').val(this.maxMark);                    
                    $('#dateofexam').html("<input id='txtExamDate' type='text' title='From date (DD/MM/YYYY)' onchange='dateCalender()' onmouseover='(this.type=`date`)' onmouseout='(this.type=`text`)' class='col-md-12 form-control' value='" + this.dateOfExam + "' />");
                    
                    if (this.barcodeStatus == false) {
                        $('#no').prop("checked", true);
                        $('.td_barcode').hide();
                    }
                    if (this.barcodeStatus == true) {

                        $('#yes').prop("checked", true);
                        $('.td_barcode').show();
                    }
                    

                    $('#txtPaperName').val(this.paperName);
                    $('#remark').val(this.remark);

                });
                
            }            
           
        }, complete: function () {
           
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var dateCalender = function () {

    //alert();
}

var updateDetails = function () {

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
    if ($('#txtPaperName').val() === "") {
        alert("Please Provide Paper Name!!");
        return false;
    }
    if ($('#txtExamDate').val() === "") {
        alert("Please Provide Exam Date Detail!!");
        return false;
    }


    //var stuId = document.getElementsByName("stuId[]");
    var barcode = document.getElementsByName("barcode[]");
    var absent = document.getElementsByName("absent[]");
    var marks = document.getElementsByName("marks[]");

    var jsonArr = [];

    if ($("input[name='ddlBarCode']:checked").val() == "1") {

        for (var i = 0; i < barcode.length; i++) {

            if (barcode[i].value == '') // && absent[i].value == 'P'
            {
                alert("Please Provide Everyone Barcode Details!!");
                return false;
            }
            if (marks[i].value == '') {
                alert("Please Provide Everyone Obtained Marks Details !!");
                return false;
            }

            jsonArr.push({
                studentId: null,
                barcode: barcode[i].value || null,
                attendance: null,
                mark: marks[i].value

            });
            console.log(jsonArr);
           
        }
    }

    //if ($("input[name='ddlBarCode']:checked").val() == "0") {

    //    for (var i = 0; i < stuId.length; i++) {
    //        jsonArr.push({
    //            studentId: stuId[i].value,
    //            barcode: null,
    //            attendance: absent[i].value,
    //            mark: marks[i].value
    //        });
    //        if (marks[i].value == '') {
    //            alert("Please Provide Everyone Obtained Marks Details !!");
    //            return false;
    //        }
    //    }
    //}

    var barcodeDetails = JSON.stringify(jsonArr);

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
       
        paperTypeId: $('#paperType').val(),
        minMark: $('#minMark').val(),
        maxMark: $('#maxMark').val(),
        paperName: $('#txtPaperName').val(),       
        barcodeStatus: $("input[name='ddlBarCode']:checked").val(),
        dateOfExam: $('#txtExamDate').val(),
        examMainId: examId,
        remark: $('#remark').val(),
        dtBarcodeDetails: barcodeDetails

    }
    console.log(obj);
   // die();
    $.ajax({
        url: baseURL + "MdExaminationDetails/UpdateExaminationDetails",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                alert('Updated Successfully !!');
                window.close();
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

