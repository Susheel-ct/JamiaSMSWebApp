
var ViewTimeTableById = 0;

var ViewTimeTable = function () {

    var $myForm = $('#frmViewTimeTable');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }

    var obj = {
        fromDate: convertDate($('#txtFromDate').val()),
        toDate: convertDate($('#txtToDate').val()),
        studentId: JSON.parse(localStorage.getItem('userDetails')).userId
    }

    $.ajax({
        url: baseURL + "ViewTimeTable/getAllViewTimeTable",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.ViewTimeTable.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.responseValue != null) {
                if (response.status == 1) {
                    console.log(response.responseValue.viewTimeTable)
                    $("#dtViewTimeTableList tbody tr").remove();
                    var row = $("#dtViewTimeTableList thead tr").clone();
                    $.each(response.responseValue.viewTimeTable, function (i) {
                        $('.td_Srno', row).text(i + 1);
                        $('.td_Teacher', row).text(this.teacherName);
                        $('.td_Date', row).text(this.date);
                        $('.td_InTime', row).text(this.inTime);
                        $('.td_OutTime', row).text(this.outTime);
                        $('.td_Location', row).text(this.locationName);
                        $('.td_Subject', row).text(this.subjectName);
                        $('.td_Topic', row).text(this.topicName);
                        $("#dtViewTimeTableList tbody").append(row);
                        row = $("#dtViewTimeTableList thead tr:last").clone();
                    });
                }
                else {
                    alert(response.responseValue);
                }
            }
            else {
                $('#dtViewTimeTableList tbody').html("<tr><td colspan='4' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var emptyControls = function () {
    $("select#ddlLocation").val('0');
    $('input').val('');
    $("#dtViewTimeTableList tbody tr").remove();
}

function convertDate(inputFormat) {
    function pad(s) { return (s < 10) ? '0' + s : s; }
    var d = new Date(inputFormat);
    return [pad(d.getDate()), pad(d.getMonth() + 1), d.getFullYear()].join('/');
}
