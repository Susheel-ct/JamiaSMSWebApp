


$(document).ready(function () {    
    getCourseList();
    getSessionList();
	
});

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

var getSemList = function (semId) {
   
    var semObj = {
        courseId: $('#ddlCourse option:selected').val()
    }
    //alert($('#ddlCourse option:selected').val());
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
}

var GetAllStudentList = function () {
    
    if ($('#ddlSession').val() === '' || $('#ddlCourse').val() === '' )
    {
        alert("Select all filters !!");
		return;
    }
        var obj = {
            sessionId: $('#ddlSession').val(),
            courseId: $('#ddlCourse').val(),
            semesterId: $('#ddlSemester').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        }
        //console.log(obj);
        $.ajax({
            url: baseURL + "StudentAdmissionMaster/GetAllStudentList",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            success: function (data, headers) {
                console.log(data);
                if (data.status === 1) {                 
                  
				  var cnt=1;
                    $("#dtStudentList tbody tr").remove();
                    var row = $("#dtStudentList thead tr").clone();

                    $.each(data.responseValue.studentList, function (i) {

					//if (this.enrollmentNo==""){
					
                        $('.td_srno', row).text(cnt++);
                        $('.td_code', row).text(this.studentCode);
                        $('.td_name', row).text(this.name);
						$('.td_studentId', row).html('<input type="text" class="col-md-12 inputFeild" name="studentId[]" value="'+this.id+'"/>');
						$('.td_enrol', row).html('<input type="text" class="col-md-12 inputFeild" name="enrol[]" value="' + this.rollNumber + '"/>');
                        $("#dtStudentList tbody").append(row);
                        row = $("#dtStudentList thead tr:last").clone();
						$("#btnSubmit").show();
						//}						
						
                    });
                }
                else
                {
                    $("#dtStudentList tbody tr").remove();
					alert("No Student Found!!");
                }
            }, complete: function () {

            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    //}
};

var updateStudentEnrol = function () {

var studentId = document.getElementsByName("studentId[]"); 
var enrol = document.getElementsByName("enrol[]"); 

var jsonArr = [];

for (var i = 0; i < studentId.length; i++) {
    jsonArr.push({
       studentId: studentId[i].value,
        enrollmentNo: enrol[i].value
   });  
 //if (enrol[i].value=='') {
 //    alert("Please Provide Everyone Roll Numbers!!");
 //    return false;
 //   }
}

 
   var enrollmentDetails=JSON.stringify(jsonArr);

    var obj = {
          userId: JSON.parse(localStorage.getItem('userDetails')).userId,
		  dtEnrollmentNo: enrollmentDetails
    }
	console.log(obj);
	
    $.ajax({
        url: baseURL + "StudentAdmissionMaster/UpdateStudentRollNumber",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            if (response.status == 1) {
                alert('Updated Successfully !!');
				
				$("#enrollmentTbody").hide();
				var form = document.getElementById("frmEnrollmentMaster");
				form.reset();
            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}