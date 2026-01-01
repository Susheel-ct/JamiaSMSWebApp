


$(document).ready(function () {

    getSessionList();
    getCourseList();
    //getSemesterList();
    getYearList();   
   
});

//var final = url_string.substr(url_string.lastIndexOf('/') + 1);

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

//var getSemesterList = function () {
//    $.ajax({
//        url: baseURL + "SemesterMaster/GetAllSemester",
//        method: "POST",
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//        },
//        success: function (data) {
//            $('#ddlSemester option').remove();
//            $('#ddlSemester').append($('<option value="">--Select Semester--</option>'));
//            $.each(data.responseValue.semesterMaster, function () {
//                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
//            });
//        }, complete: function () {
//        }, error: function (error) {
//            alert(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });
//}


var getStudentMarksReport = function () {
  
    var session = null;
    var course = null;
    var semester = null;   
    var year = null;
    var examType = null;
  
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

	if ($('#examType option:selected').val() != "") {
	    examType = $('#examType option:selected').val();
	}
	else {
	    alert("Please Provide ExamType Details!!");
	    return false;
	}
	//alert(year);
   
        
		//console.log(obj);
		//if (course=='15') {
		//    alert('mbbs');
		//    var obj = {
		//        sessionId: session,
		//        courseId: course,
		//        semesterId: semester
		//    }
		//	$.ajax({
		//		url: baseURL + "MbbsMarksheet/GetMbbsStudentList",
		//		method: "POST",
		//		data: JSON.stringify(obj),
		//		contentType: "application/json; charset=utf-8",
		//		headers: {
		//			accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
		//		},
		//		success: function (response) {
		//		console.log(response);
		//		$("#dtStudentMarksReport tbody tr").remove();
		//			if (response.status == 1) {
		//				$("#dtStudentMarksReport tbody tr").remove();
		//				var row = $("#dtStudentMarksReport thead tr").clone();
		//				console.log(response);
		//				$.each(response.responseValue.studentList, function (i) {
		//					$('.td_id', row).text(this.id);
		//					$('.td_EnrollmentNo', row).text(this.enrollmentNo);							

		//					$('.td_StudentIdText', row).html('<input type="hidden" class="col-md-12 inputFeild" value="'+this.id+'"/>');

		//					$('.td_fatherName', row).text(this.fatherName);
		//					$('.td_Name', row).text(this.name);
		//					$('.td_barcode', row).html('<input class="btn" type="button" onclick="marksheet('+"'"+this.studentCode+"'"+')" value="VIEW">'); 
                      
		//					$("#dtStudentMarksReport tbody").append(row);
		//					row = $("#dtStudentMarksReport thead tr:last").clone();
		//					$('#studentMarksReport').show();
		//				});
		//			}
               
		//		}, complete: function () {
		//		}, error: function (error) {
		//			alert(error.responseJSON);
		//		}, failure: function (data) {
		//			console.log(data);
		//		}
		//	});

		//}

		//else {
		    var obj = {

		        sessionId: session,
		        courseId: course,
		        semesterId: semester || null,
		        yearId: year,
		        examType: examType

		    }
			$.ajax({
				url: baseURL + "StudentMarksheet/GetStudentList",
				method: "POST",
				data: JSON.stringify(obj),
				contentType: "application/json; charset=utf-8",
				headers: {
					accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
				},
				success: function (response) {
				console.log(response);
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
		
    //}


function marksheet(enroll) {

    s = $('#ddlSession option:selected').val();
    c = $('#ddlCourse option:selected').val();
    se = $('#ddlSemester option:selected').val();
    yr = $('#ddlYear option:selected').val();
    var courseType = $('#courseType').val();
    var examType = $('#examType option:selected').val();
    var examName = $('#examType option:selected').text();
    if (c == 1) {
        window.open("bsc/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
    }
    if (c == 45 && examType == 1) {
        window.open("dpharm/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
    }
    if (c == 45 && examType != 1) {
        window.open("dpharm/dpharmSuppli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&examName=" + examName);
    }
    if (c == 54 && examType == 1 && $('#ddlYear option:selected').val()==2) {
        //window.open("bpt/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
        window.open("covidMarksheet/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 54 && examType == 1 && $('#ddlYear option:selected').val() == 1) {
        window.open("bpt/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
      //  window.open("covidMarksheet1/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 54 && examType != 1 && $('#ddlYear option:selected').val() == 1) {
      //  window.open("bpt/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
        window.open("covidMarksheet1/suplli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 54 && examType == 1 && $('#ddlYear option:selected').val() == 3) {
        //window.open("bpt/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
        window.open("covidMarksheet1/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 54 && examType != 1 && $('#ddlYear option:selected').val() == 2) {
        //  window.open("bpt/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
        window.open("covidMarksheet/suplli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 54 && examType != 1 && $('#ddlYear option:selected').val() == 3) {
        //  window.open("bpt/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
        window.open("covidMarksheet1/suplli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 54 && examType == 1 ) {
        window.open("bpt/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
       // window.open("covidMarksheet3/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }

    //if (c == 60 && examType == 1) {
    //    //window.open("bpt/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
    //    window.open("bpt/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
    //}
    //if (c == 60 && examType != 1) {
    //    window.open("bpt/bptSuppli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
    //}
    //if (c == 62 && examType == 1) {
    //    //window.open("bpt/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
    //    window.open("bpt/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
    //}
    //if (c == 62 && examType != 1) {
    //    window.open("bpt/bptSuppli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&examName=" + examName);
    //}
    if (c == 28) {
        window.open("bscNursing/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
    }
    if (c == 46 && examType == 1) {
        window.open("bpharma/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 46 && examType != 1) {
        window.open("bpharma/bpharmaSuppli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr + "&&examName=" + examName);
    }

    if (c == 2) {
        window.open("bscYear/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }

    if (c == 3) {
        window.open("pgDiploma/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 15 && examType == 1) {
        window.open("mbbs/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
    }
    if (c == 15 && examType != 1) {
        window.open("mbbsSuppli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
    }

    if ((c == 52 || c == 53) && examType == 1) {
        window.open("covidMarksheet3/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
    }
    if ((c == 52 || c == 53) && examType != 1) {
        window.open("pbBsc/pbBscSuppli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&examName=" + examName);
    }
    if ((c == 55 || c == 55) && examType == 1) {
        window.open("covidMarksheet3/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
    }
    if ((c == 55 || c == 55) && examType != 1) {
        window.open("pbBsc/pbBscSuppli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&examName=" + examName);
    }

    if (c == 48 && examType == 1 ) {
        window.open("covidMarksheet1/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 48 && examType != 1) {
        //window.open("bca/bcaSuppli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr + "&&examName=" + examName);
        window.open("covidMarksheet1/suplli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 56 && examType == 1 && $('#ddlYear option:selected').val() == 1) {
        window.open("covidMarksheet1/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 56 && examType != 1 && $('#ddlYear option:selected').val() == 1) {

        /*  window.open("bscNutrition/bscNutritionSuppli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr + "&&examName=" + examName);*/
        window.open("covidMarksheet1/suplli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 56 && examType != 1 && $('#ddlYear option:selected').val() == 2) {

        /*  window.open("bscNutrition/bscNutritionSuppli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr + "&&examName=" + examName);*/
        window.open("covidMarksheet1/suplli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 57 && examType == 1) {
        window.open("covidMarksheet1/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 57 && examType != 1) {
        window.open("bscNutrition/bscNutritionSuppli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr + "&&examName=" + examName);
    }
   
    if (c == 58 && examType == 1 ) {
        window.open("covidMarksheet1/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 63 && examType == 1 && $('#ddlYear option:selected').val() == 2) {
        window.open("covidMarksheet2/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 63 && examType == 1 && $('#ddlYear option:selected').val() == 1) {
        window.open("covidMarksheet/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 47 && examType == 1) {
        //window.open("bscNutrition/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
        window.open("covidMarksheet1/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 47 && examType != 1) {
        window.open("bscNutrition/bscNutritionSuppli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr + "&&examName=" + examName);
    }
    if (c == 61 && examType == 1 && $('#ddlYear option:selected').val() == 2 ){
        window.open("covidMarksheet1/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 61 && examType == 1 &&  $('#ddlYear option:selected').val() == 3) {
        window.open("covidMarksheet2/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 61 && examType == 1 && $('#ddlYear option:selected').val() == 1) {
        window.open("covidMarksheet1/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
     
    if (c == 62 && examType == 1 && $('#ddlYear option:selected').val() == 2) {
        window.open("covidMarksheet1/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
      
    }
    //if (c == 62 && examType == 1 && $('#ddlYear option:selected').val() == 2) {
    //    window.open("covidMarksheet/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);

    //}
    if (c == 62 && examType != 1 && $('#ddlYear option:selected').val() == 2) {
        /* window.open("covidMarksheet1/suplli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);*/
        window.open("covidMarksheet/suplli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 62 && examType == 1 && $('#ddlYear option:selected').val() == 1) {
        window.open("covidMarksheet1/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 62 && examType != 1 && $('#ddlYear option:selected').val() == 1) {
        window.open("covidMarksheet1/suplli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr + "&&examName=" + examName);
    }
    if(c == 61 && examType != 1 && $('#ddlYear option:selected').val() == 1) {
        window.open("covidMarksheet1/suplli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 61 && examType != 1 && $('#ddlYear option:selected').val() == 2) {
        window.open("covidMarksheet1/suplli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    //if (c == 60 && examType == 1 && $('#ddlYear option:selected').val() ==2) {
    //    window.open("covidMarksheet1/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    //}
    if (c == 60 && examType == 1 && $('#ddlYear option:selected').val() == 1) {
        window.open("covidMarksheet1/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 60 && examType == 1 && $('#ddlYear option:selected').val() == 2) {
        window.open("covidMarksheet/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if (c == 60 && examType != 1 && $('#ddlYear option:selected').val() == 1) {
        //window.open("covidMarksheet1/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
        window.open("covidMarksheet1/suplli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr + "&&examName=" + examName);
    }
    if (c == 60 && examType != 1 && $('#ddlYear option:selected').val() == 2) {
        //window.open("covidMarksheet1/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
        window.open("covidMarksheet1/suplli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr + "&&examName=" + examName);
    }
    
    if ((c == 64 || c == 65 || c == 66 || c == 67 || c == 68) && examType == 1) {
        window.open("mscBasic/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    if ((c == 64 || c == 65 || c == 66 || c == 67 || c == 68) && examType != 1) {
        window.open("mscBasic/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se + "&&yr=" + yr);
    }
    
    //if (c == 53 && examType == 1) {
    //    window.open("bscNursing/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
    //}
    //if (c == 53 && examType == 2) {
    //    window.open("bscNursing/bscNursingSuppli/?enr=" + enroll + "&&s=" + s + "&&c=" + c + "&&se=" + se);
    //}

}

var clearAllControls = function () {
    clearControls();
    $('#studentMarksReport').hide();
}


var getSemList = function (semId) {

	var course=$('#ddlCourse option:selected').val();
	
	//if (course=='15') {
		//$("#year").show();
		//$("#semester").hide();
    //}
    if (course == '46' || course == '48' || course == '56' || course == '57' || course == '58' || course == '47' || course == '61' || course == '60' || course == '62' || course == '63' || course == '64' || course == '65' || course == '66' || course == '67' || course == '68' /*|| course == '54' */ ) 
    {
		$("#year").show();
		$("#semester").hide();
	}
	else {
	    $("#year").hide();
	    $("#semester").show();
	}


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
		

	 //$.ajax({
  //      url: baseURL + "StudentMarksheet/GetMarksheetType",
  //      method: "POST",
  //      data: JSON.stringify(semObj),
  //      contentType: "application/json; charset=utf-8",
  //      headers: {
  //          accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
  //      },
  //      success: function (data, headers) {
  //         // console.log(data);
		//   $('#courseType').val(data.responseValue.marksheetType[0].marksheetTemplate);
            
  //      }, complete: function () {
            
  //      }, error: function (error) {
  //          alert(error.responseJSON);
  //      }, failure: function (data) {
  //          console.log(data);
  //      }
  //  });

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

