$(document).ready(function () {
    getFeedbackFormType();
});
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
//===== Get FeedBack Form Question Details =====//
var getFeedbackFormDetails = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        feedbackFormMasterId: $('#ddlformType option:selected').val()
    };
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
                $('#feedbackDetails').show();
                var studentDetails = response.responseValue.table1;
                courseId = studentDetails[0].courseId;
                sessionId = studentDetails[0].sessionId;
                semesterId = studentDetails[0].semesterId;
                batchId = studentDetails[0].batchId;
                $('#courseId').text(courseId);
                $('#studentId').text(studentId);
                $('#sessionId').text(sessionId);
                $('#semesterId').text(semesterId);
                $('.studentName').text(studentDetails[0].studentName);
                $('.courseName').text(studentDetails[0].studentName);
                $('.semester').text(studentDetails[0].semesterName);
                $('.gender').text(studentDetails[0].gender);
                $('.ageGroup').text(studentDetails[0].ageGroup);
                $('.courseName').text(studentDetails[0].courseName);
                $('#feedBackType').text(studentDetails[0].feedBackType);
                // Feedback Question Details 
                var rows = response.responseValue.table2;
                console.log("rows", rows);
                $('.instructionHideShow').text(rows[0].instruction);
                // First group by sectionId
                var sections = {};
                rows.forEach(function (row, index) {
                    /* console.log(`Processing row ${index}`, row);*/

                    var sectionId = row.sectionId;

                    if (!sections[sectionId]) {
                        /* console.log(`Creating new section group for sectionId: ${sectionId}`);*/
                        sections[sectionId] = {
                            section: row.section,
                            sectionId: sectionId,
                            questions: {}
                        };
                    }

                    if (!sections[sectionId].questions[row.questionId]) {
                        /* console.log(`Adding question ${row.questionId} to section ${sectionId}`);*/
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
                /* console.log("Grouped sections object:", sections);*/
                var tbodyHtml = '';
                var sectionCounter = 0;
                // Loop through the sections object
                Object.values(sections).forEach(function (section) {
                    var questionCounter = 0;
                    
                    if (section.sectionId === null || section.sectionId === '') {
                        console.log(`Skipping section heading with invalid sectionId: ${section.sectionId}`);
                    }
                    else {
                        
                        sectionCounter++;
                        tbodyHtml += `<tr><td colspan="3" class="${section.sectionId}" id="sectionId_${section.sectionId}"><strong>Section ${sectionCounter}: ${section.section}</strong></td></tr>`;
                    }

                    // Render the questions for the section (even if sectionId is invalid)
                    Object.values(section.questions).forEach(function (question) {
                        questionCounter++;
                        tbodyHtml += `<tr>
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
                /* console.log("Final HTML generated for tbody:", tbodyHtml);*/
                $('#dtFeedbackDetails tbody').html(tbodyHtml);
            }
            else {
                $('#feedbackDetails').hide();
                console.warn('No data found in response');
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
//===== Submit FeedBack Details =====//
var saveFeedBBack = function () {
    var dtQuestionList = [];
/*    var currentSectionId = null;*/
    var isValid = true;

    $('#dtFeedbackDetails tbody tr').each(function (index, tr) {
        var $row = $(tr);
        var rowId = $row.attr('id') || '';

        //if (rowId.startsWith('sectionId_')) {
        //    currentSectionId = parseInt(rowId.split('_')[1]);
        //    return;
        //}

        var questionIdClass = $row.find('td').first().attr('class');
        if (questionIdClass && !isNaN(questionIdClass)) {
            var questionId = parseInt(questionIdClass);
            var $nextRow = $row.next();

            var $options = $nextRow.find(`input[name='question_${questionId}']`);
            var ansId = $options.filter(':checked').val();
            ansId = ansId ? parseInt(ansId) : null;

            var comment = $nextRow.find(`#${questionId}`).val() || null;

           // options are present, at least one must be selected
            if ($options.length > 0 && ansId === null) {
                alert(`Please select at least one option.`);
                
                $nextRow.css({
                    border: '2px solid red',
                    backgroundColor: '#ffe6e6'
                });
              
                $('html, body').animate({
                    scrollTop: $nextRow.offset().top - 100
                }, 500);

                $options.on('change', function () {
                    $nextRow.css({
                        border: '',
                        backgroundColor: ''
                    });
                });

                isValid = false;
                return false; 
            }
            // Only add if answer or comment exists
            if (ansId !== null || (comment && comment.trim() !== '')) {
                dtQuestionList.push({
                    questionId: questionId,
                   /* sectionId: currentSectionId,*/
                    ansId: ansId,
                    comment: comment ? comment.trim() : null
                });
            }
        }
    });

    if (!isValid) return;

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        questionList: JSON.stringify(dtQuestionList),
        courseId: courseId,
        semesterId: semesterId,
        sessionId: sessionId,
        feedbackFormMasterId: $('#ddlformType option:selected').val(),
        batchId: batchId
    };

    console.log('dtQuestionList:', dtQuestionList);
    console.log('Submitting obj:', obj);

    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/InsertFeedback",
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
                alert('Saved Successfully !!');
                reset();
            } else {
                alert('Failed to save feedback');
            }
        },
        error: function (error) {
            alert(error.responseJSON || "An error occurred");
        }
    });
};
//===== For Reset  =====//
var reset = function () {
    window.location.reload();
}


