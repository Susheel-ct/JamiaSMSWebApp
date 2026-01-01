

$(document).ready(function () {
 getBatchList();
    getSessionList();
    getCourseList();

    $('#export').click(function () {
        var titles = [];
        var data = [];

        /*
         * Get the table headers, this will be CSV headers
         * The count of headers will be CSV string separator
         */
        $('.dataTable th').each(function () {
            titles.push($(this).text());
        });

        /*
         * Get the actual data, this will contain all the data, in 1 array
         */
        $('.dataTable td').each(function () {
            data.push($(this).text());
        });

        /*
         * Convert our data to CSV string
         */
        var CSVString = prepCSVRow(titles, titles.length, '');
        CSVString = prepCSVRow(data, titles.length, CSVString);

        /*
         * Make CSV downloadable
         */
        var downloadLink = document.createElement("a");
        var blob = new Blob(["\ufeff", CSVString]);
        var url = URL.createObjectURL(blob);
        downloadLink.href = url;
        downloadLink.download = "data.csv";

        /*
         * Actually download CSV
         */
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    });

    /*
 * Convert data array to CSV string
 * @param arr {Array} - the actual data
 * @param columnCount {Number} - the amount to split the data into columns
 * @param initial {String} - initial string to append to CSV string
 * return {String} - ready CSV string
 */
    function prepCSVRow(arr, columnCount, initial) {
        var row = ''; // this will hold data
        var delimeter = ','; // data slice separator, in excel it's `;`, in usual CSv it's `,`
        var newLine = '\r\n'; // newline separator for CSV row

        /*
         * Convert [1,2,3,4] into [[1,2], [3,4]] while count is 2
         * @param _arr {Array} - the actual array to split
         * @param _count {Number} - the amount to split
         * return {Array} - splitted array
         */
        function splitArray(_arr, _count) {
            var splitted = [];
            var result = [];
            _arr.forEach(function (item, idx) {
                if ((idx + 1) % _count === 0) {
                    splitted.push(item);
                    result.push(splitted);
                    splitted = [];
                } else {
                    splitted.push(item);
                }
            });
            return result;
        }
        var plainArr = splitArray(arr, columnCount);
        // don't know how to explain this
        // you just have to like follow the code
        // and you understand, it's pretty simple
        // it converts `['a', 'b', 'c']` to `a,b,c` string
        plainArr.forEach(function (arrItem) {
            arrItem.forEach(function (item, idx) {
                row += item + ((idx + 1) === arrItem.length ? '' : delimeter);
            });
            row += newLine;
        });
        return initial + row;
    }





});

var printReport = function () {
    var divToPrint = document.getElementById('printarea');

    var newWin = window.open('', 'Print-Window');

    newWin.document.open();

    newWin.document.write('<html><body onload="window.print()">' + divToPrint.innerHTML + '</body></html>');
   // newWin.document.write('<table><tr><td>xdfd</td></tr></table>');

   newWin.document.close();

    setTimeout(function () { newWin.close(); }, 10);
}

var showdata = function () {
    $('#btnSearch').attr("disabled", false);
    $('#studentMarksUpdate').hide();
}

//---START BATCH LIST----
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
            //$('#btnSearch').attr("disabled", false);
            //$('#dtStudentMarksUpdate').hide();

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
            id: this.id,//session id
            session: arr[0]
        });
    });
    console.log(sessionArr);
    return sessionArr;
}
//---END BATCH LIST-----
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
            $('#btnSearch').attr("disabled", false);
            $('#dtStudentMarksUpdate').hide();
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

               // if (this.name.toUpperCase() == "MBBS") {
                    $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
               // }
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
            $('#ddlSemester').append($('<option value="">Semester*</option>'));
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


   // added by rahim for basic medical science course
const validCourses = [64, 65, 66, 67, 68, 131, 132, 133, 134, 135];
const validSemester = [153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 386, 387, 392, 393, 398, 400, 405, 406, 411, 412];

