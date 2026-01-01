
$(document).ready(function () {
    getThesisProgressDetailsByStudentId();
    getThesisProgressReport();
});
var count = 1

var getThesisProgressReport = function () {

    var obj = {
        studentId: JSON.parse(localStorage.getItem('userDetails')).userName,   //23574,
        studentThesisId: JSON.parse(localStorage.getItem('userDetails')).thesisId //55
    }
    $.ajax({
        url: baseURL + "ThesisProgressReport/getThesisProgressReport",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.thesisProgressForm.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                var val = response.responseValue.studentThesisProgress[0]; 
                $("#txtTitle").val(val.thesisTitle);
                $("#txtStudentName").val(val.studentName);
                $("#txtCguide").val(val.guidename);
                $("#txtCoGuide").val(val.coguide);
                
                //$("#dtThesisTimeSchedule tbody tr").remove();
                //var row = $("#dtThesisTimeSchedule thead tr").clone();
                $.each(response.responseValue.targetSchedule, function (i) {



                    $("#dtThesisTimeSchedule").append('<tr class="marks"><td class="td_Id" style="">' + this.id + '</td><td style="width:34%;text-align: left;padding-left: 5px;">' + this.timeschedule + '</td><td><input id="txtplanned' + count + '" type="text" class="form-control" /></td><td><input id="txtAchieved' + count +'" type="text" class="form-control" /></td></tr>');
                    console.log(this.timeschedule)
                    //$('.td_Id',row).text(this.id);
                    //$('.td_timeSchedule', row).text(this.timeschedule);


                    //$("#dtThesisTimeSchedule tbody").append(row);
                    //row = $("#dtThesisTimeSchedule thead tr:last").clone();
                    //$('#dtThesisTimeSchedule tbody').append(row);
                    //row = $("#dtThesisTimeSchedule thead tr:last").clone();
                    count++
                });

                //$("#spnEthicalDate").text(val.thesisTitle);
                //$("#spnProgressDate").text(val.thesisTitle);

            }
        },
        error: function (error) {
            alert(error.responseJSON)
        },
        failure: function (data) {
            console.log(data);
        }
    });
}

var insertThesisProgressDetails = function () {

    var dtDeatils = [];
    count = 1;
    $('#dtThesisTimeSchedule tbody tr').each(function (i) {
        dtDeatils.push({
            id: parseInt($(this).find('.td_Id').text()),
            planned: $('#txtplanned' + count + '').val(),
            achieved: $('#txtAchieved'+count+'').val()
        })
        //alert('#txtplanned'+count+'')
        //alert($(this).find('#txtplanned' + count + '').val())
        count++
    }
    );
   
    var obj = {
        studentId: JSON.parse(localStorage.getItem('userDetails')).userName,   //23574,
        studentThesisId: JSON.parse(localStorage.getItem('userDetails')).thesisId, //55
        ethicalApprovalDate: $('#txtEthicalDate').val(),
        progressDate: $('#txtProgressDate').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        targetSchedule: JSON.stringify(dtDeatils)
    }
   // alert(JSON.stringify(obj))
    $.ajax({
        url: baseURL + "ThesisProgressReport/insertThesisProgressForm",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.thesisProgressForm.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                localStorage.setItem("thesisFormId", (response.responseValue.studentId[0].thesisFormId));
                //var val = response.responseValue.studentId[0].thesisFormId;
                //alert(val);
                
                alert('Inserted Successfully !!');
                window.open("../pages/thesisProgressReport.html", "_balnk")
            }
           
        },
        complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}


var ResetAll = function () {
  
    $('#txtEthicalDate').val('');
    $('#txtProgressDate').val('');
    var dtDeatils = [];
    count = 1;
    $('#dtThesisTimeSchedule tbody tr').each(function (i) {
        dtDeatils.push({
            id: parseInt($(this).find('.td_Id').text()),
            planned: $('#txtplanned' + count + '').val(''),
            achieved: $('#txtAchieved' + count + '').val('')
        })
        //alert('#txtplanned'+count+'')
        //alert($(this).find('#txtplanned' + count + '').val())
        count++
    }
    );
}

