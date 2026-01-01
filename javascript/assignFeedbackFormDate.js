$(document).ready(function () {
    getBatchList();
    getSessionList();
    getCourseList();
    getFeedbackFormType();
    getAssignFeedBackFormDate();
});
// ====== Get Batch List ===== //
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
            $('#ddlBatch').append($('<option value="">--Select--</option>'));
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
    return sessionArr;
}
// ====== Get Session List ===== //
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
            $('#ddlSession').append($('<option value="" >--Select--</option>'));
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
// ====== Get Course List ===== //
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
            $('#ddlCourse').append($('<option value="" >--Select--</option>'));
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
// ====== Get Semester List ===== //
var getSemList = function (semid) {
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
            $('#ddlSemester').append($('<option value="" >--Select--</option>'));
            console.log(data.responseValue.semesterMaster)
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
//-- ===== Get Feedback Form Type List ===== --//
var getFeedbackFormType = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/GetFeedBackFormTypeList",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlformType option').remove();
            $('#ddlformType').append($('<option value="" selected >--Select--</option>'));
            $.each(data.responseValue.feedBackFormTypeList, function () {
                $('#ddlformType').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// ====== Get Question List ===== //
var initMultiselect = function () {
    $("#ddlQuestion").multiselect('destroy');
    $('#ddlQuestion').multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: true,
        nonSelectedText: '--Select--',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300
    });
    $("#ddlQuestion").prop('selectedIndex', -1);
    $('#ddlQuestion').multiselect('refresh');
};
var getQuestionList = function (questionIdStr) {
    var semObj = {
        courseId: $('#ddlCourse option:selected').val(),
        feedbackFormMasterId: $('#ddlformType option:selected').val()
    }
    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/getQuestionList",
        method: "POST",
        data: JSON.stringify(semObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlQuestion').empty(); // Always clear before

            // No data condition
            if (!data.responseValue || !Array.isArray(data.responseValue.questionList) || data.responseValue.questionList.length === 0) {
                $('#ddlQuestion').append($('<option>', {
                    value: '',
                    text: 'No Data Found!!!!',
                    disabled: true
                }));
                initMultiselect(false); // Pass false to disable filter & select all
                return;
            }

            // Has data
            $.each(data.responseValue.questionList, function () {
                $('#ddlQuestion').append($('<option>', {
                    value: this.id,
                    text: this.name
                }));
            });

            initMultiselect(true); // Pass true to enable filter & select all
            // === Bind selected questionIds ===
            if (questionIdStr) {
                var selectedQuestionIds = questionIdStr.split(',').map(function (id) {
                    return id.trim();
                });

                $('#ddlQuestion').val(selectedQuestionIds);
                $('#ddlQuestion').multiselect('refresh');
            }
        }


        ,error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//-- ===== Get Assign Feedback Form ===== --//
var getAssignFeedBackFormDate = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/getAssignFeedbackFormDate",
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
                $("#dtfeedBackFormDate tbody tr").remove();
                var row = $("#dtfeedBackFormDate thead tr").clone();
                $.each(response.responseValue.feedbackdetails, function (i) {
                    feedbackFormMasterId = this.feedbackFormMasterId;
                    console.log(this.questionId)
                    $('.td_srno', row).text(i + 1);
                    $('.td_batch', row).text(this.batch);
                    $('.td_session', row).text(this.session);
                    $('.td_formType', row).text(this.formType);
                    $('.td_courseName', row).text(this.courseName);
                    $('.td_semester', row).text(this.semesterName);
                    $('.td_questionId', row).text(this.questionId);
                    $('.td_fromDate', row).text(this.fromDate.split("T")[0]);
                    $('.td_todate', row).text(this.toDate.split("T")[0]);

                    $('.td_view', row).html('<a href="javascript:;" onclick="getFeedbackFormDetails(\'' + this.courseId + '\',\'' + this.feedbackFormMasterId + '\',\'' + this.formType + '\',\'' + this.courseName.replace(/'/g, "\\'") + '\',\'' + this.instruction + '\',\'' + this.batchId + '\',\'' + this.sessionId + '\',\'' + this.semesterId + '\')" ><img src="../images/opened-eye.png" title="View FeedBack Form"></a> ');

                    $('.td_action', row).html('<a href="javascript:;" onclick="getAssignFeedBackDateById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteAssignFeedBackFormDate(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtfeedBackFormDate tbody").append(row);
                    row = $("#dtfeedBackFormDate thead tr:last").clone();
                });
            }
            else {
                $('#dtfeedBackFormDate tbody').html("<tr><td colspan=9 style='text-align:center;color:red;font-weight:bold;'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//-- ===== Get Assign Feedback Form By id===== --//
var getAssignFeedBackDateById = function (id) {
    assignId = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/getAssignFeedbackFormDateById",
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
            //if (response.status == 1) {
            //    var val = response.responseValue.feedbackdetails[0];
            //    $('#ddlBatch').val(val.batchId);
            //    $('#ddlSession').val(val.sessionId);
            //    $('#ddlCourse').val(val.courseId);
            //    getSemList(val.semesterId, val.courseId);
            //    $('#ddlformType').val(val.feedbackFormMasterId);
            //    $('#txtDateFrom').val(val.fromDate.split("T")[0]);
            //    $('#txtDateTo').val(val.toDate.split("T")[0]);
            //    console.log(val.toDate)
            //    $('#btnSave').html('Update');
            //}
            if (response.status == 1) {
                var val = response.responseValue.feedbackdetails[0];

                // Set other fields...
                $('#ddlBatch').val(val.batchId);
                $('#ddlSession').val(val.sessionId);
                $('#ddlCourse').val(val.courseId);
                getSemList(val.semesterId, val.courseId);
                $('#ddlformType').val(val.feedbackFormMasterId);
                $('#txtDateFrom').val(val.fromDate.split("T")[0]);
                $('#txtDateTo').val(val.toDate.split("T")[0]);

                // === New: Load question list and bind selected questions ===
                getQuestionList(val.questionId);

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
//-- ===== For Delete ===== --//
var DeleteAssignFeedBackFormDate = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = {
                            id: id,
                            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                        };
                        $.ajax({
                            url: baseURL + "FeedbackQuestionMaster/DeleteAssignFeedbackFormDate",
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
                                    resolve(response);
                                    getAssignFeedBackFormDate();
                                    clearAllControls();

                                } else {
                                    reject(response.responseValue);
                                }
                            },
                            error: function (error) {
                                reject('Error deleting item.');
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
//-- ===== For Submit and Update ===== --//
var submitAndUpdate = function () {
    if ($('#ddlBatch option:selected').val() == "") {
        alert("Please Provide Batch Detail!!");
        return false;
    }
    if ($('#ddlSession option:selected').val() == "") {
        alert("Please Provide Session Detail!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() == "") {
        alert("Please Provide Course Detail!!");
        return false;
    }
    if ($('#ddlSemester option:selected').val() == "") {
        alert("Please Provide Semester Detail!!");
        return false;
    }
    if ($('#ddlformType option:selected').val() == "") {
        alert("Please Provide Form Type Detail!!");
        return false;
    }
    var selectedQuestions = $('#ddlQuestion').val();
    var questionIdStr = selectedQuestions ? selectedQuestions.join(',') : '';
    var securl = '';
    var $myForm = $('#frmAssignFeedbackFormDate');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
    }
    else {
        if ($('#btnSave').html() == 'Save') {
            securl = "FeedbackQuestionMaster/InsertAssignFeedbackFormDate"
            var obj = {
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                batchId: $('#ddlBatch option:selected').val(),
                sessionId: $('#ddlSession option:selected').val(),
                courseId: $('#ddlCourse option:selected').val(),
                semesterId: $('#ddlSemester option:selected').val(),
                feedbackFormMasterId: $('#ddlformType option:selected').val(),
                fromDate: $('#txtDateFrom').val(),
                toDate: $('#txtDateTo').val(),
                questionId: questionIdStr
            }
        }
        else {
            securl = "FeedbackQuestionMaster/UpdateAssignFeedbackFormDate"
            var obj = {
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                batchId: $('#ddlBatch option:selected').val(),
                sessionId: $('#ddlSession option:selected').val(),
                courseId: $('#ddlCourse option:selected').val(),
                semesterId: $('#ddlSemester option:selected').val(),
                feedbackFormMasterId: $('#ddlformType option:selected').val(),
                fromDate: $('#txtDateFrom').val(),
                toDate: $('#txtDateTo').val(),
                questionId: $('#ddlQuestion').val().join(','),
                id: assignId,
            }
        }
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
                        getAssignFeedBackFormDate();
                        clearAllControls();
                    }
                    else {
                        alert('Updated Successfully !!');
                        getAssignFeedBackFormDate();
                        clearAllControls();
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
}
//-- ===== For Reset ===== --//
var clearAllControls = function () {
    $('#txtDateTo').val(''),
    $('#txtDateFrom').val(''),
    $('#ddlBatch').val(''),
    $('#ddlSession').val(''),
    $('#ddlCourse').val(''),
    $('#ddlSemester').val(''),
    $('#ddlformType').val(''),
    $("#ddlQuestion").prop('selectedIndex', -1);
    $('#ddlQuestion').multiselect('refresh');
}
//-- ===== Get Feedback Form ===== --//
var getFeedbackFormDetails = function (courseId,feedbackFormMasterId,feedBackType,courseName,instruction,batchId,sessionId,semesterId) {
    var obj = {
        userId: 0,
        courseId: courseId,
        feedbackFormMasterId: feedbackFormMasterId,
        batchId: batchId,
        sessionId: sessionId,
        semesterId: semesterId
    };

    console.log(obj);
    console.log(instruction);

    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/getFeedbackFormForm",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function () {
                console.warn("Unauthorized access - redirecting to login.");
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                $('.courseName').text(courseName);
                $('#feedBackType').text(feedBackType);
                $('.instructionHideShow').text(instruction);
                $('#modalSectionMaster').modal('show');

                var rows = response.responseValue.feedbackdetails;

                var sections = {};
                rows.forEach(function (row, index) {
                    var sectionId = row.sectionId;

                    if (!sections[sectionId]) {
                        sections[sectionId] = {
                            section: row.section,
                            sectionId: sectionId,
                            questions: {}
                        };
                    }

                    if (!sections[sectionId].questions[row.questionId]) {
                        sections[sectionId].questions[row.questionId] = {
                            questionNumber: row.questionNumber,
                            question: row.question,
                            questionId: row.questionId,
                            isComment: row.isComment,
                            options: []
                        };
                    }

                    sections[sectionId].questions[row.questionId].options.push({
                        optionId: row.optionId,
                        optionText: row.option
                    });
                });

                var tbodyHtml = '';
                var sectionCounter = 0;
                var hasRenderedNoSectionHeader = false;

                Object.values(sections).forEach(function (section) {
                    var questionCounter = 0;
                    
                    if (section.sectionId === null || section.sectionId === '') {
                        if (!hasRenderedNoSectionHeader) {
                            tbodyHtml += `<tr style="background-color:white;"><td colspan="3" style="padding-top:40px;"><strong></strong></td></tr>`;
                            hasRenderedNoSectionHeader = true;
                        }
                    }
                    else {
                        sectionCounter++;
                        tbodyHtml += `<tr style="background-color: #7397f9;"><td colspan="3" class="${section.sectionId}" id="sectionId_${section.sectionId}"><strong>Section ${sectionCounter}: ${section.section}</strong></td></tr>`;
                    }

                    Object.values(section.questions).forEach(function (question) {
                        questionCounter++;
                        tbodyHtml += `<tr style="background-color: #eeeef5;">
                                        <td style="width:10px;" class="${question.questionId}">${questionCounter}</td>
                                        <td colspan="2" id="questionId_${question.questionId}">${question.question}</td>
                                      </tr>`;

                        tbodyHtml += '<tr><td></td><td colspan="2"><ul style="list-style-type:none; padding-left:0;">';

                        question.options.forEach(function (opt) {
                            if (opt.optionId !== null && opt.optionId !== 'null') {
                                var radioName = 'question_' + question.questionId;
                                tbodyHtml += `<li>
                                    <input type="radio" name="${radioName}" value="${opt.optionId}" id="optionId_${opt.optionId}"/> ${opt.optionText}
                                </li>`;
                            }
                        });

                        tbodyHtml += '</ul>';

                        if (question.isComment == 1) {
                            tbodyHtml += `
                                <div>
                                    <label for="comment_${question.questionId}">Comments:</label>
                                    <input type="text" id="${question.questionId}" name="comment_${question.questionId}" class="col-md-12 form-control" />
                                </div>`;
                        }

                        tbodyHtml += '</td></tr>';
                    });
                });

                $('#dtFeedbackDetails tbody').html(tbodyHtml);

            } else {
                alert('No data found');
            }
        },
        complete: function () {
            console.log("AJAX call completed.");
        },
        error: function (error) {
            console.error("AJAX error:", error);
            alert(error.responseJSON || "An error occurred");
        },
        failure: function (data) {
            console.error("AJAX failure:", data);
        }
    });
};

var getFeedbackFormDetails11 = function (courseId, feedbackFormMasterId, feedBackType, courseName, instruction) {
    var obj = {
        userId:0,
        courseId: courseId,
        feedbackFormMasterId: feedbackFormMasterId
    };
    console.log(obj)
    console.log(instruction)
    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/getFeedbackFormQuestionDetails",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function () {
                console.warn("Unauthorized access - redirecting to login.");
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                $('.courseName').text(courseName);
                $('#feedBackType').text(feedBackType);
                $('.instructionHideShow').text(instruction);

                $('#modalSectionMaster').modal('show');
                var rows = response.responseValue.feedbackdetails;
                /*console.log("rows", rows);*/

                // First group by sectionId
                var sections = {};

                rows.forEach(function (row, index) {
                    console.log(`Processing row ${index}`, row);

                    var sectionId = row.sectionId;

                    if (!sections[sectionId]) {
                        console.log(`Creating new section group for sectionId: ${sectionId}`);
                        sections[sectionId] = {
                            section: row.section,
                            sectionId: sectionId,
                            questions: {}
                        };
                    }

                    if (!sections[sectionId].questions[row.questionId]) {
                        console.log(`Adding question ${row.questionId} to section ${sectionId}`);
                        sections[sectionId].questions[row.questionId] = {
                            questionNumber: row.questionNumber,
                            question: row.question,
                            questionId: row.questionId,
                            isComment: row.isComment,
                            options: []
                        };
                    }

                    sections[sectionId].questions[row.questionId].options.push({
                        optionId: row.optionId,
                        optionText: row.option
                    });
                });

              /*  console.log("Grouped sections object:", sections);*/

                var tbodyHtml = '';
                var sectionCounter = 0;

                // Loop through the sections object
                Object.values(sections).forEach(function (section) {
                    // Skip the section heading if sectionId is null or empty
                    if (section.sectionId === null || section.sectionId === '') {
                        /*console.log(`Skipping section heading with invalid sectionId: ${section.sectionId}`);*/
                    } else {
                        // Only show section heading if sectionId is valid
                        sectionCounter++;
                        tbodyHtml += `<tr style="background-color: #7397f9;"><td colspan="3" class="${section.sectionId}" id="sectionId_${section.sectionId}"><strong>Section ${sectionCounter}: ${section.section}</strong></td></tr>`;
                    }

                    // Render the questions for the section (even if sectionId is invalid)
                    Object.values(section.questions).forEach(function (question) {
                        tbodyHtml += `<tr style="background-color: #eeeef5;">
                                        <td style="width:10px;" class="${question.questionId}">${question.questionNumber}</td>
                                        <td colspan="2" id="questionId_${question.questionId}">${question.question}</td>
                                      </tr>`;

                        tbodyHtml += '<tr><td></td><td colspan="2"><ul style="list-style-type:none; padding-left:0;">';

                        question.options.forEach(function (opt) {
                            if (opt.optionId !== null && opt.optionId !== 'null') {
                                var radioName = 'question_' + question.questionId;
                                tbodyHtml += `<li>
                                    <input type="radio" name="${radioName}" value="${opt.optionId}" id="optionId_${opt.optionId}"/> ${opt.optionText}
                                </li>`;
                            }
                        });

                        tbodyHtml += '</ul>';

                        if (question.isComment == 1) {
                            tbodyHtml += `
                                <div>
                                    <label for="comment_${question.questionId}">Comments:</label>
                                    <input type="text" id="${question.questionId}" name="comment_${question.questionId}" class="col-md-12 form-control" />
                                </div>`;
                        }

                        tbodyHtml += '</td></tr>';
                    });
                });

               /* console.log("Final HTML generated for tbody:", tbodyHtml);*/
                $('#dtFeedbackDetails tbody').html(tbodyHtml);

            } else {
               /* console.warn('No data found in response');*/
                alert('No data found');
            }
        },
        complete: function () {
            console.log("AJAX call completed.");
        },
        error: function (error) {
            console.error("AJAX error:", error);
            alert(error.responseJSON || "An error occurred");
        },
        failure: function (data) {
            console.error("AJAX failure:", data);
        }
    });
};