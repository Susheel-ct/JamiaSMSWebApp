
$(document).ready(function () {
    
		getStudentIdDetails();   
   
});

        var getStudentIdDetails = function (id) {

	    var url_string = window.location.href; //window.location.href
		var url = new URL(url_string);
		var stuId = url.searchParams.get("stid");

			var obj = {
			userId: JSON.parse(localStorage.getItem('userDetails')).userId,
				id: stuId
			}

    $.ajax({
        url: baseURL + "StudentAdmissionMaster/GetStudentDetailsById",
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
		
            if (response.status == 1) {               
              
			  $.each(response.responseValue.studentPersonalInfo, function (i) {                 
					
                    $('#fname').html(this.firstName +' '+ this.middleName +' '+ this.lastName);
					$('#dob').html(this.dob); 
					$('#gender').html(this.gender); 
					$('#domicile').html(this.domicile); 
					$('#birthAddress').html(this.birthCity +' '+ this.birthStateName +' '+ this.birthCountryName);
					$('#punchId').html(this.punchingId); 
					$('#nationality').html(this.nationality); 
					$('#preLanguage').html(this.preferredLanguage); 
					$('#religion').html(this.religion); 
					$('#category').html(this.category);  
					$('#bloodGroup').html(this.bloodGroup); 
					$('#identityMark').html(this.identityMark);
					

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
           
                