var HolidayMasterById = 0;

$(document).ready(function () {
    getHolidayList();
});

var saveHoliday = function () {
    var $myForm = $('#frmHolidayMaster');
    //if (!$myForm[0].checkValidity()) {
    //    $('<input type="submit">').hide().appendTo($myForm).click().remove();
    //    return;
    //}
    //else {
        if ($('#btnSave').html() == 'Save') {
            securl = "HolidayMaster/insertHolidayMaster"
            var obj = {
                //date: convertDate($('#txtDate').val()),
                date: $('#txtDate').val(),
                name: $('#txtName').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId
            }
        }
        else {
            securl = "HolidayMaster/updateHolidayMaster"//controller/action//
            obj = {
                //date: convertDate($('#txtDate').val()),
                date: $('#txtDate').val(),
                name: $('#txtName').val(),
             
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: HolidayMasterById
            }
        }
        $.ajax({
            url: baseURL + securl,
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            statusCode: {
                401: function (response) {
                    window.HolidayMaster.href = "../index.html";
                }
            },
            success: function (response) {
              
                    if ($('#btnSave').html() == 'Save') {


                        alert('Holiday Saved Successfully !!');
                    }
                    else {
                        alert('Holiday Updated Successfully !!');
                    }
                    //getHolidayList();
                    $('#txtDate').focus();
                    $('#txtName').focus();
                clearControls();
                getHolidayList();
               
               
            }, complete: function () {
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }

var getHolidayList = function () {
    $.ajax({
        url: baseURL + "HolidayMaster/getAllHolidayMaster",//controller/action//
        method: "POST",
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.HolidayMaster.href = "../index.html";
            }
        },
        success: function (response) {
            console.log()
            if (response.responseValue != null) {
                if (response.status == 1) {
                    $("#dtHolidayList tbody tr").remove();
                    var row = $("#dtHolidayList thead tr").clone();
                    $.each(response.responseValue.holidayMaster, function (i) {
                        $('.td_srno', row).text(i + 1);
                        $('.td_Date', row).text(this.holidayDate);
                        $('.td_Holiday', row).text(this.holidayName);
                        $('.td_action', row).html('<a href="javascript:;" onclick="getHolidayMasterById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteHolidayMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                        $("#dtHolidayList tbody").append(row);
                        row = $("#dtHolidayList thead tr:last").clone();
                    });
                }
                else {
                    alert(response.responseValue);
                }
            }
            else {
                $('#dtHolidayList tbody').html("<tr><td colspan='4' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getHolidayMasterById = function (id) {
    HolidayMasterById = id
    var obj = {
        id: id,
         userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }

    $.ajax({
        url: baseURL + "HolidayMaster/getHolidayMasterById",//controller/action//
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.HolidayMaster.href = "../index.html";
            }
        },
        success: function (response) {

            if (response.status == 1) {

                var val = response.responseValue.holidayMaster[0];
                //date: convertDate($('#txtDate').val()),
                $('#txtDate').val(val.holidayDate);
                $('#txtName').val(val.holidayName);
               
                
                
                //alert(val.date);
                $('#btnSave').html('Update');
            }
            else {
                alert(response.responseValue);
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var DeleteHolidayMaster = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id,
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId
                }
                $.ajax({
                    url: baseURL + "HolidayMaster/deleteHolidayMaster",//controller/action//
                    method: "POST",
                    data: JSON.stringify(obj),
                    contentType: "application/json; charset=utf-8",
                    headers: {
                        accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                    },
                    statusCode: {
                        401: function (response) {
                            window.HolidayMaster.href = "../index.html";
                        }
                    },
                    success: function (response) {
                        if (response.status == 1) {
                            $.alert('Holiday Deleted Successfully !!');
                            getHolidayList();
                        }
                        else {
                            alert(response.responseValue);
                        }
                    }, complete: function () {
                    }, error: function (error) {
                        alert(error.responseJSON);
                    }, failure: function (data) {
                        console.log(data);
                    }
                });
            }, cancel: function () {
            }
        }
    });
}
function convertDate(inputFormat) {
    function pad(s) { return (s < 10) ? '0' + s : s; }
    var d = new Date(inputFormat);
    return [pad(d.getDate()), pad(d.getMonth() + 1), d.getFullYear()].join('/');
}