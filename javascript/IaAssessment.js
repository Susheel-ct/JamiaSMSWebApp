
var getExamById=0;
$(document).ready(function () {
   getAssessmentList();
   getExamTypeList();
   
});

var saveExam = function () {   
	
	if ($('#assessment option:selected').val()==""){
		alert("Select A Assessment Type !!");
		return false;
	}
	if ($('#examType').val()==""){
		alert("Assign A IA Exam Type !!");
		return false;
	}
	
	   var securl = '';
        if ($('#btnSave').html() == 'Save') {
            securl = "InternalAssessmentExamTypeMaster/InsertInternalAssessmentExamType"
            obj = {   				
                assessmentId: $('#assessment option:selected').val(),               
                examType: $('#examType').val(),
                remark: $('#txtDescription').val()||null,
                userId: JSON.parse(localStorage.getItem('userDetails')).userId
            } 
		}
		 else {
		  securl = "InternalAssessmentExamTypeMaster/UpdateInternalAssessmentExamType"
            obj = {   
				id: getExamById,
                assessmentId: $('#assessment option:selected').val(),               
                examType: $('#examType').val(),
                remark: $('#txtDescription').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId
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
            success: function (response) {
                if (response.status == 1) {
                     alert('Saved Successfully !!');
                    clearControls();
					getExamTypeList();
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

var getExamByIds = function (id) {
   getExamById = id; 
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "InternalAssessmentExamTypeMaster/GetInternalAssessmentExamType",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },      
        success: function (response) {
            //console.log(response);
            if (response.status == 1) {
                var val = response.responseValue.internalAssessmentExamType[0];
				$("#assessment").val(val.assessmentId);
                $('#examType').val(val.examType);
				$('#txtDescription').val(val.remark);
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

var DeleteExamType = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({
                    url: baseURL + "InternalAssessmentExamTypeMaster/DeleteInternalAssessmentExamType",
                    method: "POST",
                    data: JSON.stringify(obj),
                    contentType: "application/json; charset=utf-8",
                    headers: {
                        accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                    },
                   
                    success: function (response) {
                        if (response.status == 1) {
                            confirm: function abc() {
                                $.alert('confirmed');
                            }
                            getExamTypeList();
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
            }, cancel: function () {
            }
        }
    });
}

var getAssessmentList = function () {
var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "InternalAssessmentExamTypeMaster/GetInternalAssessmentType",
        method: "POST",
		data: JSON.stringify(obj),
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#assessment option').remove();
            $('#assessment').append($('<option value="" disabled selected>Assessment Type*</option>'));
            $.each(data.responseValue.internalAssessment, function () {
                $('#assessment').append($('<option value="' + this.id + '">' + this.assessment + '</option>'));
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getExamTypeList = function () {
    obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "InternalAssessmentExamTypeMaster/GetInternalAssessmentExamType",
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
		
            if (response.status === 1) {
                $("#dtExamTypeList tbody tr").remove();
                var row = $("#dtExamTypeList thead tr").clone();
                $.each(response.responseValue.internalAssessmentExamType, function (i) {
                    $('.td_srno', row).text(i + 1);
                    $('.td_assessment', row).text(this.assessment);
                    $('.td_examtype', row).text(this.examType);
                    $('.td_Description', row).text(this.remark);                   
                    $('.td_action', row).html('<a href="#" onclick="getExamByIds(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteExamType(' + this.id + ')" ><img src="../images/dustbin.png" title="Delete"></a>');
                    $("#dtExamTypeList tbody").append(row);
                    row = $("#dtExamTypeList thead tr:last").clone();
                });
            }
            else {
               // alert(response.responseValue);
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}