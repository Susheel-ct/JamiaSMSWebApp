

$(document).ready(function () {   
    filledForms();   
});


var filledForms = function () {
   
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId, 
        courseId: JSON.parse(localStorage.getItem('userDetails')).courseId,
        studentId: JSON.parse(localStorage.getItem('userDetails')).userId,
        pageCall: 1
    }
    console.log(obj);

    $.ajax({
        url: baseURL + "ExaminationForms/GetExaminationFormList",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
          console.log(response);
            if (response.status == 1) {
                $("#dtStudentMarksReport tbody tr").remove();
                var row = $("#dtStudentMarksReport thead tr").clone();
                var sno = 0;
                $.each(response.responseValue.examinationFormList, function (i) {
                    sno++;
                    $('.td_sno', row).text(sno);
                    $('.td_enroll', row).text(this.enrollmentNo);
                    $('.td_batch', row).text(this.batch);
                    $('.td_session', row).text(this.session);
                    $('.td_sem', row).text(this.semester);
                    $('.td_filldate', row).text(this.entryDate);
                    $('.td_name', row).text(this.name);
                    $('.td_examtype', row).text(this.examType);
                    $('.td_mobile', row).text(this.mobileNo);
                    $('.td_image', row).html('<img src="' + this.photo + '" alt="NA" target="_blank" height="32" width="32">');
                    
                    if (this.isCancelled == 1) {
                       //$('.td_formStatus', row).text('Cancelled');
                        $('.td_formStatus', row).html('<p style="color:red">Cancelled</p>');
                        $('.td_remark', row).text(this.remark);
                    }
                    else if (this.isAllowed == 1) {
                        $('.td_formStatus', row).html('<p style="color:Green">Approved</p>');
                        $('.td_remark', row).text("");
                    }
                    else {
                        $('.td_formStatus', row).text('Pending');
                        //$('.td_formStatus', row).html('Pending');
                        $('.td_remark', row).text("");
                    }
                    if (JSON.parse(localStorage.getItem('userDetails')).courseId == '15' || JSON.parse(localStorage.getItem('userDetails')).courseType == '2') {

                        $('.td_action', row).html('&nbsp;<a href="javascript:;" onclick="printForm(' + this.id + ')">Print Examination Form</a>');
                    }
                    else {
                        
                        if (this.isVerifiedbyAccount == 1) {
                            if (this.isAllowed == 1) {
                                $('.td_action', row).html('&nbsp;<a href="javascript:;" onclick="printForm(' + this.id + ')">Print Examination Form</a>&nbsp;&nbsp;<a style="float:left;" title="Admit Card" href="javascript:;"  ><div style="font-size: 13px;color: hsl(0, 0%, 100%);text-align: center;color: #51cbce;"></div></a>');
                                //$('.td_action', row).html('&nbsp;<a href="javascript:;" onclick="printForm(' + this.id + ')">Print Examination Form</a>&nbsp;&nbsp;<a style="float:left;" title="Admit Card" href="javascript:;" onclick="printAdmitCard(' + this.id + ')" ><div style="font-size: 13px;color: hsl(0, 0%, 100%);text-align: center;color: #51cbce;">Admit Card</div></a>');
                                //$('.td_action', row).html('&nbsp;<a href="javascript:;" onclick="printForm(' + this.id + ')">Print Examination Form</a>&nbsp;&nbsp;');
                                //<a style="float:left;margin-right: 17Px;" title="Admit Card" href="javascript:;" onclick="printAdmitCard(' + this.id + ')">Print Admit Card</a>
                                //<div style="border-radius: 50%;font-size: 13px;color: hsl(0, 0%, 100%);width: 17px;text-align: center;background-color: #5a7167e6;">A</div>
                            };
                            if (this.isAllowed == 0) {
                                $('.td_action', row).html('&nbsp;<a href="javascript:;" onclick="printForm(' + this.id + ')">Print Examination Form</a>&nbsp;&nbsp;<a style="float:left;" title="Admit Card" href="javascript:;" ><div style="font-size: 13px;color: hsl(0, 0%, 100%);text-align: center;color: #51cbce;"></div></a>');
                                //$('.td_action', row).html('&nbsp;<a href="javascript:;" onclick="printForm(' + this.id + ')">Print Examination Form</a>&nbsp;&nbsp;<a style="float:left;" title="Admit Card" href="javascript:;" onclick="printAdmitCard(' + this.id + ')" ><div style="font-size: 13px;color: hsl(0, 0%, 100%);text-align: center;color: #51cbce;">Admit Card</div></a>');
                                //$('.td_action', row).html('&nbsp;<a href="javascript:;" onclick="printForm(' + this.id + ')">Print Examination Form</a>&nbsp;&nbsp;');
                                //<a style="float:left;margin-right: 17Px;" title="Admit Card" href="javascript:;" class="msg1">Print Admit card</a>
                            };
                            

                        };

                        if (this.isVerifiedbyAccount == 0) {
                            if (this.isAllowed == 1) {
                                $('.td_action', row).html('&nbsp;<a href="javascript:;" onclick="printForm(' + this.id + ')">Print Examination Form</a>&nbsp;&nbsp;<a style="float:left;" title="Admit Card" href="javascript:;"  ><div style="font-size: 13px;color: hsl(0, 0%, 100%);text-align: center;color:#51cbce;"></div></a>');
                                //$('.td_action', row).html('&nbsp;<a href="javascript:;" onclick="printForm(' + this.id + ')">Print Examination Form</a>&nbsp;&nbsp;<a style="float:left;" title="Admit Card" href="javascript:;" onclick="printAdmitCard(' + this.id + ')" ><div style="font-size: 13px;color: hsl(0, 0%, 100%);text-align: center;color:#51cbce;">Admit Card</div></a>');
                                //$('.td_action', row).html('&nbsp;<a href="javascript:;" class="msg">Print Examination Form</a>&nbsp;&nbsp; ');
                               // <a style="float:left;margin-right: 17Px;" title="Admit Card" href="javascript:;" class="msg1">Print Admit Card</a >

                            };
                            if (this.isAllowed == 0) {
                                $('.td_action', row).html('&nbsp;<a href="javascript:;" onclick="printForm(' + this.id + ')">Print Examination Form</a>&nbsp;&nbsp;<a style="float:left;" title="Admit Card" href="javascript:;"  ><div style="font-size: 13px;color: hsl(0, 0%, 100%);text-align: center;color:#51cbce;"></div></a>');
                                //$('.td_action', row).html('&nbsp;<a href="javascript:;" onclick="printForm(' + this.id + ')">Print Examination Form</a>&nbsp;&nbsp;<a style="float:left;" title="Admit Card" href="javascript:;" onclick="printAdmitCard(' + this.id + ')" ><div style="font-size: 13px;color: hsl(0, 0%, 100%);text-align: center;color:#51cbce;">Admit Card</div></a>');
                                //$('.td_action', row).html('&nbsp;<a href="javascript:;" class="msg">Print Examination Form</a>&nbsp;&nbsp;');
                                //<a style="float:left;margin-right: 17Px;" title="Admit Card" href="javascript:;" class="msg1">Print Admit Card</a>
                            };
                        };

                    }
                    $("#dtStudentMarksReport tbody").append(row);
                    row = $("#dtStudentMarksReport thead tr:last").clone();
                   // $('#studentMarksReport').show();
                });

            }
            else {
                $("#dtStudentMarksReport tbody tr").remove();
               // $('#studentMarksReport').hide();
            }

        }, complete: function () {
           
            $('.msg').on('click', function () {
                alert('Your Fee is not verified, Please contact Account Department to to verify your fee,then have examination form printout here');
            });
            $('.msg1').on('click', function () {
                alert('You are not allowed yet to get a admit card print out here!!');
            });

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

var printAdmitCard = function (id) {

   

    var obj = {       
        id: id,       
    }
    window.open("admitCardStudent.html?data=" + encodeURIComponent(JSON.stringify(obj)));

}

var clearAllControls = function () {
    clearControls();
   // $('#studentMarksReport').hide();
}


var printForm = function (id) {
   
    window.open("veriExamForm.html?id="+id);
   
}