var getStudentMarksReport = function () {
    // alert();
    $('#dtStudentMarksUpdate').show();
    var session = null;
    var course = null;
    var semester = null;
    var subject = null;

    if ($('#ddlSession option:selected').val() != "") {
        session = $('#ddlSession option:selected').val();
    }
    else {
        alert("Please Choose A Session!!");
        return false;
    }
    if ($('#ddlCourse option:selected').val() != "") {
        course = $('#ddlCourse option:selected').val();
    }
    else {
        alert("Please Choose A Course!!");
        return false;
    }

    if ($('#ddlSemester option:selected').val() != "") {
        semester = $('#ddlSemester option:selected').val();
    }
    else {
        alert("Please Choose A Semester!!");
        return false;
    }
    
    if ($('#examTypes option:selected').val() != "") {
        examTypes = $('#examTypes option:selected').val();
    }
    else {
        alert("Please Choose examTypes!!");
        return false;
    }


    $('#studentMarksUpdate').show();
    var $myForm = $('#frmStudentMarksUpdate');


    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        courseId: course, //52
        sessionId: session, //5
        semesterId: semester, //69
        examType: examTypes, //1
	batchId: $('#ddlBatch').val()

    }
    //console.log(obj);
     
    $.ajax({
        url: baseURL + "NADReport/GetNADReport",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        beforeSend: function () {
            $('#loader').show();
        },
        success: function (response) {
            $('#loader').hide();
            //  alert();
            var data = response.responseValue.tblBody;
            // alert(data.length);
            var thead = '';
            var tbody = '';
            var tr = '';
            var trBody = '';
            $('#divReoport').empty();
            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" >Sno.</th>';
            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" >ORG_NAME</th>';
            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" >ORG_Address</th>';
            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" >ORG_CITY</th>';
            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" >ORG_STATE</th>';
            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" >ORG_PIN</th>';

            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Course</th>';
            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">ABC Id</th>';
            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" >Enroll No</th>';
            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Roll No</th>';
            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Name</th>';

            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Father Name</th>';
            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Mother Name</th>';
            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Gender</th>';
            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Date Of Birth</th>';
            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Blood Group</th>';
            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Category</th>';
            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Nationality</th>';
            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Mobile No</th>';
            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Email Id</th>';
            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Religion</th>';

            // added by rahim for basic medical science course
            $('#forBasicMedical').hide();
            if (course !== "") {
                selectedValue = parseInt(course, 10);
            }
            if (semester !== "") {
                 semesterValue = parseInt(semester,10)
            }
            if (validCourses.includes(selectedValue) == true && validSemester.includes(semesterValue)==true) {
                $('#forBasicMedical').show();
                $.each(response.responseValue.tblBody, function (i){
                    var data = JSON.parse(this.marksDetails)
                    var resultDetails = JSON.parse(this.resultDetails);
                    if (i === 0) {
                        for (let j = 0; j < data.length; j++) {
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Subject Name</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">TH Max</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">TH Min</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">TH Obt</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Vi Max</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Vi Min</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Vi Obt</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">ThVi Max</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">ThVi Min</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">ThVi Obt</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Pr Max</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Pr Min</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Pr Obt</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">IA Max</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">IA Min</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">IA Obt</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Agg Max</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Agg Min</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Agg Obt</th>';

                        }
                        for (var n = 0; n < resultDetails.length; n++) {
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">' + resultDetails[n].semester + ' Total Max</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Total Obt</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Result</th>';
                        }
                        tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Grand Total Max</th>';
                        tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class=""> Grand Total Obt</th>';
                        tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Grand Result</th>';
                    }
                    trBody = '';
                    var sno = ++i
                    trBody += '<td>' + sno + '</td>';
                    trBody += '<td>' + this.orgName + '</td>';
                    trBody += '<td>' + this.orgAddress + '</td>';
                    trBody += '<td>' + this.orgCity + '</td>';
                    trBody += '<td>' + this.orgState + '</td>';
                    trBody += '<td>' + this.orgPin + '</td>';

                    trBody += '<td>' + this.course + '</td>';
                    trBody += '<td>' + this.abcId + '</td>';
                    trBody += '<td>' + this.enrollmentNo + '</td>';
                    trBody += '<td>' + this.rollNumber + '</td>';
                    trBody += '<td>' + this.name + '</td>';
                    trBody += '<td>' + this.fatherName + '</td>';
                    trBody += '<td>' + this.mother + '</td>';
                    trBody += '<td>' + this.gender + '</td>';
                    trBody += '<td>' + this.dob + '</td>';
                    trBody += '<td>' + this.bloodGroup + '</td>';
                    trBody += '<td>' + this.category + '</td>';
                    trBody += '<td>' + this.nationality + '</td>';
                    trBody += '<td>' + this.mobile + '</td>';
                    trBody += '<td>' + this.email + '</td>';
                    trBody += '<td>' + this.religion + '</td>';

                 console.log("show marks details: ",data)
                    
                        for (let i = 0; i < data.length; i++) {
                            trBody += '<td>' + data[i].subjectName + '</td>';
                            if (data[i].thMax == 0) {
                                trBody += '<td>-</td>';
                            }
                            else {
                                trBody += '<td>' + data[i].thMax + '</td>';
                            }
                            
                            if (data[i].thMin ==0) {
                                trBody += '<td>-</td>'
                            }
                            else {
                                trBody += '<td>' + data[i].thMin+'</td>';
                            }
                            if (data[i].thMax == 0 && data[i].thMin == 0) {
                                trBody += '<td>-</td>';
                            }
                            else {
                                trBody += '<td>' + convertToIntegerOrKeepOriginal(data[i].thObt) + '</td>';
                            }

                            if (data[i].viMax == 0) {
                                trBody += '<td>-</td>';
                            }
                            else { trBody += '<td>' + data[i].viMax + '</td>';}
                            
                            if (data[i].viMin == 0) {
                                trBody += '<td>-</td>';
                            }
                            else {
                                trBody += '<td>' + data[i].viMin + '</td>';
                            }
                            if (data[i].viMax == 0 && data[i].viMin == 0) {
                                trBody += '<td>-</td>';
                            }
                            else {
                                trBody += '<td>' + convertToIntegerOrKeepOriginal(data[i].viObt) + '</td>';
                            }

                            if (data[i].thViMax == 0) {
                                trBody += '<td>-</td>';
                            }
                             else{
                                trBody += '<td>' + data[i].thViMax + '</td>';
                            }
                            
                            if (data[i].thViMin == 0) {
                                trBody += '<td>-</td>';
                            }
                            else {
                                trBody += '<td>'+data[i].thViMin+'</td>';
                            }
                            if (data[i].thViMax == 0 && data[i].thViMin == 0) {
                                trBody += '<td>-</td>';
                            }
                            else {
                                trBody += '<td>' + convertToIntegerOrKeepOriginal(data[i].thViObt) + '</td>'
                            }
                            if (data[i].prMax == 0) {
                                trBody += '<td>-</td>';
                            }
                            else {
                                trBody += '<td>' + data[i].prMax + '</td>';
                            }
                            
                            
                            if (data[i].prMin == 0) {
                                trBody += '<td>-</td>';
                            }
                            else {
                                trBody += '<td>'+data[i].prMin+'</td>';
                            }
                            if (data[i].prMax == 0 && data[i].prMin == 0) {
                                trBody += '<td>-</td>';
                            }
                            else {
                                trBody += '<td>' + convertToIntegerOrKeepOriginal(data[i].prObt) + '</td>';
                            }
                            if (data[i].iaMax == 0) {
                                trBody += '<td>-</td>';
                            }
                            else {
                                trBody += '<td>' + data[i].iaMax + '</td>';
                            }
                            
                            if (data[i].iaMin == 0) {
                                trBody += '<td>-</td>';
                            }
                            else {
                                trBody += '<td>' + data[i].iaMin + '</td>';
                            }
                            if (data[i].iaObt == 0) {
                                trBody += '<td>-</td>';
                            }
                            else {
                                trBody += '<td>' + convertToIntegerOrKeepOriginal( data[i].iaObt) + '</td>';
                            }
                            if (data[i].aggMax == 0) {
                                trBody += '<td>-</td>';
                            }
                            else {
                                trBody += '<td>' + data[i].aggMax + '</td>';
                            }
                            
                            if (data[i].aggMin == 0) {
                                trBody += '<td>-</td>';
                            }
                            else {
                                trBody += '<td>'+data[i].aggMin+'</td>';
                            }
                            if (data[i].aggMax == 0 && ata[i].aggMin == 0) {
                                trBody += '<td>-</td>';
                            }
                            else {
                                trBody += '<td>' + convertToIntegerOrKeepOriginal(data[i].aggObt) + '</td>';
                            }
                            
                        }

                  

                    if (this.resultDetails != null) {
                        var dataNew = JSON.parse(this.resultDetails);
                        //console.log(dataNew);
                        for (var n = 0; n < dataNew.length; n++) {
                            trBody += '<td>' + dataNew[n].totalMarks + '</td>';
                            trBody += '<td>' + convertToIntegerOrKeepOriginal(dataNew[n].totalObtain) + '</td>';
                            trBody += '<td>' + dataNew[n].finalResult + '</td>';
                        }

                        trBody += '<td>' + dataNew[0].grandTotalMark + '</td>';
                        trBody += '<td>' + convertToIntegerOrKeepOriginal(dataNew[0].grandTotalObtain) + '</td>';
                        trBody += '<td>' + dataNew[0].grandResult + '</td>';
                    }
                    tbody += '<tr>' + trBody + '</tr>';
                });

            }

            else if (validCourses.includes(selectedValue) == true && validSemester.includes(semesterValue) == false) {
                $('#forBasicMedical').show();
                $.each(response.responseValue.tblBody, function (i) {
                    var data = JSON.parse(this.marksDetails);
                    var resultDetails = JSON.parse(this.resultDetails);
                    if (i === 0) {
                        for (var j = 0; j < data.length; j++) {
                            tr += '<th style="font-size:11px;border:1px groove;text-align:center;border-top:none;border-right:none;font-weight:bold">Subject Name</th>';
                            tr += '<th style="font-size:11px;border:1px groove;text-align:center;border-top:none;border-right:none;font-weight:bold">Max Mark</th>';
                            tr += '<th style="font-size:11px;border:1px groove;text-align:center;border-top:none;border-right:none;font-weight:bold">Min Mark</th>';
                            tr += '<th style="font-size:11px;border:1px groove;text-align:center;border-top:none;border-right:none;font-weight:bold">Obt Mark</th>';
                            
                        }
                        for (var n = 0; n < resultDetails.length; n++) {
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">' + resultDetails[n].semester + ' Total Max</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Total Obt</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Result</th>';
                        }
                        tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Grand Total Max</th>';
                        tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class=""> Grand Total Obt</th>';
                        tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Grand Result</th>';
                    }
                    trBody = '';
                    var sno = ++i
                    trBody += '<td>' + sno + '</td>';
                    trBody += '<td>' + this.orgName + '</td>';
                    trBody += '<td>' + this.orgAddress + '</td>';
                    trBody += '<td>' + this.orgCity + '</td>';
                    trBody += '<td>' + this.orgState + '</td>';
                    trBody += '<td>' + this.orgPin + '</td>';

                    trBody += '<td>' + this.course + '</td>';
                    trBody += '<td>' + this.abcId + '</td>';
                    trBody += '<td>' + this.enrollmentNo + '</td>';
                    trBody += '<td>' + this.rollNumber + '</td>';
                    trBody += '<td>' + this.name + '</td>';
                    trBody += '<td>' + this.fatherName + '</td>';
                    trBody += '<td>' + this.mother + '</td>';
                    trBody += '<td>' + this.gender + '</td>';
                    trBody += '<td>' + this.dob + '</td>';
                    trBody += '<td>' + this.bloodGroup + '</td>';
                    trBody += '<td>' + this.category + '</td>';
                    trBody += '<td>' + this.nationality + '</td>';
                    trBody += '<td>' + this.mobile + '</td>';
                    trBody += '<td>' + this.email + '</td>';
                    trBody += '<td>' + this.religion + '</td>';

                    for (var j = 0; j < data.length; j++) {
                        trBody += '<td>' + data[j].subjectName + '</td>';
                        trBody += '<td>' + data[j].maxMark + '</td>';
                        if (data[j].minMark === "0") {
                            trBody += '<td>-</td>';
                        }
                        else {
                            trBody += '<td>' + data[j].minMark+'</td>';
                        }
                        trBody += '<td>' + convertToIntegerOrKeepOriginal(data[j].obtMark)+'</td>';
                    }
                    if (this.resultDetails != null) {
                        var dataNew = JSON.parse(this.resultDetails);
                        //console.log(dataNew);
                        for (var n = 0; n < dataNew.length; n++) {
                            trBody += '<td>' + dataNew[n].totalMarks + '</td>';
                            trBody += '<td>' + convertToIntegerOrKeepOriginal(dataNew[n].totalObtain) + '</td>';
                            trBody += '<td>' + dataNew[n].finalResult + '</td>';
                        }

                        trBody += '<td>' + dataNew[0].grandTotalMark + '</td>';
                        trBody += '<td>' + convertToIntegerOrKeepOriginal(dataNew[0].grandTotalObtain) + '</td>';
                        trBody += '<td>' + dataNew[0].grandResult + '</td>';
                    }
                    tbody += '<tr>' + trBody + '</tr>';

                })
            }
            else {
                $.each(response.responseValue.tblBody, function (i) {
                    var data = JSON.parse(this.marksDetails);
                    var resultDetails = JSON.parse(this.resultDetails);

                    if (i === 0) {
                        for (var j = 0; j < data.length; j++) {
                            if (data[j].isTheory == "1") {
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Subject Name</th>';
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">TH IA. Max</th>';
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">TH. IA Min</th>';
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">TH IA. Obt</th>';
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">TH EA. Max</th>';
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">TH EA. Min</th>';
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">TH EA. Obt</th>';
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Th total Max</th>';
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">TH Total Min</th>';
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Th Total Obt</th>';
                            }
                            else {
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Pr Subject Name</th>';
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">PR IA. Max</th>';
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">PR. IA Min</th>';
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">PR IA. Obt</th>';
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">PR EA. Max</th>';
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">PR EA. Min</th>';
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">PR EA. Obt</th>';
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">PR total Max</th>';
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">PR Total Min</th>';
                                tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Pr Total Obt</th>';
                            }
                        }
                        for (var n = 0; n < resultDetails.length; n++) {
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">' + resultDetails[n].semester + ' Total Max</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Total Obt</th>';
                            tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Result</th>';
                        }
                        tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Grand Total Max</th>';
                        tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class=""> Grand Total Obt</th>';
                        tr += '<th style="font-size: 11px;border: 1px groove;text-align: center;border-top: none;border-right: none;font-weight:bold" class="">Grand Result</th>';
                    }

                    trBody = '';
                    var sno = ++i
                    trBody += '<td>' + sno + '</td>';
                    trBody += '<td>' + this.orgName + '</td>';
                    trBody += '<td>' + this.orgAddress + '</td>';
                    trBody += '<td>' + this.orgCity + '</td>';
                    trBody += '<td>' + this.orgState + '</td>';
                    trBody += '<td>' + this.orgPin + '</td>';

                    trBody += '<td>' + this.course + '</td>';
                    trBody += '<td>' + this.abcId + '</td>';
                    trBody += '<td>' + this.enrollmentNo + '</td>';
                    trBody += '<td>' + this.rollNumber + '</td>';
                    trBody += '<td>' + this.name + '</td>';
                    trBody += '<td>' + this.fatherName + '</td>';
                    trBody += '<td>' + this.mother + '</td>';
                    trBody += '<td>' + this.gender + '</td>';
                    trBody += '<td>' + this.dob + '</td>';
                    trBody += '<td>' + this.bloodGroup + '</td>';
                    trBody += '<td>' + this.category + '</td>';
                    trBody += '<td>' + this.nationality + '</td>';
                    trBody += '<td>' + this.mobile + '</td>';
                    trBody += '<td>' + this.email + '</td>';
                    trBody += '<td>' + this.religion + '</td>';

                    //trBody += '<td>' + this.enrollmentNo + '</td>'
                    for (var j = 0; j < data.length; j++) {
                        trBody += '<td>' + data[j].subjectName + '</td>';
                        trBody += '<td>' + data[j].IAMax + '</td>';
                        if (data[j].IAMin === '0') {
                            trBody += '<td>-</td>';
                        }
                        else {
                            trBody += '<td>' + data[j].IAMin + '</td>';
                        }
                        trBody += '<td>' + convertToIntegerOrKeepOriginal(data[j].IAObt) + '</td>';

                        trBody += '<td>' + data[j].EAMax + '</td>';
                        if (data[j].EAMin === '0') {
                            trBody += '<td>-</td>';
                        }
                        else {
                            trBody += '<td>' + data[j].EAMin + '</td>';
                        }
                        trBody += '<td>' + convertToIntegerOrKeepOriginal(data[j].EAObt) + '</td>';
                        trBody += '<td>' + data[j].totalMax + '</td>';
                        trBody += '<td>' + data[j].totalMin + '</td>';
                        trBody += '<td>' + convertToIntegerOrKeepOriginal(data[j].totalObt) + '</td>';
                        //trBody += '<td>' + data[j].subjectName + '</td>'
                        //trBody += '<td>' + data[j].subjectName + '</td>'
                    }

                    //alert(resultDetails.length);
                    //console.log(resultDetails);
                    if (this.resultDetails != null) {
                        var dataNew = JSON.parse(this.resultDetails);
                        //console.log(dataNew);
                        for (var n = 0; n < dataNew.length; n++) {
                            trBody += '<td>' + dataNew[n].totalMarks + '</td>';
                            trBody += '<td>' + convertToIntegerOrKeepOriginal(dataNew[n].totalObtain) + '</td>';
                            trBody += '<td>' + dataNew[n].finalResult + '</td>';
                        }

                        trBody += '<td>' + dataNew[0].grandTotalMark + '</td>';
                        trBody += '<td>' + convertToIntegerOrKeepOriginal(dataNew[0].grandTotalObtain) + '</td>';
                        trBody += '<td>' + dataNew[0].grandResult + '</td>';
                    }
                    tbody += '<tr>' + trBody + '</tr>';

                });
            }
            $('#divReoport').html('<table id="dtReport" class="table table-bordered table-striped dataTable"><thead><tr>' + tr + '</tr></thead><tbody>' + tbody + '</tbody></table>');
        },
        complete: function () {
            $('#btnSearch').attr("disabled", true);
        },
        error: function (error) {
           // $('#studentMarksUpdate').hide();
            alert(error.responseJSON);
            $("#dtStudentMarksUpdate").remove();
           // $('#studentMarksUpdate').hide();
            $('#loader').hide();
        },
        failure: function (data) {
            console.log(data);
          //  $('#studentMarksUpdate').hide();
            $("#dtStudentMarksUpdate").remove();
            $('#loader').hide();
        }
    });
}


