
$(document).ready(function () {
    if (typeof $().modal == 'function' && $.fn.modal.Constructor && $.fn.modal.Constructor.VERSION) {
        //console.log('Bootstrap version detected: ', $.fn.modal.Constructor.VERSION);

        // Set global flag for version
        window.bootstrapVersion = $.fn.modal.Constructor.VERSION;
    }
    // Initialize dashboard
    loadDashboardStats();
    loadSubmissions();
    getBatchList();
    getSessionList();
    getCourseList();
    getOutstandingFeeList();

    // Filter event handlers
    $('#applyFilters').click(function () {
        getfilterOutStandingFeeList();
    });
    
    $('#refreshData').click(function () {

        getBatchList();
        getSessionList();
        getCourseList();
        $("#dateFromFilter").val('');
        $("#dateToFilter").val('');
        $("#searchFilter").val('');
        console.log("refresh");
        getOutstandingFeeList();
    });

    // Search on enter
    $('#searchFilter').keypress(function (e) {
        if (e.which == 13) {
            //loadSubmissions();
        }
    });
    // Pagination click
    $(document).on('click', '.page-link', function (e) {
        e.preventDefault();
        const page = $(this).data('page');
        if (page) {
            //loadSubmissions(page);
        }
    });
    
});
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
            $('#ddlBatch1 option').remove();            
            $.each(sessionMaster, function () {
                $('#ddlBatch1').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
            const $ddlBatch = $('#ddlBatch1');
            $ddlBatch.multiselect('rebuild');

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
var getCourseList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,

    }
    $.ajax({
        url: baseURL + "CourseMaster/GetAllCourse",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (data, headers) {
            $('#ddlCourse option').remove();
            if (data.responseValue != null && data.responseValue.courseMaster != null) {
                $.each(data.responseValue.courseMaster, function () {
                    //console.log("Not NULL")
                    $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                });
            }
            else {
                //console.log("NULL")
                $('#ddlCourse').append($('<option disabled>No courses available for this college</option>'));
            }
            //initMultiselects();
            const $ddlCourse = $('#ddlCourse');
            $ddlCourse.multiselect('rebuild');
        },
        complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var getSessionList = function () {
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    }
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            $('#ddlSession option').remove();
            if (data.responseValue != null && data.responseValue.sessionMaster != null) {
                $.each(data.responseValue.sessionMaster, function () {
                    $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
                });
            }else {
                //console.log("NULL")
                $('#ddlSession').append($('<option disabled>No session available for this college</option>'));
            }
            const $ddlSession = $('#ddlSession');
            $ddlSession.multiselect('rebuild');

        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

// Global variables
let currentPage = 1;
let totalPages = 1;
let currentAction = '';
let currentSubmissionIds = [];
let isBulkAction = false;
// Load dashboard statistics
function loadDashboardStats() {
    showLoading();

    // Sample data - replace with actual API call
    setTimeout(function () {
        const stats = {
            totalSubmissions: 150,
            pendingCount: 25,
            approvedCount: 110,
            rejectedCount: 15
        };

        $('#totalSubmissions').text(stats.totalSubmissions);
        $('#pendingCount').text(stats.pendingCount);
        $('#approvedCount').text(stats.approvedCount);
        $('#rejectedCount').text(stats.rejectedCount);

        hideLoading();
    }, 1000);

    
}
// Load submissions data
function loadSubmissions(page = 1) {
    showLoading();
    let status = $('#statusFilter').val();
    currentPage = page;
    setTimeout(function () {
        getSampleSubmissions(page, status)
            .then(sampleData => {
                //console.log("sampleData:", sampleData);
                renderSubmissionsTable(sampleData.submissions);
                renderPagination(sampleData.pagination);
                hideLoading();
            })
            .catch(err => {
                const tbody = $('#GetStudentOutStandingFeeReport tbody tr');
                tbody.empty();
                alert("No records found. Please change the filter and try again.");
                console.error("Error fetching data:", err);
                hideLoading();
            });
    }, 500);
}
// Get filter values
function getFilters() {
    // Helper to normalize date to yyyy-MM-dd
    function formatDate(dateStr) {
        if (!dateStr) return null;
        const date = new Date(dateStr);
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const dd = String(date.getDate()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}`;
    }
    return {
        batch: ($('#ddlBatch1').val() || []).join(','),
        session: ($('#ddlSession').val() || []).join(','), // multiple session IDs
        courseId: ($('#ddlCourse').val() || []).join(','), // multiple course IDs
        isApproved: ($('#statusFilter').val() || []).join(','), // multiple statuses if needed
        fromdate: formatDate($('#dateFromFilter').val()),
        todate: formatDate($('#dateToFilter').val()),
        searchText: $('#searchFilter').val().trim() || null
    };
}
function getSampleSubmissions(page, statusFilter) {
    const filters = getFilters();
    filters.page = page;
    const obj = {
        batch: filters.batch || null,
        isApproved: filters.isApproved || null,
        session: filters.session || null,
        courseId: filters.courseId || null,
        fromdate: filters.fromdate || null,
        todate: filters.todate || null,
        searchText: filters.searchText || null
    };

    console.log("Filter Request Payload:", obj); // Debugging

    return new Promise((resolve, reject) => {
        let userDetails = localStorage.getItem('userDetails');
        let accessToken = "";

        if (userDetails) {
            try {
                accessToken = JSON.parse(userDetails).accessToken || "";
            } catch (e) {
                console.error("Invalid userDetails JSON");
            }
        }
        $.ajax({
            url: baseURL + "StudentFeeSubmission/GetStudentOutStandingFeeReport",
            method: "POST",
            headers: {
                accessToken: String(accessToken)
            },
            contentType: "application/json",   // tell server it's JSON
            data: JSON.stringify(obj),
            success: function (data) {

                //console.log("data", data.responseValue)
                //console.log("dataleght", data.responseValue.outStandingfeeDetails.length)
                if (data.status == 1) {
                    const fullData = data.responseValue.outStandingfeeDetails || [];

                    // Slice only for displayed data
                    const pagedData = fullData.slice((page - 1) * 50, page * 50);
                    resolve({
                        submissions: pagedData,
                        pagination: {
                            totalRecords: fullData.length,     // ✔ correct
                            totalPages: Math.ceil(fullData.length / 50), // ✔ correct
                            currentPage: page,
                            pageSize: 50
                        }
                    });
                } else {
                    reject("Invalid response");
                }
            },
            error: reject
        });
    });
}
// Usage:
getSampleSubmissions(1).then(result => {
    console.log("Paginated data:", result);
}).catch(err => console.error(err));
// Render submissions table
function renderSubmissionsTable(submissions) {
    const tbody = $('#GetStudentOutStandingFeeReport tbody tr');
    tbody.empty();

    if (!submissions || submissions.length === 0) {
        tbody.append(` <tr><td colspan="9" class="text-center text-muted py-4"><i class="fas fa-inbox fa-2x mb-2"></i><br>No submissions found</td> </tr> `);
        return;
    }
    submissions.forEach(function (submission) {
        console.log("submissions:", submissions)
        $("#GetStudentOutStandingFeeReport tbody").empty();

        $.each(submissions, function (i, student) {

            var sessionDetails = JSON.parse(student.sessionDetails);

            var firstRowForStudent = true;

            // Grouping of Session + feeType
            var finalGrouped = {};

            $.each(sessionDetails, function (si, sItem) {
                $.each(sItem.FeeDetails, function (fi, fItem) {

                    var sessionKey = sItem.session;
                    var feeKey = fItem.feeTypeName;

                    var uniqueKey = sessionKey + "_" + feeKey;

                    if (!finalGrouped[uniqueKey]) {
                        finalGrouped[uniqueKey] = {
                            session: sessionKey,
                            feeTypeName: feeKey,
                            fee: Number(fItem.fee),
                            PaidAmount: 0,
                            receiptNumbers: [],
                            feeSubmissionIds: []
                        };
                    }

                    finalGrouped[uniqueKey].PaidAmount += Number(fItem.PaidAmount);
                    if (!finalGrouped[uniqueKey].receiptNumbers.includes(sItem.receiptNumber)) {
                        finalGrouped[uniqueKey].receiptNumbers.push(sItem.receiptNumber);
                        finalGrouped[uniqueKey].feeSubmissionIds.push(sItem.feeSubmissionId);
                    }
                });
            });

            // Group by session
            var sessionWise = {};

            $.each(finalGrouped, function (key, obj) {
                if (!sessionWise[obj.session]) sessionWise[obj.session] = [];
                sessionWise[obj.session].push(obj);
            });
            //console.log("sessionWise:", sessionWise)
            // Now print session-wise with rowspan
            $.each(sessionWise, function (session, feeList) {

                var sessionRowSpan = feeList.length;
                var sessionPrinted = false;
                var sessionPrinted1 = false;
                //console.log("feeList:", feeList)
                $.each(feeList, function (index, obj) {

                    var row = $("<tr></tr>");
                    // Student first-row print
                    if (firstRowForStudent) {
                        row.append('<td rowspan="' + Object.keys(finalGrouped).length + '">' + (i + 1) + '</td>');
                        row.append('<td rowspan="' + Object.keys(finalGrouped).length + '"><span style="font-weight: 700 !important;">' + student.studentName + '</br>' + student.courseName + '</span></br>' + student.enrollStudentNo + '</br>' + student.emailId + '</br>Mo.: ' + student.mobileNo + '</td>');
                        row.append('<td rowspan="' + Object.keys(finalGrouped).length + '">' + student.batch + '</td>');
                        firstRowForStudent = false;
                    }
                    var receiptHtml = "";

                    obj.receiptNumbers.forEach(function (r, idx) {
                        var fsId = obj.feeSubmissionIds[idx];
                        //console.log("fsId:", fsId)
                        //console.log("r:", r)
                        receiptHtml += '<span class="singleReceipt" data-receipt="' + fsId + '" style="cursor:pointer; color:#337ab7;">' + r + '</span>';

                        if (idx < obj.receiptNumbers.length - 1) {
                            receiptHtml += ", ";  // add comma between receipts
                        }
                    });
                    // SESSION WITH ROWSPAN
                    if (!sessionPrinted) {
                        row.append('<td rowspan="' + sessionRowSpan + '">' + session + '</td>');

                        sessionPrinted = true;
                    }


                    // FeeType & Amount
                    row.append('<td>' + obj.feeTypeName + '</td>');
                    row.append('<td>' + (!obj.fee ? '-' : obj.fee) + '</td>');
                    //row.append('<td style="cursor: pointer;" id="receiptClick" data-receipts="' + obj.receiptNumbers.join(", ") + '">' + obj.receiptNumbers.join(", ") + '</td>');
                    // row.append('<td>' + receiptHtml + '</td>');
                    // receipt WITH ROWSPAN
                    if (!sessionPrinted1) {

                        row.append('<td rowspan="' + sessionRowSpan + '">' + receiptHtml + '</td>');
                        sessionPrinted1 = true;
                    }
                    row.append('<td>' + obj.PaidAmount + '</td>');
                    let due = Math.max(0, obj.fee - obj.PaidAmount);
                    row.append('<td>' + (due === 0 ? '-' : due) + '</td>');
                            //row.append('<td>' + Math.max(0, (obj.fee - obj.PaidAmount)) + '</td>');

                    $("#GetStudentOutStandingFeeReport tbody").append(row);

                });

            });

        });

    });
}
// Render pagination
function renderPagination(paginationData) {
    if (!paginationData) return;

    totalPages = paginationData.totalPages;
    const currentPage = paginationData.currentPage;
    const totalRecords = paginationData.totalRecords;
    const pageSize = paginationData.pageSize;

    // Update info text
    const startRecord = ((currentPage - 1) * pageSize) + 1;
    const endRecord = Math.min(currentPage * pageSize, totalRecords);
    $('#paginationInfo').text(`Showing ${startRecord}-${endRecord} of ${totalRecords} entries`);

    // Generate pagination controls
    const paginationControls = $('#paginationControls');
    paginationControls.empty();

    // Previous button
    paginationControls.append(`<li class="page-item ${currentPage === 1 ? 'disabled' : ''}"><a class="page-link" href="#" data-page="${currentPage - 1}">Previous</a></li>`);

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
            paginationControls.append(`<li class="page-item ${i === currentPage ? 'active' : ''}"><a class="page-link" href="#" data-page="${i}">${i}</a></li> `);
                } else if (i === currentPage - 3 || i === currentPage + 3) {
                    paginationControls.append(`<li class="page-item disabled"><span class="page-link">...</span></li>`);
                }
        }

    // Next button
    paginationControls.append(`<li class="page-item ${currentPage === totalPages ? 'disabled' : ''}"><a class="page-link" href="#" data-page="${currentPage + 1}">Next</a></li>`);
}
$('#btnExportExcel').on('click', function () {
    // Clone table to remove hidden/action columns
    const tableClone = $('#GetStudentOutStandingFeeReport').clone();
    // Remove Actions column
    tableClone.find('th:last-child, td:last-child').remove();

    // Convert table to workbook
    const wb = XLSX.utils.table_to_book(tableClone[0], { sheet: "Fee OutStanding Submissions" });
    XLSX.writeFile(wb, `Fee_OutStandingSubmission_Report_${new Date().toISOString().split('T')[0]}.xlsx`);
});
$('#btnExportPDF').on('click', function () {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('l', 'pt', 'a4'); // Landscape

    // Hide action column temporarily
    $('#GetStudentOutStandingFeeReport th:last-child, #GetStudentOutStandingFeeReport td:last-child').hide();

    doc.text("Fee OutStanding Submission Report", 40, 40);
    doc.autoTable({
        html: '#GetStudentOutStandingFeeReport',
        startY: 60,
        styles: {
            fontSize: 8,
            cellPadding: 4,
        },
        headStyles: { fillColor: [22, 160, 133] },
    });

    doc.save(`Fee_OutStandingSubmission_Report_${new Date().toISOString().split('T')[0]}.pdf`);

    // Restore the column
    $('#GetStudentOutStandingFeeReport th:last-child, #GetStudentOutStandingFeeReport td:last-child').show();
});
$('#btnPrint').on('click', function () {
    // Hide Actions before printing
    $('#GetStudentOutStandingFeeReport th:last-child, #GetStudentOutStandingFeeReport td:last-child').hide();

    const printWindow = window.open('', '', 'height=800,width=1200');
    printWindow.document.write('<html><head><title>Fee Submission OutStanding Report</title>');
    printWindow.document.write('<link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css">');
    printWindow.document.write('<style>table {font-size: 12px; width: 100%; border-collapse: collapse;} th, td {border: 1px solid #ddd; padding: 6px;}</style>');
    printWindow.document.write('</head><body>');
    printWindow.document.write('<h4 class="text-center mb-3">Fee Submission OutStanding Report</h4>');
    printWindow.document.write($('#GetStudentOutStandingFeeReport')[0].outerHTML);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();

    // Restore Actions after print
    $('#GetStudentOutStandingFeeReport th:last-child, #GetStudentOutStandingFeeReport td:last-child').show();
});
// Utility functions
function showLoading() {
    $('#loadingOverlay').show();
}
function hideLoading() {
    $('#loadingOverlay').hide();
}
function showAlert(message, type = 'info', duration = 5000) {
    // remove existing
    const existing = document.querySelector('.custom-alert');
    if (existing) existing.remove();

    // create
    const alert = document.createElement('div');
    alert.className = `custom-alert ${type}`;
    alert.textContent = message;
    document.body.appendChild(alert);

    // show with fade-in
    setTimeout(() => alert.classList.add('show'), 10);

    // auto-hide
    setTimeout(() => {
        alert.classList.remove('show');
        setTimeout(() => alert.remove(), 300); // wait for fade-out
    }, duration);
}
var getOutstandingFeeList = function () {
   
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId

    }
    $.ajax({
        url: baseURL + "StudentFeeSubmission/GetStudentOutStandingFeeReport",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            console.log("StudentOutStandingFee:", response.responseValue.outStandingfeeDetails);
            $("#GetStudentOutStandingFeeReport tbody").empty();
            if (response && response.responseValue && Array.isArray(response.responseValue.outStandingfeeDetails) && response.responseValue.outStandingfeeDetails.length) {
                $.each(response.responseValue.outStandingfeeDetails, function (i, student) {

                    var sessionDetails = JSON.parse(student.sessionDetails);

                    var firstRowForStudent = true;

                    // Grouping of Session + feeType
                    var finalGrouped = {};

                    $.each(sessionDetails, function (si, sItem) {
                        $.each(sItem.FeeDetails, function (fi, fItem) {

                            var sessionKey = sItem.session;
                            var feeKey = fItem.feeTypeName;

                            var uniqueKey = sessionKey + "_" + feeKey;

                            if (!finalGrouped[uniqueKey]) {
                                finalGrouped[uniqueKey] = {
                                    session: sessionKey,
                                    feeTypeName: feeKey,
                                    fee: Number(fItem.fee),
                                    PaidAmount: 0,
                                    receiptNumbers: [],
                                    feeSubmissionIds: []
                                };
                            }

                            finalGrouped[uniqueKey].PaidAmount += Number(fItem.PaidAmount);
                            if (!finalGrouped[uniqueKey].receiptNumbers.includes(sItem.receiptNumber)) {
                                finalGrouped[uniqueKey].receiptNumbers.push(sItem.receiptNumber);
                                finalGrouped[uniqueKey].feeSubmissionIds.push(sItem.feeSubmissionId);
                            }
                        });
                    });

                    // Group by session
                    var sessionWise = {};

                    $.each(finalGrouped, function (key, obj) {
                        if (!sessionWise[obj.session]) sessionWise[obj.session] = [];
                        sessionWise[obj.session].push(obj);
                    });
                    //console.log("sessionWise:", sessionWise)
                    // Now print session-wise with rowspan
                    $.each(sessionWise, function (session, feeList) {

                        var sessionRowSpan = feeList.length;
                        var sessionPrinted = false;
                        var sessionPrinted1 = false;
                        //console.log("feeList:", feeList)
                        $.each(feeList, function (index, obj) {

                            var row = $("<tr></tr>");
                            // Student first-row print
                            if (firstRowForStudent) {
                                row.append('<td rowspan="' + Object.keys(finalGrouped).length + '">' + (i + 1) + '</td>');
                                row.append('<td rowspan="' + Object.keys(finalGrouped).length + '"><span style="font-weight: 700 !important;">' + student.studentName + '</br>' + student.courseName + '</span></br>' + student.enrollStudentNo + '</br>' + student.emailId + '</br>Mo.: ' + student.mobileNo + '</td>');
                                row.append('<td rowspan="' + Object.keys(finalGrouped).length + '">' + student.batch + '</td>');
                                firstRowForStudent = false;
                            }
                            var receiptHtml = "";

                            obj.receiptNumbers.forEach(function (r, idx) {
                                var fsId = obj.feeSubmissionIds[idx];
                                //console.log("fsId:", fsId)
                                //console.log("r:", r)
                                receiptHtml += '<span class="singleReceipt" data-receipt="' + fsId + '" style="cursor:pointer; color:#337ab7;">' + r + '</span>';

                                if (idx < obj.receiptNumbers.length - 1) {
                                    receiptHtml += ", ";  // add comma between receipts
                                }
                            });
                            // SESSION WITH ROWSPAN
                            if (!sessionPrinted) {
                                row.append('<td rowspan="' + sessionRowSpan + '">' + session + '</td>');

                                sessionPrinted = true;
                            }


                            // FeeType & Amount
                            row.append('<td>' + obj.feeTypeName + '</td>');
                            row.append('<td>' + (!obj.fee ? '-' : obj.fee) + '</td>');
                            //row.append('<td style="cursor: pointer;" id="receiptClick" data-receipts="' + obj.receiptNumbers.join(", ") + '">' + obj.receiptNumbers.join(", ") + '</td>');
                            // row.append('<td>' + receiptHtml + '</td>');
                            // receipt WITH ROWSPAN
                            if (!sessionPrinted1) {

                                row.append('<td rowspan="' + sessionRowSpan + '">' + receiptHtml + '</td>');
                                sessionPrinted1 = true;
                            }
                            row.append('<td>' + obj.PaidAmount + '</td>');
                            let due = Math.max(0, obj.fee - obj.PaidAmount);
                            row.append('<td>' + (due === 0 ? '-' : due) + '</td>');
                            //row.append('<td>' + Math.max(0, (obj.fee - obj.PaidAmount)) + '</td>');

                            $("#GetStudentOutStandingFeeReport tbody").append(row);

                        });

                    });

                });
            } else {
                //var row1 = '<tr><td colspan="9" style="color:red;font-weight:bold;text-align:center;">Record Not Found!!..</td></tr>'
                var row1 = '<tr><td colspan="9" class="text-center text-muted py-4"><i class="fas fa-inbox fa-2x mb-2"></i><br>No submissions found</td> </tr>'
                $("#GetStudentOutStandingFeeReport tbody").append(row1);
            }
        },
        complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
$(document).on("click", ".singleReceipt", function () {

    var feeSubmissionId = $(this).data("receipt");
    //console.log("Clicked FSID:", feeSubmissionId);
    viewSubmissionDetails(feeSubmissionId);
    
});
function viewSubmissionDetails(submissionId) {
    $("#receiptPopup").fadeIn(200);

    var obj = {
        feeSubmissionId: submissionId
    }
   // console.log("submissionId", submissionId)
    $.ajax({
        url: baseURL + "StudentFeeSubmission/GetFeeDetailsForApproval",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        success: function (response) {
            if (response.status == 1) {
                const detailData = {
                    submission: response.responseValue.feeDetails[0],
                    feeDetails: JSON.parse(response.responseValue.feeDetails[0].feeDetails),
                    paymentDetails: JSON.parse(response.responseValue.feeDetails[0].paymentDetails),
                   /* tracking: JSON.parse(response.responseValue.feeDetails[0].tracking) || []*/
                };
                //console.log("detailData", detailData)
                renderSubmissionDetails(detailData);
                $('#detailModal').data('submission-id', submissionId);
                $('#detailModal').modal('show');
            }
            hideLoading();
        },
        error: function () {
            showAlert('Error loading submission details', 'danger');
            hideLoading();
        }
    });

}
function renderSubmissionDetails(data) {

    const submission = data.submission;
    const feeDetails = data.feeDetails || [];
    const paymentDetails = data.paymentDetails || [];
    const tracking = data.tracking || [];
    //console.log("tracking", tracking)
    const modalBody = $('#detailModalBody');
    modalBody.html(`
        <!-- Student Information -->
        <div class="row mb-4"><div class="col-md-6"><div class="card dashboard-card"><div class="card-header bg-primary text-white"><h6 class="mb-0"><i class="fas fa-user me-2"></i>Student Information</h6></div>
        <div class="card-body"><p><strong>Name:</strong> ${submission.studentName}</p><p><strong>Roll Number:</strong> ${submission.rollNumber}</p><p><strong>Email:</strong> ${submission.studentEmail}</p>
        <p><strong>Phone:</strong> ${submission.studentPhone || 'N/A'}</p><p style="display:none"><strong>Semester:</strong> ${submission.semesterName}</p><p><strong>Session:</strong> ${submission.session}</p></div></div>
            </div>
            <div class="col-md-6"><div class="card dashboard-card"><div class="card-header bg-success text-white"><h6 class="mb-0"><i class="fas fa-receipt me-2"></i>Submission Information</h6></div>
            <div class="card-body"><p><strong>Receipt Number:</strong> ${submission.receiptNumber}</p><p><strong>Submission Date:</strong> ${submission.submissionDate}</p><p style="display:none">
            <strong>Total Fee Amount:</strong> <span class="text-success fw-bold">₹${submission.totalFeeAmount}</span></p><p><strong>Total Payment:</strong> <span class="text-success fw-bold">${submission.totalAmount}</span></p>
            <p><strong>Status:</strong> <span class="badge ${submission.isApproved === 0 ? 'bg-warning' : submission.isApproved === 1 ? 'bg-success' : submission.isApproved === 2 ? 'bg-danger' : submission.isApproved === 3 ? 'bg-info' : ''}">${submission.isApproved === 0 ? 'Pending' : submission.isApproved === 1 ? 'Approved' : submission.isApproved === 2 ? 'Rejected' : submission.isApproved === 3 ? 'Contact Finance Department' : ''}</span></p> </div></div></div>
        </div>

        <!-- Student Remarks -->
        ${submission.remarkByStudent ? ` <div class="card dashboard-card mb-4"><div class="card-header bg-info text-white"><h6 class="mb-0"><i class="fas fa-comment me-2"></i>Student Remarks</h6></div>
                                        <div class="card-body"> <p class="mb-0">${submission.remarkByStudent}</p></div></div>` : ''}

        <!-- Fee Details -->
        <div class="detailModalBody"><div class="card dashboard-card mb-4"><div class="card-header bg-warning text-dark"><h6 class="mb-0"><i class="fas fa-list me-2"></i>Fee Breakdown</h6></div><div class="card-body">
                ${feeDetails.map(fee => `<div class="fee-detail-card card mb-2"><div class="card-body p-3"><div class="row align-items-center"><div class="col-md-3"><strong>${fee.feeType}</strong></div>
                                        <div class="col-md-3"> <span class="text-success fw-bold">${fee.currencySymbol}${fee.amount}</span></div><div class="col-md-3"><small class="text-muted">${fee.amountInWord}</small>
                                        </div></div></div></div>`).join('')}</div></div>

        <!-- Payment Details -->
        <div class="card dashboard-card mb-4"><div class="card-header bg-success text-white"><h6 class="mb-0"><i class="fas fa-credit-card me-2"></i>Payment Details</h6></div>
            <div class="card-body">${paymentDetails.map((payment, index) => ` <div class="payment-detail-card card mb-3"><div class="card-body"><h6 class="card-title">Payment Method ${index + 1} - ${payment.paymentMode}</h6>
                                    <div class="row"> <div class="col-md-6"><p><strong>Amount:</strong> <span class="text-success">${payment.amount}</span></p><p><strong>Reference:</strong> ${payment.referenceNumber}</p><p><strong>Payment Date:</strong> ${payment.paymentDate}</p>${payment.bankName ? `<p><strong>Bank:</strong> ${payment.bankName}</p>` : ''} ${payment.accountHolderName ? `<p><strong>Account Holder:</strong> ${payment.accountHolderName}</p>` : ''}${payment.accountNumber ? `<p><strong>Account Number:</strong> ${payment.accountNumber}</p>` : ''}</div>
                                    <div class="col-md-6">${payment.uploadDocument ? `<p><strong>Uploaded Document:</strong></p><div class="border rounded p-2"><i class="fas fa-file-alt me-2"></i>
                                    <a href="#" onclick="viewDocument('${payment.uploadDocument}')" class="text-primary"> ${payment.uploadDocument} </a><br>
                                    <small class="text-muted">Click to view/download</small></div>` : '<p class="text-muted">No document uploaded</p>'}</div></div></div></div>`).join('')}</div> </div> </div>`);
}
function getfilterOutStandingFeeList() {
    var BatchId = $("#ddlBatch1").val();
    var SessionId = $("#ddlSession").val();
    var CourseId = $("#ddlCourse").val();
    var fromDate = $("#dateFromFilter").val();
    var toDate = $("#dateToFilter").val();
    var search = $("#searchFilter").val();
    var BatchString = BatchId ? BatchId.join(",") : "";
    var SessionIdString = SessionId ? SessionId.join(",") : "";
    var CourseIdString = CourseId ? CourseId.join(",") : "";
    if (fromDate === '' || toDate === '') {
        if (search === '') {
            if (BatchString == '' || SessionIdString == '' || CourseIdString == '') {
                alert("Batch, Session, and Course Must be Selected Together!!!");
                return;
            }
        }
        
    }
    
    var obj = {
        userId: JSON.parse(localStorage.getItem('userDetails')).userId,
        batch: BatchString,
        session: SessionIdString,
        courseId: CourseIdString,
        fromdate: fromDate,
        todate: toDate,
        searchText: search
    } 
    console.log("Filtyer:", obj)
    $.ajax({
        url: baseURL + "StudentFeeSubmission/GetStudentOutStandingFeeReport",
        method: "POST",
        data: obj,
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        success: function (response) {
            //console.log("StudentOutStandingFee:", response.responseValue.outStandingfeeDetails);
            $("#GetStudentOutStandingFeeReport tbody").empty();
            if (response && response.responseValue && Array.isArray(response.responseValue.outStandingfeeDetails) && response.responseValue.outStandingfeeDetails.length) {
                $.each(response.responseValue.outStandingfeeDetails, function (i, student) {

                    var sessionDetails = JSON.parse(student.sessionDetails);

                    var firstRowForStudent = true;

                    // Grouping of Session + feeType
                    var finalGrouped = {};

                    $.each(sessionDetails, function (si, sItem) {
                        $.each(sItem.FeeDetails, function (fi, fItem) {

                            var sessionKey = sItem.session;
                            var feeKey = fItem.feeTypeName;

                            var uniqueKey = sessionKey + "_" + feeKey;

                            if (!finalGrouped[uniqueKey]) {
                                finalGrouped[uniqueKey] = {
                                    session: sessionKey,
                                    feeTypeName: feeKey,
                                    fee: Number(fItem.fee),
                                    PaidAmount: 0,
                                    receiptNumbers: [],
                                    feeSubmissionIds: []
                                };
                            }

                            finalGrouped[uniqueKey].PaidAmount += Number(fItem.PaidAmount);
                            if (!finalGrouped[uniqueKey].receiptNumbers.includes(sItem.receiptNumber)) {
                                finalGrouped[uniqueKey].receiptNumbers.push(sItem.receiptNumber);
                                finalGrouped[uniqueKey].feeSubmissionIds.push(sItem.feeSubmissionId);
                            }
                        });
                    });

                    // Group by session
                    var sessionWise = {};

                    $.each(finalGrouped, function (key, obj) {
                        if (!sessionWise[obj.session]) sessionWise[obj.session] = [];
                        sessionWise[obj.session].push(obj);
                    });
                    //console.log("sessionWise:", sessionWise)
                    // Now print session-wise with rowspan
                    $.each(sessionWise, function (session, feeList) {

                        var sessionRowSpan = feeList.length;
                        var sessionPrinted = false;
                        var sessionPrinted1 = false;
                        //console.log("feeList:", feeList)
                        $.each(feeList, function (index, obj) {

                            var row = $("<tr></tr>");
                            // Student first-row print
                            if (firstRowForStudent) {
                                row.append('<td rowspan="' + Object.keys(finalGrouped).length + '">' + (i + 1) + '</td>');
                                row.append('<td  rowspan="' + Object.keys(finalGrouped).length + '"><span style="font-weight: 700 !important;">' + student.studentName + '</br>' + student.courseName + '</span></br>' + student.enrollStudentNo + '</br>' + student.emailId + '</br>Mo.: ' + student.mobileNo + '</td>');
                                row.append('<td rowspan="' + Object.keys(finalGrouped).length + '">' + student.batch + '</td>');
                                firstRowForStudent = false;
                            }
                            var receiptHtml = "";

                            obj.receiptNumbers.forEach(function (r, idx) {
                                var fsId = obj.feeSubmissionIds[idx];
                                //console.log("fsId:", fsId)
                                //console.log("r:", r)
                                receiptHtml += '<span class="singleReceipt" data-receipt="' + fsId + '" style="cursor:pointer; color:#337ab7;">' + r + '</span>';

                                if (idx < obj.receiptNumbers.length - 1) {
                                    receiptHtml += ", ";  // add comma between receipts
                                }
                            });
                            // SESSION WITH ROWSPAN
                            if (!sessionPrinted) {
                                row.append('<td rowspan="' + sessionRowSpan + '">' + session + '</td>');

                                sessionPrinted = true;
                            }


                            // FeeType & Amount
                            row.append('<td>' + obj.feeTypeName + '</td>');
                            row.append('<td>' + (!obj.fee ? '-' : obj.fee) + '</td>');
                            //row.append('<td style="cursor: pointer;" id="receiptClick" data-receipts="' + obj.receiptNumbers.join(", ") + '">' + obj.receiptNumbers.join(", ") + '</td>');
                            // row.append('<td>' + receiptHtml + '</td>');
                            // receipt WITH ROWSPAN
                            if (!sessionPrinted1) {

                                row.append('<td rowspan="' + sessionRowSpan + '">' + receiptHtml + '</td>');
                                sessionPrinted1 = true;
                            }
                            row.append('<td>' + obj.PaidAmount + '</td>');
                            let due = Math.max(0, obj.fee - obj.PaidAmount);
                            row.append('<td>' + (due === 0 ? '-' : due) + '</td>');
                            //row.append('<td>' + Math.max(0, (obj.fee - obj.PaidAmount)) + '</td>');

                            $("#GetStudentOutStandingFeeReport tbody").append(row);

                        });

                    });

                });
            } else {
                //var row1 = '<tr><td colspan="9" style="color:red;font-weight:bold;text-align:center;">Record Not Found!!..</td></tr>'
                var row1 = '<tr><td colspan="9" class="text-center text-muted py-4"><i class="fas fa-inbox fa-2x mb-2"></i><br>No submissions found</td> </tr>'
                $("#GetStudentOutStandingFeeReport tbody").append(row1);
            }
           

        },
        complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}


