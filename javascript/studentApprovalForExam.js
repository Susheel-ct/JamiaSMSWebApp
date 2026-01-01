var sId = 0;
var courseId = 0;
var semesterId = 0;
var course = 0;
var semester = 0;

$(document).ready(function () {

    $('#txtStudentCode').focus();
    getAutoCompleteList();
    /*getCourseList();*/
    getBatchList();
    getCollegeList();
    getSessionList();
   
    
});
var getSessionList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSession option').remove();
            $('#ddlSession').append($('<option value="" disabled selected> Session*</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var textColor = function () {
    if ($('#td_status').text == 'Rejected')
       {
        $('#td_status').css({ 'background-color': 'black' });
        alert('If');
    }
    else {
        alert('Else');
    }


    //$(".table-striped").find("tr").each(function () {
    //    var status = $(this).find(".td_status").html();
    //    if (status == "Approved") {
    //        alert("if");
    //    }
    //});
}
var saveRemarks = function () {
    var securl = '';

    var timeStamp = new Date().getTime();
    var filePhoto = "";
    if ($('#filePhoto').val() != "") {
        filePhoto = timeStamp + '_' + $('#filePhoto').prop('files')[0].name.split('\\').pop();
    }
    //else {
    //    alert('Please Provide Application Detail !!')
    //    return;
    //}
        

            securl = "studentExamPermissionDetail/InsertStudentAllow"
            var obj = {
                studentId: sId,
                courseId: course,
                semesterId: semester,
                remarks: $('#txtRemarks').val(),
                fileUpload: filePhoto ,
                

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

                        //var files = $('#filePhoto').get(0).files;
                        ////  var imageFile = new FormData();
                        //imageFile.append(files[0].name, files[0]);
                        var files = $('#filePhoto').get(0).files;
                        var imageFile = new FormData();
                        imageFile.append(files[0].name, files[0]);
                        $.ajax({
                            url: "../UploadExamApprovalApplicationHandler.ashx?timestamp=" + timeStamp,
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

                       
                    alert('Student Application Approved !!');
                    getStudentList();
                    clearAllControls
                    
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
var saveReject = function (studentId,courseId,semesterId) {
    var securl = '';

   

    securl = "studentExamPermissionDetail/InsertStudentDisAllow"
    var obj = {
        studentId: studentId,
        courseId: courseId,
        semesterId: semesterId,

       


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
              

                clearAllControls();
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
var getStudentDetailsById = function (studentId, courseId, semesterId) {
    //studentCode = id;   

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        studentId: studentId,
        courseId: courseId,
        semesterId: semesterId
    }
    $.ajax({
        url: baseURL + "studentExamPermissionDetail/GetStudentInfoById",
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
                sId = val.studentId;
                course = val.courseId;
                semester = val.semesterId;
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

var saveRejectRemarks = function () {
    var securl = '';

    securl = "studentExamPermissionDetail/InsertStudentDisAllow"
    var obj = {
        studentId: sId,
        courseId: course,
        semesterId: semester,
        rejectRremarks: $('#txtRejectRemarks').val(),
       /* fileUpload: filePhoto,*/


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
                //if ($('#filePhoto').val() != "") {

                //    //var files = $('#filePhoto').get(0).files;
                //    ////  var imageFile = new FormData();
                //    //imageFile.append(files[0].name, files[0]);
                //    var files = $('#filePhoto').get(0).files;
                //    var imageFile = new FormData();
                //    imageFile.append(files[0].name, files[0]);
                //    $.ajax({
                //        url: "../UploadExamApprovalApplicationHandler.ashx?timestamp=" + timeStamp,
                //        async: false,
                //        data: imageFile,
                //        processData: false,
                //        contentType: false,
                //        type: 'POST',
                //        success: function (data) {
                //        },
                //        error: function (errorData) {
                //            $('.result-message').html("there was a problem uploading the file.").show();
                //        }
                //    });

                //}


                alert('Student Application Rejected !!');
                getStudentList();
                clearAllControls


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
var getStudentDetailsByIdForReject = function (studentId, courseId, semesterId) {
    //studentCode = id;   

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        studentId: studentId,
        courseId: courseId,
        semesterId: semesterId
        
    }
    $.ajax({
        url: baseURL + "studentExamPermissionDetail/GetStudentInfoByIdForReject",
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
                sId = val.studentId;
                course = val.courseId;
                semester = val.semesterId;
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
var getStudentList = function () {
    //alert($('#ddlBatch option:selected').val())
    //if ($('#ddlBatch option:selected').val() == "" || $('#ddlCollege option:selected').val() == "") {
    //    alert('Select Any Field...!!');
    //    return;
    //}
    if (($('#ddlBatch option:selected').val() == null || $('#ddlBatch option:selected').val() == "" )&& ($('#ddlCollege option:selected').val() == null || $('#ddlCollege option:selected').val() == "" )&& ($('#ddlCourse option:selected').val() == null || $('#ddlCourse option:selected').val() == "" )&& ($('#ddlSemester option:selected').val() == null || $('#ddlSemester option:selected').val() == "") &&( $('#txtStudentCode').val() == null || $('#txtStudentCode').val() == "" )&&( $('#ddlSession').val() == null || $('#ddlSession').val() =="")) {
        alert('Select Any Field...!!');
        return;
    }
    //if ($('#ddlBatch option:selected').val() == "") {
    //    alert("Please Provide Batch Detail!!");
    //    return false;
    //}
    //if ($('#ddlCollege option:selected').val() == "") {
    //    alert("Please Provide College Detail!!");
    //    return false;
    //}
    //if ($('#ddlCourse option:selected').val() == "") {
    //    alert("Please Provide Course Detail!!");
    //    return false;
    //}
    //if ($('#ddlSemester option:selected').val() == "") {
    //    alert("Please Provide Semester Detail!!");
    //    return false;
    //}

    //if ($('#txtStudentCode').val() == "") {
    //    alert("Please Provide Student Name or Student Code!!");
    //    return false;
    //}
    var dataObj = {
        batchId: $('#ddlBatch option:selected').val() || null,
        collegeId: $('#ddlCollege option:selected').val()||null,
        courseId: $('#ddlCourse option:selected').val(),
        semesterId: $('#ddlSemester option:selected').val(),
        studentCode: $('#txtStudentCode').val().split('-')[0],
        sessionId: $('#ddlSession option:selected').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    //console.log(dataObj);
    $.ajax({
        url: baseURL + "studentExamPermissionDetail/GetStudentInfo",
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
                var textColor='';
                $("#dtStudentlist tbody tr").remove();
                var row = $("#dtStudentlist thead tr").clone();
                $.each(response.responseValue.studentMaster, function (i) {
                   
               
               
                    $('.td_sno', row).text(i + 1);
                    $('.td_name', row).text(this.studentName);
                    $('.td_Father', row).text(this.fatherName);
                    $('.td_StundentId', row).text(this.studentCode);
                    $('.td_Course', row).text(this.courseName);
                    $('.td_Semester', row).text(this.semester);
                    $('.td_status', row).text(this.applicationStatus);
                    //textColor = this.applicationStatus;
                    //alert(textColor);
                    //if (this.applicationStatus == 'Rejected') {
                    //    /* $('.td_Status').addClass('');*/
                    //    $('.td_status', row).addClass('redCell');
                    //}
                    //else if (this.applicationStatus == 'Approved') {
                    //    $('.td_status', row).addClass('greenCell');
                    //}
                   
                    $('.td_action', row).html('<u><a style="color:green" href="javascript:"; onclick="getStudentDetailsById(' + this.studentId + ','+this.courseId+','+this.semesterId+')">Approve</a></u>&nbsp;&nbsp;<u><a style="color:red" href="javascript:"; onclick="getStudentDetailsByIdForReject(' + this.studentId + ','+this.courseId+','+this.semesterId+')">Reject</a></u> ')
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

var getSemList = function (semId) {
    var semObj = {
        courseId: $('#ddlCourse option:selected').val()
    }
    $.ajax({
        url: baseURL + "SemesterMaster/GetSemesterById",
        method: "POST",
        data: JSON.stringify(semObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlSemester option').remove();
            $('#ddlSemester').append($('<option value="">Semester</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            if (semId) {
                //alert("dfgh");
                $('#ddlSemester').val(semId);

            }
        }, complete: function () {
            $('#studentMarksUpdate').hide();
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
var clearAllControls = function () {
    
  
    $('#txtRemarks').val('');
    $("#filePhoto").val('');
   
    
}