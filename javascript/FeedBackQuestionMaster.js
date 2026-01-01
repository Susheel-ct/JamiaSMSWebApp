var FBackQuesMasterById = 0;
var sessionMasterById = 0;
$(document).ready(function () {
    getCourseList();
    getQuestionTypeList();
    getFeedBackQuesList();
    getFeedbackFormType();
});
//-- ===== Get Course List ===== --//
var initMultiselect = function () {
    $("#ddlCourse").multiselect('destroy');
    $('#ddlCourse').multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: true,
        nonSelectedText: '--Select--',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300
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
//-- ===== Get Section List ===== --//
var getSectionList = function (id) {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        feedbackFormMasterId: $('#ddlformType1 Option:selected').val()
    }
    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/GetSectionList",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSection option').remove();
            $('#ddlSection').append($('<option value="0">--Select--</option>'));
            $.each(data.responseValue.feedbackQuestionMaster, function () {
                $('#ddlSection').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            getSectionMaster();
        }, complete: function () {
            if (id) {
                $('#ddlSection').val(id);
            }
            getFeedBackQuesList();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//-- ===== Get Question Type List ===== --//
var getQuestionTypeList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/GetQuestionTypeList",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlQuestionType option').remove();
            $('#ddlQuestionType').append($('<option value="" selected disabled>--Select--</option>'));
            $.each(data.responseValue.questionTypeList, function () {
                $('#ddlQuestionType').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//-- ===== Get Question Type List ===== --//
var selectedValue;
var getOptionList = function () {
    var userDetails = JSON.parse(localStorage.getItem('userDetails'));
    var obj = {
        userId: userDetails.userId,
        questionTypeId: $('#ddlQuestionType option:selected').val()
    };

    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/GetOptionList",
        method: "POST",
        data: obj,
        headers: {
            accessToken: userDetails.accessToken
        },
        success: function (data) {
            $('#optionList').empty();
            $('#spn_option').show();
            selectedValue = $('#ddlQuestionType option:selected').val();
            $('#spn_option').val(selectedValue);
            // Check if responseValue and optionList exist
            if (!data.responseValue || !data.responseValue.optionList) {
                $('#optionContainer').hide();
                return;
            }
            $('#optionContainer').show();
            $.each(data.responseValue.optionList, function () {
                $('#optionList').append(
                    '<label class="form-check-label" for="opt_' + this.id + '">' + this.name + '</label>' +
                    '   ' +
                    '<input class="form-check-input" type="checkbox" value="' + this.id + '" id="opt_' + this.id + '" disabled>' +
                    '  '
                );
            });
        }, // ← You were missing this comma
        error: function (error) {
            alert(error.responseJSON);
        }
    });
};
//-- ===== Submit and Update Feedback Questions ===== --//
var isComment;
var saveFeedBQues = function () {
    if ($('#ddlformType1 option:selected').val() == '') {
        alert("Please select Form Type !!");
        return false;
    }
    if ($('#ddlCourse option:selected').length === 0) {
        alert("Please select at least one course !!");
        return false;
    }
    if ($('#ddlSection option:selected').val() !='') {
        if ($('#questionNumber').val() == '') {
            alert("Please provide Question Order details!!");
            return false;
        }
    }
    if ($('#ddlSection option:selected').val() != '') {
        $('#questionNumber').prop('disabled', true);
    }
    if ($('#txtQuestion').val() == '' || $('#txtQuestion').val() == 0) {
        alert("Please provide Question details!!");
        return false;
    }
    if ($('#ddlQuestionType option:selected').val() == '') {
        alert("Please provide Question Type details!!");
        return false;
    }
    if ($('#ddlQuestionType option:selected').val() == 4) {
        $('#comment').prop('checked', true);
        isComment = 1;
    } else {
        
        isComment = $('#comment').is(':checked') ? 1 : 0;
    }

    var securl = '';
    if ($('#btnSave').html() == 'Save') {
        var securl = "FeedbackQuestionMaster/InsertFeedbackQuestionMaster";
        var dtQuestionList = [];
        $('#ddlCourse option:selected').each(function () {
            var courseId = $(this).val();
            dtQuestionList.push({
                courseId: courseId,
            });
        });
        var obj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            questionList: JSON.stringify(dtQuestionList),
            sectionId: $('#ddlSection Option:selected').val(),
            name: $('#txtQuestion').val(),
            questionTypeId: $('#ddlQuestionType Option:selected').val(),
            isComment: isComment,
            questionNumber: $('#questionNumber').val(),
            feedbackFormMasterId: $('#ddlformType1').val()
        };
        console.log(obj); 
    }
    else {
        securl = "FeedbackQuestionMaster/UpdateFeedbackQuestionMaster"
        var obj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            courseId: $('#ddlCourse option:selected').val(),
            sectionId: $('#ddlSection option:selected').val(),
            name: $('#txtQuestion').val(),
            questionTypeId: $('#ddlQuestionType Option:selected').val(),
            isComment: $('#comment').is(':checked') ? 1 : 0,
            questionNumber: $('#questionNumber').val(),
            feedbackFormMasterId: $('#ddlformType1').val(),
            id: FBackQuesMasterById,
        }
    }
    console.log(JSON.stringify(dtQuestionList))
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
                    getFeedBackQuesList();
                    clearControls();
                }
                else {
                    alert('Updated Successfully !!');
                    getFeedBackQuesList();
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
//-- ===== Get Feedback Questions ===== --//
var getFeedBackQuesList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        feedbackFormMasterId: $('#ddlformType1 option:selected').val()|| null,
        sectionId: $('#ddlSection option:selected').val()|| null
    }
    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/GetFeedbackQuestionMaster",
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
                $("#dtFeedBAckQuestList tbody tr").remove();
                var row = $("#dtFeedBAckQuestList thead tr").clone();
                $.each(response.responseValue.feedbackQuestionMaster, function (i) {
                    if (this.isActive == 1) {
                        $('.td_status', row).html(
                            `<label class="switch">
                             <input type="checkbox" checked onchange="submitFBackQuestStatus(${this.id}, this.checked ? 1 : 0)">
                             <span class="slider round"></span>
                            </label>`
                        );
                    }
                    else if (this.isActive == 0) {
                        $('.td_status', row).html(
                            `<label class="switch">
                            <input type="checkbox" onchange="submitFBackQuestStatus(${this.id}, this.checked ? 1 : 0)">
                            <span class="slider round"></span>
                            </label>`
                        );
                    }
                    $('.td_srno', row).text(i + 1);
                    $('.td_FormType', row).text(this.formType);
                    $('.td_course', row).text(this.course);
                    $('.td_section', row).text(this.section);
                    $('.td_sectionNumber', row).text(this.sectionNumber);
                    $('.td_Questions', row).text(this.name);
                    $('.td_QuestionsType', row).text(this.questionType);
                    $('.td_option', row).text(this.optionText);
                    $('.td_isComment', row).text(this.isComment);
                    $('.td_QuestionsNumber', row).text(this.questionNumber);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getFBackQuestMasterById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteFBQM(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtFeedBAckQuestList tbody").append(row);
                    row = $("#dtFeedBAckQuestList thead tr:last").clone();
                });
            }
            else {
                $('#dtFeedBAckQuestList tbody').html("<tr><td colspan=12 style='text-align:center;color:red;font-weight:bold;'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
//-- ===== Get Feedback Questions By id ===== --//
var getFBackQuestMasterById = function (id) {
    FBackQuesMasterById = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/GetFeedbackQuestionMasterById",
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
                var val = response.responseValue.feedbackQuestionMaster[0];
             
                initMultiselect();
                $('#ddlCourse').multiselect('select', val.courseId);
              
                $('#ddlformType1').val(val.feedbackFormMasterId);
                getSectionList(val.sectionId)
              
                $('#ddlQuestionType').val(val.questionTypeId);
                $('#questionNumber').val(val.questionNumber);
                $('#txtQuestion').val(val.name);
                $('#comment').prop('checked', val.isComment == 1);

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
//-- ===== Delete Feedback Questions By id ===== --//
var DeleteFBQM = function (id) {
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
                            url: baseURL + "FeedbackQuestionMaster/DeleteFeedbackQuestionMaster",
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
                                    getFeedBackQuesList();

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
//-- ===== Reset ===== --//
var clearControls = function () {
    $('#txtQuestion').val('');
    $('#ddlCourse').multiselect('deselectAll', false);
    $('#ddlCourse').multiselect('refresh');
    $('#ddlSection').val('');
    $('#ddlQuestionType').val('');
    $('#ddlformType1').val('');
    $('#questionNumber').val('');
    // Make sure the field is not disabled
    if ($('#questionNumber').prop('disabled')) {
        $('#questionNumber').prop('disabled', false);
    }
    $('#optionContainer').hide();
    $('#comment').prop('checked', false);
}
var submitFBackQuestStatus = function (id, isActive) {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        isActive: isActive,
        id: id 
    }

    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/UpdateQuestionActiveStatus",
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



//-- ===== Show Section Master Modal ===== --//
var showModal = function () {
    $('#modalSectionMaster').modal('show');
    getSectionMaster();
}
//-- ===== Get Section Master ===== --//
var getSectionMaster = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/GetSectionMaster",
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
                $("#dtSectionList tbody tr").remove();
                var row = $("#dtSectionList thead tr").clone();
                $.each(response.responseValue.feedbackQuestionMaster, function (i) {
                    if (this.isActive == 1) {
                        $('.td_status', row).html(
                            `<label class="switch">
                             <input type="checkbox" checked onchange="submitSectionStatus(${this.id}, this.checked ? 1 : 0)">
                             <span class="slider round"></span>
                            </label>`
                        );
                    }
                    else if (this.isActive == 0) {
                        $('.td_status', row).html(
                            `<label class="switch">
                            <input type="checkbox" onchange="submitSectionStatus(${this.id}, this.checked ? 1 : 0)">
                            <span class="slider round"></span>
                            </label>`
                        );
                    }

                    $('.td_srno', row).text(i + 1);
                    $('.td_section', row).text(this.name);
                    $('.td_FeedBackType', row).text(this.feedbackType);
                    $('.td_SectionNumber', row).text(this.sectionNumber);
                    $('.td_action', row).html('<a href="javascript:;" onclick="getSessionMasterById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteSectionMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtSectionList tbody").append(row);
                    row = $("#dtSectionList thead tr:last").clone();
                });
            }
            else {
                $('#dtSectionList tbody').html("<tr><td colspan=6 style='text-align:center;color:red;font-weight:bold;'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var submitSectionStatus = function (id, isActive) {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        isActive: isActive,
        id: id // Assuming you need to know which record's status is changing
    }

    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/updateSectionActiveStatus",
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
                getSectionList();
            } else {
                alert(response.message);
            }
        },
        error: function (error) {
            alert(error.responseJSON);
        }
    });
}
//-- ===== Get Section List ===== --//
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
            $('#ddlformType').append($('<option value="" selected disabled>--Select--</option>'));
            $.each(data.responseValue.feedBackFormTypeList, function () {
                $('#ddlformType').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });

            $('#ddlformType1 option').remove();
            $('#ddlformType1').append($('<option value="" selected disabled>--Select--</option>'));
            $.each(data.responseValue.feedBackFormTypeList, function () {
                $('#ddlformType1').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var submitSection = function () {
    if ($('#ddlformType option:selected').val() == '') {
        alert("Please provide Feedback Form Type details!!");
        return false;
    }
    if ($('#sectionNumber').val() == '') {
        alert("Please provide Section Order details!!");
        return false;
    }
    if ($('#txtsection').val() == '') {
        alert("Please provide Section details!!");
        return false;
    }
    var securl = '';
    if ($('#btnSave1').html() == 'Save') {
        securl = "FeedbackQuestionMaster/InsertSectionMaster"
        var obj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            name: $('#txtsection').val(),
            feedbackFormMasterId: $('#ddlformType Option:selected').val(),
            sectionNumber: $('#sectionNumber').val()
        }
    }
    else {
        securl = "FeedbackQuestionMaster/UpdateSectionMaster"
        var obj = {
             userId: JSON.parse(localStorage.getItem('userDetails')).userId,
             name: $('#txtsection').val(),
             feedbackFormMasterId: $('#ddlformType Option:selected').val(),
              sectionNumber: $('#sectionNumber').val(),
             id: sessionMasterById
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
                if ($('#btnSave1').html() == 'Save') {
                    alert('Saved Successfully !!');
                    getSectionList();
                    reset();
                }
                else {
                    alert('Updated Successfully !!');
                    $('#btnSave1').html('Save');
                    getSectionList();
                    reset();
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
//-- ===== Get Feedback Questions By id ===== --//
var getSessionMasterById = function (id) {
    sessionMasterById = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "FeedbackQuestionMaster/GetSectionMasterById",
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
                var val = response.responseValue.feedbackQuestionMaster[0];
                $('#ddlformType').val(val.feedbackFormMasterId);
                $('#sectionNumber').val(val.sectionNumber);
                $('#txtsection').val(val.name);
                $('#btnSave1').html('Update');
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
//-- ===== Delete Feedback Questions By id ===== --//
var DeleteSectionMaster = function (id) {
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
                            url: baseURL + "FeedbackQuestionMaster/DeleteSectionMaster",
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
                                    getSectionMaster();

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
//-- ===== Reset ===== --//
var reset = function () {
    $('#ddlformType').val('');
    $('#sectionNumber').val('');
    $('#txtsection').val('');
    $('#btnSave1').html('Save');
}















