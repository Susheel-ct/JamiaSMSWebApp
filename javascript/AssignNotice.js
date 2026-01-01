$(document).ready(function () {
    //alert(baseURL);
    getSessionList();
    getCourseList();    
	getNoticeType();
	getLocationList();  
	getNotices();
});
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
var getCourseList = function () {

var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }

    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
		data : obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">Course*</option>'));			
			
            $.each(data.responseValue.courseMaster, function () {
			
			//if (this.name.toUpperCase()=="MBBS") {
                $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
				//}
            });
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getNoticeType = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }

    $.ajax({
        url: baseURL + "NoticeDetails/GetNoticeType",
		data : obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },		
        success: function (data) {
            $('#noticetype option').remove();
            $('#noticetype').append($('<option value="">Notice Type*</option>'));
            $.each(data.responseValue.noticeType, function () {
                $('#noticetype').append($('<option value="' + this.id + '">' + this.noticeType + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getLocationList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "LocationMaster/getAllLocationMaster",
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
        success: function (data, headers) {
           // console.log(data);
            $('#ddlLocation option').remove();
            $('#ddlLocation').append($('<option value="">--Select Location--</option>'));
            $.each(data.responseValue.locationMaster, function () {
                $('#ddlLocation').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var submitNotice = function () {
    var timeStamp = new Date().getTime();
	if ($('#noticetype').val() == ""){
	alert("Select Notice Type!!");
	return false;
	}
	if ($('#noticeheading').val() == ""){
	alert("Assign a Notice Heading!!");
	return false;
	}
	if ($('#visiblefrom').val() == ""){
	alert("Assign a Visible From Date!!");
	return false;
	}
	if ($('#visibleto').val() == ""){
	alert("Assign a Visible To Date!!");
	return false;
	}
	if (($('#ddlSession').val() == "" || $('#ddlCourse').val() == "" || $('#ddlSemester').val() == "") &&  ($('#ispublic').val() == "0")){
	alert("Please select Session, Course & Semester OR select IsPublic checkmark !!");
	return false;
	}

	var document = "";
        if ($('#noticefile').val() != "") {
            document = timeStamp + '_' + $('#noticefile').prop('files')[0].name.split('\\').pop();
        }

    var obj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
			courseId: $('#ddlCourse').val(),
			sessionId: $('#ddlSession').val(),
			semesterId: $('#ddlSemester').val(),
			noticeTypeId:$('#noticetype').val(),
			noticeHeading:$('#noticeheading').val(),
		    visibleFrom: $('#visiblefrom').val(),					
			visibleTo	 : $('#visibleto').val(),			
			isEvent: $('#isevent').val(),
			eventDate	: $('#eventdate').val(),
			eventTimeFrom	: $('#eventvisiblefrom').val(),
			eventTimeTo	: $('#eventvisibleto').val(),
			isPublic: $('#ispublic').val(),
			locationId: $('#ddlLocation').val(),
			note: $('#note').val(),
			noticeFile: document

    }
	//console.log(obj);
	
    $.ajax({
        url: baseURL + "NoticeDetails/InsertNoticeDetails",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {			    
                alert('Submitted Successfully !!');	

				if ($('#noticefile').val() != "") {
                    var files = $('#noticefile').get(0).files;                   
                    var imageFile = new FormData();                    
                    imageFile.append(files[0].name, files[0]);
                    
                    $.ajax({
                        url: "../FileUploadHandler.ashx?timestamp=" + timeStamp,
                        data: imageFile,
                        processData: false,
                        contentType: false,
                        type: 'POST',
                        success: function (data) {
                        },
                        error: function (errorData) {
                            $('.result-message').html("there was a problem uploading the file.").show();
                        }
                    });
                }



            }
			$('#btnUpdate').hide();
			$('#btnSubmit').show();			
			$('#frmStudentNoticeReport').trigger("reset");
			$('#isevent').val("0");
			$('#ispublic').val("0");
			getNotices();

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var updateNotice = function (id) {
    var rowid = $('#btnUpdate').val();
    var obj = {
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
			courseId: $('#ddlCourse').val(),
			sessionId: $('#ddlSession').val(),
			semesterId: $('#ddlSemester').val(),
			noticeTypeId:$('#noticetype').val(),
			noticeHeading:$('#noticeheading').val(),
		    visibleFrom: $('#visiblefrom').val(),					
			visibleTo	 : $('#visibleto').val(),			
			isEvent: $('#isevent').val(),
			eventDate	: $('#eventdate').val(),
			eventTimeFrom	: $('#eventvisiblefrom').val(),
			eventTimeTo	: $('#eventvisibleto').val(),
			isPublic: $('#ispublic').val(),
			locationId: $('#ddlLocation').val(),
			note: $('#note').val(),
			noticeFile: $('#getnoticefile').val(),
			id:rowid
    }
	//console.log(obj);
	
    $.ajax({
        url: baseURL + "NoticeDetails/UpdateNoticeDetails",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {			    
                alert('Notice Updated Successfully !!');

                var timeStamp = new Date().getTime();
                if ($('#noticefile').val() != "") {
                    var files = $('#noticefile').get(0).files;
                    var imageFile = new FormData();
                    imageFile.append(files[0].name, files[0]);

                    $.ajax({
                        url: "../FileUploadHandler.ashx?timestamp=" + timeStamp,
                        data: imageFile,
                        processData: false,
                        contentType: false,
                        type: 'POST',
                        success: function (data) {
                        },
                        error: function (errorData) {
                            $('.result-message').html("there was a problem uploading the file.").show();
                        }
                    });
                }
				
            }
			$('#btnUpdate').hide();
			$('#btnSubmit').show();
			$('#frmStudentNoticeReport').trigger("reset");
			getNotices();

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var clearAllControls = function () {
    clearControls();
}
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
            $('#ddlSemester').append($('<option value="">--Please Select--</option>'));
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
}// JavaScript source code
var getNotices = function () {
//alert();

    var dataObj = {		
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
	//console.log(dataObj);
	
    $.ajax({
        url: baseURL + "NoticeDetails/GetNoticeDetails",
        method: "POST",
        data: JSON.stringify(dataObj),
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
		//console.log(response);
            if (response.status == 1) {

                $("#dtNoticeList tbody tr").remove();
                var row = $("#dtNoticeList thead tr").clone();
                $.each(response.responseValue.noticeDetails, function (i) {				
                     	
					 $('.td_session', row).text(this.session);
					 $('.td_course', row).text(this.course);
					 $('.td_semester', row).text(this.semester);
					 $('.td_noticetype', row).text(this.noticeType);
					 $('.td_heading', row).text(this.noticeHeading); 
					 $('.td_visible', row).text(this.visibleFrom+'-'+ this.visibleTo);
					 $('.td_isevent', row).text(this.isEvent).css("background-color","#ebbd8e");;
					 $('.td_event', row).text(this.eventDate+ ' ('+this.eventTimeFrom+'-'+this.eventTimeTo+')');					 
					 $('.td_ispublic', row).text(this.isPublic).css("background-color", "#ebbd8e");
					 $('.td_location', row).text(this.location);
                     $('.td_note', row).text(this.note);				 
					 $('.td_action', row).html('<div style="width:100px"><a href="#"; onclick="GetNoticeById(' + this.id + ')" ><img src="../images/edit.png" title="Update Notice Detail"></a>&nbsp;<a href="javascript:"; onclick="DeleteReport(' + this.id + ')"><img src="../images/dustbin.png" title="Delete Notice"></a></div>');
                   
                    $("#dtNoticeList tbody").append(row);
                    row = $("#dtNoticeList thead tr:last").clone();
                });
            }
            else {
                $("#dtNoticeList tbody tr").remove();
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var DeleteReportold = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
                $.ajax({

                    url: baseURL + "NoticeDetails/DeleteNoticeDetails",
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
                            confirm: function abc() {
                                $.alert('confirmed');
                            }
                            getNotices();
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

var DeleteReport = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = { id: id };
                        $.ajax({
                            url: baseURL + "NoticeDetails/DeleteNoticeDetails",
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
                                    getNotices();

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
var GetNoticeById = function (id) {
    //alert(id);
    var obj = {
        id: id,
		userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "NoticeDetails/GetNoticeDetails",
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
        }, complete: function () {
        },
        success: function (response) {
		console.log(response);
		
		$("#isevent").attr("checked", false);
		$('#ispublic').attr("checked", false);
		$('#ispublic').val("0");
		$('#isevent').val("0");
		$('#frmStudentNoticeReport').trigger("reset");
		$('#eventdate').val(this.eventDate).css("background-color","#e2dfdf");
		$('#eventvisiblefrom').val(this.eventTimeFrom).css("background-color","#e2dfdf");
		$('#eventvisibleto').val(this.eventTimeTo).css("background-color","#e2dfdf");
		
           if (response.status == 1) {               
              
			  $.each(response.responseValue.noticeDetails, function (i) {                 
					$('#btnUpdate').val(id);
					$('#btnUpdate').show();
					$('#btnSubmit').hide();
                    $('#noticeheading').val(this.noticeHeading);
					$('#visiblefrom').val(this.visibleFrom);
					$('#visibleto').val(this.visibleTo);
					if(this.isEvent=='Yes'){
					//alert("yes event");
					$("#isevent").attr("checked", true);
					$("#isevent").val("1");
					$('#eventdate').val(this.eventDate).css("background-color","white");
					$('#eventvisiblefrom').val(this.eventTimeFrom).css("background-color","white");
					$('#eventvisibleto').val(this.eventTimeTo).css("background-color","white");}
					$('#getnoticefile').val(this.noticeFile);
					/*if(this.isEvent=='No'){
					alert("no event");
					$(".isevent").attr("checked", false);
					$(".isevent").val("0");
					$('.eventdate').val().css("background-color","#a2ffe0");
					$('.eventvisiblefrom').val().css("background-color","#a2ffe0");
					$('.eventvisibleto').val().css("background-color","#a2ffe0");
					}*/
					
						
					if(this.isPublic=='Yes'){
					$('#ispublic').attr("checked", true);
					$('#ispublic').val("1");}
					$('#ddlLocation option[value="'+this.locationId+'"]').attr("selected", "selected");		
					$("#note").val(this.note);
									
					$('#ddlSession option[value="'+this.sessionId+'"]').attr("selected", "selected");
					$('#noticetype option[value="'+this.noticeTypeId+'"]').attr("selected", "selected");				
					$('#ddlCourse option[value="'+this.courseId+'"]').attr("selected", "selected");
					

		 var courseObj = {
        courseId: $('#ddlCourse option:selected').val()
    }
    $.ajax({
        url: baseURL + "SemesterMaster/GetSemesterById",
        method: "POST",
        data: JSON.stringify(courseObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data,headers) {            
            
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
			$('#ddlSemester option[value="'+response.responseValue.noticeDetails[0].semesterId+'"]').attr("selected", "selected");
			
        }, 
    });
			
				$('#noticefile').append('<img style="height:100px;" src="../Attachments/'+this.noticeFile+'"/>');
					
					});
            }
			  

           
            else {
                if (response.responseValue != null) {
                    alert(response.responseValue);
                }
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}    