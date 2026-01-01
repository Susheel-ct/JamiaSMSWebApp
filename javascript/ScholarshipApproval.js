var sid = 0;
$(document).ready(function () {

    $('#txtStudentCode').focus();
    getStudentList();
    getAutoCompleteList();
    getCollegeList();
    getBatchList();
  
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
        studentCode: $('#txtStudentCode').val().split('-')[0],

        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    //console.log(dataObj);
    $.ajax({
        url: baseURL + "ScholarshipApproval/GetStudentInfo",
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

               
                $("#dtStudentlist tbody tr").remove();
                var row = $("#dtStudentlist thead tr").clone();
                $.each(response.responseValue.studentMaster, function (i) {



                    $('.td_sno', row).text(i + 1);
                    $('.td_name', row).text(this.studentName);
                    $('.td_Father', row).text(this.fatherName);
                    $('.td_Batch', row).text(this.batch);
                    $('.td_Course', row).text(this.courseName);
                    $('.td_ScholarshipType', row).text(this.scholarshipType);
                    $('.td_ScholarshipAmount', row).text(this.amount);
                    $('.td_Status', row).text(this.applicationStatus);
                    if (this.applicationStatus == 'Pending') {
                        /* $('.td_Status').addClass('');*/
                        $('.td_Status', row).addClass('yellowCell')
                    }
                    //textColor = this.applicationStatus;
                    //alert(textColor);

                    $('.td_action', row).html('<u><a style="color:green" href="javascript:"; onclick="getStudentDetailsById(' + this.id+ ')">Approve</a></u>&nbsp;&nbsp;<u><a style="color:red" href="javascript:"; onclick="getStudentDetailsByIdForReject(' + this.id+ ')">Reject</a></u> ')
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
var getStudentDetailsByIdForReject = function (id) {
    //studentCode = id;   

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id:id

    }
    $.ajax({
        url: baseURL + "ScholarshipApproval/GetStudentInfoById",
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
            console.log(response);
            if (response.status == 1) {


                var val = response.responseValue.studentMaster[0];
                sid = val.id;
                $('#modalStudentInfo1').modal('show');
                //alert(courseId);
                //alert(semesterId);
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
var getStudentDetailsById = function (id) {
    //studentCode = id;   

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
       id:id
    }
    $.ajax({
        url: baseURL + "ScholarshipApproval/GetStudentInfoById",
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
            console.log(response);
            if (response.status == 1) {


                var val = response.responseValue.studentMaster[0];
                sid = val.id;
                $('#modalStudentInfo').modal('show');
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
var saveRemarks = function () {
    var securl = '';


    var timeStamp = new Date().getTime();
    var filePhoto = "";
    if ($('#filePhoto').val() != "") {
        filePhoto = timeStamp + '_' + $('#filePhoto').prop('files')[0].name.split('\\').pop();
    }

    securl = "ScholarshipApproval/ApproveStudentScholarship"
    var obj = {
        id: sid,
        isApproveRemarks: $('#txtApproveRemarks').val() || null,
        fileUpload: filePhoto,

        userId: JSON.parse(localStorage.getItem('userDetails')).userId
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
            
                if ($('#filePhoto').val() != "") {

                    var files = $('#filePhoto').get(0).files;
                    var imageFile = new FormData();
                    imageFile.append(files[0].name, files[0]);
                    $.ajax({
                        url: "../UploadScholarshipApplicationHandler.ashx?timestamp=" + timeStamp,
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

                }
                $("#modalStudentInfo").modal('hide')
                alert('Student Application Approved !!');
                getStudentList();
               /* clearAllControls*/

                $('#txtStudentCode').focus();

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
var saveRejectRemarks = function () {
    var securl = '';



    securl = "ScholarshipApproval/RejectStudentScholarship"
    var obj = {
            id:sid,
        isCancelRemarks: $('#txtRejectRemarks').val()||null,



        userId: JSON.parse(localStorage.getItem('userDetails')).userId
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


                alert('Student Application Rejected !!');
                getStudentList();


                //clearAllControls();
                $('#txtStudentCode').focus();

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
function validatePhoto() {
    var filePhoto = document.getElementById("filePhoto").value;
    var idxDot = filePhoto.lastIndexOf(".") + 1;
    var extFile = filePhoto.substr(idxDot, filePhoto.length).toLowerCase();
    if (extFile == "jpg" || extFile == "jpeg" || extFile == "png" || extFile == "gif") {
        //TO DO
    } else {
        alert("Only jpg/jpeg/png/gif files are allowed!");
        $('#filePhoto').val(null);
    }
}
