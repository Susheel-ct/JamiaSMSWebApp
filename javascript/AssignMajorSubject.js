var allData = ""
$(document).ready(function () {
    //getAllSubject();
    getSessionList();
    getCourseList();
    getBatchList();
    getSemList();
});
//---START BATCH LIST----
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
            //$('#btnSearch').attr("disabled", false);
            //$('#dtStudentMarksUpdate').hide();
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

    //console.log(sessionArr);
    return sessionArr;
}
//---get courselist from CourseMaster---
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
            $('#ddlCourse').append($('<option value="">Course*</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//---getsemesterList from SemesterMasst---
var getSemList = function (semId) {
    if ($('#ddlCourse option:selected').val() !== 'select' && $('#ddlCourse option:selected').val() !== 0) {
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
                $('#ddlSemester').append($('<option value="select">Semester*</option>'));
                $.each(data.responseValue.semesterMaster, function () {
                    $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                });
            }, complete: function () {
                if (semId) {
                    $('#ddlSemester').val(semId);
                }
             
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
}
//---get sessionlist from sessionMaster---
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
            $('#ddlSession').append($('<option value="">Session*</option>'));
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
var count = 0;
//--- show data in table---
var getAllSubject = function () {
    count++
    $("#subjectUpdate tbody tr").remove();
    var getSubjects = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        sessionId: $('#ddlSession').val() || null,
        courseId: $('#ddlCourse').val() || null,
        semesterId: $('#ddlSemester').val() || null,
        batchId: $('#ddlBatch').val() || null
    }
    //console.log(getSubjects);
    $.ajax({
        url: baseURL + "AssignMajorSubject/GetSubject",
        method: "POST",
        data: JSON.stringify(getSubjects),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            $("#divSubmit").show();
            //  console.log(response);
            $("#subjectUpdate thead tr").remove();
            $("#subjectUpdate tbody tr").remove();
            if (response.status == 1) {
                allData = response.responseValue.studentDetails;                var thead = '';                let count = 0;                if (allData.length > 0) {                    var headObj = allData[0];                    for (key in headObj) {                        if (key !== 'studentId' && key !== 'enrollmentNo' && key !== 'studentName' && key !== 'fatherName') {                            count += 1;                            thead += '<th>' + key.toUpperCase(); + '</th>';                        }                    }
                    var fixedthead = '';
                    fixedthead += '<tr>';

                    fixedthead += '<Th rowspan="2">SNo</th>'
                    fixedthead += '<th rowspan="2" style="display:none">Student Id</th>'
                    fixedthead += '<th rowspan="2">Enrollment No</th>'
                    fixedthead += '<th rowspan="2">Student Name</th>'
                    fixedthead += '<th rowspan="2">Father Name</th>'
                    fixedthead += '<th colspan=' + count + ' style="text-align:center" class="subname">Subject Name</th>'

                    //fixedthead += '</tr>';
                    thead = fixedthead + '<tr>' + thead + '</tr>';
                    $('#subjectUpdate thead').append(thead);


                    var fixedtbody;
                    var tbody = '';
                    var tbodyObj = '';
                    var finaltbody = '';
                    count = 0;
                    for (var i = 0; i < allData.length; i++) {
                        fixedtbody = '';
                        tbody = '';
                        count += 1;
                        fixedtbody += '<td>' + count + '</td>';
                        fixedtbody += '<td style="display:none" class="td_stud">' + allData[i].studentId + '</td>';
                        fixedtbody += '<td class="td_enrl">' + allData[i].enrollmentNo + '</td>';
                        fixedtbody += '<td class="td_std">' + allData[i].studentName + '</td>';
                        fixedtbody += '<td class="td_fthrn">' + allData[i].fatherName + '</td>';

                        tbodyObj = allData[i];

                        // console.log(tbodyObj)
                        //for (key in tbodyObj) {
                        //    if (key !== 'studentId' && key !== 'enrollmentNo' && key !== 'studentName' && key !== 'fatherName') {
                        //        tbody += '<td style="color:black"><input id = "majorC' + tbodyObj[key] + '" type="radio" value="' + tbodyObj[key] + '" name="test' + i + '" onchange="temp(' + tbodyObj[key] + ')" /></td>';
                        //new add//
                          for (key in tbodyObj) {
                            if (key !== 'studentId' && key !== 'enrollmentNo' && key !== 'studentName' && key !== 'fatherName') {
                                tbody += '<td style="color:black"><input id = "majorC' + tbodyObj[key] + '" type="radio" value="' + tbodyObj[key]  + '" onchange="temp(' + tbodyObj[key] + ')" /></td>';

                                
                            }
                        }
                        finaltbody += '<tr>' + fixedtbody + tbody + '</tr>'
                    }
                    $('#subjectUpdate tbody').append(finaltbody);

                }
            }
            else {
                $("#subjectUpdate tbody tr").remove();
                //$('#subjectUpdate tbody').html("<tr><td colspan='" + $("#subjectUpdate thead tr:last td").length + "' style='text-align:center;color:red'>No Record Found</td></tr>");

            }


        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var temp = function (temp) {
    console.log(temp);
}
//---For Reset---
var clearAllControls = function () {
    window.location.reload();
}
//---For Submiit---
var submitSubject = function () {
   
    var studentList = [];
    let sno = 0;
    //    $('#subjectUpdate  tbody tr').each(function () {
    //        sno += 1;        
    //        studentList.push({
    //            studentId: parseInt($(this).find('.td_stud').text()),
    //            subjectId: $("input[type='radio']:checked").val()
    //,
    //            //isMajor: 1,
    //        });
    //        //if ($(this).find('#chkPromoteStudent').is(":checked") == true)
    //        //studentIds = studentIds+','+ $(this).find('.td_studentId').text();
    //    });
    $("#subjectUpdate tbody tr input[type=radio]:checked").each(function () {

        studentList.push({
            studentId: parseInt($(this).closest("tr").find('.td_stud').text()),
            subjectId: $(this).val(),
            isMajor: 1 
        });
    })
        
    if ($("#ddlCourse option:selected").val() == "" || $("#ddlCourse option:selected").val() == null) {
        alert("Please Select Course!!");
        return;
    }
    if ($("#ddlSemester option:selected").val() == "" || $("#ddlSemester option:selected").val() == null) {
        alert("Please Select Semester!! ");
        return;
    }
    if ($("#ddlSession option:selected").val() == "" || $("#ddlSession option:selected").val() == null) {
        alert("Please Select Session!!");
        return;
    }
    if ($("#ddlBatch option:selected").val() == "" || $("#ddlBatch option:selected").val() == null) {
        alert("Please Select Batch!!");
        return;
    }

    var obj = {
        studentList: JSON.stringify(studentList),
        sessionId: $("#ddlSession").val(),
        courseId: $("#ddlCourse").val(),
        semesterId: $("#ddlSemester").val(),
        batchId: $("#ddlBatch").val(),

        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    console.log(obj);
    $.ajax({
        url: baseURL + "AssignMajorSubject/AddSubject",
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
                $("#subjectUpdate tbody tr").remove();
                $("#subjectUpdate thead tr").remove();
                $("#btnSubmit").remove();
                alert('Successfully Saved !!');
                clearControls();
            }
            else {
                alert('No Data Found!!');
                $("#subjectUpdate tbody tr").remove();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

