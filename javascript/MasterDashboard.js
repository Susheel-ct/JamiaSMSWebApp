$(document).ready(function () {
    getBatchList();
    getCourseList();
    
});
// ..... Batch List ..... //
var getBatchList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {

            var sessionMaster = splitString(data.responseValue.sessionMaster);
            $('#ddlBatch option').remove();
            $('#ddlBatch').append($('<option value="">Batch*</option>'));
            $.each(sessionMaster, function () {
                if (this.id == 29) {
                    $('#ddlBatch').append($('<option value="' + this.id + '" selected>' + this.session + '</option>'));
                }
                else {
                    $('#ddlBatch').append($('<option value="' + this.id + '">' + this.session + '</option>'));
                }
               
            });

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
function splitString(list) {
    var sessionArr = [];
    $.each(list, function (i) {
        var arr = this.session.split('-');

        sessionArr.push({
            id: this.id,
            session: arr[0]
        });
    });

    console.log(sessionArr);
    return sessionArr;
}
// ..... Course List ..... //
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
            $('#ddlCourse').append($('<option value="">Course*</option>'));
            $.each(data.responseValue.courseMaster, function () {

                if (this.name.toUpperCase() == "MBBS") {

                    $('#ddlCourse').append($('<option value="' + this.id + '" selected>' + this.name + '</option>'));
                }
                else {
                    $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                } 
            });
            getSemList();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// ..... Semester List ..... //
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
        success: function (data, headers) {
            $('#ddlSemester option').remove();
            //$('#ddlSemester').append($('<option value="">Semester*</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            if (semId) {
                //alert("dfgh");
                $('#ddlSemester').val(semId);

            }
            getStudentDeatils();
        }, complete: function () {
            $('#studentMarksUpdate').hide();
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// ..... ..... //
var totalSubject = '';
var getStudentDeatils = function () {
    var obj = {
        batchId: $('#ddlBatch option:selected').val(),
        courseId: $('#ddlCourse option:selected').val(),
        semesterId: $('#ddlSemester option:selected').val()
    };
    $.ajax({
        url: baseURL + "MasterDashboard/GetStudentDetails",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        beforeSend: function () {
            $('#bindLoader').append('<div id="loader" style="display:none" class="loader"></div>');
            $('#loader').show();
        },
        complete: function () { },
        success: function (data) {
            $('#loader').hide();
            $("#spnRecord").remove();
            $("#dtStudentlist tbody tr").remove();
            $('thead #td_MainSubject li').remove();
            var row = $("#dtStudentlist thead tr").clone();
            var mainSubjectWidth = '';
            var totalSubject = 0;
            if (data.responseValue != null) {
                $.each(data.responseValue.studentDetails, function (i) {
                    $('.td_sno', row).text(i + 1);
                    $('.td_Enroll', row).text(this.enrollmentNo);
                    $('.td_name', row).html('<span class="spnname">' + this.studentName + '</span><br>' + 'C/O' + ' ' + this.guardianName);
                    $('.td_Batch', row).text(this.batch);
                    $('.td_Course', row).text(this.courseName);
                    $('.td_Complain', row).text(this.complain);
                    $('.td_Suspen', row).text(this.suspension);

                    // Attendance 
                    if (this.attPer >= 75) {
                        $('.td_Atte', row).html(this.attPer + '%' + '<br>' + ' <img  onclick=""  src="../images/graph.svg" />').css('color', 'green');
                    } else {
                        $('.td_Atte', row).html(this.attPer + '%' + '<br>' + ' <img  onclick=""  src="../images/graph.svg" />').css('color', 'green');
                    }

                    $('.td_ExtraAtte', row).html('70%' + '<br>' + ' <img  onclick=""  src="../images/graph.svg" />').css('color', 'green');

                    // Supple 
                    if (this.supple == '0') {
                        $('.td_supple', row).text('NIL');
                    } else {
                        $('.td_supple', row).text(this.supple).css('color', 'red');
                    }

                    // subject details 
                    var subDetails = [];
                    if (this.subjectDetails !== '') {
                        subDetails = JSON.parse(this.subjectDetails);
                        var liString = '';
                        var totalPercentage = 0;
                        var validSubjectCount = 0;
                        for (var i = 0; i < subDetails.length; i++) {
                            if (subDetails[i].per != '') {
                                var subjectPercentage = decimalToWholeNumber(subDetails[i].per);
                                if (subjectPercentage < 60) {
                                    liString += `<li id="li${i}" style="width:${mainSubjectWidth};color:red;">${subjectPercentage}% <br><img src="../images/graph.svg" /></li>`;
                                } else {
                                    liString += `<li id="li${i}" style="width:${mainSubjectWidth};color:green;">${subjectPercentage}% <br><img src="../images/graph.svg" /></li>`;
                                }

                                if (!isNaN(subjectPercentage)) {
                                    totalPercentage += subjectPercentage;
                                    validSubjectCount++;
                                }
                            }
                        }

                        // gross percentage
                        var averagePercentage = validSubjectCount > 0 ? totalPercentage / validSubjectCount : 0;
                        if (validSubjectCount > 0) {
                            if (averagePercentage >= 60) {
                                $('.td_Gross', row).html(`${decimalToWholeNumber(averagePercentage)}% <br><img src="../images/graph.svg" />`).css('color', 'green');
                            } else {
                                $('.td_Gross', row).html(`${decimalToWholeNumber(averagePercentage)}% <br><img src="../images/graph.svg" />`).css('color', 'red');
                            }
                        } else {
                            $('.td_Gross', row).html('N/A').css('color', 'gray');
                        }

                        //  subject list
                        $('.td_Subject', row).html(`<div id="hz-List"><ul style="display:flex;">${liString}</ul></div>`);
                    } else {
                        $('.td_Subject', row).html('N/A').css('color', 'gray');
                        $('.td_Gross', row).html('N/A').css('color', 'gray');
                    }

                    // Care percentage 
                    if (this.percentage >= 60) {
                        $('.td_Care', row).html(decimalToWholeNumber(this.carePercentage) + '%' + '<br>' + ' <img  onclick=""  src="../images/graph.svg" />').css('color', 'green');
                    } else {
                        $('.td_Care', row).html(decimalToWholeNumber(this.carePercentage) + '%' + '<br>' + ' <img  onclick=""  src="../images/graph.svg" />').css('color', 'red');
                    }

                    // Age and contact details
                    $('.td_age', row).html(this.age + '<br>' + this.gender);
                    $('.td_Contact', row).html(this.mobileNo + '<br>' + this.permanentCity + ' ' + this.permanentState);
                    $('.td_Action', row).html('<a href="javascript:void(0)" onclick="viewStudentAcademicDetails(' + this.id + ')"> <img src="../images/viewIcon.svg" /></a>');

                    $("#dtStudentlist tbody").append(row);
                    row = $("#dtStudentlist thead tr:last").clone();
                });

                
                totalSubject = data.responseValue.subjectDetails.length;
                if (totalSubject == 0) {
                    $('.td_Subject').hide();
                    $('.td_Gross').hide();
                    $('thead #td_MainSubject li').remove();
                    $('#dtStudentlist tbody tr').each(function () {
                        $(this).find('.td_Subject, .td_Gross').hide();
                    });
                    $("#bindLoader").append('<span id="spnRecord" style="color:red">No Record Found</span>');
                }
                else {
                    $('.td_Subject').show();
                    $('.td_Gross').show();
                    
                    var tdString = '';
                    mainSubjectWidth = calculateWidth(data.responseValue.subjectDetails);
                    $.each(data.responseValue.subjectDetails, function (i) {
                        tdString += '<li id="li' + i + '">' + this.name + '</li>';
                    });
                    $('thead #td_MainSubject').append('  <div id="horz-list"><ul>' + tdString + '</ul></div>');
                }

            }
            else {
               
                $('thead #td_MainSubject li').remove();
                $("#spnRecord").remove();
                $("#bindLoader").append('<span id="spnRecord" style="color:red">No Record Found</span>');
            }
        },
        error: function (error) {
            $("#dtStudentlist tbody tr").remove();
            $('#loader').hide();
            alert(error.responseJSON);
        },
        failure: function (data) {
            $("#dtStudentlist tbody tr").remove();
            $('#loader').hide();
            console.log(data);
        }
    });
}
var getStudentDeatilsOld = function () {

    var obj = {
        batchId: $('#ddlBatch option:selected').val(),
        courseId: $('#ddlCourse option:selected').val(),
        semesterId: $('#ddlSemester option:selected').val()
    }
    //alert(JSON.stringify(obj))
    //return
    $.ajax({
        url: baseURL + "MasterDashboard/GetStudentDetails",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, beforeSend: function () {
            $('#bindLoader').append('<div id="loader" style="display:none" class="loader"></div>')
            $('#loader').show();

        },
        complete: function () {
        },
        success: function (data) {
            
            $('#loader').hide();
            $("#spnRecord").remove();
            $("#dtStudentlist tbody tr").remove();
            $('thead #td_MainSubject li').remove();
            var row = $("#dtStudentlist thead tr").clone();
            var mainSubjectWidth = '';
            if (data.responseValue != null) {
                $.each(data.responseValue.studentDetails, function (i) {
                    $('.td_sno', row).text(i + 1);
                    $('.td_Enroll', row).text(this.enrollmentNo);
                    $('.td_name', row).html('<span class="spnname">' + this.studentName + '</span><br>' + '' + 'C/O' + ' ' + this.guardianName);
                    $('.td_Batch', row).text(this.batch);
                    $('.td_Course', row).text(this.courseName);
                    $('.td_Complain', row).text(this.complain);
                    $('.td_Suspen', row).text(this.suspension);


                    if (this.attPer >= 75) {
                        $('.td_Atte', row).html(this.attPer + '%' + '<br>' + ' <img  onclick=""  src="../images/graph.svg" />').css('color', 'green');
                    }
                    else {
                        $('.td_Atte', row).html(this.attPer + '%' + '<br>' + ' <img  onclick=""  src="../images/graph.svg" />').css('color', 'green');
                    }

                    $('.td_ExtraAtte', row).html('70%' + '<br>' + ' <img  onclick=""  src="../images/graph.svg" />').css('color', 'green');
                    if (this.supple == '0') {
                        $('.td_supple', row).text('NIL');
                    }
                    else {
                         $('.td_supple', row).text(this.supple).css('color', 'red');
/*                        $('.td_supple', row).html('<a style="color:red;" href="javascript:;" onclick="getStudentSuppleExam( ' + this.id + ', \'' + this.semesterId + '\')">' + this.supple + '</a>');*/
                    }


                    if (i == 0) {
                        
                        var tdString = '';
                        totalSubject = data.responseValue.subjectDetails.length;
                        if (totalSubject == 0) {
                              $('.td_Subject').hide();
                             $('.td_Gross').hide();
                        }
                        $('thead #td_MainSubject li').remove();
                        mainSubjectWidth = calculateWidth(data.responseValue.subjectDetails);
                        $.each(data.responseValue.subjectDetails, function (i) {

                            tdString += '<li id="li' + i + '">' + this.name + '</li>';

                        })
                        console.log("subjetBind",tdString)
                        //  $('#td_MainSubject').append('<table><thead><tr>' + tdString+'</tr></thead><tbody></tbody></table>')
                        $('thead #td_MainSubject').append('  <div id="horz-list"><ul>' + tdString + '</ul></div>');

                    }
                    var subDetails = [];
                    console.log('subject',this.subjectDetails )
                    if (this.subjectDetails !== '') {
                        subDetails = JSON.parse(this.subjectDetails);
                        var totalPercentage = 0;
                        var validSubjectCount = 0;
                        var liString = ''
                        for (var i = 0; i < subDetails.length; i++) {
                            if (subDetails[i].per != '') {
                                if (subDetails[i].per < 60) {
                                    liString += '<li id="li' + i + '" style="width:' + mainSubjectWidth + ';color:red;">' + decimalToWholeNumber(subDetails[i].per) + '% <br><img  onclick=""  src="../images/graph.svg" /></li>'
                                }
                                else {
                                    liString += '<li id="li' + i + '" style="width:' + mainSubjectWidth + ';color:green;">' + decimalToWholeNumber(subDetails[i].per) + '% <br><img  onclick=""  src="../images/graph.svg" /></li>'
                                }
                                var percentage = decimalToWholeNumber(subDetails[i].per);
                                if (!isNaN(percentage)) {
                                    totalPercentage += percentage;
                                    validSubjectCount++;
                                }
                            }

                        }
                    }
                    //else {
                    //    console.log("Hidethis", this.subjectDetails)
                    //    $('.td_Subject').hide();
                    //    $('.td_Gross').hide();
                    //}
                    var averagePercentage = validSubjectCount > 0 ? totalPercentage / validSubjectCount : 0;
                    if (averagePercentage >= 60) {
                        $('.td_Gross', row).html(decimalToWholeNumber(averagePercentage) + '%' + '<br>' + ' <img  onclick=""  src="../images/graph.svg" />').css('color', 'green');
                    }
                    else {
                        $('.td_Gross', row).html(decimalToWholeNumber(averagePercentage) + '%' + '<br>' + ' <img  onclick=""  src="../images/graph.svg" />').css('color', 'red');
                    }
                    $('.td_Subject', row).html('<div id="hz-List" ><ul style="display:flex;"> ' + liString + '</ul></div>');//.css('color', 'green')
                    if (this.percentage >= 60) {
                        $('.td_Care', row).html(decimalToWholeNumber(this.carePercentage) + '%' + '<br>' + ' <img  onclick=""  src="../images/graph.svg" />').css('color', 'green');
                    }
                    else {
                        $('.td_Care', row).html(decimalToWholeNumber(this.carePercentage) + '%' + '<br>' + ' <img  onclick=""  src="../images/graph.svg" />').css('color', 'red');
                    }
                    //$('.td_Subject', row).append('60%' + '<br>' + ' <br><img  onclick=""  src="../images/graph.svg" />').css('color', 'green');
                    $('.td_age', row).html(this.age + '<br>' + this.gender);
                    $('.td_Contact', row).html(this.mobileNo + '<br>' + this.permanentCity + ' ' + this.permanentState);
                    $('.td_Contact', row).html(this.mobileNo + '<br>' + this.permanentCity + ' ' + this.permanentState);
                    $('.td_Action', row).html('<a href="javascript:void(0)" onclick="viewStudentAcademicDetails(' + this.id + ')"> <img  onclick=""  src="../images/viewIcon.svg" /></a>')
                    $("#dtStudentlist tbody").append(row);
                    row = $("#dtStudentlist thead tr:last").clone();
                });
            }
            else {
                $('thead #td_MainSubject li').remove();
                $("#spnRecord").remove();
                $("#bindLoader").append('<span id="spnRecord" style="color:red">No Record Found</span>');
            }
        }, error: function (error) {
            $("#dtStudentlist tbody tr").remove();
            $('#loader').hide();
            alert(error.responseJSON);
        }, failure: function (data) {
            $("#dtStudentlist tbody tr").remove();
            $('#loader').hide();
            console.log(data);
        }
    });
}
// ..... ..... //
function calculateWidth(subjectDetails) {
    var totalWidth = 0;

    $.each(subjectDetails, function (i) {
        totalWidth = $('<span>' + this.name + '</span>').appendTo('body').width();
    });

    return totalWidth + 'px';
}
// ..... ..... //
function decimalToWholeNumber(decimalNumber) {
    return Math.round(decimalNumber);
}
// ..... Clear Data ..... //
var clearData = function () {
    window.location.reload();
}
// ..... ..... //
var getStudentSuppleExam = function (id, semesterId) {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        studentId: id,
        semesterId: semesterId
    }
    console.log(obj)
    $.ajax({
        url: baseURL + "MasterDashboard/GetStudentSuppleExamDetail",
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
                $('#modalStudentInfo').modal('show');
                $('#dtSuppleList tbody tr').remove();
                var row = $('#dtSuppleList thead tr').clone();
                $.each(response.responseValue.studentExamDetails, function (i) {
                    $('.td_sno', row).html((i + 1));
                    $('.td_session', row).html(this.session);
                    $('.td_semester', row).html(this.semester);
                    $('.td_subject', row).html(this.subjectName);
                    $('.td_formFillingDate', row).html(this.filldate);
                    $('#dtSuppleList tbody').append(row);
                    row = $('#dtSuppleList tbody tr:last').clone();
                });
            }
            else {
                alert(response.status);
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
// ..... View Student Acdamic Details ..... //
var viewStudentAcademicDetails = function (id) {
    localStorage.setItem('id', id);
    window.open("studentAcademicDetails.html?id=" + id);
};