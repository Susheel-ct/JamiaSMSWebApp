$(document).ready(function () {
    getStudentList();
    getFacultyList();
    getCoFacultyList();
    $('#startDate').css('background-color', '#DEDEDE');
    $('#submissionDate').prop("disabled", true);
    $('#submissionDate').css("cursor", "no-drop"); 
    $('#submissionDate').css('background-color', '#DEDEDE');   
    if (localStorage.getItem("studentId") != null) {
        $('#btnRemove').prop('disabled', false);
        $('#btnRemove').css("cursor", "default");
        updateId();
    }
    else {
        $('#btnRemove').prop("disabled", true);
        $('#btnRemove').css("cursor", "no-drop");
    }
});
//----Get Student List--------//
var getStudentList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        name: $('#studentName').val()     
    }    
    var arrAvailableTags = [];
    $.ajax({
        url: baseURL + "thesisStudentAssign/GetAllStudent",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json;charset=utf-8",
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
                $.each(response.responseValue.studentDetails, function (i) {
                    arrAvailableTags[i] = this.emp_name;
                });
            }
        },
        complete: function () {
            $("#studentName").autocomplete({
                source: arrAvailableTags
            });
            if ($("#studentName").val() != "") {
            }
        },
        error: function (error) {
            console.log(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        }
    });
}
//------Get Faculty List------//
var getFacultyList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem("userDetails")).userId,
        name: $('#GuideName').val()
    }
    var arrAvailableTags = [];
    $.ajax({
        url: baseURL + "thesisStudentAssign/GetAllFaculty",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json;charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                $.each(response.responseValue.facultyDetails, function (i) {
                    arrAvailableTags[i] = this.name;
                });
            }
        },
        complete: function () {
            $('#GuideName').autocomplete({
                source: arrAvailableTags
            });
            if ($('#GuideName').val() != "") {
            }
        },
        error: function (error) {
            console.log(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        }
    });
}
//------Get Co Faculty List------//
var getCoFacultyList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem("userDetails")).userId,
        name: $('#CoGuideName').val()
    }
    var arrAvailableTags = [];
    $.ajax({
        url: baseURL + "thesisStudentAssign/GetAllCoFaculty",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json;charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                $.each(response.responseValue.cofacultyDetails, function (i) {
                    arrAvailableTags[i] = this.name;
                });
            }
        },
        complete: function () {
            $('#CoGuideName').autocomplete({
                source: arrAvailableTags
            });
            if ($('#CoGuideName').val() != "") {
            }
        },
        error: function (error) {
            console.log(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        }
    });
}
//---Adding selectedCoGuide in Listbox---//
$('#CoGuideName').change(function () {
    var arrCoGuide = [];
        if ($('#CoGuideName').val() != '') {
            arrCoGuide = $('#CoGuideName').val().split('-');
            $('#CoGuideName').val('');
        }
        if (arrCoGuide.length > 2 && arrCoGuide != '') {
            $('#CoGuideList').append(`<option value="${arrCoGuide[0]}">${arrCoGuide[1]}-${arrCoGuide[2]}-${arrCoGuide[3]}</option>`);
            //$('#CoGuideList option').each(function () {
            //    //console.log($('#CoGuideList option').val());
            //    alert($('#CoGuideList option').val());
            //});
            //console.log(arrCoGuide[0]);       
        }
        else {

        }
        if ($('#CoGuideList').val() != '') {
            $('#btnRemove').prop('disabled', false);
            $('#btnRemove').css("cursor", "default");
        }                  
    else {
    }
});
//---Remove SelectedCoGuide on click RemoveButton--//
var removeList = function () {
    if (!$('#CoGuideList option:selected').length) {
        alert("Please select anyone");      
    }
    else {     
        $("#CoGuideList :selected").remove();     
    }   
}
//-----Reset-----//
var clearAllControls = function () {
    $('#studentName').val('');
    $('#GuideName').val('');
    $('#CoGuideName').val('');
    $('#CoGuideList').empty();
    $('#ThesisTitle').val('');
    $('#Durationddl').val('');
    $('#startDate').val('');
    $('#submissionDate').val('');
    $('#EcCommRecddl').val('');
    $('#totalSample').val('');
    $('#sampleType').val('');
}
//------add Duration In StartDate to get submission date--DD/MM/YYYY-//
var addDurationInStartDate = function () {
    var startDate = $('#startDate').val();
    var duration = parseInt($('#Durationddl').val());
    if ($('#Durationddl').val()!='') {
        var submissionDate = moment(startDate).add(duration, 'months').format('YYYY-MM-DD');
        $('#submissionDate').val(submissionDate);     
    }   
}

