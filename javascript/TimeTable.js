var TimeTableById = 0;
$(document).ready(function () {
    getBatchList();
    getCourseList();
    getSessionList();   
    getLocationList();
    getTeacherList();
    getSubjectType();
   // initMultiselect();
    $(".getPunchingRulesByAllId").on("change", getPunchingRulesByAllId);
    $(".setMinPuchingRequriment").on("change", setMinPuchingRequriment);
    $("#ddlSubject").on("change", getTopicSubjectList);
  //  getTimeTableList();
    $("#spanTeacher").hide();
    $('#ddlTeacher').prop("required", false);
    numberofrows();
    //numberoftotalrows();
    getTimeTableList();
});
var initMultiselect = function () {
    $('#ddlday').multiselect({
        buttonWidth: '100%',
        includeSelectAllOption: true,
        nonSelectedText: 'Select',
        enableCaseInsensitiveFiltering: true,
        filterPlaceholder: 'Search Here...',
        maxHeight: 300

    });
};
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
                $('#ddlBatch').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
            $('#btnSearch').attr("disabled", false);
            $('#dtStudentMarksUpdate').hide();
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
            $('#ddlSemester').append($('<option value="">Semester</option>'));
            $.each(data.responseValue.semesterMaster, function () {
                $('#ddlSemester').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
            if (semId) {
                //alert("dfgh");
                $('#ddlSemester').val(semId);

            }
        }, complete: function () {
            $('#studentMarksUpdate').hide();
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
/*..... Course List ......*/
var getCourseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        role: JSON.parse(localStorage.getItem('userDetails')).role 
    };
    console.log(obj)
    $.ajax({
        url: baseURL + "CourseMaster/getAllCourse",
        data: obj,
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCourse option').remove();
            $('#ddlCourse').append($('<option value="" disabled selected>Select</option>'));
            $.each(data.responseValue.courseMaster, function () {
                $('#ddlCourse').append($('<option  value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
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
            $('#ddlSession').append($('<option value="" disabled selected>Select</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
//var getSubjectList = function () {
//    var obj = {
//        userId: JSON.parse(localStorage.getItem('userDetails')).userId
//    };
//    $.ajax({
//        url: baseURL + "SubjectMaster/GetAllSubject",
//        data: obj,
//        method: "POST",
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//        },
//        success: function (data, headers) {
//            $('#ddlSubject option').remove();
//            $('#ddlSubject').append($('<option value="">--Select Subject--</option>'));
//            $.each(data.responseValue.subjectMaster, function () {
//                $('#ddlSubject').append($('<option value="' + this.id + '">' + this.name + '</option>'));
//            });
//        }, complete: function () {
//        }, error: function (error) {
//            console.log(error.responseJSON);
//        }, failure: function (data) {
//            console.log(data);
//        }
//    });
//};
var getSubjectByCourseId = function () {
    var semObj = {
        courseId: $('#ddlCourse option:selected').val(),
        semesterId: $('#ddlSemester Option:selected').val(),
    }
    $.ajax({
        url: baseURL + "SubjectMaster/GetSubjectByCourseId",
        method: "POST",
        data: JSON.stringify(semObj),
        context: {},
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlSubject option').remove();
            $('#ddlSubject').append($('<option value="select" disabled selected>Please</option>'));
            $.each(data.responseValue.subjectMaster, function () {
                $('#ddlSubject').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });

        }, complete: function () {
            if (subjectId) {
                $('#ddlSubjectss').val(subjectId);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getSubjectType = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "TimeTable/getAllSubjectType",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            //console.log(data);
            $('#subjectType option').remove();
            $('#subjectType').append($('<option value="" disabled selected>Select</option>'));
            $.each(data.responseValue.subjectType, function () {
                $('#subjectType').append($('<option value="' + this.id + '">' + this.type + '</option>'));
            });

        }, complete: function () {
           
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getgroupList = function () {
    $('#group option').remove();
    $('#group').append($('<option value="" disabled selected>Select</option>'));
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: $('#ddlCourse').val()
    }
    $.ajax({
        url: baseURL + "GroupMaster/GetAllGroupMaster",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
           
            if (response.status == 1) {
               
                $('#group option').remove();
                $('#group').append($('<option value="" disabled selected>Select</option>'));

                $.each(response.responseValue.groupMaster, function () {
                    //console.log(response);
                   //if (this.superGroupId != 0) {
                        $('#group').append($('<option value="' + this.id + '">' + this.groupName + '</option>'));
                   // }

                });

            }
            else {
                //$("#dtStudentMarksReport tbody tr").remove();
                //$('#studentMarksReport').hide();
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getTopicSubjectList = function (i) {
    var obj = {
        subjectId: $('#ddlSubject').val(),
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "TopicSubjectMapping/getAllTopicSubjectMapping",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.TopicSubject.href = "../index.html";
            }
        },
        success: function (response) {
            $("#ddlTopic option").remove();
            $('#ddlTopic').append($('<option value="" selected disabled>Select</option>'));
            if (response.responseValue != null) {
                if (response.status == 1) {
                    $.each(response.responseValue.topicSubjectMapping, function () {
                        $('#ddlTopic').append($('<option value="' + this.topicId + '">' + this.topicName + '</option>'));
                    });
                }
                else {
                    console.log(response.responseValue);
                }
            }
        }, complete: function () {
            if (isNaN(i) == false) {
                $('#ddlTopic').val(i);
            }
            else {
                $('#ddlTopic').val('');
            }
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
var getLocationList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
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
            $('#ddlLocation option').remove();
            $('#ddlLocation').append($('<option value="" disabled selected>Select</option>'));
            $.each(data.responseValue.locationMaster, function () {
                $('#ddlLocation').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
var getTeacherList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
    $.ajax({
        url: baseURL + "TeacherMaster/GetAllTeacher",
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
            $('#ddlTeacher option').remove();
            $('#ddlTeacher').append($('<option value="" disabled selected>Select</option>'));
            $.each(data.responseValue.teacherMaster, function () {
                $('#ddlTeacher').append($('<option value="' + this.id + '">' + this.name + '</option>'));
            });
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
var getPunchingRulesByAllId = function () {
    if (/*$("#ddlSubject option:selected").index() > 0 &&*/  $("#ddlCourse option:selected").index() > 0) {
        var obj = {
            //subjectId: $('#ddlSubject option:selected').val(),
            //sessionId: $('#ddlSession option:selected').val(),
            courseId: $('#ddlCourse option:selected').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        };
       
        $.ajax({
            url: baseURL + "PunchingRules/getPunchingRulesByAllId",
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            statusCode: {
                401: function (response) {
                    window.PunchingRules.href = "../index.html";
                }
            },
            success: function (response) {
                console.log(response);
                if (response.responseValue != null) {
                    if (response.status == 1) {
                        var val = response.responseValue.punchingRules[0];
                        $('#ddlIsTeacherInRequired').val(val.isTeacherInRequired.toString());
                        $('#ddlIsTeacheraOutRequired').val(val.isTeacherOutRequired.toString());
                        $('#txtInTimeLimitFromMin').val(val.inTimeLimitFromMin);
                        $('#txtInTimeLimitToMin').val(val.inTimeLimitToMin);
                        $('#txtOutTimeLimitFromMin').val(val.outTimeLimitFromMin);
                        $('#txtOutTimeLimitToMin').val(val.outTimeLimitToMin);
                        $('#txtInExtraRelaxationMin').val(val.inExtraRelaxationMin);
                        $('#txtOutExtraRelaxationMin').val(val.outExtraRelaxationMin);
                        $('#ddlMinPuchingRequriment').val(val.minPuchingRequirent);
                    }
                    else {
                        alert(response.responseValue);
                    }
                }
                else {
                    emptyControls();
                }
            }, complete: function () {
                setMinPuchingRequriment();
            }, error: function (error) {
                console.log(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
    else {
        emptyControls();
    }
};
var setMinPuchingRequriment = function () {
    if ($("#ddlIsTeacherInRequired").val() == "1" && $("#ddlIsTeacheraOutRequired").val() != "1") {
        $("#spanTeacher").show();
        $('#ddlTeacher').prop("required", true);
        $('#ddlMinPuchingRequriment').val('1');
        $('#ddlMinPuchingRequriment').prop("disabled", true);
    }
    else if ($("#ddlIsTeacherInRequired").val() != "1" && $("#ddlIsTeacheraOutRequired").val() == "1") {
        $("#spanTeacher").show();
        $('#ddlTeacher').prop("required", true);
        $('#ddlMinPuchingRequriment').val('2');
        $('#ddlMinPuchingRequriment').prop("disabled", true);
    }
    else if ($("#ddlIsTeacherInRequired").val() != "1" && $("#ddlIsTeacheraOutRequired").val() != "1") {
        $("#spanTeacher").hide();
        $('#ddlTeacher').prop("required", false);
        $('#ddlMinPuchingRequriment').val('3');
        $('#ddlMinPuchingRequriment').prop("disabled", true);
    }
    else if ($("#ddlIsTeacherInRequired").val() == "1" && $("#ddlIsTeacheraOutRequired").val() == "1") {
        $("#spanTeacher").show();
        $('#ddlTeacher').prop("required", true);
        $('#ddlMinPuchingRequriment').val('4');
        $('#ddlMinPuchingRequriment').prop("disabled", true);
    }
    else {
        $('#ddlMinPuchingRequriment').val('');
        $('#ddlMinPuchingRequriment').prop("disabled", false);
    }
};
var emptyControls = function () {

    $('#ddlIsTeacherInRequired').val('');
    $('#ddlIsTeacheraOutRequired').val('');
    $('#txtInTimeLimitFromMin').val('');
    $('#txtInTimeLimitToMin').val('');
    $('#txtOutTimeLimitFromMin').val('');
    $('#txtOutTimeLimitToMin').val('');
    $('#txtInExtraRelaxationMin').val('');
    $('#txtoutExtraRelaxationMin').val('');
};
var saveTimeTable = function () {
    var $myForm = $('#frmTimeTable');
    var Wday = $("#ddlday").val();    
    days = Wday.toString();
    var fdate = $('#txtDateTo').val();
    fromDate = fdate.toString();
    var tdate = $('#txtDateFrom').val();
    toDate = tdate.toString();
    if ($('#isextra').is(":checked")) {
        var isExtra = 1;
    }
    else {
        var isExtra = 0;
    }
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        var obj = {
            subjectId: $('#ddlSubject option:selected').val(),
            subjectTypeId: $('#subjectType option:selected').val(),
            groupId: $('#group option:selected').val()||0,
            isExtraClass: isExtra,
            batchId: $('#ddlBatch option:selected').val(),
            semesterId: $('#ddlSemester option:selected').val(),
            //topicId: $('#ddlTopic').val()||0,
            sessionId: $('#ddlSession option:selected').val(),
            courseId: $('#ddlCourse option:selected').val(),
            locationId: $('#ddlLocation option:selected').val(),
            teacherId: $('#ddlTeacher option:selected').val() || 0,
            day: days,
            toDate: convertDate($('#txtDateTo').val()),
            fromDate: convertDate($('#txtDateFrom').val()),
            inTime: $('#txtInTime').val(),
            outTime: $('#txtOutTime').val(),
            isTeacherInRequired: $('#ddlIsTeacherInRequired option:selected').val(),
            isTeacherOutRequired: $('#ddlIsTeacheraOutRequired option:selected').val(),
            inTimeLimitFromMin: $('#txtInTimeLimitFromMin').val(),
            inTimeLimitToMin: $('#txtInTimeLimitToMin').val(),
            outTimeLimitFromMin: $('#txtOutTimeLimitFromMin').val(),
            outTimeLimitToMin: $('#txtOutTimeLimitToMin').val(),
            inExtraRelaxationMin: $('#txtInExtraRelaxationMin').val(),
            outExtraRelaxationMin: $('#txtOutExtraRelaxationMin').val(),
            minPuchingRequirent: $('#ddlMinPuchingRequriment option:selected').val(),
            userId: JSON.parse(localStorage.getItem('userDetails')).userId
        };
        console.log(obj);
       // die();
        if ($('#btnSave').html() == 'Save') {
            securl = "TimeTable/insertTimeTable";
        }
        else {
            securl = "TimeTable/insertTimeTable"; //updateTimeTable
            var id = "id";
            obj[id] = TimeTableById;
        }
    }

    $.ajax({
        url: baseURL + "TimeTable/insertTimeTable",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },

        statusCode: {
            401: function (response) {
                window.TimeTable.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
                clearControlss();
                if ($('#btnSave').html() == 'Save') {
                    alert("Saved Sucessfully!!")
                  /*  $.alert('Saved Sucessfully!!');*/
                }
                else {
                    alert("Saved Sucessfully!!")
                 /*   $.alert('Updated Successfully !!');*/
                }
                getTimeTableList();
                $('#ddlCourse').focus();
                clearControlss();
                obj = null;
            }
            else {
                $.alert(response.message);
            }
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
var numberofrows = function () {

    $('#numofrows option').remove();
   // $('#numofrows').append($('<option value="50">Number of rows</option>'));

    var originalNumber = 50;
    for (multiple = originalNumber; multiple <= 1000; multiple += originalNumber) {
        // Use multiple however you want to
        $('#numofrows').append($('<option value="' + multiple + '">' + multiple + '</option>'));
    }

}
//var totalrows ="";
var objnull = {
    userId: JSON.parse(localStorage.getItem('userDetails')).userId,
    PageSize: null,
    PageIndex: null
}
//var numberoftotalrows = function () {
//    $.ajax({
//        url: baseURL + "TimeTable/getAllTimeTable",
//        method: "POST",
//        data: JSON.stringify(objnull),
//        contentType: "application/json; charset=utf-8",
//        headers: {
//            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
//        },
//        success: function (response) {
//            //console.log(response);
//            var totalrows = response.responseValue.timeTable[0].totalrow;
//            //alert(totalrows);
//            // alert(totalrows);

//            $('.pagination').bootpag({
//                total: Math.ceil(totalrows / $('#numofrows option:selected').val()), //
//                page: 1,
//                maxVisible: 15,
//                leaps: true,
//                firstLastUse: true,
//                first: 'First',
//                last: 'Last',
//                prev: 'Prev',
//                next: 'Next',
//                wrapClass: 'pagination',
//                activeClass: 'active',
//                disabledClass: 'disabled',
//                nextClass: 'next',
//                prevClass: 'prev',
//                lastClass: 'last',
//                firstClass: 'first'
//            }).on("page", function (event, num) {
//                // alert(num);
//                getTimeTableList(num);

//                //$("#content").html("Page " + num); // or some ajax content loading...
//            });
//        },
//    });
//}
var getTimeTableList = function (num) {
   
    if (!num) {
       $('#pagination').empty();
    }
    $("#dtTimeTableList tbody tr").remove();
    //alert($("#dtTimeTableList tbody tr").length)
    //alert('A');
    var obj = {
        role: JSON.parse(localStorage.getItem('userDetails')).role,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        PageSize: $('#numofrows option:selected').val(),
        PageIndex: num||1
    };
  
    $.ajax({
        url: baseURL + "TimeTable/getAllTimeTable",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.TimeTable.href = "../index.html";
            }
        },
        beforeSend: function () {
            $('#loader').show();
        },
        success: function (response) {
            $('#loader').hide();
            if (response.responseValue != null) {
                if (response.status == 1) {
                   
                    var row = $("#dtTimeTableList thead tr").clone();
                    $.each(response.responseValue.timeTable, function (i) {
                        $('.td_Srno', row).text(i + 1);
                        $('.td_Course', row).text(this.courseName);
                        $('.td_Semester', row).text(this.semesterName);
                        $('.td_Batch', row).text(this.batch);
                        $('.td_Session', row).text(this.sessionName);
                        $('.td_Subject', row).text(this.subjectName);
                        //$('.td_Topic', row).text(this.topicName);
                        $('.td_subjectType', row).text(this.subjectType);
                        $('.td_group', row).text(this.groupName);
                        $('.td_extraClass', row).text(this.extraClass);

                        $('.td_Location', row).text(this.locationName);
                        $('.td_Teacher', row).text(this.teacherName);
                        $('.td_InDateTime', row).text(this.inDateTime);
                        $('.td_OutDateTime', row).text(this.outDateTime);
                        $('.td_IsTeacherInRequired', row).text(this.isTeacherInRequired);
                        $('.td_IsTeacherOutRequired', row).text(this.isTeacherOutRequired);
                        $('.td_InTimeLimitFromMin', row).text(this.inTimeLimitFromMin);
                        $('.td_InTimeLimitToMin', row).text(this.inTimeLimitToMin);
                        $('.td_OutTimeLimitFromMin', row).text(this.outTimeLimitFromMin);
                        $('.td_OutTimeLimitToMin', row).text(this.outTimeLimitToMin);
                        $('.td_InExtraRelaxationMin', row).text(this.inExtraRelaxationMin);
                        $('.td_OutExtraRelaxationMin', row).text(this.outExtraRelaxationMin);
                        $('.td_MinPuchingRequirent', row).text(this.minPuchingRequirent);
                        $('.td_Action', row).html('<a href="javascript:;" onclick="DeleteTimeTable(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                        //<a href="javascript:;" onclick="getTimeTableById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;
                        $("#dtTimeTableList tbody").append(row);
                        row = $("#dtTimeTableList thead tr:last").clone();
                    });
                    var totalrows = response.responseValue.timeTable[0].totalrow;
                    //alert(totalrows);
                    // alert(totalrows);
                   // alert(Math.ceil(totalrows / ($('#numofrows option:selected').val() || 50)));
                    if (!num) {
                       // alert(num);
                       // $('#pagination').empty();
                        $('.pagination').bootpag({
                            total: Math.ceil(totalrows / ($('#numofrows option:selected').val() || 25)), //

                            page: 1,
                            maxVisible: 15,
                            leaps: true,
                            firstLastUse: true,
                            first: 'First',
                            last: 'Last',
                            prev: 'Prev',
                            next: 'Next',
                            wrapClass: 'pagination',
                            activeClass: 'active',
                            disabledClass: 'disabled',
                            nextClass: 'next',
                            prevClass: 'prev',
                            lastClass: 'last',
                            firstClass: 'first'
                        }).on("page", function (event, num) {
                          /*  alert(num);*/
                           getTimeTableList(num);

                            //$("#content").html("Page " + num); // or some ajax content loading...
                        });
                    }
                }
                else {
                    console.log(response.responseValue);
                }
            }
            else {
                $('#dtTimeTableList tbody').html("<tr><td colspan='" + $("#dtTimeTableList thead tr:last td").length + "' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
var getTimeTableById = function (id) {
    TimeTableById = id;
    var obj = {
        id: id
    };
    $.ajax({
        url: baseURL + "TimeTable/getTimeTableById",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.TimeTable.href = "../index.html";
            }
        },
        success: function (response) {
            console.log(response);
            if (response.status == 1) {
                var val = response.responseValue.timeTable[0];
                $('#ddlSubject').val(val.subjectId);
                getTopicSubjectList(val.topicId);
                $('#ddlSession').val(val.sessionId);
                $('#ddlCourse').val(val.courseId);
                $('#ddlLocation').val(val.locationId);
                $('#ddlTeacher').val(val.teacherId);
                $('#txtDate').val(val.date);
                $('#txtInTime').val(val.inTime);
                $('#txtOutTime').val(val.outTime);
                $('#ddlIsTeacherInRequired').val(val.isTeacherInRequired.toString());
                $('#ddlIsTeacheraOutRequired').val(val.isTeacherOutRequired.toString());
                $('#txtInTimeLimitFromMin').val(val.inTimeLimitFromMin);
                $('#txtInTimeLimitToMin').val(val.inTimeLimitToMin);
                $('#txtOutTimeLimitFromMin').val(val.outTimeLimitFromMin);
                $('#txtOutTimeLimitToMin').val(val.outTimeLimitToMin);
                $('#txtInExtraRelaxationMin').val(val.inExtraRelaxationMin);
                $('#txtOutExtraRelaxationMin').val(val.outExtraRelaxationMin);
                $('#ddlMinPuchingRequirent').val(val.minPuchingRequirent);
                $('#btnSave').html('Update');
            }
            else {
                console.log(response.responseValue);
            }
        }, complete: function () {
            setMinPuchingRequriment();
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};
var DeleteTimeTable = function (id) {
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                };
                $.ajax({
                    url: baseURL + "TimeTable/deleteTimeTable",
                    method: "POST",
                    data: JSON.stringify(obj),
                    contentType: "application/json; charset=utf-8",
                    headers: {
                        accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
                    },
                    statusCode: {
                        401: function (response) {
                            window.TimeTable.href = "../index.html";
                        }
                    },
                    success: function (response) {
                        if (response.status == 1) {
                            $.alert('Data Deleted Successfully !!');
                        }
                        else {
                            console.log(response.responseValue);
                        }
                    }, complete: function () {
                        getTimeTableList();
                    }, error: function (error) {
                        console.log(error.responseJSON);
                    }, failure: function (data) {
                        console.log(data);
                    }
                });
            }, cancel: function () {
            }
        }
    });
};
function convertDate(inputFormat) {
    function pad(s) { return (s < 10) ? '0' + s : s; }
    var d = new Date(inputFormat);
    return [pad(d.getDate()), pad(d.getMonth() + 1), d.getFullYear()].join('/');
}
var clearControlss = function () {
    $(".multiselect-selected-text").text("");
    $("#frmTimeTable")[0].reset();
   // alert();
    //$('#ddlday').val('');
    //$('#ddlday option:selected').prop('selected', false);
    //$('#ddlday').multiselect('refresh');
    //$('#ddlday').val('');
    
}