var getFeedbackFormDetails123 = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        feedbackFormMasterId: $('#ddlformType option:selected').val()
    };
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
                $('#feedbackDetails').show();
                var studentDetails = response.responseValue.table1;
                courseId = studentDetails[0].courseId;
                sessionId = studentDetails[0].sessionId;
                semesterId = studentDetails[0].semesterId;
                batchId = studentDetails[0].batchId;
                $('#courseId').text(courseId);
                $('#studentId').text(studentId);
                $('#sessionId').text(sessionId);
                $('#semesterId').text(semesterId);
                $('.studentName').text(studentDetails[0].studentName);
                $('.courseName').text(studentDetails[0].studentName);
                $('.semester').text(studentDetails[0].semesterName);
                $('.gender').text(studentDetails[0].gender);
                $('.ageGroup').text(studentDetails[0].ageGroup);
                $('.courseName').text(studentDetails[0].courseName);
                $('#feedBackType').text(studentDetails[0].feedBackType);
                // Feedback Question Details 
                var rows = response.responseValue.table2;
                console.log("rows", rows);
                $('.instructionHideShow').text(rows[0].instruction);
                // First group by sectionId
                var sections = {};
                rows.forEach(function (row, index) {
                    /* console.log(`Processing row ${index}`, row);*/

                    var sectionId = row.sectionId;

                    if (!sections[sectionId]) {
                        /* console.log(`Creating new section group for sectionId: ${sectionId}`);*/
                        sections[sectionId] = {
                            section: row.section,
                            sectionId: sectionId,
                            questions: {}
                        };
                    }

                    if (!sections[sectionId].questions[row.questionId]) {
                        /* console.log(`Adding question ${row.questionId} to section ${sectionId}`);*/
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
                /* console.log("Grouped sections object:", sections);*/
                var tbodyHtml = '';
                var sectionCounter = 0;
                // Loop through the sections object
                Object.values(sections).forEach(function (section) {
                    var questionCounter = 0;

                    if (section.sectionId === null || section.sectionId === '') {
                        console.log(`Skipping section heading with invalid sectionId: ${section.sectionId}`);
                    }
                    else {

                        sectionCounter++;
                        tbodyHtml += `<tr><td colspan="3" class="${section.sectionId}" id="sectionId_${section.sectionId}"><strong>Section ${sectionCounter}: ${section.section}</strong></td></tr>`;
                    }

                    // Render the questions for the section (even if sectionId is invalid)
                    Object.values(section.questions).forEach(function (question) {
                        questionCounter++;
                        tbodyHtml += `<tr>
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
                /* console.log("Final HTML generated for tbody:", tbodyHtml);*/
                $('#dtFeedbackDetails tbody').html(tbodyHtml);
            }
            else {
                $('#feedbackDetails').hide();
                console.warn('No data found in response');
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



































//===== Get FeedBack Details =====//
var getFeedbackFormDetails1 = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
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
                var rows = response.responseValue.feedbackdetails;
                console.log("rows", rows)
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

                console.log("Grouped sections object:", sections);

                var tbodyHtml = '';
                var sectionCounter = 0;

                Object.values(sections).forEach(function (section) {
                    sectionCounter++;
                    tbodyHtml += `<tr><td colspan="3" class="${section.sectionId}" id="sectionId_${section.sectionId}"><strong>Section ${sectionCounter}: ${section.section}</strong></td></tr>`;

                    Object.values(section.questions).forEach(function (question) {
                        tbodyHtml += `<tr>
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

                console.log("Final HTML generated for tbody:", tbodyHtml);
                $('#dtFeedbackDetails tbody').html(tbodyHtml);

            } else {
                console.warn('No data found in response');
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
var saveFeedBBack1 = function () {
    var dtQuestionList = [];
    var currentSectionId = null;
    // Loop through tbody rows
    $('#dtFeedbackDetails tbody tr').each(function (index, tr) {
        var $row = $(tr);
        var rowId = $row.attr('id') || '';

        if (rowId.startsWith('sectionId_')) {
            currentSectionId = parseInt(rowId.split('_')[1]);
            return;
        }


        var questionIdClass = $row.find('td').first().attr('class');
        if (questionIdClass && !isNaN(questionIdClass)) {
            var questionId = parseInt(questionIdClass);

            // The next <tr> has options and comment
            var $nextRow = $row.next();

            // Find selected radio button in the next row for this question
            var ansId = $nextRow.find(`input[name='question_${questionId}']:checked`).val();
            ansId = ansId ? parseInt(ansId) : null;

            // Find comment input in the next row
            var comment = $nextRow.find(`#${questionId}`).val() || null;

            // Only add if answer or comment exists
            if (ansId !== null || (comment && comment.trim() !== '')) {
                dtQuestionList.push({
                    questionId: questionId,
                    sectionId: currentSectionId,
                    ansId: ansId,
                    comment: comment ? comment.trim() : null
                });
            }
        }
    });
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        questionList: JSON.stringify(dtQuestionList),
        courseId: courseId,
        semesterId: semesterId,
        sessionId: sessionId,
        feedbackFormMasterId: 1
    };

    console.log('dtQuestionList:', dtQuestionList);
    console.log('Submitting obj:', obj);

    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/InsertFeedback",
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
                alert('Saved Successfully !!');
                reset();

            } else {
                alert('Failed to save feedback');
            }
        },
        error: function (error) {
            alert(error.responseJSON || "An error occurred");
        }
    });
};

var saveFeedBBackBA = function (courseId, sessionId, semesterId) {
    var dtQuestionList = [];
    var currentSectionId = null;
    // Loop through tbody rows
    $('#dtFeedbackDetails tbody tr').each(function (index, tr) {
        var $row = $(tr);
        var rowId = $row.attr('id') || '';

        // Track section
        if (rowId.startsWith('sectionId_')) {
            currentSectionId = parseInt(rowId.split('_')[1]);
            return; // continue to next row
        }

        // Check if this row is the question row (has questionId in td class)
        var questionIdClass = $row.find('td').first().attr('class');
        if (questionIdClass && !isNaN(questionIdClass)) {
            var questionId = parseInt(questionIdClass);

            // The next <tr> has options and comment
            var $nextRow = $row.next();

            // Find selected radio button in the next row for this question
            var ansId = $nextRow.find(`input[name='question_${questionId}']:checked`).val();
            ansId = ansId ? parseInt(ansId) : null;

            // Find comment input in the next row
            var comment = $nextRow.find(`#${questionId}`).val() || null;

            // Only add if answer or comment exists
            if (ansId !== null || (comment && comment.trim() !== '')) {
                dtQuestionList.push({
                    questionId: questionId,
                    sectionId: currentSectionId,
                    ansId: ansId,
                    comment: comment ? comment.trim() : null
                });
            }
        }
    });
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        questionList: JSON.stringify(dtQuestionList),
        courseId: courseId,
        semesterId: semesterId,
        sessionId: sessionId,
        feedbackFormMasterId: 1
    };
    console.log('dtQuestionList:', dtQuestionList);
    console.log('Submitting obj:', obj);
    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/InsertFeedback",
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
                alert('Saved Successfully !!');
            } else {
                alert('Failed to save feedback');
            }
        },
        error: function (error) {
            alert(error.responseJSON || "An error occurred");
        }
    });
};
var saveFeedBBackas = function () {
    var dtQuestionList = [];
    var currentSectionId = null;

    // Loop through tbody rows
    $('#dtFeedbackDetails tbody tr').each(function (index, tr) {
        var $row = $(tr);

        // Check if this row is a section row by finding a td with id starting with 'sectionId_'
        var $sectionTd = $row.find('td[id^="sectionId_"]');
        if ($sectionTd.length) {
            var rowId = $sectionTd.attr('id');
            if (rowId.startsWith('sectionId_')) {
                currentSectionId = parseInt(rowId.split('_')[1]);
                console.log('Current sectionId updated to:', currentSectionId);
            }
            return; // Skip to next row, section row does not contain questions
        }

        // Check if this row is the question row (has questionId in td class)
        var questionIdClass = $row.find('td').first().attr('class');
        if (questionIdClass && !isNaN(questionIdClass)) {
            var questionId = parseInt(questionIdClass);

            // The next <tr> has options and comment
            var $nextRow = $row.next();

            // Find selected radio button in the next row for this question
            var ansId = $nextRow.find(`input[name='question_${questionId}']:checked`).val();
            ansId = ansId ? parseInt(ansId) : null;

            // Find comment input in the next row
            var comment = $nextRow.find(`#comment_${questionId}`).val() || null;

            // Only add if answer or comment exists
            if (ansId !== null || (comment && comment.trim() !== '')) {
                dtQuestionList.push({
                    questionId: questionId,
                    sectionId: currentSectionId,
                    ansId: ansId,
                    comment: comment ? comment.trim() : null
                });
            }
        }
    });

    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        questionList: JSON.stringify(dtQuestionList),
        courseId: 26,
        semesterId: 41,
        sessionId: 30,
    };

    console.log('dtQuestionList:', dtQuestionList);
    console.log('Submitting obj:', obj);

    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/InsertFeedback",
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
                alert('Saved Successfully !!');
            } else {
                alert('Failed to save feedback');
            }
        },
        error: function (error) {
            alert(error.responseJSON || "An error occurred");
        }
    });
};

























