var printPopUp = function () {
    
    var divToPrint = document.getElementById('printMe');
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

var getThesisProgressDetailsByStudentId = function () {
    var obj = {
        studentId: JSON.parse(localStorage.getItem('userDetails')).userName
    }
    $.ajax({
        url: baseURL + "ThesisProgressReport/GetThesisProgressDetailsByStudentId",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.thesisProgressForm.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtThesisDetails tbody tr').remove();
                var row = $('#dtThesisDetails thead tr').clone();
                $.each(response.responseValue.studentThesisProgress, function (i) {
                    
                    $('.td_Sno',row).text(i+1);
                    $('.td_title', row).text(this.thesisTitle);
                    $('.td_studentId', row).text(this.studentId);
                    $('.td_submitDate', row).text(this.submitDate);
                    $('.td_Action', row).html('<a href=""  style="color:#001dff" onclick="printThesisProgressReport('+this.id+')"><i  class="fa fa-print"></i></a>');
                    $('#dtThesisDetails tbody').append(row);
                    row = $('#dtThesisDetails thead tr:last').clone();
                });
            }

        },
        complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var printThesisProgressReport = function (id) {
    localStorage.setItem("thesisFormId", id);
    window.open("../pages/thesisProgressReport.html");
}
var uploadThesisProgressReport = function () {
    var timeStamp = new Date().getTime();
    var filePhoto = "";
    if ($('#myFile').val() != "") {
        filePhoto = timeStamp + '_' + $('#myFile').prop('files')[0].name.split('\\').pop();
    }
    alert(filePhoto);
    var obj = {
        studentId: JSON.parse(localStorage.getItem('userDetails')).userName,
        thesisDocument: filePhoto,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId

    }

    $.ajax({
        url: baseURL + "ThesisProgressReport/InsertThesisProgressReport",
        method: "POST",
        contentType: "application/json;  charset=utf-8",
        data: JSON.stringify(obj),
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.thesisProgressForm.href = "../index.html";
            }
        },
        success:function(response) {
            if (response.status == 1) {

                if ($('#myFile').val() != "") {

                    //var files = $('#filePhoto').get(0).files;
                    ////  var imageFile = new FormData();
                    //imageFile.append(files[0].name, files[0]);
                    var files = $('#myFile').get(0).files;
                    var imageFile = new FormData();
                    imageFile.append(files[0].name, files[0]);
                    $.ajax({
                        url: "../UploadThesisProgressReportHandler.ashx?timestamp=" + timeStamp,
                        async: false,
                        data: imageFile,
                        processData: false,
                        contentType: false,
                        type: 'POST',
                        success: function (data) {
                        },
                        error: function (errorData) {
                            $('.result-message').html("there was a problem uploading the file.").show();
                        }
                    });
                    alert('Record Saved Successfully !!');

                }
            }
        },

    });

}

var getUploadStudentDetails = function () {


    $.ajax({
        url: baseURL + "ThesisProgressReport/GetUploadedStudentDetails",
        method: "POST",
        contentType: "application/json; charset=utf-8",
        //data:JSON.stringify(data)
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.thesisProgressForm.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtstudnetDetails tbody tr').remove();
                var row = $('#dtstudnetDetails thead tr').clone();
                var sno = 0;
                $.each(response.responseValue.studentThesisProgress, function () {
                    sno++;
                    $('.td_sno',row).text(sno);
                    $('.td_studentId', row).text(this.studentId);
                    $('.td_Name', row).text(this.studentName);
                    $('.td_course', row).text(this.courseName);
                    $('.td_Guide', row).text(this.guidename);
                    $('.td_CoGuide', row).text(this.coguide);
                    $('.td_Action', row).html('<a href="' + this.document + '"><i class="fa fa-eye"></i><a><a href="' + this.document + '" download="' + this.studentName + '_' + this.studentId +'"><img src="' + this.document +'"   alt="N/A" width="40" height="40"/></a>');
                    $('#dtstudnetDetails tbody').append(row);
                    row = $('#dtstudnetDetails thead tr:last').clone();
                });
            }
        },
        error: function (error) {
            alert(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        }
    });
}