$(document).ready(function () {
    getBatchList();
    getSessionList();
    getCourseList();
    getFeedbackFormType();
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
//-- ===== For Reset ===== --//
var clearAllControls = function () {
   $('#ddlBatch').val(''),
   $('#ddlSession').val(''),
   $('#ddlCourse').val(''),
   $('#ddlSemester').val(''),
   $('#ddlformType').val(''),
   $('#tableHead').hide(),
   $('#tableBody').hide(),
   $('#buttonforprint').hide()
}
//-- ===== For Get Student Feedback Report ===== --//
var getStudentFeedbackReport = function () {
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

    var obj = {
        batchId: $('#ddlBatch option:selected').val(),
        sessionId: $('#ddlSession option:selected').val(),
        courseId: $('#ddlCourse option:selected').val(),
        semesterId: $('#ddlSemester option:selected').val(),
        feedbackFormMasterId: $('#ddlformType option:selected').val(),
    };

    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/getStudentFeedbackFormReport",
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
            if (response.status === 1) {
                $('#buttonforprint').show();
                const students = response.responseValue.feedbackdetails;

                // If no students
                if (!students || students.length === 0) {
                    alert("No data found !!")
                    $('#tableHead').hide();
                    $('#tableBody').hide();
                    $('#buttonforprint').hide();
                    return;
                }

                // If no student has answers
                const firstAnsweredStudent = students.find(s => s.questionsJson && s.questionNames);
                if (!firstAnsweredStudent) {
                    alert("No data found !!")
                    $('#tableHead').hide();
                    $('#tableBody').hide();
                    $('#buttonforprint').hide();
                    return;
                }
               
             
                $('#tableHead').show();
                $('#tableBody').show();
                const questionNames = JSON.parse(firstAnsweredStudent.questionNames);

                function groupQuestionsBySection(questions) {
                    const grouped = {};
                    questions.forEach(q => {
                        const section = q.section || "Additional Comment";
                        if (!grouped[section]) grouped[section] = [];
                        grouped[section].push(q);
                    });
                    return grouped;
                }

                const questionMeta = {};
                students.forEach(student => {
                    const parsedAnswers = student.questionsJson ? JSON.parse(student.questionsJson) : [];
                    parsedAnswers.forEach(a => {
                        if (!questionMeta[a.questionId]) {
                            questionMeta[a.questionId] = {
                                hasAnswer: !!a.ansId
                            };
                        }
                    });
                });

                function renderTableHeaders() {
                    const thead = document.getElementById("tableHead");
                    const grouped = groupQuestionsBySection(questionNames);
                    const batchName = $('#ddlBatch option:selected').text();
                    const sessionName = $('#ddlSession option:selected').text();
                    const courseName = $('#ddlCourse option:selected').text();

                    const totalColumns = 3 + Object.values(grouped).reduce((sum, questions) => {
                        return sum + questions.reduce((subSum, q) => {
                            return subSum + (questionMeta[q.questionId]?.hasAnswer ? 2 : 1);
                        }, 0);
                    }, 0);

                    let headingRow = `<tr><td colspan="${totalColumns}" style="text-align:center; font-weight:bold; font-size:18px; padding: 10px 0;">
                        Feedback Report
                        </br>
                        Batch: ${batchName} | Session: ${sessionName} | Course: ${courseName}
                    </td></tr>`;

                    let row1 = `<tr>
                        <td rowspan="3" class="textDecoration1">S. No</td>
                        <td rowspan="3" class="textDecoration1">Student Name</td>
                        <td rowspan="3" class="textDecoration1">Enrollment No</td>`;
                    for (const section in grouped) {
                        const colSpan = grouped[section].reduce((sum, q) => {
                            return sum + (questionMeta[q.questionId]?.hasAnswer ? 2 : 1);
                        }, 0);
                        row1 += `<td class="textDecoration1" colspan="${colSpan}">${section}</td>`;
                    }
                    row1 += `</tr>`;

                    let row2 = `<tr>`;
                    for (const section in grouped) {
                        grouped[section].forEach(q => {
                            const isAnswerComment = questionMeta[q.questionId]?.hasAnswer;
                            row2 += `<td class="question" style="min-width:320px;" colspan="${isAnswerComment ? 2 : 1}">${q.question}</td>`;
                        });
                    }
                    row2 += `</tr>`;

                    let row3 = `<tr>`;
                    for (const section in grouped) {
                        grouped[section].forEach(q => {
                            if (questionMeta[q.questionId]?.hasAnswer) {
                                row3 += `<td>Answer</td><td>Comment</td>`;
                            } else {
                                row3 += `<td>Comment</td>`;
                            }
                        });
                    }
                    row3 += `</tr>`;

                    thead.innerHTML = headingRow + row1 + row2 + row3;
                }

                function renderTableBody() {
                    const tbody = document.getElementById("tableBody");
                    tbody.innerHTML = "";

                    const grouped = groupQuestionsBySection(questionNames);
                    const flatQuestions = Object.values(grouped).flat();

                    students.forEach((student, idx) => {
                        const parsedAnswers = student.questionsJson ? JSON.parse(student.questionsJson) : [];
                        const answerMap = {};
                        parsedAnswers.forEach(a => {
                            answerMap[a.questionId] = a;
                        });

                        let row = `<tr>
                            <td>${idx + 1}</td>
                            <td>${student.studentName}</td>
                            <td>${student.enrollmentNo}</td>`;

                        flatQuestions.forEach(q => {
                            const answer = answerMap[q.questionId];
                            const isAnswerComment = questionMeta[q.questionId]?.hasAnswer;

                            if (isAnswerComment) {
                                row += `<td>${answer?.optionText || ""}</td><td>${answer?.comment || ""}</td>`;
                            } else {
                                row += `<td>${answer?.comment || ""}</td>`;
                            }
                        });

                        row += `</tr>`;
                        tbody.innerHTML += row;
                    });
                }

                renderTableHeaders();
                renderTableBody();
            } else {
                alert("No data found !!")
                $('#tableHead').hide();
                $('#tableBody').hide();
            }
        },
        error: function (error) {
            alert(error.responseJSON || "An error occurred while fetching data.");
        }
    });
};

