
var StudentThesisProgressById = 0;
var checkPaitentId = 0;
$(document).ready(function () {
    $('#pIdMessage').hide();
    getStudentThesisById();
    $('#txtPatient').on('blur', CheckPaitentId);
    $('#txtSampleCollectionDate').on('change', getAllStudentThesisProgress);
    $('#ddlPaitientTypeId').on('change', CheckPaitentId);
    $("#filePhoto").hide();
    $("#lblForm").hide();
});

var displayControls = function () {
    //alert();
    var value = $("#ddlPaitientTypeId").val();
    $("#filePhoto").hide();
    $("#lblForm").hide();
    $("#txtPatient").attr("required", true);

    if (value == 4 || value == 5) {
        //alert("abc");
        $("#filePhoto").show();
        $("#lblForm").show();
        $("#txtPatient").attr("required", false);
        $("#txtPatient").hide();
        $("#lblPid").hide();
    }
    else {
        //alert("FALSE")
        $("#filePhoto").hide();
        $("#lblForm").hide();
        $("#txtPatient").attr("required", true);
        $("#txtPatient").show();
        $("#lblPid").show();
    }
}
var getPatientList = function () {
    $('#pIdMessage').hide();
    if ($('#txtPatient').val() == '' || $('#txtPatient').val().length <=2 || $('#ddlPaitientTypeId :selected').val() == '') {
        return;
    }
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        pTypeId: $('#ddlPaitientTypeId :selected').val(),
        pId: $('#txtPatient').val()
    };
    var arrAvailableTags = [];
    $.ajax({
        url: baseURL + "StudentThesisProgress/GetPatientList",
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
                $.each(response.responseValue.studentThesis, function (i) {
                    arrAvailableTags[i] = this.paitentName;
                });
            }
        }, complete: function (response) {
            console.log(arrAvailableTags);
            $("#txtPatient").autocomplete({
                source: arrAvailableTags
            });
            if ($("#txtPatient").val() != "") {
            }
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};

var getStudentThesisById = function () {
    var $myForm = $('#frmStudentThesisProgress');
    var enrollmentNo = '';
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            studentThesisId: JSON.parse(localStorage.getItem('userDetails')).thesisId,
            studentId: JSON.parse(localStorage.getItem('userDetails')).userName
        };
    }
    $.ajax({
        url: baseURL + "StudentThesisProgress/getStudentThesisById",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                var val = response.responseValue.studentThesis[0];
                $('#txtThesisTitle').val(val.thesisTitle);
                $('#lblGuide').text(val.guidename);
                $('#txtCoGuide').text(val.coguide);
                $('#lblStartDate').text(val.startDate);
                $('#lblDuration').text(val.duration);
                $('#lblSubmissionDate').text(val.submissionDate);
                $('#txtSampleName').val(val.sampleType);
                $('#txtTotalSample').val(val.totalSample);
            }
            else {
                alert(response.message);
            }
        }, complete: function () {
            getAllStudentThesisProgress();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};

