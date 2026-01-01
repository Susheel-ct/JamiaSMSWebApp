
var baseURL = "http://192.168.8.2:711/API/";
//var baseURL = "http://192.168.7.13:210/API/";
$(document).ready(function () {

    getSessionList();
    getCourseList();
    getSemesterList();
	getYearList();
   
});


var getSessionList = function () {
//alert();
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSession option').remove();
            $('#ddlSession').append($('<option value="">--Select Session--</option>'));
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
		data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken,
			
        }, complete: function () {
        },
        success: function (data) {
		//console.log(data);
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="">--Select Course--</option>'));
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

var getSemesterList = function () {
    $.ajax({
        url: baseURL + "SemesterMaster/GetAllSemester",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data) {
            $('#ddlSemester option').remove();
            $('#ddlSemester').append($('<option value="">--Select Semester--</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}


var getStudentMarksReport = function () {
  
    var session = null;
    var course = null;
    var semester = null;   
	var year = null;   
  
    if ($('#ddlCourse option:selected').val() != "") {
        course = $('#ddlCourse option:selected').val();
    }
	else {
		alert("Please Provide Course Details!!");
		return false;
	}

	semester = $('#ddlSemester option:selected').val();
		 year = $('#ddlYear option:selected').val();
	//if ($('#ddlSemester option:selected').val() != "" || $('#ddlYear option:selected').val() != "") {
       // semester = $('#ddlSemester option:selected').val();
		// year = $('#ddlYear option:selected').val();
    //}
	//else {
		//alert("Please Provide Semester Details!!");
		//return false;
	//}
	if ($('#ddlSession option:selected').val() != "") {
        session = $('#ddlSession option:selected').val();
    }
	else {
		alert("Please Provide Session Details!!");
		return false;
	}
	//alert(year);
   
        var obj = {         
         
            sessionId: session,
            courseId: course,
            semesterId: semester || null ,
			yearId: year       
          
        }
		//console.log(obj);
		if ($('#ddlCourse option:selected').html().toUpperCase()=="MBBS") {
		//alert('mbbs');
			$.ajax({
				url: baseURL + "MbbsMarksheetSuppli/GetMbbsSuppliStudentList",
				method: "POST",
				data: JSON.stringify(obj),
				contentType: "application/json; charset=utf-8",
				headers: {
					accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
				},
				success: function (response) {
				//console.log(response);
				$("#dtStudentMarksReport tbody tr").remove();
					if (response.status == 1) {
						$("#dtStudentMarksReport tbody tr").remove();
						var row = $("#dtStudentMarksReport thead tr").clone();
						//console.log(response);
						$.each(response.responseValue.studentList, function (i) {
							$('.td_id', row).text(this.id);
							$('.td_EnrollmentNo', row).text(this.enrollmentNo);							

							$('.td_StudentIdText', row).html('<input type="hidden" class="col-md-12 inputFeild" value="'+this.id+'"/>');

							$('.td_fatherName', row).text(this.fatherName);
							$('.td_Name', row).text(this.name);
                            /*$('.td_barcode', row).html('<input class="btn" type="button" onclick="marksheet('+"'"+this.studentCode+"'"+')" value="VIEW">'); */
                            $('.td_barcode', row).html('<input class="btn" type="button" onclick="marksheet(' + "'" + this.enrollmentNo+"'"+')" value="VIEW">');
                      
							$("#dtStudentMarksReport tbody").append(row);
							row = $("#dtStudentMarksReport thead tr:last").clone();
							$('#studentMarksReport').show();
						});
					}
               
				}, complete: function () {
				}, error: function (error) {
					alert(error.responseJSON);
				}, failure: function (data) {
					console.log(data);
				}
			});

		}

		else {

			$.ajax({
				url: baseURL + "StudentMarksheet/GetStudentList",
				method: "POST",
				data: JSON.stringify(obj),
				contentType: "application/json; charset=utf-8",
				headers: {
					accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
				},
				success: function (response) {
				//console.log(response);
				$("#dtStudentMarksReport tbody tr").remove();
					if (response.status == 1) {
						$("#dtStudentMarksReport tbody tr").remove();
						var row = $("#dtStudentMarksReport thead tr").clone();
						//console.log(response);
						$.each(response.responseValue.studentList, function (i) {
							$('.td_id', row).text(this.id);
							$('.td_EnrollmentNo', row).text(this.enrollmentNo);							

							$('.td_StudentIdText', row).html('<input type="hidden" class="col-md-12 inputFeild" value="'+this.id+'"/>');

							$('.td_fatherName', row).text(this.fatherName);
							$('.td_Name', row).text(this.name);
							$('.td_barcode', row).html('<input class="btn" type="button" onclick="marksheet('+"'"+this.enrollmentNo+"'"+')" value="VIEW">'); 
                      
							$("#dtStudentMarksReport tbody").append(row);
							row = $("#dtStudentMarksReport thead tr:last").clone();
							$('#studentMarksReport').show();
						});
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


 function marksheet (enroll) {

 s = $('#ddlSession option:selected').val();
 c = $('#ddlCourse option:selected').val();
 se = $('#ddlSemester option:selected').val();
 yr= $('#ddlYear option:selected').val();
 var courseType = $('#courseType').val();
 if (courseType==1) {
window.open("bsc/?enr="+enroll+"&&s="+s+"&&c="+c+"&&se="+se);
}

if (courseType==2) {
window.open("bscYear/?enr="+enroll+"&&s="+s+"&&c="+c+"&&se="+se+"&&yr="+yr);
}

if (courseType==3) {
window.open("pgDiploma/?enr="+enroll+"&&s="+s+"&&c="+c+"&&se="+se+"&&yr="+yr);
}
if ($('#ddlCourse option:selected').html().toUpperCase()=="MBBS") { 
window.open("mbbsSuppli/?enr="+enroll+"&&s="+s+"&&c="+c+"&&se="+se);
}

}

var clearAllControls = function () {
    clearControls();
    $('#studentMarksReport').hide();
}


var getSemList = function (semId) {

	var course=$('#ddlCourse option:selected').val();
	
	/*if ($('#ddlCourse option:selected').html().toUpperCase()=="MBBS") {
		$("#year").show();
		$("#semester").hide();
	}
	if ($('#ddlCourse option:selected').html().toUpperCase()=="MBBS") {
		$("#year").hide();
		$("#semester").show();
	}*/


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
		

	 $.ajax({
        url: baseURL + "StudentMarksheet/GetMarksheetType",
        method: "POST",
        data: JSON.stringify(semObj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data,headers) {
		   $('#courseType').val(data.responseValue.marksheetType[0].marksheetTemplate);
            
        }, complete: function () {
            
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });

}

var getYearList = function () {
    
    $.ajax({
        url: baseURL + "StudentMarksheet/GetYearList",
        method: "POST",       
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data,headers) {
            $('#ddlYear option').remove();
            $('#ddlYear').append($('<option value="">--Please Select--</option>'));
            $.each(data.responseValue.yearMaster, function () {
                $('#ddlYear').append($('<option value="' + this.id + '">' + this.yearName + '</option>'));
            });
			
        }, complete: function () {
            
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

