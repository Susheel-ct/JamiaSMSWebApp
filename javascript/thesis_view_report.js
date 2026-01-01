$(document).ready(function () {
    getBatchList();
     getThesisList();
   
    getStudentThesis();
});
//----------Get Thesis List------------//
var getThesisList = function () {
    var obj = {
        userid:JSON.parse(localStorage.getItem("userDetails")).userid
    }
    $.ajax({
        url: baseURL + "thesisStudentAssign/GetThesisList",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json;charset=UTF-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            $('#ddlThesis option').remove();
            $('#ddlThesis').append('<option value="">All</option>');
            $.each(response.responseValue.getThesisList,function () {
                $('#ddlThesis').append('<option value="' + this.id + '">' + this.title + '</option>');
            });
        },
        complete: function () {
        },
        error: function (error) {
            alert(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        }
    });
}
//-----------------Get Batch List------------------//
var getBatchList = function () {
    var obj = {
        userid: JSON.parse(localStorage.getItem("userDetails")).userid
    }
    $.ajax({
        url: baseURL + "thesisStudentAssign/getBatchList",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json;charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            $('#ddlBatch option').remove();
            $('#ddlBatch').append('<option value="">All</option>');
            $.each(response.responseValue.getBatchList, function () {
                $('#ddlBatch').append('<option value="' + this.batchId + '">' + this.batchId + '</option>');
            });
        },
        complete: function () {
        },
        error: function (error) {
            alert(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        }
    });
}
//-------Get Student Thesis Details-------//
var getStudentThesis = function () {
    var obj = {
        userid: JSON.parse(localStorage.getItem("userDetails")).userid
    }
    $.ajax({
        url: baseURL + "thesisStudentAssign/GetStudentThesisDetails",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json;charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            console.log(response);
            if (response.status == 1) {
                $("#viewThesis tbody tr").remove();
                var row = $("#viewThesis thead tr").clone();
                $.each(response.responseValue.studentThesisDetails, function (i) {
                    $('.td_sno',row).text(i + 1);
                    $('.td_student',row).text(this.student_Name);
                    $('.td_batch',row).text(this.batch);
                    $('.td_guideName',row).text(this.guidename);
                    $('.td_coGuideName',row).text(this.coguide);
                    $('.td_thesisTopic',row).text(this.thesistopic);
                    $('.td_duration',row).text(this.duration);
                    $('.td_startDate',row).text(this.startdate);
                    $('.td_completion',row).text(this.submissiondate);
                    $('.td_totalSample',row).text(this.sampleqty);
                    $('.td_totalAchivedSample', row).text(this.totalAchivedSample);
                    $('.td_sampleType', row).text(this.sampleType);
                    $('.td_action', row).html('<div style="width:100px"><a href="thesisStudentAssign.html"; onclick="UpdatestudentThesiById(' + this.id + ')" ><img src="../images/edit.png" title="Update Student Thesis Details"></a> &nbsp <a href="javascript:"; onclick="ThesisProgressReport(' + this.id + ')"><img src="../images/opened-eye.png" title="Show Thesis Progress Report"></a></div>');
                    $("#viewThesis tbody").append(row);
                    row = $("#viewThesis thead tr:last").clone();
                });
                //---Get Student Thesis Print--//
                $("#viewPrintThesis tbody tr").remove();
                var row2 = $("viewPrintThesis thead tr").clone();
                $.each(response.responseValue.studentThesisDetails, function (i) {
                    $('.td_Sno', row2).text(i + 1);
                    $('.td_Student', row2).text(this.student_Name);
                    $('.td_Batch', row2).text(this.batch);
                    $('.td_GuideName', row2).text(this.guidename);
                    $('.td_CoGuideName', row2).text(this.coguide);
                    $('.td_ThesisTopic', row2).text(this.thesistopic);
                    $('.td_Duration', row2).text(this.duration);
                    $('.td_StartDate', row2).text(this.startdate);
                    $('.td_Completion', row2).text(this.submissiondate);
                    $('.td_TotalSample', row2).text(this.sampleqty);
                    $('.td_SampleType', row2).text(this.sampleType);
                    $('#viewPrintThesis tbody').append(row2);
                    row2 = $("#viewPrintThesis thead tr:last").clone();
                });
            }
            else {
                $("#viewThesis tbody tr").remove();
                $("viewPrintThesis tbody tr").remove();
            }
        },
        complete: function () {
        },
        error: function (error) {
            alert(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        },
    });
}
//------Update Student Thesis-------//
var UpdatestudentThesiById = function (id) {
    localStorage.getItem('btnSubmit');
    localStorage.getItem('btnUpdate');
    localStorage.setItem("studentId", id);
}
//-------Show Thesis progress Report in Modal Popup----------------//
var ThesisProgressReport = function (id) {
    var obj = {
        userId: JSON.parse(localStorage.getItem("userDetails")).userId,
        id:id
    }
    $.ajax({
        url: baseURL + "thesisStudentAssign/GetThesisProgressReport",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json;charset=utf-8",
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
                    $('#dtThesisReport1 tbody tr').remove();
                    var val = response.responseValue.thesisProgressReport[0];
                    $('.thesisTitle').text(val.thesistopic);
                    $('.lblStudent').text(val.student_Name);
                    $('.lblDepartment').text(val.department);
                    $('.lblDuration').text(val.duration);
                    var row = $('#dtThesisReport1 thead tr').clone();
                    $.each(response.responseValue.thesisProgressReport, function (i) {
                        $('.td_sno', row).text(i + 1);
                        $('.td_totalSample', row).text(this.totalSample);
                        $('.td_achievedSample', row).text(this.sampleAchieved);
                        $('.td_patientID', row).text(this.patientNumber);
                        $('.td_sampleCollectionDate', row).text(this.sampleCollectionDate);
                        $('.td_sampleAnalysis', row).text(this.sampleAnalysis);
                        $("#dtThesisReport1 tbody").append(row);
                        row = $("#dtThesisReport1 thead tr:last").clone();
                      
                    });
                    $('#modalThesisProgressReport').modal('show');
                }
            },
            complete: function () {
            },
            error: function (error) {
                alert(error.responseJSON);
            },
            failure: function (data) {
                console.log(data);
            },
        });
}
//------------Print Thesis Progress Report---------------------//
var printReport = function () {
    var divToPrint = document.getElementById('printArea');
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
    setTimeout(function () { newWin.close(); }, 10);
}
//--------------Print All---------------//
var printAll = function () {
    var divToPrint = document.getElementById('printAreaForAll');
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
    setTimeout(function () { newWin.close(); }, 10);  
}
//-------------Search---------------//
var myFunction = function () {
    $("#txtsearch").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#viewThesis tr").filter(function () {
            $(this).toggle($(this).text()
                .toLowerCase().indexOf(value) > -1)
        });
    });
}
//-----------Filter ddls--------------//
var filter = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem("userDetails")).userId,
        duration: $('#ddlDuration option:selected').val(),
        batch: $('#ddlBatch option:selected').val(),
        title: $('#ddlThesis option:selected').val()
    }
    $.ajax({
        url: baseURL + "thesisStudentAssign/getFilterData",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json;charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $("#viewThesis tbody tr").remove();
                var row = $("#viewThesis thead tr").clone();
                $.each(response.responseValue.getFilterData, function (i) {
                    $('.td_sno', row).text(i + 1);
                    $('.td_student', row).text(this.student_Name);
                    $('.td_batch', row).text(this.batch);
                    $('.td_guideName', row).text(this.guidename);
                    $('.td_coGuideName', row).text(this.coguide);
                    $('.td_thesisTopic', row).text(this.thesistopic);
                    $('.td_duration', row).text(this.duration);
                    $('.td_startDate', row).text(this.startdate);
                    $('.td_completion', row).text(this.submissiondate);
                    $('.td_totalSample', row).text(this.sampleqty);
                    $('.td_sampleType', row).text(this.sampleType);
                    $('.td_action', row).html('<div style="width:100px"><a href="thesisStudentAssign.html"; onclick="UpdatestudentThesiById(' + this.id + ')" ><img src="../images/edit.png" title="Update Student Thesis Details"></a> &nbsp <a href="javascript:"; onclick="ThesisProgressReport(' + this.id + ')"><img src="../images/opened-eye.png" title="Show Thesis Progress Report"></a></div>');
                    $("#viewThesis tbody").append(row);
                    row = $("#viewThesis thead tr:last").clone();
                });
            }
        },
        complete: function () {
        },
        error: function (error) {
            alert(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        }
    });
}
//----------Batch Wise Thesis---------------//
var batchWiseThesis = function () {
        var obj = {
            userId:JSON.parse(localStorage.getItem("userDetails")).userId,
            batch:$('#ddlBatch option:selected').val()
        }
    $.ajax({
        url: baseURL + "thesisStudentAssign/getBatchWiseThesis",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json;charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function () {
            if (response.status == 1) {
                $("#viewThesis tbody tr").remove();
                var row = $("#viewThesis thead tr").clone();
                $.each(response.responseValue.getFilterData, function (i) {
                    $('.td_sno', row).text(i + 1);
                    $('.td_student', row).text(this.student_Name);
                    $('.td_batch', row).text(this.batch);
                    $('.td_guideName', row).text(this.guidename);
                    $('.td_coGuideName', row).text(this.coguide);
                    $('.td_thesisTopic', row).text(this.thesistopic);
                    $('.td_duration', row).text(this.duration);
                    $('.td_startDate', row).text(this.startdate);
                    $('.td_completion', row).text(this.submissiondate);
                    $('.td_totalSample', row).text(this.sampleqty);
                    $('.td_sampleType', row).text(this.sampleType);
                });
                $('#modalBatchWiseThesis').modal('show');
            }
        },
        complete: function () {
        },
        error: function (error) {
            alert(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        }

    });
}



