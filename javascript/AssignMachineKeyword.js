
var AssignMachineKeywordById = 0;
$(document).ready(function () {

    getMachineList();
    getAutoCompleteList();
});

var getMachineList = function (machineId) {
    var obj = {
        machineId: machineId,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "AssignMachineKeyword/getAllMachineList",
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
        success: function (data, headers) {
            $('#ddlMachineList option').remove();
            $('#ddlMachineList').append($('<option value="" disabled="disabled" selected>Machine</option>'));
            $.each(data.responseValue.machineList, function () {
                $('#ddlMachineList').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            if (machineId != null && machineId != "[object Object]") {
                $('#ddlMachineList').val(machineId);
            }
            else {
                $('#ddlMachineList').val("");
            }
            getAssignMachineKeywordList();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getAutoCompleteList = function () {
    var obj = {
        keyword: $("#txtKeyword").val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    var arrAvailableTags = [];
    $.ajax({
        url: baseURL + "AssignMachineKeyword/getAllAssignMachineKeyword",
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
                $.each(response.responseValue.assignMachineKeyword, function (i) {
                    arrAvailableTags[i] = this.keyword;
                });
            }
        }, complete: function () {
            $("#txtKeyword").autocomplete({
                source: arrAvailableTags
            });
            if ($("#txtKeyword").val() != "") {
            }
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var saveAssignMachineKeyword = function () {
    var $myForm = $('#frmAssignMachineKeyword');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            machineId: $('#ddlMachineList option:selected').val(),
            keyword: $('#txtKeyword').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        if ($('#btnSave').html() == 'Save') {
            securl = "AssignMachineKeyword/insertAssignMachineKeyword"

        }
        else {
            securl = "AssignMachineKeyword/updateAssignMachineKeyword";
            var id = "id";
            obj[id] = AssignMachineKeywordById;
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
                window.AssignMachineKeyword.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                if ($('#btnSave').html() == 'Save') {
                    alert('Saved Successfully!!');

                }
                else {
                    alert('Updated Successfully !!');
                }
                getAssignMachineKeywordList();
                $('#ddlMachineList').focus();
                clearControls();
                obj = null;
            }
            else {
                alert(response.message);
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var getAssignMachineKeywordList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "AssignMachineKeyword/getAllAssignMachineKeyword",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.AssignMachineKeyword.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.responseValue != null) {
                if (response.status == 1) {
                    $("#dtAssignMachineKeywordList tbody tr").remove();
                    var row = $("#dtAssignMachineKeywordList thead tr").clone();
                    $.each(response.responseValue.assignMachineKeyword, function (i) {
                        if (this.machineId != null) {
                            $('.td_Srno', row).text(i + 1);
                            $('.td_Machine', row).text(this.machine);
                            $('.td_Keyword', row).text(this.keyword);
                            $('.td_Action', row).html('<a href="javascript:;" onclick="getAssignMachineKeywordById(' + this.id + ',' + this.machineId + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteAssignMachineKeyword(' + this.id + ',' + this.machineId + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                            $("#dtAssignMachineKeywordList tbody").append(row);
                            row = $("#dtAssignMachineKeywordList thead tr:last").clone();
                        }
                    });
                }
                else {
                    alert(response.responseValue);
                }
            }
            else {
                $('#dtAssignMachineKeywordList tbody').html("<tr><td colspan='" + $("#dtAssignMachineKeywordList thead tr:first td").length + "' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
            if ($('#dtAssignMachineKeywordList tbody tr').length < 1) {
                $('#dtAssignMachineKeywordList tbody').html("<tr><td colspan='" + $("#dtAssignMachineKeywordList thead tr:first td").length + "' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getAssignMachineKeywordById = function (KeywordId, machineId) {
    var obj = {
        id: KeywordId,
        machineId: machineId,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "AssignMachineKeyword/getAssignMachineKeywordById",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.AssignMachineKeyword.href = "../index.html";
            }
        },
        success: function (response) {

            if (response.status == 1) {
                var val = response.responseValue.assignMachineKeyword[0];
                getMachineList(val.machineId);
                setTimeout(function () {
                    $('#txtKeyword').val(val.keyword);
                    $('#btnSave').html('Update')
                }, 0);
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
var DeleteAssignMachineKeyword = function (KeywordId, machineId) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: KeywordId,
                    machineId: machineId
                }
                $.ajax({
                    url: baseURL + "AssignMachineKeyword/deleteAssignMachineKeyword",
                    method: "POST",
                    data: JSON.stringify(obj),
                    contentType: "application/json; charset=utf-8",
                    headers: {
                        accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                    },
                    statusCode: {
                        401: function (response) {
                            window.AssignMachineKeyword.href = "../index.html";
                        }
                    },
                    success: function (response) {
                        if (response.status == 1) {
                            $.alert('Deleted Successfully !!');
                            getAssignMachineKeywordList();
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