var clearAllControls = function () {
    clearControls();
    $('#studentMarksUpdate').hide();
}



function fnExcelReport() {
   // window.open('data:application/vnd.ms-excel,' + $('#dtReport').html());
    var tab_text = "<table border='2px'><tr bgcolor='#87AFC6'>";
    var textRange; var j = 0;
    tab = document.getElementById('dtReport'); // id of table

    for (j = 0; j < tab.rows.length; j++) {
        tab_text = tab_text + tab.rows[j].innerHTML + "</tr>";
        //tab_text=tab_text+"</tr>";
    }

    tab_text = tab_text + "</table>";
    tab_text = tab_text.replace(/<A[^>]*>|<\/A>/g, "");//remove if u want links in your table
    tab_text = tab_text.replace(/<img[^>]*>/gi, ""); // remove if u want images in your table
    tab_text = tab_text.replace(/<input[^>]*>|<\/input>/gi, ""); // reomves input params

    var ua = window.navigator.userAgent;
    var msie = ua.indexOf("MSIE ");

    if (msie > 0 || !!navigator.userAgent.match(/Trident.*rv\:11\./))      // If Internet Explorer
    {
        txtArea1.document.open("txt/html", "replace");
        txtArea1.document.write(tab_text);
        txtArea1.document.close();
        txtArea1.focus();
        sa = txtArea1.document.execCommand("SaveAs", true, "Say Thanks to Sumit.xls");
    }
    else                 //other browser not tested on IE 11
        sa = window.open('data:application/vnd.ms-excel,' + encodeURIComponent(tab_text));

    return (sa);
}

function convertToIntegerOrKeepOriginal(value) {
    if (value % 1 === 0) {
        return parseInt(value);
    } else {
        return value;
    }
}
