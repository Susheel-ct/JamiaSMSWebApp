var CourseMasterId = 0;
$(document).ready(function () {
    getCollegeList();
    getCourseTypeList();
    getCourseList();
    $('#txtCourse').focus();
    $('#lblCurrency').text(JSON.parse(localStorage.getItem('userDetails')).currency);
});
var saveCourse = function () {
    if ($('#ddlCollege option:selected').val() == "") {
        alert("Please Provide College Detail!!");
        return false;
    }
    if ($('#txtCourse').val().trim() == "") {
        alert("Please Provide Course Name Detail!!");
        return false;
    }
    if ($('#ddlCourseType').val().trim() == "") {
        alert("Please Provide Course Type Detail!!");
        return false;
    }
    if ($('#txtYear').val().trim() == "") {
        alert("Please Provide Duration Detail!!");
        return false;
    }
    if ($('#txtSemester').val().trim() == "") {
        alert("Please Provide Semester Detail!!");
        return false;
    }
    if ($('#txtTotalFee').val().trim() == "") {
        alert("Please Provide Total Fee Detail!!");
        return false;
    }
   
   
    var securl = '';
    var $myForm = $('#frmCourseMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        if ($('#btnSave').html() == 'Save') {
            securl = "CourseMaster/InsertCourseMaster"
            var obj = {
                name: $('#txtCourse').val(),
                noOfYear: $('#txtYear').val(),
                noOfSemester: $('#txtSemester').val(),
                totalFee: $('#txtTotalFee').val(),
                description: $('#txtDescription').val(),
                collegeId:$('#ddlCollege').val(),
                courseType: $('#ddlCourseType').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId
            }
        }
        else {
            securl = "CourseMaster/UpdateCourseMaster"
            var obj = {
                name: $('#txtCourse').val(),
                noOfYear: $('#txtYear').val(),
                noOfSemester: $('#txtSemester').val(),
                totalFee: $('#txtTotalFee').val(),
                description: $('#txtDescription').val(),
                collegeId: $('#ddlCollege').val(),
                courseType: $('#ddlCourseType').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: CourseMasterId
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
                        alert('Course Saved Successfully !!');
                    }
                    else {
                        alert('Course Updated Successfully !!');
                    }
                    $('#txtCourse').focus();
                    getCourseList();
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
// BIND COLLEGE LIST IN DROPDOWN //
var getCollegeList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CollegeMaster/GetAllCollege",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
          
        success: function (data, headers) {
            $('#ddlCollege option').remove();
            $('#ddlCollege').append($('<option value="">--Select College--</option>'));
            $.each(data.responseValue.collegeMaster, function () {
                $('#ddlCollege').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            SelectCollege();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log('--failure--');
            console.log(data);
        }
    });
}
var getCourseTypeList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseMaster/GetCourseType",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },

        success: function (data, headers) {
            $('#ddlCourseType option').remove();
            $('#ddlCourseType').append($('<option value="" selected disabled>--Select Course Type--</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourseType').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
            SelectCollege();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log('--failure--');
            console.log(data);
        }
    });
}
var getCourseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
        
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },

        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                $("#dtCourseList tbody tr").remove();
                var row = $("#dtCourseList thead tr").clone();
                $.each(response.responseValue.courseMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_Name', row).text(this.name);
                    $('.td_Year', row).text(this.noOfYear);
                    $('.td_Semester', row).text(this.noOfSemester);
                    $('.td_TotalFee', row).text(this.totalFee);
                    $('.td_CourseType', row).text(this.curseTypeName);
                    $('.td_collegeName', row).text(this.collegeName);
                    $('.td_Description', row).text(this.description);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getCourseById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteCourseMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtCourseList tbody").append(row);
                    row = $("#dtCourseList thead tr:last").clone();
                });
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
var getCourseById = function (id) {
    CourseMasterId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "CourseMaster/GetCourseById",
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
                var val = response.responseValue.courseMaster[0];
                $('#txtCourse').val(val.name);
                $('#txtYear').val(val.noOfYear); 
                $('#txtSemester').val(val.noOfSemester);
                $('#txtTotalFee').val(val.totalFee);
                $('#txtDescription').val(val.description);
                $('#ddlCollege').val(val.collegeId);
                $('#ddlCourseType').val(val.courseType);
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
var DeleteCourseMaster = function (id) {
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
                            url: baseURL + "CourseMaster/DeleteCourseMaster",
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
                                    getCourseList();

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