var saveStudentThesisProgress = function () {
    console.log($('#ddlPaitientTypeId :selected').val())
    var $myForm = $('#frmStudentThesisProgress1');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        CheckPaitentId();
        if (checkPaitentId == 1) {
            $('#pIdMessage').show();
            $('#txtPatient').focus();
            return;
        }
        var timeStamp = new Date().getTime();
        var filePhoto = "";
        if ($('#filePhoto').val() != "") {
            filePhoto = timeStamp + '_' + $('#filePhoto').prop('files')[0].name.split('\\').pop();
        }
        var obj = {
            studentThesisId: JSON.parse(localStorage.getItem('userDetails')).thesisId,
            pTypeId: $('#ddlPaitientTypeId :selected').val(),
            pId: $('#txtPatient').val().split('-')[0],
            sampleAchieved: $('#txtAchievedSample').val(),
            sampleTest: $('#txtSampleTest').val(),
            sampleCollectionDateTime: convertDate($('#txtSampleCollectionDateTime').val()),
            sampleAnalysis: $('#txtSampleAnalysis').val(),
            remark: $('#txtRemark').val(),
            formAttachment: filePhoto,
            progressStatus: $('#ddlProgressStatus option:selected').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            samplingMachine: $('#ddlSamplingMachine').val()
        };
        if ($('#btnSave').html() == 'Save') {
            securl = "StudentThesisProgress/insertStudentThesisProgress";

        }
        else {
            securl = "StudentThesisProgress/updateStudentThesisProgress";
            var id = "id";
            obj[id] = StudentThesisProgressById;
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
                window.StudentThesisProgress.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                if ($('#btnSave').html() == 'Save') {
                    if ($('#filePhoto').val() != "") {

                        //var files = $('#filePhoto').get(0).files;
                        ////  var imageFile = new FormData();
                        //imageFile.append(files[0].name, files[0]);
                        var files = $('#filePhoto').get(0).files;
                        var imageFile = new FormData();
                        imageFile.append(files[0].name, files[0]);
                        $.ajax({
                            url: "../thesisAttachmentHandler.ashx?timestamp=" + timeStamp,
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
                    else {
                        alert('Record Updated Successfully !!');
                    }
                    clearAllControls();
                    obj = null;
                }
                else {
                    alert(response.message);
                }
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};

var getAllStudentThesisProgress = function () {

    var obj = {
        studentThesisId: JSON.parse(localStorage.getItem('userDetails')).thesisId,
        studentId: JSON.parse(localStorage.getItem('userDetails')).userName
    }
    if ($("#txtSampleCollectionDate").val() != 'undefined' && $("#txtSampleCollectionDate").val() != '') {
        obj['sampleCollectionDateTime'] = convertDate($("#txtSampleCollectionDate").val());
    }
    $.ajax({
        url: baseURL + "StudentThesisProgress/getAllStudentThesisProgress",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.StudentThesisProgress.href = "../index.html";
            }
        },
 beforeSend: function () {
            $('.loader-row').show();
            $('.loader').show();

        },
        success: function (response) {
            if (response.responseValue != null) {
                if (response.status == 1) {
$('.loader-row').hide();
                    $('.loader').hide();
                    var val = response.responseValue.studentThesisProgress[0];
                    $('#txtLastSampleAchieved').val(val.lastSampleAchieved);
                    $("#dtStudentThesisProgressList tbody tr").remove();
                    var row = $("#dtStudentThesisProgressList thead tr").clone();
                    $.each(response.responseValue.studentThesisProgress, function (i) {
                        $('.td_Srno', row).text(i + 1);
                        $('.td_AchievedSample', row).text(this.sampleAchieved);
                        $('.td_SampleTest', row).text(this.sampleTest);
                        $('.td_Patient', row).text(this.paitentName);
                        $('.td_SampleAnalysis', row).text(this.sampleAnalysis);
                        $('.td_SampleCollectionDate', row).text(this.sampleCollectionDateTime);
                        $('.td_Remark', row).text(this.remark);
                        $('.td_SamplingMachine', row).text(this.samplingMachine);
                        $('.td_Action', row).html('<a href="javascript:"; onclick="GetPaitentInfoById(\'' + this.ptId + '\',' + this.pTypeId +')" ><img src="../images/opened-eye.png" title="View Patient Personal Information"></a> &nbsp;<a href="javascript:;" onclick="getStudentThesisProgressById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteStudentThesisProgress(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                        $("#dtStudentThesisProgressList tbody").append(row);
                        row = $("#dtStudentThesisProgressList thead tr:last").clone();
                    });
                }
                else {
                    alert(response.responseValue);
                }
            }
            else {
                $('#dtStudentThesisProgressList tbody').html("<tr><td colspan='" + $("#dtStudentThesisProgressList thead tr:first td").length + "' style='text-align:center;color:red'>No Record Found</td></tr>");
                $('#txtLastSampleAchieved').val(0);
                ResetSample();
            }
        }, complete: function () {
            ResetSample();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
var ResetSample = function () {
    var achievedSample = 0;
    var restValue = 0;
    $('#errorMessage').hide();
    if ($('#txtAchievedSample').val() == '') {
        restValue = parseInt($('#txtTotalSample').val()) - parseInt($('#txtLastSampleAchieved').val());
    }
    else if (parseInt($('#txtTotalSample').val()) - ((parseInt($('#txtAchievedSample').val()) + parseInt($('#txtLastSampleAchieved').val()))) >= 0) {
        restValue = parseInt($('#txtTotalSample').val()) - (parseInt($('#txtAchievedSample').val()) + parseInt($('#txtLastSampleAchieved').val()));
    }
    else {
        $('#txtAchievedSample').focus();
        $('#errorMessage').show();
    }
    $('#txtRestSample').val(restValue);
};
var getStudentThesisProgressById = function (id, pTypeId) {
    StudentThesisProgressById = id;
    var obj = {
        id: id,
        studentThesisId: JSON.parse(localStorage.getItem('userDetails')).thesisId
    };
    $.ajax({
        url: baseURL + "StudentThesisProgress/getStudentThesisProgressById",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.StudentThesisProgress.href = "../index.html";
            }
        },
        success: function (response) {

            if (response.status == 1) {
                
                var val = response.responseValue.studentThesisProgress[0];
                
                $('#txtLastSampleAchieved').val(val.lastSampleAchieved);
                $('#txtAchievedSample').val(val.sampleAchieved);
                $('#txtSampleTest').val(val.sampleTest);
                $('#ddlPaitientTypeId').val(val.pTypeId);
                $('#txtPatient').val(val.paitentName);
                $('#txtSampleAnalysis').val(val.sampleAnalysis);
                $('#txtSampleCollectionDateTime').val(val.sampleCollectionDateTime);
                $('#txtRemark').val(val.remark);
                $('#ddlProgressStatus').val(val.progressStatus);
                $('#ddlSamplingMachine').val(val.samplingMachine);
                $('#btnSave').html('Update');
            }
            else {
                alert(response.responseValue);
            }
        }, complete: function () {
            ResetSample();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
var DeleteStudentThesisProgress = function (id) {
    //$.confirm({
    //    title: 'Are you want to delete ?',
    //    buttons: {
    //        confirm: function () {
                
    //        }, cancel: function () {
    //        }
    //    }
    //});
    if (confirm('Are you want to delete ?')) {
        var obj = {
            id: id,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        };
        $.ajax({
            url: baseURL + "StudentThesisProgress/deleteStudentThesisProgress",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            statusCode: {
                401: function (response) {
                    window.StudentThesisProgress.href = "../index.html";
                }
            },
            success: function (response) {
                if (response.status == 1) {
                   alert('Data Deleted Successfully !!');
                    getAllStudentThesisProgress();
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
};

var GetPaitentInfoById = function (id, pTypeId) {
    patientId = id;
    var obj = {
        pId: patientId,
        pTypeId: pTypeId
    };
    $.ajax({
        url: baseURL + "StudentThesisProgress/GetPatientList",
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
                $("#dtPaitentAllInfoList tbody tr").remove();
                var row = $("#dtPaitentAllInfoList thead tr").clone();
                $.each(response.responseValue.studentThesis, function () {
                    $('.td_PatientName', row).text(this.paitentName);
                    $('.td_Father', row).text(this.fatherName);
                    $('.td_Gender', row).text(this.gender);
                    $('.td_Age', row).text(this.age);
                    $('.td_RegistrationDate', row).text(this.registrationDate);
                    $('.td_RenewDate', row).text(this.renewDate);
                    $("#dtPaitentAllInfoList tbody").append(row);
                    row = $("#dtPaitentAllInfoList thead tr:last").clone();
                });
                $('#modalPaitentInfo').modal('show');
            }
            else {
                if (response.responseValue != null) {
                    alert(response.responseValue);
                }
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
};

var CheckPaitentId = function () {
    if ($('#txtPatient').val() == '' || $('#ddlPaitientTypeId :selected').val() == '') {
        $('#pIdMessage').hide();
        return;
    }
    patientId = $('#txtPatient').val().split('-')[0];
    var obj = {
        pTypeId: $('#ddlPaitientTypeId :selected').val(),
        pId: patientId
    };
    $.ajax({
        url: baseURL + "StudentThesisProgress/GetPatientList",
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
            if (response.status == 0) {
                $('#pIdMessage').show();
                $('#txtPatient').focus();
                checkPaitentId = 1;
            }
            else {
                if (response.status == 1) {
                    if (patientId == response.responseValue.studentThesis[0].paitentName.split('-')[0]) {
                        checkPaitentId = 0;
                    }
                    else {

                        $('#pIdMessage').show();
                        $('#txtPatient').focus();
                        checkPaitentId = 1;
                    }
                }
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
};
function convertDate(inputFormat) {
    function pad(s) { return (s < 10) ? '0' + s : s; }
    var d = new Date(inputFormat);
    return [pad(d.getDate()), pad(d.getMonth() + 1), d.getFullYear()].join('/');
}
var clearAllControls = function () {
    $('#txtPatient').val('');
    $('#ddlPaitientTypeId').val('');
    $('#txtAchievedSample').val('');
    $('#txtSampleTest').val('');
    $('#txtSampleAnalysis').val('');
    $('#ddlProgressStatus').val('');
    $('#txtSampleCollectionDateTime').val('');
    $('#txtSampleCollectionDate').val('');
    $('#txtRemark').val('');
    $('#btnSave').html('Save');
    $('#pIdMessage').hide();
    getAllStudentThesisProgress();
};
