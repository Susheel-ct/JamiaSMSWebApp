var subjectId = 0;
$(document).ready(function () {
    getCourseList();
    getCollegeList();
    $('#ddlCourse').focus();
    getcourseGroupList();
    numberofrows();
    subjectList();
});
// BIND COURSE IN DROPDOWN LIST //
var getCourseList = function () {
	var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
		data : obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="" disabled selected>--Select--</option>'));

            $.each(data.responseValue.courseMaster, function () {

                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// BIND COLLEGE LIST IN DROPDOWN //
var getCollegeList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CollegeMaster/GetAllCollege",
        method: "POST",
		data : obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCollege option').remove(); 
            $('#ddlCollege').append($('<option value="" disabled selected>--College--</option>'));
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
// BIND SESSION IN DROPDOWN LIST //
var getSessionList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlSession option').remove();
            $('#ddlSession').append($('<option value="" disabled selected>--Select--</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// INSERT AND UPDATE SUBJECT //
var saveSubject = function () {
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() == "") {
        alert("Please Provide Semester Detail!!");
        return false;
    }
    if ($('#txtSubjectName').val().trim() == "") {
        alert("Please Provide Subject Name Detail!!");
        return false;
    }
    var $myForm = $('#frmSubjectMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var securl = '';
        if ($('#btnSave').html() == 'Save') {
            securl = "SubjectMaster/InsertSubjectMaster"
            if ($('#ddlCourse option:selected').text() == 'MBBS') {
                var obj = {
                    courseId: $('#ddlCourse option:selected').val(),
                    courseGroupId: $('#ddlcourseGroup option:selected').val(),
                    professionalId: null,//$('#ddlProfessional option:selected').val(),
                    name: $('#txtSubjectName').val(),
                    sessionId: null,//$('#ddlSession option:selected').val(),
                    collegeId: $('#ddlCollege option:selected').val(),
                    description: $('#txtDescription').val(),
                    displayOrder: $('#txtDisplay').val(),
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                    //(13-07-2023) Add New  
                    semesterId: $('#ddlSemester option:selected').val(),
                }
            }
            //Insert (Liberal=58 & B.sc Nursing=53)
            else {
                // Add New (For Libral Arts)
                if ($('#ddlCourse option:selected').val() == "58") {
                    if ($('#ddlSemester option:selected').val() == "") {
                        alert("Please Provide Semester Detail!!");
                        return false;
                    }
                    else if ($('#ddlcourseGroup option:selected').val() == "") {
                        alert("Please Provide Course Group Detail!!");
                        return false;
                    }
                }  
                // Add New ( For Bsc.Nursing)
                if ($('#ddlCourse option:selected').val() == "53") {
                    if ($('#ddlSemester option:selected').val() == "") {
                        alert("Please Provide Semester Detail!!");
                        return false;
                    }
                }  
                var obj = {
                    courseId: $('#ddlCourse option:selected').val(),
                    courseGroupId: $('#ddlcourseGroup option:selected').val(),
                    name: $('#txtSubjectName').val(),
                    sessionId: null,// $('#ddlSession option:selected').val(),
                    collegeId: $('#ddlCollege option:selected').val(),
                    description: $('#txtDescription').val(),
                    displayOrder: $('#txtDisplay').val(),
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                    //(13-07-2023) Add New
                    semesterId: $('#ddlSemester option:selected').val(),
                }
            }
        }
        else {
            securl = "SubjectMaster/UpdateSubjectMaster"
            if ($('#ddlCourse option:selected').text() == 'MBBS') {
                $('#professionalMaster').show();
                $('#courseMaster').hide();
                var obj = {
                    courseId: $('#ddlCourse option:selected').val(),
                    courseGroupId: $('#ddlcourseGroup option:selected').val(),
                    professionalId: null,// $('#ddlProfessional option:selected').val(),
                    collegeId: $('#ddlCollege option:selected').val(),
                    name: $('#txtSubjectName').val(),
                    sessionId: null,// $('#ddlSession option:selected').val(),
                    description: $('#txtDescription').val(),
                    displayOrder: $('#txtDisplay').val(),
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                    //(13-07-2023) Add New
                    semesterId: $('#ddlSemester option:selected').val(),
                    id: subjectId
                }
            }
            else {
                var obj = {
                    courseId: $('#ddlCourse option:selected').val(),
                    courseGroupId: $('#ddlcourseGroup option:selected').val() || null,
                    semesterId: null,//$('#ddlSemester option:selected').val(),
                    collegeId: $('#ddlCollege option:selected').val(),
                    name: $('#txtSubjectName').val() || null,
                    sessionId: null,//$('#ddlSession option:selected').val(),
                    description: $('#txtDescription').val() || null,
                    displayOrder: $('#txtDisplay').val() || null,
                    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                    //(13-07-2023) Add New
                    semesterId: $('#ddlSemester option:selected').val() || null,
                    id: subjectId
                }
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
                    id = 0;
                    if ($('#btnSave').html() == 'Save') {
                        alert('Subject Saved Successfully !!');
                    }
                    else {
                        alert('Subject Updated Successfully !!');
                    }
                    subjectList();
                    $('#ddlCourse').focus();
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
// FOR PAGINATION (New Add)//
var numberofrows = function () {
    $('#numofrows option').remove();
    //$('#numofrows').append($('<option value="50">Number of rows</option>'));
    var originalNumber = 50;
    for (multiple = originalNumber; multiple <= 1000; multiple += originalNumber) {
        // Use multiple however you want to
        $('#numofrows').append($('<option value="' + multiple + '">' + multiple + '</option>'));
    }
}
var objnull = {
    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    PageSize: null,
    PageIndex: null
}
// BIND SUBJECT IN TABLE //
var entryDate;
var subjectList = function (num) {
     // NEW ADD
    if (!num) {
        $('#pagination').empty();
    } 
    $("#dtSubjectList tbody tr").remove();
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        PageSize: $('#numofrows option:selected').val(),
        PageIndex: num || 1
    }
    $.ajax({
        url: baseURL + "SubjectMaster/GetAllSubject",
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
        beforeSend: function () {
            $('#loader').show();
        },
        success: function (response) {
            $('#loader').hide();
            if (response.status == 1) {
                $("#dtSubjectList tbody tr").remove();
                var row = $("#dtSubjectList thead tr").clone();
                $.each(response.responseValue.subjectMaster, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_College', row).text(this.collegeName);
                    $('.td_course', row).text(this.courseName);
                    $('.td_subject', row).text(this.name);
                    $('.td_description', row).text(this.description);
                    $('.td_courseGroup', row).text(this.courseGroupName);
                    $('.td_displayorder', row).text(this.displayOrder);
                    $('.td_semester', row).text(this.semestername);
                    $('.td_subjectCode', row).text(this.subjectCode);
                    $('.td_date', row).text(this.entryDate.split('T')[0]);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getSubjectById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteSubjectMaster(' + this.id + ')" ><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtSubjectList tbody").append(row);
                    row = $("#dtSubjectList thead tr:last").clone();
                });
                //(New Add)
                var totalrows = response.responseValue.subjectMaster[0].totalrow;
                if (!num) {
                    $('.pagination').bootpag({
                        total: Math.ceil(totalrows / ($('#numofrows option:selected').val() || 25)), //
                        page: 1,
                        maxVisible: 15,
                        leaps: true,
                        firstLastUse: true,
                        first: 'First',
                        last: 'Last',
                        prev: 'Prev',
                        next: 'Next',
                        wrapClass: 'pagination',
                        activeClass: 'active',
                        disabledClass: 'disabled',
                        nextClass: 'next',
                        prevClass: 'prev',
                        lastClass: 'last',
                        firstClass: 'first'
                    }).on("page", function (event, num) {
                        subjectList(num);
                    });
                }
                //(New Add)
            }
            else {
                $("#dtSubjectList tbody").html('<tr><td colspan="100%" style="text-align:center;">No data found</td></tr>');
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// DELETE SUBJECT  //
var DeleteSubjectMaster = function (id) {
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
                            url: baseURL + "SubjectMaster/DeleteSubjectMaster",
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
                                    subjectList();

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
// GET SUBJECT BY ID  //
var getSubjectById = function (id) {
    subjectId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "SubjectMaster/GetSubjectById",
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
                var val = response.responseValue.subjectMaster[0];
                $('#hdnId').val(val.id);
                $('#ddlCourse').val(val.courseId);
                $('#group').hide();
                if ($('#ddlCourse option:selected').text() != 'MBBS') {
                    $('#courseMaster').show();
                }
                else {
                    $('#courseMaster').hide();
                }
                //New(14-07-2023)
                 //CourseId 53 = B.SC Nursing//
                //if ($('#ddlCourse option:selected').val() == "53") {
                //    if (val.semesterId == null) {
                //        $('.semester').hide();
                //    }
                //    else {
                //        $('.semester').show();
                //    }
                //}
                //CourseId 58 = Liberals Arts
                if ($('#ddlCourse option:selected').val() == "58") {
                   
                    if (val.semesterId == null) {
                        //$('.semester').hide();
                        $('.group').hide();
                    }
                    else {
                        $('.semester').show();
                        $('.group').show();
                    }
                }
                 //For All Courses
                //else if ($('#ddlCourse option:selected').val() !== "53" || $('#ddlCourse option:selected').val() !== "58"){
                //    if (val.semesterId == null) {
                //        $('.semester').hide();
                //    }
                //    else {
                //        $('.brd_outer').css({ "height": "190px", "padding": "15px 20px 0px 20px", "margin-top": "1rem" });
                //        $('.semester').show();
                //    }
                //}
                $('#txtSubjectName').val(val.name);
                //$('#ddlSession').val(val.sessionId);
                $('#txtDescription').val(val.description);
                $('#txtDisplay').val(val.displayOrder)
                $('#ddlCollege').val(val.collegeId);
                $('#ddlcourseGroup').val(val.courseGroupId);
                $('#ddlSemester').val(val.semesterId);      //New(14-07-2023)
                getSemesterList(val.semesterId , val.courseId);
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
var getProfessional = function () {
    if ($('#ddlCourse option:selected').text() == 'MBBS') {
        $('#professionalMaster').show();
        getProfessionalList();
        $('#courseMaster').hide();
    } else {
        $('#professionalMaster').hide();
        $('#courseMaster').show();
        getSemesterList();
    }
}
// BIND SEMESTER LIST IN DROPDOWN LIST //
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
        success: function (data,headers) {
            $('#ddlSemester option').remove();
            $('#ddlSemester').append($('<option value="" disabled selected>--Please Select--</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
			if (semId) {
                    $('#ddlSemester').val(semId);
               
            }
        }, complete: function () {
            
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getProfessionalList = function () {
    $.ajax({
        url: baseURL + "ProfessionalMaster/GetAllProfessional",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlProfessional option').remove();
            $('#ddlProfessional').append($('<option value="" disabled selected>--Select Professional--</option>'));
            $.each(data.responseValue.professionalMaster, function () {
                $('#ddlProfessional').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//FOR CLEAR BUTTON//
var clearAllControls = function () {
    $('#professionalMaster').hide();
    $('#courseMaster').show();
}
//BIND COURSE GROUP LIST IN DROPDOWN//
var getcourseGroupList = function () {

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }

    $.ajax({
        url: baseURL + "SubjectMaster/getcourseGroupList",
        //url: baseURL + "SubjectMaster/GetSubjectById",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlcourseGroup option').remove();
            $('#ddlcourseGroup').append($('<option value="" disabled selected>Course Group*</option>'));

            $.each(data.responseValue.courseGroup, function () {

                $('#ddlcourseGroup').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//--FOR SEMESTER LIST--//
var getSemesterList = function (semid) {
    if ($('#ddlCourse option:selected').text() !== "Select Course") {
        var obj = {
            courseId: $('#ddlCourse').val() || 0,
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        $.ajax({
            url: baseURL + "SemesterMaster/GetSemesterById",
            method: "POST",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            success: function (data, headers) {
                $('#ddlSemester option').remove();
                $('#ddlSemester').append($('<option value="" disabled selected>--Select Semester--</option>'));
                $.each(data.responseValue.semesterMaster, function () {
                    $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                });
            }, complete: function () {
                if (semid) {
                    $('#ddlSemester').val(semid);
                }
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
    else {
        $('#ddlSemester option').remove();
    }
};
 //New(14-07-2023) (For Hide and show)
var subCreditPoint = function () { 
    $('#group').hide();
    //For Liberal
  if ($('#ddlCourse option:selected').val() == "58") {
        $('.group').show();
  }
};