//var saveFeedBBack11 = function () {
//    var dtQuestionList = [];
//    dtQuestionList.push({
//        questionId: ,
//        comment: ,
//        ansId:,
//        sectionId
//    });
//    var obj = {
//        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
//        questionList: JSON.stringify(dtQuestionList),
//        courseId: 26,
//        semesterId: 41,
//        sessionId: 30,
//    };
//    console.log(JSON.stringify(dtQuestionList))
//    console.log(obj)

//    $.ajax({
//        url: baseURL + "FeedbackQuestionMaster/InsertFeedback",
//        method: "POST",
//        data: JSON.stringify(obj),
//        contentType: "application/json; charset=utf-8",
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//        },
//        statusCode: {
//            401: function (response) {
//                window.location.href = "../index.html";
//            }
//        },
//        success: function (response) {
//            if (response.status == 1) {
//                alert('Saved Successfully !!');
//            }
//            else {
//                alert('');
//            }
//        }, complete: function () {
//        }, error: function (error) {
//            alert(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });
//}
var getFeedbackFormDetails1 = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/getFeedbackFormQuestionDetails",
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
                var rows = response.responseValue.feedbackdetails;

                // Group by questionId
                var grouped = {};

                rows.forEach(function (row) {
                    var qid = row.questionId;

                    if (!grouped[qid]) {
                        grouped[qid] = {
                            section: row.section,
                            questionNumber: row.questionNumber,
                            question: row.question,
                            options: []
                        };
                    }

                    // Add options for this question
                    grouped[qid].options.push(row.option);
                });

                var tbodyHtml = '';
                var currentSection = '';

                Object.values(grouped).forEach(function (item) {
                    if (item.section !== currentSection) {
                        currentSection = item.section;
                        tbodyHtml += '<tr><td colspan="3"><strong>Section: ' + currentSection + '</strong></td></tr>';
                    }

                    tbodyHtml += '<tr><td>' + item.questionNumber + '</td><td colspan="2">' + item.question + '</td></tr>';
                    tbodyHtml += '<tr><td></td><td colspan="2"><ul>';

                    item.options.forEach(function (opt) {
                        tbodyHtml += '<li>' + opt + '</li>';
                    });

                    tbodyHtml += '</ul></td></tr>';
                });

                $('#dtFeedbackDetails tbody').html(tbodyHtml);
            } else {
                alert('No data found');
            }
        },
        complete: function () {
            // optional cleanup or final steps
        },
        error: function (error) {
            alert(error.responseJSON || "An error occurred");
        },
        failure: function (data) {
            console.log(data);
        }
    });
};


