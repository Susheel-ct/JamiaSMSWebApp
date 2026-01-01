var collegeId = 0;
$(document).ready(function () {
    getCountryList();
    getCollegeList();
    mobileValidation();
    phoneValidation();
    getCurrency();
});
var mobileValidation = function () {
    $("#txtmobileno").keypress(function (e) {
        if (e.which != 8 && e.which != 0 && (e.which < 48 || e.which > 57)) {
            alert('Digits Only');
            return false;
        }
    });
}
var phoneValidation = function () {
    $("#txtphoneno").keypress(function (e) {
        if (e.which != 8 && e.which != 0 && (e.which < 48 || e.which > 57)) {
            alert('Digits Only');
            return false;
        }
    });
}
var getCountryList = function () {
    $.ajax({
        url: baseURL + "CountryStateCity/GetAllCountry",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlcountry option').remove();
            $.each(data.responseValue.countries, function () {
                $('#ddlcountry').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            $('#ddlcountry').val(101);
        }, complete: function () {
            getStateList();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getStateList = function (stateId, cityId) {
    var obj = {
        id: $('#ddlcountry option:selected').val()
    }
    $.ajax({
        url: baseURL + "CountryStateCity/GetStatesByCountryId",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlstate option').remove();
            $('#ddlstate').append($('<option value=""> -- Select --</option>'));
            $.each(data.responseValue.states, function () {
                $('#ddlstate').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            if (stateId) {
                if (cityId) {
                    $('#ddlstate').val(stateId).change(getCityList(stateId, cityId));
                }
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getCityList = function (state, city) {
    var state;
    if (state) {
        if (city) {
            state = state;
        }
    }
    else {
        state = $('#ddlstate option:selected').val();
    }
    var obj = {
        id: state
    }
    $.ajax({
        url: baseURL + "CountryStateCity/GetCitiesByStateId",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlcity option').remove();
            $('#ddlcity').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.cities, function () {
                $('#ddlcity').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            if (state) {
                if (city) {
                    $('#ddlcity').val(city);
                }
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//----------- Bind Currency----------
var getCurrency = function () {
    $.ajax({
        url: baseURL + "CurrencyMaster/GetAllCurrency",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCurrency option').remove();
            $('#ddlCurrency').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.currencyMaster, function () {
                $('#ddlCurrency').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//----------- End Currency----------
var saveCollege = function () {
    if ($('#txtname').val().trim() == "") {
        alert("Please Provide Name Detail!!");
        return false;
    }
    if ($('#txtbranchName').val().trim() == "") {
        alert("Please Provide Branch Detail!!");
        return false;
    }
    if ($('#txtemail').val().trim() == "") {
        alert("Please Provide email Detail!!");
        return false;
    }
    if ($('#txtmobileno').val().trim() == "") {
        alert("Please Provide Mobile Detail!!");
        return false;
    }
    if ($('#ddlCurrency').val().trim() == "") {
        alert("Please Provide Currency Detail!!");
        return false;
    }
    if ($('#txtcode').val().trim() == "") {
        alert("Please Provide Code Detail!!");
        return false;
    }
    if ($('#txtAddress').val().trim() == "") {
        alert("Please Provide Address Detail!!");
        return false;
    }
    var $myForm = $('#frmCollegeMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var timeStamp = Date.parse(new Date());
        var logo = null;
        if ($('#fulogo').val() != "") {
            logo = timeStamp + "_" + $('#fulogo').prop('files')[0].name;
        }

        var obj = {
            name: $('#txtname').val(),
            branchName: $('#txtbranchName').val(),
            country: $('#ddlcountry option:selected').val(),
            state: $('#ddlstate option:selected').val(),
            city: $('#ddlcity option:selected').val(),
            email: $('#txtemail').val(),
            mobileNo: $('#txtmobileno').val(),
            phone: $('#txtphoneno').val(),
            currencyId: $('#ddlCurrency option:selected').val(),
            code: $('#txtcode').val(),
            address: $('#txtAddress').val(),
            faxNo: $('#txtFax').val(),
            logo: logo,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            id: collegeId
        }
        $.ajax({
            url: baseURL + "CollegeMaster/InsertCollegeMaster",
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
                    collegeId = 0;

                    var fileInput = $('#fulogo');
                    var fileData = fileInput.prop("files")[0];
                    var formData = new window.FormData();
                    formData.append("file", fileData);
                    $.ajax({
                        url: "../FileUploadHandler.ashx?timestamp=" + timeStamp,
                        data: formData,
                        processData: false,
                        contentType: false,
                        type: 'POST',
                        success: function (data) {
                        },
                        error: function (errorData) {
                            $('.result-message').html("there was a problem uploading the file.").show();
                        }
                    });

                    if ($('#btnSave').html() == 'Save') {
                        alert('Saved Successfully !!');
                    }
                    else {
                        alert('Updated Successfully !!');
                    }
                    clearControls();
                    getCollegeList();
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
var getCollegeList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CollegeMaster/GetAllCollege",
        method: "POST",
		data :JSON.stringify(obj),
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
                $("#dtCollegeList tbody tr").remove();
                var row = $("#dtCollegeList thead tr").clone();
                $.each(response.responseValue.collegeMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_collegeName', row).text(this.name);
                    $('.td_branchName', row).text(this.branchName);
                    $('.td_country', row).text(this.country);
                    $('.td_state', row).text(this.state);
                    $('.td_city', row).text(this.city);
                    $('.td_email', row).text(this.email);
                    $('.td_mobileNo', row).text(this.mobileNo);
                    $('.td_phoneNo', row).text(this.phone);
                    $('.td_Currency', row).text(this.currency);
                    $('.td_Code', row).text(this.code);
                    $('.td_Add', row).text(this.address);
                    $('.td_Fax', row).text(this.faxNo);
                    //$('.td_logo', row).html('<a href="../Attachments/' + this.logo + '" target="_blank">' + this.logo + '</a>')
                    $('.td_logo', row).html('<img src="../Attachments/' + this.logo + '"/>')
                    $('.td_action', row).html('<a href="javascript:"; onclick="getCollegeById(' + this.id + ')"><img src="../images/edit.png" title="Edit"></a>  <a href="javascript:"; onclick="DeleteCollegeMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtCollegeList tbody").append(row);
                    row = $("#dtCollegeList thead tr:last").clone();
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
var getCollegeById = function (id) {
    collegeId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "CollegeMaster/GetCollegeById",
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
                var val = response.responseValue.collegeMaster[0];
                $('#hdnId').val(val.id);
                $('#txtname').val(val.name);
                $('#txtbranchName').val(val.branchName);
                $('#ddlcountry').val(val.country);
                $('#ddlstate').val(val.state).change(getCityList(val.state, val.city));
                $('#txtemail').val(val.email);
                $('#txtmobileno').val(val.mobileNo);
                $('#txtphoneno').val(val.phone);
                $('#ddlCurrency').val(val.currencyId);
                $('#txtcode').val(val.code);
                $('#txtAddress').val(val.address),
                $('#txtFax').val(val.faxNo),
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
//------------- File Validation ----
function validateFileType() {
    var fulogo = document.getElementById("fulogo").value;
    var idxDot = fulogo.lastIndexOf(".") + 1;
    var extFile = fulogo.substr(idxDot, fulogo.length).toLowerCase();
    if (extFile == "jpg" || extFile == "jpeg" || extFile == "png" || extFile == "gif") {
        //TO DO
    } else {
        alert("Only jpg/jpeg/png/gif files are allowed!");
        $('#fulogo').val(null);
    }
}
var DeleteCollegeMaster = function (id) {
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
                            url: baseURL + "CollegeMaster/DeleteCollegeMaster",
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
                                    getCollegeList();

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










