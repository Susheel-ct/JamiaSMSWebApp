
$(document).ready(function () {
    getStudentdata();
});

// BIND ALL STUDENT INFORMATION IN TABLE ON PAGE LOAD //


var getStudentdata = function () {
    $("#dtStudentInfos tbody tr").remove();

    var objGaur = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        id: $('#ddlStudents option:selected').val()
    }
    $.ajax({
        url: baseURL + "ExaminationForms/GetExaminationFormDetailsById",
        method: "POST",
        data: JSON.stringify(objGaur),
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
                var row = $("#dtStudentInfos thead tr").clone();
               
                    $.each(response.responseValue.studentGaurdianInfo, function (i) {

                        
                        $('.td_relation', row).text(this.relation);
                       
                        $('.td_name', row).text(this.guardianName);
                        $('.td_occupation', row).text(this.occupation);
                        $('.td_mobile', row).text(this.mobile);
                        $('.td_email', row).text(this.email);
                        $('.td_photo', row).html('<img src="../Attachments/' + this.photo + '" alt="NA" target="_blank" height="40" width="40">');
                        //$('.td_sign', row).html('<img src="../Attachments/' + this.sign + '" alt="NA" target="_blank" height="40" width="40">');

                        $("#dtStudentInfos tbody").append(row);
                        row = $("#dtStudentInfos thead tr:last").clone();
                    });
                    $.each(data.responseValue.subjectList, function () {
                        //$('#ddlStudents').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                        ;
                        $('.subjects').html('<tr><td  style="border-right:1px solid #000;"></td><td class="sytem-ui2" style="height: 15px;"></td></tr>');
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


