
$(document).ready(function () {
    if (typeof $().modal == 'function' && $.fn.modal.Constructor && $.fn.modal.Constructor.VERSION) {
        console.log('Bootstrap version detected: ', $.fn.modal.Constructor.VERSION);

        // Set global flag for version
        window.bootstrapVersion = $.fn.modal.Constructor.VERSION;
    }
    // Initialize dashboard
    loadDashboardStats();
    loadSubmissions();
    getBatchList();
    getSessionList();
    getCourseList();

    // Filter event handlers
    //$('#statusFilter').change(function () {
    //    loadSubmissions();
    //});

    // Filter event handlers
    $('#applyFilters').click(function () {
        loadSubmissions();
    });
    $('#refreshData').click(function () {
        getBatchList();
        getSessionList();
        getCourseList();
        loadSubmissions();
      //  loadDashboardStats();
    });

    // Search on enter
    $('#searchFilter').keypress(function (e) {
        if (e.which == 13) {
            loadSubmissions();
        }
    });

    // Select all checkbox
    $('#selectAll').change(function () {
        $('.submission-checkbox').prop('checked', this.checked);
        updateBulkActionButtons();
    });


    // Pagination click
    $(document).on('click', '.page-link', function (e) {
        e.preventDefault();
        const page = $(this).data('page');
        if (page) {
            loadSubmissions(page);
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
            /*$('#ddlBatch').append($('<option value="">Batch*</option>'));*/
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
                    console.log("Not NULL")
                    $('#ddlCourse').append($('<option value="' + this.id + '">' + this.name + '</option>'));
                });
            }
            else {
                console.log("NULL")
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
       
            $.each(data.responseValue.sessionMaster, function () {
                $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
            });
            
            initMultiselects()
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
function initMultiselects() {
    $('#ddlCourse,#ddlBatch1, #ddlSession,#statusFilter').multiselect({
        includeSelectAllOption: true,
        enableFiltering: true,
        filterPlaceholder: 'Search...',
        buttonWidth: '100%',
        maxHeight: 300,
        nonSelectedText: 'Select option(s)',
        numberDisplayed: 2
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

    // Actual API call would be:
    /*
    $.ajax({
url: '/api/fee-submissions/dashboard-stats',
method: 'GET',
data: getFilters(),
success: function(response) {
            if (response.length > 0) {
                const stats = response[0];
$('#totalSubmissions').text(stats.totalSubmissions || 0);
$('#pendingCount').text(stats.pendingApproval || 0);
$('#approvedCount').text(stats.approved || 0);
$('#rejectedCount').text(stats.rejected || 0);
            }
hideLoading();
        },
error: function() {
showAlert('Error loading dashboard statistics', 'danger');
hideLoading();
        }
    });
*/
}

// Load submissions data
function loadSubmissions(page = 1) {
    showLoading();
    let status = $('#statusFilter').val();
    currentPage = page;    
    setTimeout(function () {
        getSampleSubmissions(page, status)
            .then(sampleData => {
                console.log("sampleData:", sampleData);
                renderSubmissionsTable(sampleData.submissions);
                renderPagination(sampleData.pagination);
                hideLoading();
            })
            .catch(err => {
                const tbody = $('#submissionsTableBody');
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
        fromdate: formatDate($('#dateFromFilter').val()) ,
        todate: formatDate($('#dateToFilter').val()),
        searchText: $('#searchFilter').val().trim() || null
    };
}



function getSampleSubmissions(page, statusFilter) {
    const filters = getFilters();
    filters.page = page;
    const obj = {
        batch: filters.batch||null,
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
            url: baseURL + "StudentFeeSubmission/GetFeeDetailsApprovalReport",
            method: "POST",
            headers: {
                accessToken: String(accessToken)
            },
            contentType: "application/json",   // tell server it's JSON
            data: JSON.stringify(obj),
            success: function (data) {
                if (data.status == 1) {
                    const submissions = data.responseValue.feeDetails;
                    resolve({
                        submissions: submissions.slice((page - 1) * 50, page * 50),
                        pagination: {
                            totalRecords: submissions.length,
                            totalPages: Math.ceil(submissions.length / 50),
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
    const tbody = $('#submissionsTableBody');
    tbody.empty();

    if (!submissions || submissions.length === 0) {
        tbody.append(`
                                        <tr>
                                            <td colspan="9" class="text-center text-muted py-4">
                                                <i class="fas fa-inbox fa-2x mb-2"></i><br>
                                                No submissions found
                                            </td>
                                        </tr>
                                    `);
        return;
    }

    submissions.forEach(function (submission) {
        const statusClass = submission.isApproved === 0 ? 'status-pending' :
            submission.isApproved === 1 ? 'status-approved' : submission.isApproved === 3 ? 'status-info' : 'status-rejected';

        const actionsHtml = submission.isApproved === 0 ? `
    <button class="action-btn btn-approve" data-id="${submission.feeSubmissionId}" title="Approve">
        <i class="fas fa-check"></i>
    </button>
    <button class="action-btn btn-reject" data-id="${submission.feeSubmissionId}" title="Reject">
        <i class="fas fa-times"></i>
    </button>
     <button class="action-btn btn-contact" data-id="${submission.feeSubmissionId}" title="Contact Finance">
        <i class="fas fa-phone"></i>
    </button>
    ` : '';

        tbody.append(`
    <tr>
        <td style="display:none">
            ${submission.isApproved === 0 ? `<input type="checkbox" class="submission-checkbox" value="${submission.feeSubmissionId}">` : ''}
        </td>
        <td>
            <strong>${submission.receiptNumber}</strong>
        </td>
        <td>
            <div class="fw-bold">${submission.studentName}</div>
            <small class="text-muted">${submission.rollNumber}</small><br>
                <small class="text-muted">${submission.studentEmail}</small>
                                            </td>
            <td>
                <div>${submission.session}</div>
                
            </td>
<td>
    <strong class="text-success">${submission.feeTypes}</strong>
</td>
            <td>
                <strong class="text-success">${submission.totalAmount}</strong>
            </td>
            <td>
                ${submission.submissionDate}
                <br><small class="text-muted" style="display:none">${submission.submissionDate}</small>
                                            </td>
                <td>
                    <span class="status-badge ${statusClass}">${submission.approvalStatus}</span>
                </td>
                <td>
                    <span class="${submission.daysSinceSubmission > 3 && submission.isApproved === 0 ? 'text-danger fw-bold' : ''}"">
                    ${submission.daysSinceSubmission} days
                                                </span>
            </td>
            <td>
                <button class="action-btn btn-view" data-id="${submission.feeSubmissionId}" title="View Details">
                    <i class="fas fa-eye"></i>
                </button>
         
            </td>
                                        </tr>
        `);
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
    paginationControls.append(`
        <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
            <a class="page-link" href="#" data-page="${currentPage - 1}">Previous</a>
        </li>
        `);

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
            paginationControls.append(`
                                            <li class="page-item ${i === currentPage ? 'active' : ''}">
                                                <a class="page-link" href="#" data-page="${i}">${i}</a>
                                            </li>
                                        `);
        } else if (i === currentPage - 3 || i === currentPage + 3) {
            paginationControls.append(`<li class="page-item disabled"><span class="page-link">...</span></li>`);
        }
    }

    // Next button
    paginationControls.append(`
        <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
            <a class="page-link" href="#" data-page="${currentPage + 1}">Next</a>
        </li>
        `);
}

// Update bulk action buttons
function updateBulkActionButtons() {
    const checkedCount = $('.submission-checkbox:checked').length;
    $('#bulkApprove, #bulkReject').prop('disabled', checkedCount === 0);
}

// Get selected submission IDs
function getSelectedSubmissionIds() {
    return $('.submission-checkbox:checked').map(function () {
        return this.value;
    }).get();
}

// View submission details
function viewSubmissionDetails(submissionId) {
    showLoading();

    var obj = {
        feeSubmissionId: submissionId
    }

    $.ajax({
        url: baseURL + "StudentFeeSubmission/GetFeeDetailsApprovalReport",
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
                    tracking: JSON.parse(response.responseValue.feeDetails[0].tracking) || []
                };
                console.log("detailData", detailData)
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

$('#btnExportExcel').on('click', function () {
    // Clone table to remove hidden/action columns
    const tableClone = $('#submissionsTable').clone();

    // Remove Actions column
    tableClone.find('th:last-child, td:last-child').remove();

    // Convert table to workbook
    const wb = XLSX.utils.table_to_book(tableClone[0], { sheet: "Fee Submissions" });
    XLSX.writeFile(wb, `Fee_Submission_Report_${new Date().toISOString().split('T')[0]}.xlsx`);
});
$('#btnExportPDF').on('click', function () {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('l', 'pt', 'a4'); // Landscape

    // Hide action column temporarily
    $('#submissionsTable th:last-child, #submissionsTable td:last-child').hide();

    doc.text("Fee Submission Report", 40, 40);
    doc.autoTable({
        html: '#submissionsTable',
        startY: 60,
        styles: {
            fontSize: 8,
            cellPadding: 4,
        },
        headStyles: { fillColor: [22, 160, 133] },
    });

    doc.save(`Fee_Submission_Report_${new Date().toISOString().split('T')[0]}.pdf`);

    // Restore the column
    $('#submissionsTable th:last-child, #submissionsTable td:last-child').show();
});

$('#btnPrint').on('click', function () {
    // Hide Actions before printing
    $('#submissionsTable th:last-child, #submissionsTable td:last-child').hide();

    const printWindow = window.open('', '', 'height=800,width=1200');
    printWindow.document.write('<html><head><title>Fee Submission Report</title>');
    printWindow.document.write('<link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css">');
    printWindow.document.write('<style>table {font-size: 12px; width: 100%; border-collapse: collapse;} th, td {border: 1px solid #ddd; padding: 6px;}</style>');
    printWindow.document.write('</head><body>');
    printWindow.document.write('<h4 class="text-center mb-3">Fee Submission Report</h4>');
    printWindow.document.write($('#submissionsTable')[0].outerHTML);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();

    // Restore Actions after print
    $('#submissionsTable th:last-child, #submissionsTable td:last-child').show();
});


// Render submission details in modal
function renderSubmissionDetails(data) {

    const submission = data.submission;
    const feeDetails = data.feeDetails || [];
    const paymentDetails = data.paymentDetails || [];
    const tracking = data.tracking || [];
    console.log("tracking", tracking)
    const modalBody = $('#detailModalBody');
    modalBody.html(`
        <!-- Student Information -->
        <div class="row mb-4">
            <div class="col-md-6">
                <div class="card dashboard-card">
                    <div class="card-header bg-primary text-white">
                        <h6 class="mb-0"><i class="fas fa-user me-2"></i>Student Information</h6>
                    </div>
                    <div class="card-body">
                        <p><strong>Name:</strong> ${submission.studentName}</p>
                        <p><strong>Roll Number:</strong> ${submission.rollNumber}</p>
                        <p><strong>Email:</strong> ${submission.studentEmail}</p>
                        <p><strong>Phone:</strong> ${submission.studentPhone || 'N/A'}</p>
                        <p style="display:none"><strong>Semester:</strong> ${submission.semesterName}</p>
                        <p><strong>Session:</strong> ${submission.session}</p>
                    </div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="card dashboard-card">
                    <div class="card-header bg-success text-white">
                        <h6 class="mb-0"><i class="fas fa-receipt me-2"></i>Submission Information</h6>
                    </div>
                    <div class="card-body">
                        <p><strong>Receipt Number:</strong> ${submission.receiptNumber}</p>
                        <p><strong>Submission Date:</strong> ${submission.submissionDate}</p>
                        <p style="display:none"><strong>Total Fee Amount:</strong> <span class="text-success fw-bold">₹${submission.totalFeeAmount}</span></p>
                        <p><strong>Total Payment:</strong> <span class="text-success fw-bold">${submission.totalAmount}</span></p>
                        <p><strong>Status:</strong> <span class="badge ${submission.isApproved === 0 ? 'bg-warning' : submission.isApproved === 1 ? 'bg-success' : submission.isApproved === 2 ? 'bg-danger' : submission.isApproved === 3 ? 'bg-info'
            : ''}">${submission.isApproved === 0 ? 'Pending' : submission.isApproved === 1 ? 'Approved' : submission.isApproved === 2
                ? 'Rejected' : submission.isApproved === 3 ? 'Contact Finance Department' : ''}</span></p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Student Remarks -->
        ${submission.remarkByStudent ? `
                                    <div class="card dashboard-card mb-4">
                                        <div class="card-header bg-info text-white">
                                            <h6 class="mb-0"><i class="fas fa-comment me-2"></i>Student Remarks</h6>
                                        </div>
                                        <div class="card-body">
                                            <p class="mb-0">${submission.remarkByStudent}</p>
                                        </div>
                                    </div>
                                    ` : ''}

        <!-- Fee Details -->
        <div class="card dashboard-card mb-4">
            <div class="card-header bg-warning text-dark">
                <h6 class="mb-0"><i class="fas fa-list me-2"></i>Fee Breakdown</h6>
            </div>
            <div class="card-body">
                ${feeDetails.map(fee => `
                                                <div class="fee-detail-card card mb-2">
                                                    <div class="card-body p-3">
                                                        <div class="row align-items-center">
                                                            <div class="col-md-3">
                                                                <strong>${fee.feeType}</strong>
                                                            </div>
                                                            <div class="col-md-3">
                                                                <span class="text-success fw-bold">${fee.currencySymbol}${fee.amount}</span>
                                                            </div>
                                                            <div class="col-md-3">
                                                                <small class="text-muted">${fee.amountInWord}</small>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            `).join('')}
            </div>
        </div>

        <!-- Payment Details -->
        <div class="card dashboard-card mb-4">
            <div class="card-header bg-success text-white">
                <h6 class="mb-0"><i class="fas fa-credit-card me-2"></i>Payment Details</h6>
            </div>
            <div class="card-body">
                ${paymentDetails.map((payment, index) => `
                                                <div class="payment-detail-card card mb-3">
                                                    <div class="card-body">
                                                        <h6 class="card-title">Payment Method ${index + 1} - ${payment.paymentMode}</h6>
                                                        <div class="row">
                                                            <div class="col-md-6">
                                                                <p><strong>Amount:</strong> <span class="text-success">${payment.amount}</span></p>
                                                                <p><strong>Reference:</strong> ${payment.referenceNumber}</p>
                                                                <p><strong>Payment Date:</strong> ${payment.paymentDate}</p>
                                                                ${payment.bankName ? `<p><strong>Bank:</strong> ${payment.bankName}</p>` : ''}
                                                                ${payment.accountHolderName ? `<p><strong>Account Holder:</strong> ${payment.accountHolderName}</p>` : ''}
                                                                ${payment.accountNumber ? `<p><strong>Account Number:</strong> ${payment.accountNumber}</p>` : ''}
                                                            </div>
                                                            <div class="col-md-6">
                                                                ${payment.uploadDocument ? `
                                                                    <p><strong>Uploaded Document:</strong></p>
                                                                    <div class="border rounded p-2">
                                                                        <i class="fas fa-file-alt me-2"></i>
                                                                        <a href="#" onclick="viewDocument('${payment.uploadDocument}')" class="text-primary">
                                                                            ${payment.uploadDocument}
                                                                        </a>
                                                                        <br>
                                                                        <small class="text-muted">Click to view/download</small>
                                                                    </div>
                                                                ` : '<p class="text-muted">No document uploaded</p>'}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            `).join('')}
            </div>
        </div>

        <!-- Tracking History -->
        ${tracking.length > 0 ? `
                                    <div class="card dashboard-card">
                                        <div class="card-header bg-secondary text-white">
                                            <h6 class="mb-0"><i class="fas fa-history me-2"></i>Tracking History</h6>
                                        </div>
                                        <div class="card-body">
                                            ${tracking.map(track => `
                                                <div class="d-flex align-items-start mb-3">
                                                    <div class="badge bg-primary rounded-circle p-2 me-3">
                                                        <i class="fas fa-clock"></i>
                                                    </div>
                                                    <div class="flex-grow-1">
                                                        <h6 class="mb-1">${track.statusDescription}</h6>
                                                        <p class="mb-1 text-muted">${track.remarks || ''}</p>
                                                        <small class="text-muted">
                                                            ${track.actionDate} - by ${track.actionByName}
                                                        </small>
                                                    </div>
                                                </div>
                                            `).join('')}
                                        </div>
                                    </div>
                                    ` : ''}
        `);

    // Update modal footer buttons based on approval status
    const approveBtn = $('#approveFromDetail');
    const rejectBtn = $('#rejectFromDetail');

    if (submission.isApproved !== 0) {
        approveBtn.hide();
        rejectBtn.hide();
    } else {
        //approveBtn.show();
        //rejectBtn.show();
    }
}

// Show action modal (approve/reject)
function showActionModal(action, submissionIds, isBulk) {
    currentAction = action;
    currentSubmissionIds = submissionIds;
    isBulkAction = isBulk;

    const modal = $('#actionModal');
    const title = $('#actionModalTitle');
    const confirmBtn = $('#confirmActionBtn');
    const confirmText = $('#actionConfirmText');

    if (action === 'approve') {
        title.text('Confirm Approval');
        confirmBtn.removeClass('btn-danger btn-info').addClass('btn-success').text('Approve');
        confirmText.text(isBulk ?
            `Are you sure you want to approve ${submissionIds.length} submissions?` :
            'Are you sure you want to approve this submission?'
        );

    }
    else if (action === 'contact') {
        title.text('Contact finance department');
        confirmBtn.removeClass('btn-danger btn-success').addClass('btn-info').text('Contact Finance');
        confirmText.text(isBulk ?
            `Are you sure you want to approve ${submissionIds.length} submissions?` :
            'Are you sure you want to approve this submission?'
        );
    }
    else {
        title.text('Confirm Rejection');
        confirmBtn.removeClass('btn-success btn-info').addClass('btn-danger').text('Reject');
        confirmText.text(isBulk ?
            `Are you sure you want to reject ${submissionIds.length} submissions? Please provide a reason.` :
            'Are you sure you want to reject this submission? Please provide a reason.'
        );
    }

    $('#actionRemarks').val('');
    modal.modal('show');
}

// Process approval/rejection action
function processAction() {
    const remarks = $('#actionRemarks').val().trim();

    if (currentAction === 'reject' && !remarks) {
        showAlert('Remarks are required for rejection', 'warning');
        return;
    }
    if (currentAction === 'contact' && !remarks) {
        showAlert('Remarks are required for contact finance department', 'warning');
        return;
    }
    showLoading();

    let actionCode;
    if (currentAction === 'approve') actionCode = 1;
    else if (currentAction === 'reject') actionCode = 2;
    else if (currentAction === 'contact') actionCode = 3;

    const actionData = {
        feeSubmissionId: currentSubmissionIds.toString(),
        isApproved: actionCode,
        approvalRemarks: remarks,
        isBulk: isBulkAction,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };

    $.ajax({
        url: baseURL + "StudentFeeSubmission/ProcessApproval",
        method: 'POST',
        data: JSON.stringify(actionData),
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        contentType: "application/json; charset=utf-8",
        success: function (response) {
            $('#actionModal').modal('hide');
            if (response.status === 'SUCCESS') {
                showAlert(response.message, 'success');
                loadSubmissions(currentPage);
                loadDashboardStats();
            } else {
                showAlert(response.message || 'Action failed', 'danger');
            }
            hideLoading();
        },
        error: function () {
            $('#actionModal').modal('hide');
            showAlert('Error processing action', 'danger');
            hideLoading();
        }
    });

}

// View document
function viewDocument(documentPath) {
    // Implement document viewing logic
    window.open('/uploads/' + documentPath, '_blank');
}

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

// Set tracking number and track function for demo button
function setTrackingNumberAndTrack(trackingNum) {
    $('#searchFilter').val(trackingNum);
    loadSubmissions();
}


