var LocationMasterById = 0;
$(document).ready(function () {
    getCollegeList();
    getLocationList();
});
var getCollegeList = function () {
	var obj = {       
		userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CollegeMaster/GetAllCollege",
        method: "POST",
		data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCollege option').remove();
            $('#ddlCollege').append($('<option value="">College*</option>'));
            $.each(data.responseValue.collegeMaster, function () {
                $('#ddlCollege').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            SelectCollege();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var saveLocation = function () {
    if ($('#txtName').val().trim() == "") {
        alert("Please Provide Location Name Detail!!");
        return false;
    }
    var $myForm = $('#frmLocationMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        if ($('#btnSave').html() == 'Save') {
            securl = "LocationMaster/insertLocationMaster"
            var obj = {
                collegeId: $('#ddlCollege option:selected').val(),
                name: $('#txtName').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId
            }
        }
        else {
            securl = "LocationMaster/updateLocationMaster"
            obj = {
                collegeId: $('#ddlCollege option:selected').val(),
                name: $('#txtName').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: LocationMasterById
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
                    window.location.href = "../index.html";
                }
            },
            success: function (response) {
                if (response.status == 1) {
                    if ($('#btnSave').html() == 'Save') {
                        alert('Location Information Saved Successfully !!');
                    }
                    else {
                        alert('Location Information Updated Successfully !!');
                    }
                    getLocationList();
                    $('#txtName').focus();
                    clearControls();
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
}
var getLocationList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "LocationMaster/getAllLocationMaster",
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
            if (response.responseValue != null) {
                if (response.status == 1) {
                    $("#dtLocationList tbody tr").remove();
                    var row = $("#dtLocationList thead tr").clone();
                    $.each(response.responseValue.locationMaster, function (i) {
                        $('.td_srno', row).text(i + 1);
                        $('.td_LocationName', row).text(this.name);
                        $('.td_CollegeName', row).text(this.collegeName);
                        $('.td_action', row).html('<a href="javascript:;" onclick="getLocationMasterById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteLocationMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                        $("#dtLocationList tbody").append(row);
                        row = $("#dtLocationList thead tr:last").clone();
                    });
                }
                else {
                    alert(response.responseValue);
                }
            }
            else {
                $('#dtLocationList tbody').html("<tr><td colspan='4' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getLocationMasterById = function (id) {
    LocationMasterById = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "LocationMaster/getLocationMasterById",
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
                var val = response.responseValue.locationMaster[0];
                $('#ddlCollege').val(val.collegeId);
                $('#txtName').val(val.name);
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
var DeleteLocationMaster = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = {
                            id: id,
                            userId: JSON.parse(localStorage.getItem('userDetails')).userId
                        };
                        $.ajax({
                            url: baseURL + "LocationMaster/deleteLocationMaster",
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
                                    showSnackbar();
                                    resolve(response); // Resolve the promise with the response
                                    getLocationList();

                                } else {
                                    reject(response.responseValue); // Reject with the error message
                                }
                            },
                            error: function (error) {
                                reject('Error deleting item.'); // Reject with a generic error message
                                console.error(error);
                            }
                        });
                    }
                },
                No: {
                    text: 'No',
                    action: function () {
                        reject('User cancelled'); // Reject with a cancellation message
                    }
                }
            }
        });
    });
};