//-----submit Student Thesis Assign------//
var submitStudentThesis = function () {
    var batch = $('#studentName').val().substring($('#studentName').val().indexOf('(') + 1, $('#studentName').val().length - 1);
    var arrDetail = [];
    $("#CoGuideList option").each(function () {
        arrDetail.push({
            coguideId: $(this).val()
        });

    });
    var obj = {
        userId: JSON.parse(localStorage.getItem("userDetails")).userId,
        studentId: $('#studentName').val().split('-')[0],
        guideId: $('#GuideName').val().split('-')[0],
        title: $('#ThesisTitle').val(),
        startDate: $('#startDate').val(),
        submissionDate: $('#submissionDate').val(),
        duration: $('#Durationddl option:selected').val(),
        ecRecommend: $('#EcCommRecddl option:selected').val(),
        totalSample: $('#totalSample').val(),
        sampleType: $('#sampleType').val(),
        batch: batch,
        coguidedt: arrDetail
    }
    console.log("test", obj);
    //*----validation----*//
    if (checkStudent($('#studentName').val().split('-')[0]))
    {
        return false;
    }
    if (checkFaculty($('#GuideName').val().split('-')[0]))
    {
        return false;
    }
    if ($('#studentName').val() == '') {
        alert("Please Provide Student Name");
        return false;
    }
    if ($('#GuideName').val() == '') {
        alert("Please Provide Guide Name");
        return false;
    }
    if ($('#CoGuideList').val() == '') {
        alert("Please Provide CoGuide Name");
        return false;
    }
    if ($('#ThesisTitle').val() == '') {
        alert("Please Provide Thesis Title");
        return false;
    }
    if ($('#Durationddl option:selected').val() == '') {
        alert("Please Select Duration");
        return false;
    }
    if ($('#startDate').val() == '') {
        alert("Please Provide Start Date");
        return false;
    }
    if ($('#EcCommRecddl option:selected').val() == '') {
        alert("Please Select Ethical Committe Recomendation");
        return false;
    }
    if ($('#totalSample').val() == '') {
        alert("Please Provide Total Number Of Sample");
        return false;
    }
    if ($('#sampleType').val() == '') {
        alert("Please Provide Sample Type");
        return false;
    }
    //Sending ajax post request to submit details
    $.ajax({
        url: baseURL + 'thesisStudentAssign/InsertStudentAssignThesis',
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json;charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            alert("Records Inserted Successfully");
        },
        complete: function () {
        },
        error: function (error) {
            alert(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        }
    });   
}
//------Check Student-------//
var checkStudent = function (studentId)
    {
    var obj = {
        userId: JSON.parse(localStorage.getItem("userDetails")).userId,
        id: studentId
    }
    $.ajax({
        url: baseURL + "thesisStudentAssign/CheckStudentExist",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json;charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {   
        },
        complete: function () {
        },
        error: function (error) {
            alert(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        }

    });
}
//-------------Check Faculty----------//
var checkFaculty = function (facultyId) {
    var obj = {
        userId: JSON.parse(localStorage.getItem("userDetails")).userId,
        id:facultyId
    }
    $.ajax({
        url: baseURL + "thesisStudentAssign/CheckFacultyExist",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json;charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
        },
        complete: function() {
        },
        error: function (error) {
            alert(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        }
    });
}
//----------fill textboxes for updation------------//
var updateId = function () {
    localStorage.setItem('btnSubmit', $('#btnSubmit').css('display', 'none'));
    localStorage.setItem('btnUpdate', $('#btnUpdate').css('display', 'block'));
    addDurationInStartDate();
    var obj = {
        userId: JSON.parse(localStorage.getItem("userDetails")).userId,
        id: localStorage.getItem("studentId")
    }

    $.ajax({
        url: baseURL + "thesisStudentAssign/GetStudentThesisDetailsById",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json;charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
        },
        success: function (response) {
            $('#studentName').val(response.responseValue.stdThesisDetailsById[0].student_Name);
            $('#GuideName').val(response.responseValue.stdThesisDetailsById[0].guidename);
            $.each(response.responseValue.stdCoguideDetailsById, function () {
                $('#CoGuideList').append($('<option value="' + this.coguideId + '">' + this.coguide + '</option > '));
            });
            $('#ThesisTitle').val(response.responseValue.stdThesisDetailsById[0].thesistopic);
            $('#Durationddl option[value="' + response.responseValue.stdThesisDetailsById[0].duration + '"]').attr("selected", "selected");
            $('#startDate').val(response.responseValue.stdThesisDetailsById[0].startdate);
            $('#submissionDate').val(response.responseValue.stdThesisDetailsById[0].submissiondate);
            $('#EcCommRecddl option[value="' + response.responseValue.stdThesisDetailsById[0].ecRecommend + '"]').attr("selected", "selected");
            $('#totalSample').val(response.responseValue.stdThesisDetailsById[0].sampleqty);
            $('#sampleType').val(response.responseValue.stdThesisDetailsById[0].sampleType);  
        },
        complete: function () {
            localStorage.removeItem("studentId");
        },
        error: function (error) {
            alert(error.responseJSON);
        },
        failure: function (data) {
            console.log(data);
        }
    });
}
//------------Update Assign thesis------------------------//
var updateThesis = function () {
    if (checkStudent($('#studentName').val().split('-')[0])) {
        return false;
    }
    if (checkFaculty($('#GuideName').val().split('-')[0])) {
        return false;
    }
    var arrDetail = [];

    $("#CoGuideList option").each(function () {
        arrDetail.push({
            coguideId: $(this).val(),     
            staId: localStorage.getItem("studentId")
        });
    });
        var obj = {
            userId: JSON.parse(localStorage.getItem("userDetails")).userId,
            id: localStorage.getItem("studentId"),
            batch: $('#studentName').val().substring($('#studentName').val().indexOf('(') + 1, $('#studentName').val().length - 1),
            studentId: $('#studentName').val().split('-')[0],
            guideId: $('#GuideName').val().split('-')[0],
            title: $('#ThesisTitle').val(),
            startDate: $('#startDate').val(),
            submissionDate: $('#submissionDate').val(),
            duration: $('#Durationddl option:selected').val(),
            ecRecommend: $('#EcCommRecddl option:selected').val(),
            totalSample: $('#totalSample').val(),
            sampleType: $('#sampleType').val(),
            coguidedt: arrDetail
    }
        $.ajax({
            url: baseURL + "thesisStudentAssign/UpdateStudentThesis",
            data: JSON.stringify(obj),
            method: "POST",
            contentType: "application/json;charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem("userDetails")).accessToken
            },
            success: function () {
                alert("Record Updated Successfully");              
            },
            complete: function () {
                clearAllControls();
                window.location.replace('thesis_view_report.html');
            },
            error: function (error) {
                alert(error.responseJSON);
            },
            failure: function (data) {
                console.log(data);
            }
        });
  }







 