var getStudentFeedbackReport12 = function () {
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
    var obj = {
        batchId: $('#ddlBatch option:selected').val(),
        sessionId: $('#ddlSession option:selected').val(),
        courseId: $('#ddlCourse option:selected').val(),
        semesterId: $('#ddlSemester option:selected').val(),
        feedbackFormMasterId: $('#ddlformType option:selected').val(),
    };

    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/getStudentFeedbackFormReport",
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
            if (response.status === 1) {
                const students = response.responseValue.feedbackdetails;
                const firstAnsweredStudent = students.find(s => s.questionsJson);
                if (!firstAnsweredStudent) return;

                const questionNames = JSON.parse(firstAnsweredStudent.questionNames);

                // Group questions by section
                function groupQuestionsBySection(questions) {
                    const grouped = {};
                    questions.forEach(q => {
                        const section = q.section || "Additional Comment";
                        if (!grouped[section]) grouped[section] = [];
                        grouped[section].push(q);
                    });
                    return grouped;
                }

                // Determine if each question has ansId (Answer + Comment) or just Comment
                const questionMeta = {};
                students.forEach(student => {
                    const parsedAnswers = student.questionsJson ? JSON.parse(student.questionsJson) : [];
                    parsedAnswers.forEach(a => {
                        if (!questionMeta[a.questionId]) {
                            questionMeta[a.questionId] = {
                                hasAnswer: !!a.ansId
                            };
                        }
                    });
                });

                // Render table headers
                function renderTableHeaders() {
                    const thead = document.getElementById("tableHead");
                    const grouped = groupQuestionsBySection(questionNames);
                    const batchName = $('#ddlBatch option:selected').text();
                    const sessionName = $('#ddlSession option:selected').text();
                    const courseName = $('#ddlCourse option:selected').text();
                    // Calculate total columns: 3 fixed + sum of question columns (Answer+Comment or Comment)
                    const totalColumns = 3 + Object.values(grouped).reduce((sum, questions) => {
                        return sum + questions.reduce((subSum, q) => {
                            return subSum + (questionMeta[q.questionId]?.hasAnswer ? 2 : 1);
                        }, 0);
                    }, 0);

                    // Row 0: Heading row spanning all columns
                    let headingRow = `<tr><td colspan="${totalColumns}" style="text-align:center; font-weight:bold; font-size:18px; padding: 10px 0;">
                       Feedback Report
                          </br>
                         Batch: ${batchName} | Session: ${sessionName} | Course: ${courseName}
                      
                        </td></tr>`;

                    // Row 1: Section headers
                    let row1 = `<tr>
                        <td rowspan="3" class="textDecoration1">S. No</td>
                        <td rowspan="3" class="textDecoration1">Student Name</td>
                        <td rowspan="3" class="textDecoration1">Enrollment No</td>`;
                    for (const section in grouped) {
                        const colSpan = grouped[section].reduce((sum, q) => {
                            const isAnswerComment = questionMeta[q.questionId]?.hasAnswer;
                            return sum + (isAnswerComment ? 2 : 1);
                        }, 0);
                        row1 += `<td class="textDecoration1" colspan="${colSpan}">${section}</td>`;
                    }
                    row1 += `</tr>`;

                    // Row 2: Question titles
                    let row2 = `<tr>`;
                    for (const section in grouped) {
                        grouped[section].forEach(q => {
                            const isAnswerComment = questionMeta[q.questionId]?.hasAnswer;
                            row2 += `<td class="question" style="min-width:320px;"  colspan="${isAnswerComment ? 2 : 1}">${q.question}</td>`;
                        });
                    }
                    row2 += `</tr>`;

                    // Row 3: Answer / Comment headers
                    let row3 = `<tr>`;
                    for (const section in grouped) {
                        grouped[section].forEach(q => {
                            const isAnswerComment = questionMeta[q.questionId]?.hasAnswer;
                            if (isAnswerComment) {
                                row3 += `<td>Answer</td><td>Comment</td>`;
                            } else {
                                row3 += `<td>Comment</td>`;
                            }
                        });
                    }
                    row3 += `</tr>`;

                    thead.innerHTML = headingRow + row1 + row2 + row3;
                }

                // Render table body
                function renderTableBody() {
                    const tbody = document.getElementById("tableBody");
                    tbody.innerHTML = "";

                    const grouped = groupQuestionsBySection(questionNames);
                    const flatQuestions = Object.values(grouped).flat();

                    students.forEach((student, idx) => {
                        const parsedAnswers = student.questionsJson ? JSON.parse(student.questionsJson) : [];
                        const answerMap = {};
                        parsedAnswers.forEach(a => {
                            answerMap[a.questionId] = a;
                        });

                        let row = `<tr>
                            <td>${idx + 1}</td>
                            <td>${student.studentName}</td>
                            <td>${student.enrollmentNo}</td>`;

                        flatQuestions.forEach(q => {
                            const answer = answerMap[q.questionId];
                            const isAnswerComment = questionMeta[q.questionId]?.hasAnswer;

                            if (isAnswerComment) {
                                row += `<td>${answer?.optionText || ""}</td><td>${answer?.comment || ""}</td>`;
                            } else {
                                row += `<td>${answer?.comment || ""}</td>`;
                            }
                        });

                        row += `</tr>`;
                        tbody.innerHTML += row;
                    });
                }

                renderTableHeaders();
                renderTableBody();
            }
            else {
                $('#dtfeedBackReport tbody').html("<tr><td colspan=9 style='text-align:center;color:red;font-weight:bold;'>No Record Found</td></tr>");
            }
        },
        error: function (error) {
            alert(error.responseJSON);
        }
    });
};
















