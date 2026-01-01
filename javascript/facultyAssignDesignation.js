$(document).ready(function () {
    getBatchList();
    getCourseList();
    getTeacherList();
    getDesignationList();
    getallfacultyAssignedDesignation();
    $('.js-example-basic-single').select2();
});

/* === Batch List ===*/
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
            $('#ddlBatch').append($('<option value="" >--Select--</option>'));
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
            id: this.id,//session id
            session: arr[0]
        });
    });

    console.log(sessionArr);
    return sessionArr;
}

/* === Course List ===*/
var initMultiselect = function () {
    $("#ddlCourse").multiselect('destroy');
    $('#ddlCourse').multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: false,
        nonSelectedText: '--Select--',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300,
        onChange: function (option, checked) {
            // Deselect any other options if one is selected
            if (checked) {
                $('#ddlCourse option').not(option).prop('selected', false);
                $('#ddlCourse').multiselect('refresh');
            }
        }
    });
    $("#ddlCourse").prop('selectedIndex', -1);
    $('#ddlCourse').multiselect('refresh');
};
var getCourseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
          /*  $('#ddlCourse').append($('<option value="" selected disabled>--Select--</option>'));*/
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            initMultiselect();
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
    // alert($('#ddlCourse option:selected').val());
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
            $('#ddlSemester').append($('<option value="" disabled selected>Semester*</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });


            if (semId) {
                //alert("dfgh");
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
/* === Teacher List ===*/
var getTeacherList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    $.ajax({
        url: baseURL + "TeacherMaster/GetAllTeacher",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlfaculty option').remove();
            $('#ddlfaculty').append($('<option value="" selected disabled>--Select--</option>'));
            $.each(data.responseValue.teacherMaster, function () {
                $('#ddlfaculty').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

 /* === Designation List === */
var initMultiselectDesignation = function () {
    $("#ddldesignation").multiselect('destroy');
    $('#ddldesignation').multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: false,
        nonSelectedText: '--Select--',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300,
        onChange: function (option, checked) {
            // Deselect any other options if one is selected
            if (checked) {
                $('#ddldesignation option').not(option).prop('selected', false);
                $('#ddldesignation').multiselect('refresh');
            }
        }
    });
    $("#ddldesignation").prop('selectedIndex', -1);
    $('#ddldesignation').multiselect('refresh');
};
var getDesignationList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    }
    $.ajax({
        url: baseURL + "RoleMaster/GetAllRole",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddldesignation option').remove();
            $.each(data.responseValue.roleMaster, function () {
                $('#ddldesignation').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            initMultiselectDesignation();
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

 /* === Get All Data  === */
var getallfacultyAssignedDesignation = function () {
    var searchObj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        batchId: $('#ddlBatch option:selected').val() || null,
        courseId: $('#ddlCourse option:selected').val() || null,
        designationId: $('#ddldesignation option:selected').val() || null
        //teacherId: $('#ddlfaculty option:selected').val() || null,
    }
    $.ajax({
        url: baseURL + "facultyAssignDesignation/getAllfacultyAssignDesignation",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                $('#dtdesignationList tbody tr').remove();
                var row = $('#dtdesignationList thead tr').clone();
                $.each(response.responseValue.assignFacultyList, function (i) {
                    $('.td_Sno', row).text(i + 1);
                    $('.td_Batch', row).html(this.batch)
                    $('.td_Course', row).html(this.courseName)
                    $('.td_Faculty', row).html(this.teacherName + '-' + this.teacherId)
                    $('.td_semester', row).html(this.semester)
                    $('.td_Designation', row).html(this.designation)
                    if (this.isactive == 1) {
                        $('.td_status', row).html(
                            `<label class="switch">
                             <input type="checkbox" checked onchange="submitActiveStatus(${this.id}, this.checked ? 1 : 2)">
                             <span class="slider round"></span>
                            </label>`
                        );
                    }
                    else if (this.isactive == 2) {
                        $('.td_status', row).html(
                            `<label class="switch">
                            <input type="checkbox" onchange="submitActiveStatus(${this.id}, this.checked ? 1 : 2)">
                            <span class="slider round"></span>
                            </label>`
                        );
                    }
                    $('.td_Action', row).html('<a href="javascript:;" onclick="getByIdfacultyAssignedDesignation (' + this.id + ')"><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:; " onclick="deletefacultyAssignedDesignation(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $('#dtdesignationList tbody').append(row);
                    row = $('#dtdesignationList tbody tr:last').clone();
                });
            }
            else {
                $('#dtdesignationList tbody').html("<tr><td colspan=7 style='text-align:center;color:red'>No Record Found</td></tr>");
               }
                //$('#dtdesignationList thead tr').remove();
                //$('#dtdesignationList tbody tr').remove();
           
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

 /* === Get By Id === */
var getByIdfacultyAssignedDesignation = function (id) {
    facultyAssignedDesignationById = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "facultyAssignDesignation/getByIdfacultyAssignDesignation",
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
                var val = response.responseValue.assignFacultyList[0];
                $('#ddlBatch').val(val.batchId);
                initMultiselect();
                $('#ddlCourse').multiselect('select', val.courseId);
                initMultiselectDesignation();
                $('#ddldesignation').multiselect('select', val.designationId);
                console.log('teacherId '+val.teacherId)
                $('#ddlfaculty').val(val.teacherId).trigger('change');

               /* $('#ddlfaculty').val(val.teacherId);*/
                $('#btnSave').html('Update');
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

/* === Delete === */
var deletefacultyAssignedDesignation = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = { id: id };
                        $.ajax({
                            url: baseURL + "facultyAssignDesignation/deletefacultyAssignDesignation",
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
                                    getallfacultyAssignedDesignation();
                                    clearControls();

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

/*=== For Submit and Update  === */
var submitDesignation = function () {
    if ($('#ddlBatch option:selected').val() == '') {
        alert("Please provide Batch Details !!");
        return false;
    }
    if ($('#ddlCourse option:selected').length === 0) {
        alert("Please select at least one course !!");
        return false;
    }
    if ($('#ddlfaculty option:selected').val() == '') {
        alert("Please provide Faculty Details !!");
        return false;
    }
    if ($('#ddldesignation option:selected').length === 0) {
        alert("Please select at least one designation !!");
        return false;
    }
    var securl = '';
    if ($('#btnSave').html() == 'Save') {
        var securl = "facultyAssignDesignation/insertfacultyAssignDesignation";
        var dtDesignationList = [];

        // Loop through each selected course
        $('#ddlCourse option:selected').each(function () {
            var courseId = $(this).val();

            // Loop through each selected designation
            $('#ddldesignation option:selected').each(function () {
                var designationId = $(this).val();

                // Push each combination of course and designation into the array
                dtDesignationList.push({
                    courseId: courseId,
                    designationId: designationId
                });
            });
        });

        // Build the final object
        var obj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            designationList: JSON.stringify(dtDesignationList),
            batchId: $('#ddlBatch option:selected').val(),
            teacherId: $('#ddlfaculty option:selected').val(),
        };

        // OPTIONAL: send `obj` via AJAX
        console.log(obj); // or your AJAX POST here
    }

    else {
        securl = "facultyAssignDesignation/updatefacultyAssignDesignation"
        var obj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            batchId: $('#ddlBatch option:selected').val(),
            courseId: $('#ddlCourse option:selected').val(),
            teacherId: $('#ddlfaculty option:selected').val(),
            designationId: $('#ddldesignation option:selected').val(),
            id: facultyAssignedDesignationById,
        }
    }
    console.log(JSON.stringify(dtDesignationList))
    console.log(obj)
    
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
                    alert('Saved Successfully !!');
                    getallfacultyAssignedDesignation();
                    clearControls();
                }
                else {
                    alert('Updated Successfully !!');
                    getallfacultyAssignedDesignation();
                    clearControls();
                }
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

var clearControls = function () {
    $('#ddlBatch').val('');
    $('#ddlfaculty').val('').trigger('change');
    $('#ddlCourse').multiselect('deselectAll', false);
    $('#ddlCourse').multiselect('refresh');
    $('#ddldesignation').multiselect('deselectAll', false);
    $('#ddldesignation').multiselect('refresh');
    getallfacultyAssignedDesignation();
}

var submitActiveStatus = function (id, isactive) {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        isactive: isactive,
        id: id // Assuming you need to know which record's status is changing
    }

    $.ajax({
        url: baseURL + "facultyAssignDesignation/updateActiveStatus",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function () {
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                alert('Status Saved Successfully !!');
            } else {
                alert(response.message);
            }
        },
        error: function (error) {
            alert(error.responseJSON);
        }
    });
}