$(document).ready(function () {
    getCollegeList();
    getCourseList();
    getBatchList();
    getStudentList();
    getAutoCompleteList();
});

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
        }, complete: function () {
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
var getCollegeList = function () {


    var obj = {
        /* collegeId: $('#ddlCollege option:selected').val(),*/
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CollegeMaster/GetAllCollege",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCollege option').remove();

            $('#ddlCollege').append($('<option value="">College*</option>'));
            $.each(data.responseValue.collegeMaster, function () {
                $('#ddlCollege').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            //  alert();


        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getCourseList = function () {


    var obj = {
        collegeId: $('#ddlCollege option:selected').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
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

            $('#ddlCourse').append($('<option value="">Course*</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            //  alert();


        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getBatchList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {

            var sessionMaster = splitString(data.responseValue.sessionMaster);
            $('#ddlBatch option').remove();
            $('#ddlBatch').append($('<option value="">Batch*</option>'));
            $.each(sessionMaster, function () {
                $('#ddlBatch').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
function splitString(list) {
    var sessionArr = [];
    $.each(list, function (i) {
        var arr = this.session.split('-');

        sessionArr.push({
            id: this.id,
            session: arr[0]
        });
    });

    console.log(sessionArr);
    return sessionArr;
}

var getStudentList = function () {
  
    var dataObj = {
        batchId: $('#ddlBatch option:selected').val() || null,
        collegeId: $('#ddlCollege option:selected').val() || null,
        courseId: $('#ddlCourse option:selected').val()||null,
        scholarshipType: $('#ddlScholarshipType option:selected').val() || null,
        isApproveStatus: $('#ddlApproveStatus option:selected').val() || null,
        studentCode: $('#txtStudentCode').val().split('-')[0],
        dateFrom: $('#fromDate').val() || null,
        dateTo: $('#toDate').val()||null,

        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    //console.log(dataObj);
    $.ajax({
        url: baseURL + "ScholarshipApproval/GetAllStudentInfo",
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
                /*courseid = response.responseValue.studentCount[0].courseId;*/
                var textColor = '';
                $("#dtStudentlist tbody tr").remove();
                var row = $("#dtStudentlist thead tr").clone();
                $.each(response.responseValue.studentMaster, function (i) {



                    $('.td_sno', row).text(i + 1);
                    $('.td_name', row).text(this.studentName);
                    $('.td_Father', row).text(this.fatherName);
                    $('.td_StundentId', row).text(this.studentCode);
                    $('.td_Course', row).text(this.courseName);
                    $('.td_ScholarshipType', row).text(this.scholarshipType);
                    $('.td_ARemarks', row).text(this.isApproveRemarks);
                    $('.td_Rremarks', row).text(this.isCancelRemarks);
                    $('.td_status', row).text(this.applicationStatus);
                    $('.td_Amount', row).text(this.amount);
                    //textColor = this.applicationStatus;
                    //alert(textColor);
                    if (this.applicationStatus == 'Rejected') {
                        /* $('.td_Status').addClass('');*/
                        $('.td_status', row).addClass('redCell');
                    }
                    else if (this.applicationStatus == 'Approved') {
                        $('.td_status', row).addClass('greenCell');
                    }
                    else if (this.applicationStatus == 'Pending') {
                        $('.td_status', row).addClass('yellowCell');
                    }

                    $('.td_action', row).html('<a href="javascript:"; onclick="GetStudentAttachmentInfoById('+this.id+')"><i class="fa fa-eye"></i></a>');
                    $("#dtStudentlist tbody").append(row);
                    row = $("#dtStudentlist thead tr:last").clone();
                });
            }
            else {
                $("#dtStudentlist tbody tr").remove();
                alert("No Record Found");
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var GetStudentAttachmentInfoById = function (id) {
   

    var obj = {
        id:id
    }

    $.ajax({
        url: baseURL + "ScholarshipApproval/GetAttachmentDetails",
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
        }, complete: function () {
        },
        success: function (response) {
            //console.log(response);
            if (response.status == 1) {


                $.each(response.responseValue.studentMaster, function (i) {
                    if (this.fileUpload !='../ScholarshipApproveApplication/' ) {
                        window.open(this.fileUpload, "_blank");
                    }
                    else {
                        alert('Not Found');
                    }
                    
                   
                });
            }
            else {
                if (response.responseValue != null) {
                    alert(response.responseValue);
                }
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
    $('.td_action').hide();
    newWin.document.write('<html><body onload="window.print()">' + divToPrint.innerHTML + '</body></html>');
    $('.td_action').show();
    newWin.document.close();
}

var genratePdf = function (enhance) {
    const doc = new jsPDF('l', 'mm');
    $('.td_action').hide();
    doc.autoTable({
        html: '#dtStudentlist',
        theme: 'grid',
        tableWidth: 270,
        headStyles: { halign: 'center', valign: 'middle', fontStyle: 'bold', fillColor: [0, 0, 0], },
        didParseCell: enhance ? enhanceWordBreak : null,
    });

    doc.save('ScholarshipDetails.pdf');
    $('.td_action').show();
}

/**
 * Prevent AutoTable from breaking lines in the middle of words
 * by setting the minWidth to the longest word in the column
 * 
 * WARNING: this may cause the table to exceede the allowed width (just like in HTML)
 * and give a "can't fit page" console error, could be improved.
 */
function enhanceWordBreak({ doc, cell, column }) {
    if (cell === undefined) {
        return;
    }

    const hasCustomWidth = (typeof cell.styles.cellWidth === 'number');

    if (hasCustomWidth || cell.raw == null || cell.colSpan > 1) {
        return
    }

    let text;

    if (cell.raw instanceof Node) {
        text = cell.raw.innerText;
    } else {
        if (typeof cell.raw == 'object') {
            // not implemented yet
            // when a cell contains other cells (colSpan)
            return;
        } else {
            text = '' + cell.raw;
        }
    }

    // split cell string by spaces
    const words = text.split(/\s+/);

    // calculate longest word width
    const maxWordUnitWidth = words.map(s => Math.floor(doc.getStringUnitWidth(s) * 100) / 100).reduce((a, b) => Math.max(a, b), 0);
    const maxWordWidth = maxWordUnitWidth * (cell.styles.fontSize / doc.internal.scaleFactor)

    const minWidth = cell.padding('horizontal') + maxWordWidth;

    // update minWidth for cell & column

    if (minWidth > cell.minWidth) {
        cell.minWidth = minWidth;
    }

    if (cell.minWidth > cell.wrappedWidth) {
        cell.wrappedWidth = cell.minWidth;
    }

    if (cell.minWidth > column.minWidth) {
        column.minWidth = cell.minWidth;
    }

    if (column.minWidth > column.wrappedWidth) {
        column.wrappedWidth = column.minWidth;
    }
}
