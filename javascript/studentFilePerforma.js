$(document).ready(function () {
    var url_string = window.location.href;
    var url = new URL(url_string);
    var id = url.searchParams.get("id");
    studentDetails(id);
    $(".setDefaultCursor").off("mouseover");
});
var studentDetails = function (id) {
    var searchObj = {
        id: id,
    }
    console.log(searchObj)
    $.ajax({
        url: baseURL + "StudentAdmissionMaster/getStudentFilePerformaDetails",
        method: "POST",
        data: searchObj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {

            if (response.status == 1) {
                $.each(response.responseValue.studentPersonalInfo, function (i) {
                    // Basic Details
                    $('#viewfilePhoto').append('<img style="height:130px;width:130px;" alt="No Photo Available" src="' + this.photo + '"/>');
                    $('#enrollmentNo').text(this.enrollmentNo);
                    $('#studentName').text(this.studentName);
                    $('#dob').text(this.dateOfBirth);
                    if (this.gender == 'male') {
                        $('#gender').text('Male');
                    }
                    else if (this.gender == 'female') {
                        $('#gender').text('Female');
                    }
                   
                    $('#nationality').text(this.nationality);
                    $('#religion').text(this.religion);
                    $('#bloodGroup').text(this.bloodGroup);
                    $('#aadharNo').text(this.adharNo);
                    $('#fatherName').text(this.fatherName);
                    $('#motherName').text(this.motherName);
                    $('#guardianName').text(this.guardianName1);
                    $('#relation').text(this.relation1);
                    $('#mobileNo').text(this.mobileNo);
                    $('#emailId').text(this.emailId);
                    $('#guardianMobileNo1').text(this.mobile1);
                    $('#guardianEmail1').text(this.email1);
                    $('#guardianMobileNo2').text(this.mobile2);
                    $('#guardianEmail2').text(this.email2);

                    // Permanent Address
                    $('#per_houseNo').text(this.permanantHouseNo);
                    $('#per_city').text(this.permanentCity);
                    $('#per_district').text(this.permanantDistrict);
                    $('#per_state').text(this.permanentState);
                    $('#per_pinCode').text(this.permanentPostal);

                    // Correspondence Address
                    $('#cor_houseNo').text(this.currentHouseNo);
                    $('#cor_city').text(this.currentCity);
                    $('#cor_district').text(this.currentDistrict);
                    $('#cor_state').text(this.currentState);
                    $('#cor_pinCode').text(this.currentPostal);

                    //Admission Information    	
                    $('#admissionYear').text(this.admissionYear);
                    $('#admissionMode').text(this.admissionMode);
                    $('#enterenceRollNO').text(this.enterenceRollNO);
                    $('#rank_score').text(this.rank_score);
                    $('#course').text(this.courseName);
                    $('#branch').text(this.branch);
                    $('#enrollment_registrationNo').text(this.enrollmentNo);
                    $('#studentId').text(this.studentId);

                    // Emergency Contact Details
                    $('#emergencyNumber').text(this.emergencyNumber);
                    $('#emergencyrelation').text(this.emergencyrelation);
                    $('#emergencyName').text(this.emergencyName);

                    // Medical Details
                    $('#medications').text(this.medications);
                    $('#medicalConditions').text(this.medicalConditions);
                });

                // Previous Academic Qualifications
                var row = $("#previousAcadamicQualification thead tr").clone();
                $.each(response.responseValue.studentEducationInfo, function (i) {
                    console.log(response.responseValue.studentEducationInfo)
                    $('.qulification', row).text(this.nameOfDegree);
                    $('.board_university', row).text(this.board);
                    $('.passing_Year', row).text(this.passingYear);
                    $('.percentage', row).text(this.totalPercentage);
                    $("#previousAcadamicQualification tbody").append(row);
                    row = $("#previousAcadamicQualification thead tr:last").clone();
                });
               
                // Academic Progress Table
                var academicProgressDummyData = [
                    {
                        "acadamicYear": "1st Year",
                        "acadamicPercentage": "60",
                        "remark": "Improve"
                    },
                    {
                        "acadamicYear": "2nd Year",
                        "acadamicPercentage": "70",
                        "remark": "Good"
                    },
                    {
                        "acadamicYear": "3rd Year (Part-1)",
                        "acadamicPercentage": "75",
                        "remark": "Good"
                    },
                    {
                        "acadamicYear": "3rd Year (Part-2)",
                        "acadamicPercentage": "80",
                        "remark": "Very Good"
                    },
                    {
                        "acadamicYear": "Internship",
                        "acadamicPercentage": "",
                        "remark": ""
                    }
                ]
                var row1 = $("#academicProgress thead tr").clone();
                $.each(academicProgressDummyData, function (i) {
                    $('.acadamicYear', row1).text(this.acadamicYear);
                    $('.acadamicPercentage', row1).text(this.acadamicPercentage);
                    $('.remark', row1).text(this.remark);
                    $("#academicProgress tbody").append(row1);
                    row1 = $("#academicProgress thead tr:last").clone();
                });

                // Fee Payment Record
                var feePaymentDummyData = [
                    {
                        year: "First Year",
                        components: [
                            { component: "Tuition", status: "Paid", amount: "50000", remarks: "On time" },
                            { component: "Hostel", status: "Outstanding", amount: "20000", remarks: "Pending since Jan" },
                            { component: "Others", status: "Paid", amount: "5000", remarks: "Cleared" }
                        ]
                    },
                    {
                        year: "Second Year",
                        components: [
                            { component: "Tuition", status: "Paid", amount: "52000", remarks: "" },
                            { component: "Hostel", status: "Paid", amount: "21000", remarks: "" },
                            { component: "Others", status: "Outstanding", amount: "6000", remarks: "Due soon" }
                        ]
                    },
                    {
                        year: "Third Year",
                        components: [
                            { component: "Tuition", status: "Outstanding", amount: "53000", remarks: "" },
                            { component: "Hostel", status: "Paid", amount: "22000", remarks: "" },
                            { component: "Others", status: "Paid", amount: "4000", remarks: "" }
                        ]
                    }
                ];
                $.each(feePaymentDummyData, function (index, yearData) {
                    var yearSection = $('<div class="year-section"></div>');

                    // Year 
                    yearSection.append('<p><strong>' + yearData.year + ':</strong></p>');

                    // Table
                    var table = $('<table class="table table-striped"></table>');
                    var headerRow = '<thead><tr><td>Fee Component</td><td>Status</td><td>Amount</td><td>Remarks</td></tr></thead>';
                    table.append(headerRow);

                    $.each(yearData.components, function (i, comp) {
                        var row = '<tr>' +
                            '<td>' + comp.component + '</td>' +
                            '<td>'+ comp.status + ' </td>' +
                            '<td>' + comp.amount + '</td>' +
                            '<td>' + comp.remarks + '</td>' +
                            '</tr>';
                        table.append(row);
                    });

                    yearSection.append(table);
                    $('#feePaymentContainer').append(yearSection);
                });

                // Scholarship Fee Details
                var scholarshipDetailsDummy = [
                    {
                        "typeOfScholarship": "Type of Scholarship",
                        "feedetails": ""
                    },
                    {
                        "typeOfScholarship": "Amount / Duration",
                        "feedetails": ""
                    },
                    {
                        "typeOfScholarship": "Granting Authority",
                        "feedetails": ""
                    }
                ];
                var row2 = $("#scholarshipFeeDetails thead tr").clone();
                $.each(scholarshipDetailsDummy, function (i) {
                    $('.typeOfScholarship', row2).text(this.typeOfScholarship);
                    $('.feedetails', row2).text(this.feedetails);
                    $("#scholarshipFeeDetails tbody").append(row2);
                    row2 = $("#scholarshipFeeDetails thead tr:last").clone();
                });

                // Attendance Record
                var attendanceRecord = [
                    {
                        "acdemicYear": "1st Year",
                        "attendancePercentage": "",
                        "attendanceRemark": ""
                    },
                    {
                        "acdemicYear": "2nd Year",
                        "attendancePercentage": "",
                        "attendanceRemark": ""
                    },
                    {
                        "acdemicYear": "3rd Year (Part-1)",
                        "attendancePercentage": "",
                        "attendanceRemark": ""
                    },
                    {
                        "acdemicYear": "3rd Year (Part-2)",
                        "attendancePercentage": "",
                        "attendanceRemark": ""
                    },
                    {
                        "acdemicYear": "Internship",
                        "attendancePercentage": "",
                        "attendanceRemark": ""
                    }
                ];
                var row3 = $("#atthendanceRecord thead tr").clone();
                $.each(attendanceRecord, function (i) {
                    $('.acdemicYear', row3).text(this.acdemicYear);
                    $('.attendancePercentage', row3).text(this.attendancePercentage);
                    $('.attendanceRemark', row3).text(this.attendanceRemark);
                    $("#atthendanceRecord tbody").append(row3);
                    row3 = $("#atthendanceRecord thead tr:last").clone();
                });

                // Disciplinary Record
                var disciplinaryRecord = [
                    {
                        "disciplinaryDate": "2024-03-12",
                        "disciplinaryIncident": "Unexcused absence from scheduled shift",
                        "disciplinaryAction": "Verbal warning issued by supervisor"
                    },
                    {
                        "disciplinaryDate": "2024-05-07",
                        "disciplinaryIncident": "Inappropriate conduct during team meeting",
                        "disciplinaryAction": "Written warning placed in personnel file"
                    },
                    {
                        "disciplinaryDate": "2024-06-20",
                        "disciplinaryIncident": "Repeated failure to meet project deadlines",
                        "disciplinaryAction": "Performance improvement plan initiated"
                    }
                ];
                var row4 = $("#disciplinaryRecord thead tr").clone();
                $.each(disciplinaryRecord, function (i) {
                    $('.disciplinaryDate', row4).text(this.disciplinaryDate);
                    $('.disciplinaryIncident', row4).text(this.disciplinaryIncident);
                    $('.disciplinaryAction', row4).text(this.disciplinaryAction);
                    $("#disciplinaryRecord tbody").append(row4);
                    row4 = $("#disciplinaryRecord thead tr:last").clone();
                });

                // Document Issued
                var documentIssued = [
                    {
                        "documentAcademicYear": "1st Year Marksheet",
                        "documentNumber": "",
                        "documentDate": ""
                    },
                    {
                        "documentAcademicYear": "2nd Year Marksheet",
                        "documentNumber": "",
                        "documentDate": ""
                    },
                    {
                        "documentAcademicYear": "3rd Year (Part-1) Marksheet",
                        "documentNumber": "",
                        "documentDate": ""
                    },
                    {
                        "documentAcademicYear": "3rd Year (Part-2) Marksheet",
                        "documentNumber": "",
                        "documentDate": ""
                    },
                    {
                        "documentAcademicYear": "Internship Completion Certificate",
                        "documentNumber": "",
                        "documentDate": ""
                    },
                    {
                        "documentAcademicYear": " Migration Certificate",
                        "documentNumber": "",
                        "documentDate": ""
                    },
                    {
                        "documentAcademicYear": "Provisional Degree",
                        "documentNumber": "",
                        "documentDate": ""
                    },
                    {
                        "documentAcademicYear": "Degree",
                        "documentNumber": "",
                        "documentDate": ""
                    },
                    {
                        "documentAcademicYear": "Any Other Documents (can be mentioned in remarks also)",
                        "documentNumber": "",
                        "documentDate": ""
                    }
                ];
                var row5 = $("#documentIssued thead tr").clone();
                $.each(documentIssued, function (i) {
                    $('.documentAcademicYear', row5).text(this.documentAcademicYear);
                    $('.documentNumber', row5).text(this.documentNumber);
                    $('.documentDate', row5).text(this.documentDate);
                    $("#documentIssued tbody").append(row5);
                    row5 = $("#documentIssued thead tr:last").clone();
                });
            }
            else {

                alert("No Record Found!!");

            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

