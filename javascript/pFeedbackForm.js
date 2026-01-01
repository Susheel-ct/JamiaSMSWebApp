


var saveMessage = function () {  
		
		if ($('#feedbackMsg').val()==""){		
			alert("Message Field Can Not Be Blank !!");
			 return false;
		}

        var obj = {           
            userId: JSON.parse(localStorage.getItem('userDetails')).userId,
            feedbackType: $('#category').val(),
            feedback: $('#feedbackMsg').val()
        }
		//console.log(obj);
		
        $.ajax({
            url: baseURL + "ParentFeedback/InsertParentFeedBack",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
           
            success: function (response) {
			//console.log(response);
                if (response.status == 1) {
				 $('#feedbackMsg').val("")
                    alert('Submitted Successfully !!');                   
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


