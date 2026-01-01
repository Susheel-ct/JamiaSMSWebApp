$(document).ready(function () {
    if (typeof $().modal == 'function' && $.fn.modal.Constructor && $.fn.modal.Constructor.VERSION) {
        console.log('Bootstrap version detected: ', $.fn.modal.Constructor.VERSION);

        // Set global flag for version
        window.bootstrapVersion = $.fn.modal.Constructor.VERSION;
    }
    
    feeList();

    // ADDED: Populate first dropdown after a short delay
    setTimeout(() => {
        const firstFeeSelect = document.querySelector('[name="feeType_0"]');
        if (firstFeeSelect && availableFeeTypes.length > 0) {
            populateFeeTypeDropdown(firstFeeSelect);
        }
    }, 1000);
    getCurrency(); // This will fetch student details and populate currencies
    getSessionList();
    loadStudentFeeDetails();
});
var availableFeeTypes = [];
let availableCurrencies = [];
// Helper function to populate currency dropdowns
function populateCurrencyDropdown(selectElement, currencies) {
    selectElement.innerHTML = '';
    currencies.forEach(function (currency) {
        const option = document.createElement('option');
        option.value = currency.id;
        option.textContent = currency.name;
        selectElement.appendChild(option);
    });
}

var docUrl = 'https://studentportal.himsr.co.in:785';
// Helper function to populate all currency dropdowns
function populateAllCurrencyDropdowns(currencies) {
    const currencySelects = document.querySelectorAll('[name^="currency_"]');
    currencySelects.forEach(function (select) {
        populateCurrencyDropdown(select, currencies);
        // select.value = 'RS'; // Set default
    });
}
var getCurrency = function () {

    $.ajax({
        url: baseURL + "CurrencyMaster/GetAllCurrency",
        method: "POST",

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
            console.log(response);
            if (response.status == 1) {
                if (response.responseValue.currencyMaster) {
                    availableCurrencies = response.responseValue.currencyMaster;
                } else {
                    console.error("❌ No currency found ");
                }

                // Populate currency dropdowns
                populateAllCurrencyDropdowns(availableCurrencies);
            }
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}

// REPLACE your current feeList function with this enhanced version
var feeList = function () {
    $.ajax({
        url: baseURL + "FeeTypeMaster/GetAllFeeType",
        method: "POST",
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
                // CHANGED: Store fee types in global variable
                availableFeeTypes = response.responseValue.feeTypeMaster;

                // ADDED: Populate all existing dropdowns
                populateAllFeeTypeDropdowns();

                console.log('Fee types loaded:', availableFeeTypes.length);
            } else {
                console.error('Failed to load fee types');
                showAlert('Failed to load fee types', 'error');
            }
        },
        complete: function () {
            // Optional: Hide loading indicator
        },
        error: function (error) {
            console.error('Error loading fee types:', error);
            showAlert('Error loading fee types', 'error');
        },
        failure: function (data) {
            console.log(data);
        }
    });
}
// ADD: Function to populate a single fee type dropdown
function populateFeeTypeDropdown(selectElement, feeTypes = availableFeeTypes) {
    // Clear existing options except the first one
    $(selectElement).find('option:not(:first)').remove();

    // Add fee types from API
    $.each(feeTypes, function (index, feeType) {
        const option = new Option(feeType.feeType, feeType.id);
        $(option).attr('data-fee-type-name', feeType.feeType);
        $(selectElement).append(option);
    });
}

// ADD: Function to populate all existing fee type dropdowns
function populateAllFeeTypeDropdowns() {
    $('select[name^="feeType_"]').each(function () {
        populateFeeTypeDropdown(this);
    });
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



var getSessionList = function () {
    $.ajax({
        url: baseURL + "SessionMaster/GetAllSession",
        method: "POST",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        }, complete: function () {
        },
        success: function (data) {
            var batchId = JSON.parse(localStorage.getItem('userDetails')).batchId;
            console.log("batchId", batchId)
            $('#ddlSession option').remove();
            $('#ddlSession').append($('<option value="">--Select--</option>'));
            $.each(data.responseValue.sessionMaster, function () {
                if (this.id >= batchId) {//|| this.id == 5
                    $('#ddlSession').append($('<option value="' + this.id + '">' + this.session + '</option>'));
                }
            });
        }, error: function (error) {
            console.log(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
};

function buildFeeAndPaymentJson() {
    // ---------------------------
    // Collect Fee Details
    // ---------------------------
    const feeDetails = [];
    document.querySelectorAll("#feeEntriesContainer .fee-entry").forEach((block, index) => {
        let fee = {
            feeType: block.querySelector(`[name="feeType_${index}"]`).value,
            currencyType: block.querySelector(`[name="currency_${index}"]`).value,
            amount: block.querySelector(`[name="amount_${index}"]`).value,
            amountInWords: block.querySelector(`[name="amountInWords_${index}"]`).value
        };
        feeDetails.push(fee);
    });

    // ---------------------------
    // Collect Payment Methods
    // ---------------------------
    const paymentMethods = [];
    document.querySelectorAll("#paymentContainer .payment-block").forEach((block, index) => {
        const mode = block.querySelector(".paymentMode").value;
        let payment = { paymentMode: mode };

        // Common fields

        payment.Amount = block.querySelector(".payment-mode-fields:not([style*='display: none'])  input[name='amount[]']").value;

        payment.paymentDate = block.querySelector(".payment-mode-fields:not([style*='display: none'])  input[name='transferDate[]']").value;
        payment.uploadDocument = `file_${index}`;

        // Mode-specific fields
        if (mode === "Online") {
            payment.bankName = block.querySelector("input[name='bankName[]']").value;
            payment.accountHolderName = block.querySelector("input[name='accountHolderName[]']").value;
            payment.accountNumber = block.querySelector("input[name='accountNumber[]']").value;
            payment.referenceNumber = block.querySelector("input[name='utrNumber[]']").value;
        }
        if (mode === "Cash") {
            payment.bankName = '';
            payment.accountHolderName = '';
            payment.accountNumber = '';
            payment.referenceNumber = block.querySelector(".payment-mode-fields:not([style*='display: none'])  input[name='utrNumber[]']").value;
        }
        if (mode === "Cheque") {
            payment.bankName = block.querySelector(".payment-mode-fields:not([style*='display: none'])  input[name='bankName[]']").value;
            payment.accountHolderName = block.querySelector(".payment-mode-fields:not([style*='display: none'])  input[name='accountHolderName[]']").value;
            payment.accountNumber = '';
            payment.referenceNumber = block.querySelector(".payment-mode-fields:not([style*='display: none'])  input[name='chequeNumber[]']").value;
        }
        if (mode === "DD") {
            payment.bankName = block.querySelector(".payment-mode-fields:not([style*='display: none'])  input[name='bankName[]']").value;
            payment.accountHolderName = '';
            payment.accountNumber = '';
            payment.referenceNumber = block.querySelector(".payment-mode-fields:not([style*='display: none'])  input[name='ddNumber[]']").value;
        }

        paymentMethods.push(payment);






    });


    // ---------------------------
    // Final JSON
    // ---------------------------
    return {
        studentId: JSON.parse(localStorage.getItem('userDetails')).userId, // hidden input or session
        semesterId: 1,// document.getElementById("course").value,
        sessionId: document.getElementById("ddlSession").value,
        feeDetails: feeDetails,
        paymentBreakups: paymentMethods,
        remarkByStudent: document.getElementById("notes").value,
        userId: JSON.parse(localStorage.getItem('userDetails')).userId
    };
}

// Submit with files
async function submitFeeAndPayment() {
    const submitBtn = document.getElementById("btnConfirmSubmit");
    submitBtn.disabled = true;
    submitBtn.innerText = "Processing...";
    let jsonData = buildFeeAndPaymentJson();
    let formData = new FormData();
    formData.append("feePaymentData", JSON.stringify(jsonData));

    // Attach files for each payment
    document.querySelectorAll("#paymentContainer .payment-block").forEach((block, i) => {
        block.querySelectorAll("input[type='file'][name='receipt[]']").forEach((fileInput, index) => {

            if (fileInput.files.length > 0) {
                formData.append(`file_${i}`, fileInput.files[0]);
            }
        });
    })
    let extraDoc = document.getElementById("additional"); // your extra <input type="file" id="studentDocument">
    if (extraDoc && extraDoc.files.length > 0) {
        formData.append("studentDocument", extraDoc.files[0]);
    }
    $.ajax({
        url: baseURL + "StudentFeeSubmission/InsertStudentFeeSubmission",
        type: "POST",
        data: formData,
        processData: false,   // ⬅️ stop jQuery from processing FormData
        contentType: false,   // ⬅️ let browser set multipart/form-data
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function () {
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
            console.log(response);
            alert("Fee submission successful!\nYou cannot make any changes now.");
            // ✅ Reset the form to its initial state
            document.getElementById("feeForm").reset();

        

            // ✅ Hide preview and show main form again
            document.getElementById("previewSection").style.display = "none";
            document.getElementById("feeForm").style.display = "block";
            loadStudentFeeDetails();
        },
        error: function (xhr) {
            console.error("❌ Error:", xhr.responseText);
            alert("Something went wrong. Please try again.");
        },
        complete: function () {
            submitBtn.disabled = false;
            submitBtn.innerText = "Submit Fee Details";
        }
    });


}

// 🔹 Helper function to get dropdown text
function getSelectedText(selectElementOrId) {
    let ddl = typeof selectElementOrId === "string"
        ? document.getElementById(selectElementOrId)
        : selectElementOrId;

    if (!ddl) return "";
    const option = ddl.options[ddl.selectedIndex];
    return option ? option.text.trim() : "";
}

// 🔹 Show Preview Before Final Submit
function showPreview() {
    const jsonData = buildFeeAndPaymentJson();

    // Collect uploaded receipts per payment block
    const receipts = [];
    document.querySelectorAll("#paymentContainer .payment-block").forEach((block, index) => {
        const fileInput = block.querySelector("input[type='file'][name='receipt[]']");
        if (fileInput && fileInput.files.length > 0) {
            const file = fileInput.files[0];
            const fileURL = URL.createObjectURL(file);
            receipts.push({
                index: index + 1,
                name: file.name,
                type: file.type,
                url: fileURL
            });
        } else {
            receipts.push({ index: index + 1, name: "No file uploaded", url: null });
        }
    });

    // Collect additional uploaded documents
    const extraDocs = [];
    const extraInput = document.getElementById("additional");
    if (extraInput && extraInput.files.length > 0) {
        for (let i = 0; i < extraInput.files.length; i++) {
            const file = extraInput.files[i];
            const fileURL = URL.createObjectURL(file);
            extraDocs.push({
                name: file.name,
                type: file.type,
                url: fileURL
            });
        }
    }

    // Calculate total payment
    const totalPaid = jsonData.paymentBreakups.reduce((sum, p) => sum + (parseFloat(p.Amount) || 0), 0);

    // Receipt file preview
    const receiptPreviewHtml = receipts.map(r => {
        if (!r.url) return `<li>Receipt ${r.index}: ${r.name}</li>`;
        const isImage = (r.type && r.type.includes("image")) || /\.(jpg|jpeg|png|gif|webp)$/i.test(r.name);
        const isPDF = (r.type && r.type.includes("pdf")) || /\.pdf$/i.test(r.name);
        return `
            <li>
                <strong>Receipt ${r.index}:</strong> ${r.name}
                <div class="doc-preview">
                    ${isImage
                ? `<img src="${r.url}" alt="${r.name}" class="preview-thumb" />`
                : isPDF
                    ? `<div class="pdf-preview-block">
                                  <embed src="${r.url}" type="application/pdf" class="preview-pdf" />
                                  <a href="${r.url}" target="_blank">View PDF</a>
                               </div>`
                    : `<a href="${r.url}" target="_blank">View File</a>`
            }
                </div>
            </li>`;
    }).join("");

    // Extra documents preview
    const extraDocPreviewHtml = extraDocs.length > 0
        ? extraDocs.map(f => {
            const isImage = (f.type && f.type.includes("image")) || /\.(jpg|jpeg|png|gif|webp)$/i.test(f.name);
            const isPDF = (f.type && f.type.includes("pdf")) || /\.pdf$/i.test(f.name);
            return `
                <li>
                    ${f.name}
                    <div class="doc-preview">
                        ${isImage
                    ? `<img src="${f.url}" alt="${f.name}" class="preview-thumb" />`
                    : isPDF
                        ? `<div class="pdf-preview-block">
                                      <embed src="${f.url}" type="application/pdf" class="preview-pdf" />
                                      <a href="${f.url}" target="_blank">View PDF</a>
                                   </div>`
                        : `<a href="${f.url}" target="_blank">View File</a>`
                }
                    </div>
                </li>`;
        }).join("")
        : `<p>No additional documents uploaded.</p>`;

    // 🔹 Build readable Fee Details table
    const feeDetailsHtml = jsonData.feeDetails.map((fee, index) => {
        const feeTypeName = getSelectedText(`feeType_${index}`) || fee.feeType;
        const currencyName = getSelectedText(`currency_${index}`) || fee.currencyType;
        return `
            <tr>
                <td>${feeTypeName}</td>
                <td>${currencyName}</td>
                <td>${fee.amount}</td>
                <td>${fee.amountInWords}</td>
            </tr>`;
    }).join('');

    // 🔹 Build readable Payment Details table
    const paymentDetailsHtml = jsonData.paymentBreakups.map((pay, i) => {
        const paymentModeText = document.querySelectorAll(".paymentMode")[i]?.selectedOptions[0]?.text || pay.paymentMode;
        return `
            <tr>
                <td data-label="#">${i + 1}</td>
                <td data-label="Mode">${paymentModeText}</td>
                <td data-label="Bank">${pay.bankName || '-'}</td>
                <td data-label="Account Holder">${pay.accountHolderName || '-'}</td>
                <td data-label="Ref/UTR">${pay.referenceNumber || '-'}</td>
                <td data-label="Date">${pay.paymentDate || '-'}</td>
                <td data-label="Amount">${pay.Amount}</td>
            </tr>`;
    }).join('');

    // 🔹 Build full preview HTML
    const previewHtml = `
        <h3 class="text-primary mb-3">Preview Fee Submission</h3>

        <h4>👨‍🎓 Student Information</h4>
        <div class="table-responsive">
            <table class="table table-bordered">
                <tr><th>Enrollment No</th><td>${document.getElementById("studentId").value}</td></tr>
                <tr><th>Name</th><td>${document.getElementById("studentName").value}</td></tr>
                <tr><th>Course</th><td>${document.getElementById("course").value}</td></tr>
                <tr><th>Batch</th><td>${document.getElementById("batch").value}</td></tr>
                <tr><th>Session</th><td>${getSelectedText("ddlSession")}</td></tr>
            </table>
        </div>

        <h4>💰 Fee Details</h4>
        <div class="table-responsive">
            <table class="table table-bordered">
                <thead><tr><th>Fee Type</th><th>Currency</th><th>Amount</th><th>In Words</th></tr></thead>
                <tbody>${feeDetailsHtml}</tbody>
            </table>
        </div>

        <h4>🏦 Payment Details</h4>
        <div class="table-responsive">
            <table class="table table-bordered">
                <thead><tr><th>#</th><th>Mode</th><th>Bank</th><th>Account Holder</th><th>Ref/UTR</th><th>Date</th><th>Amount</th></tr></thead>
                <tbody>${paymentDetailsHtml}</tbody>
                <tfoot><tr><th colspan="6" style="text-align:right;">Total Paid:</th><th>${totalPaid.toFixed(2)}</th></tr></tfoot>
            </table>
        </div>

        <h4>🧾 Receipt Documents</h4>
        <ul>${receiptPreviewHtml}</ul>

        <h4>📎 Additional Documents</h4>
        <ul>${extraDocPreviewHtml}</ul>

        <h4>📝 Remarks</h4>
        <p>${jsonData.remarkByStudent ? jsonData.remarkByStudent : 'No remarks provided.'}</p>
    `;

    // 🔹 Inject HTML and toggle sections
    document.getElementById("previewContent").innerHTML = previewHtml;
    document.getElementById("feeForm").style.display = "none";
    document.getElementById("previewSection").style.display = "block";

    // 🔹 Auto-focus final confirm button
    setTimeout(() => {
        const confirmBtn = document.getElementById("btnConfirmSubmit");
        if (confirmBtn) {
            confirmBtn.scrollIntoView({ behavior: "smooth", block: "center" });
            confirmBtn.focus();
        }
    }, 400);
}




// When clicking Edit → return to form
document.getElementById("btnEditPreview").addEventListener("click", function () {
    document.getElementById("previewSection").style.display = "none";
    document.getElementById("feeForm").style.display = "block";
});

// When clicking Confirm → call existing submit function
document.getElementById("btnConfirmSubmit").addEventListener("click", function () {
    // Ask confirmation before submission
    const confirmAction = confirm("Once submitted, you won’t be able to make any changes. Do you want to continue?");
    if (!confirmAction) {
        return; // stop if user cancels
    }
    submitFeeAndPayment();
});

document.addEventListener("click", function (e) {
    if (e.target.classList.contains("preview-thumb")) {
        const imgSrc = e.target.src;
        const newTab = window.open("");
        newTab.document.write(`
      <title>Image Preview</title>
      <img src="${imgSrc}" style="width:100%;height:auto;display:block;margin:auto;">
    `);
    }
});


//get studentwise fee details
// Global variables
var currentStudentId = 0;
var currentFeeSubmissions = [];

// Load student fee details
function loadStudentFeeDetails() {


    // Show loading indicator
    $('#loadingIndicator').show();
    $('#feeDetailsTable').hide();
    $('#noDataMessage').hide();

    // Prepare request data
    const requestData = {
        studentId: JSON.parse(localStorage.getItem('userDetails')).userId,

    };

    $.ajax({
        url: baseURL + "StudentFeeSubmission/GetStudentWiseFeeDetails",
        method: "POST",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(requestData),
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                showAlert('Session expired. Please login again.', 'error');
                setTimeout(() => {
                    window.location.href = "../index.html";
                }, 2000);
            }
        },
        success: function (response) {
            handleFeeDetailsResponse(response);
        },
        error: function (xhr, status, error) {
            console.error('Error loading fee details:', xhr, status, error);
            showAlert('Error loading fee details: ' + (xhr.responseJSON?.message || error), 'error');
            $('#loadingIndicator').hide();
            $('#noDataMessage').show();
        },
        complete: function () {
            $('#loadingIndicator').hide();
        }
    });
}

// Handle API response and populate table
function handleFeeDetailsResponse(response) {
    if (response.status == 1 && response.responseValue && response.responseValue.feeDetails) {
        currentFeeSubmissions = response.responseValue.feeDetails;

        if (currentFeeSubmissions.length > 0) {
            populateFeeDetailsTable(currentFeeSubmissions);
            $('#feeDetailsTable').show();
        } else {
            $('#noDataMessage').show();
        }
    } else {
        console.error('Invalid response format:', response);
        showAlert('No fee details found or invalid response format', 'warning');
        $('#noDataMessage').show();
    }
}

// Populate the main table
function populateFeeDetailsTable(feeSubmissions) {
    const tableBody = $('#feeDetailsTableBody');
    tableBody.empty();

    $.each(feeSubmissions, function (index, submission) {
        const recipt = submission.isApproved === 1 ?
            `<button class="btn btn-sm btn-info" onclick="viewReciptDetails(${submission.feeSubmissionId},'${submission.receiptNumber}')">
                <i class="fa fa-print" ></i > Print Receipt
            </button >`: ``;


        const submissionDate = submission.submissionDate;

        const row = `
    <tr>
        <td>${++index}</td>
        <td>${submission.receiptNumber}</td>
        <td style="display:none">${submission.semesterId}</td>
        <td>${submission.sessionId}</td>
        <td> ${submissionDate}</td>
        <td> <span class="badge ${submission.isApproved === 0 ? 'bg-warning' : submission.isApproved === 1 ? 'bg-success' : submission.isApproved === 2 ? 'bg-danger' : submission.isApproved === 3 ? 'bg-info'
                : ''}">${submission.isApproved === 0 ? 'Pending' : submission.isApproved === 1 ? 'Approved' : submission.isApproved === 2
                    ? 'Rejected' : submission.isApproved === 3 ? 'Contact Finance Department' : ''}</span></td>
        <td>
            <button class="btn btn-sm btn-primary mr-1" onclick="viewFeeDetails(${submission.feeSubmissionId}, '${submission.receiptNumber}')">
                <i class="fa fa-eye"></i> Fee Details
            </button>
            <button class="btn btn-sm btn-info" onclick="viewPaymentDetails(${submission.feeSubmissionId}, '${submission.receiptNumber}')">
                <i class="fa fa-credit-card"></i> Payment Details
            </button>
                ${recipt}
        </td>
    </tr>
`;


        tableBody.append(row);
    });
}

function viewFeeDetails(feeSubmissionId, receiptNumber) {
    const submission = currentFeeSubmissions.find(s => s.feeSubmissionId == feeSubmissionId);
    if (!submission) {
        showAlert('Fee submission not found', 'error');
        return;
    }

    console.log("feeSubmissionId", feeSubmissionId, receiptNumber)
    // Set modal title
    $('#feeDetailsReceiptNo').text(receiptNumber);

    // Parse and populate fee details
    const feeDetailsModalBody = $('#feeDetailsModalBody');
    feeDetailsModalBody.empty();

    try {
        const feeDetails = JSON.parse(submission.FeeDetails || submission.feeDetails || '[]');
        console.log('feeDetails', feeDetails);

        if (feeDetails.length > 0) {
            $.each(feeDetails, function (index, fee) {
                const row = `
                    <tr>
                        <td>${fee.feeType || 'N/A'}</td>
                        <td>${fee.currencyType || 'N/A'}</td>
                        <td>${fee.amount || 0}</td>
                        <td>${fee.amountInWord || 'N/A'}</td>
                    </tr>
                `;
                feeDetailsModalBody.append(row);
            });
        } else {
            feeDetailsModalBody.append('<tr><td colspan="4" class="text-center">No fee details available</td></tr>');
        }
    } catch (error) {
        console.error('Error parsing fee details:', error);
        feeDetailsModalBody.append('<tr><td colspan="4" class="text-center text-danger">Error loading fee details</td></tr>');
    }

    // Bootstrap 4.1.1 specific modal show
    $('#feeDetailsModal').modal({
        backdrop: true,
        keyboard: true,
        focus: true,
        show: true
    });
}



// View payment details in modal
function viewPaymentDetails(feeSubmissionId, receiptNumber) {
    const submission = currentFeeSubmissions.find(s => s.feeSubmissionId == feeSubmissionId);

    if (!submission) {
        showAlert('Fee submission not found', 'error');
        return;
    }

    // Set modal title
    $('#paymentDetailsReceiptNo').text(receiptNumber);

    // Parse and populate payment details
    const paymentDetailsModalBody = $('#paymentDetailsModalBody');
    paymentDetailsModalBody.empty();

    try {
        const paymentDetails = JSON.parse(submission.PaymentDetails || submission.paymentDetails || '[]');

        if (paymentDetails.length > 0) {
            $.each(paymentDetails, function (index, payment) {
                const documentButton = payment.uploadDocument ?
                    `<button class="btn btn-sm btn-outline-primary" onclick="viewDocument('${payment.uploadDocument}', '${payment.referenceNumber}')">
                        <i class="fa fa-file-alt"></i> View
                    </button>` :
                    '<span class="text-muted">No document</span>';

                const row = `
                    <tr>
                        <td>${payment.paymentMode || 'N/A'}</td>
                        <td>${payment.referenceNumber || 'N/A'}</td>
                        <td>${payment.bankName || 'N/A'}</td>
                        <td>${payment.accountHolderName || 'N/A'}</td>
                        <td>${payment.accountNumber || 'N/A'}</td>
                        <td>${payment.paymentDate}</td>
                        <td>${payment.amount}</td>
                        <td>${documentButton}</td>
                    </tr>
                `;
                paymentDetailsModalBody.append(row);
            });
        } else {
            paymentDetailsModalBody.append('<tr><td colspan="8" class="text-center">No payment details available</td></tr>');
        }
    } catch (error) {
        console.error('Error parsing payment details:', error);
        paymentDetailsModalBody.append('<tr><td colspan="8" class="text-center text-danger">Error loading payment details</td></tr>');
    }

    // Bootstrap 4.1.1 modal show
    $('#paymentDetailsModal').modal({
        backdrop: true,
        keyboard: true,
        focus: true,
        show: true
    });
}

//View Recipt Details 
function viewReciptDetails(feeSubmissionId, receiptNumber) {

    const submission = currentFeeSubmissions.find(s => s.feeSubmissionId == feeSubmissionId);

    console.log("submission", submission)

    // Populate receipt with data
    $('#rctstudentName').text(submission.studentName);
    $('#enrollmentNo').text(submission.rollNumber);
    $('#rctbatch').text(submission.courseName + '/' + submission.batch);
    $('#studentEmail').text(submission.studentEmail);
    $('#currentDate').text(submission.approvedDate);
    $('#spSession').text(submission.spSession);
    $('#feeDuration').text(submission.PaymentModes);
    $('#feeType').text(submission.FeeTypes);
    $('#transactionRef').text(submission.transactionRef);
    $('#paymentDateTime').text(submission.paymentDateTime);
    $('#amountPaid').text(submission.amountPaid);
    $('#amountInWords').text(submission.amountInWords);
    $('#receiptNumber, #receiptNumberDisplay').text(submission.receiptNumber);

    const feeDetailsModalBody = $('#rctfeeDetailsModalBody');
    feeDetailsModalBody.empty();

    try {
        const feeDetails = JSON.parse(submission.FeeDetails || submission.feeDetails || '[]');
        console.log('feeDetails', feeDetails);

        if (feeDetails.length > 0) {
            $.each(feeDetails, function (index, fee) {
                const row = `
                    <tr>
                        <td>${fee.feeType || 'N/A'}</td>
                        <td>${fee.currencyType || 'N/A'}</td>
                        <td>${fee.amount || 0}</td>
                        <td>${fee.amountInWord || 'N/A'}</td>
                    </tr>
                `;
                feeDetailsModalBody.append(row);
            });
        } else {
            feeDetailsModalBody.append('<tr><td colspan="4" class="text-center">No fee details available</td></tr>');
        }
    } catch (error) {
        console.error('Error parsing fee details:', error);
        feeDetailsModalBody.append('<tr><td colspan="4" class="text-center text-danger">Error loading fee details</td></tr>');
    }
    const paymentDetailsModalBody = $('#rctpaymentDetailsModalBody');
    paymentDetailsModalBody.empty();

    try {
        const paymentDetails = JSON.parse(submission.PaymentDetails || submission.paymentDetails || '[]');

        if (paymentDetails.length > 0) {
            $.each(paymentDetails, function (index, payment) {
                const documentButton = payment.uploadDocument ?
                    `<button class="btn btn-sm btn-outline-primary" onclick="viewDocument('${payment.uploadDocument}', '${payment.referenceNumber}')">
                        <i class="fa fa-file-alt"></i> View
                    </button>` :
                    '<span class="text-muted">No document</span>';

                const row = `
                    <tr>
                        <td>${payment.paymentMode || 'N/A'}</td>
                        <td>${payment.referenceNumber || 'N/A'}</td>
                        <td>${payment.bankName || 'N/A'}</td>
                        <td>${payment.accountHolderName || 'N/A'}</td>
                        <td>${payment.accountNumber || 'N/A'}</td>
                        <td>${payment.paymentDate}</td>
                        <td>${payment.amount}</td>
                        
                    </tr>
                `;
                paymentDetailsModalBody.append(row);
            });
        } else {
            paymentDetailsModalBody.append('<tr><td colspan="8" class="text-center">No payment details available</td></tr>');
        }
    } catch (error) {
        console.error('Error parsing payment details:', error);
        paymentDetailsModalBody.append('<tr><td colspan="8" class="text-center text-danger">Error loading payment details</td></tr>');
    }


    // Show modal with animation
    $('#receiptModal').modal('show');
    $('.receipt-container').addClass('success-animation');
}

// View document in modal
function viewDocument(documentPath, referenceNumber) {
    if (!documentPath) {
        showAlert('No document available', 'warning');
        return;
    }

    const documentViewer = $('#documentViewer');
    documentViewer.html('<div class="text-center"><div class="spinner-border" role="status"></div><p>Loading document...</p></div>');

    // Set download button
    $('#downloadDocument').off('click').on('click', function () {
        downloadDocument(documentPath, referenceNumber);
    });

    // Show modal
    /*   $('#documentViewerModal').modal('show');*/

    $('#documentViewerModal').modal({
        backdrop: true,
        keyboard: true,
        focus: true,
        show: true
    });
    // Determine file type and load accordingly
    const fileExtension = documentPath.split('.').pop().toLowerCase();
    const fullDocumentPath = 'https://studentportal.himsr.co.in:785/' + documentPath; // Adjust path as needed

    if (['pdf'].includes(fileExtension)) {
        // For PDF files
        documentViewer.html(`
            <embed src="${fullDocumentPath}" type="application/pdf" width="100%" height="600px" />
            <p class="mt-2">If the document doesn't load, <a href="${fullDocumentPath}" target="_blank">click here to view</a></p>
        `);
    } else if (['jpg', 'jpeg', 'png', 'gif'].includes(fileExtension)) {
        // For image files
        documentViewer.html(`
            <img src="${fullDocumentPath}" class="img-fluid" alt="Payment Document" style="max-height: 600px;" />
        `);
    } else {
        // For other file types
        documentViewer.html(`
            <div class="alert alert-info">
                <i class="fas fa-file-alt fa-3x mb-3"></i>
                <h5>Document: ${referenceNumber}</h5>
                <p>This file type cannot be previewed in browser.</p>
                <a href="${fullDocumentPath}" target="_blank" class="btn btn-primary">
                    <i class="fas fa-external-link-alt"></i> Open in New Tab
                </a>
            </div>
        `);
    }
}

// Download document
function downloadDocument(documentPath, referenceNumber) {
    const fullDocumentPath = docUrl + documentPath;
    const link = document.createElement('a');
    link.href = fullDocumentPath;
    link.download = referenceNumber + '_' + documentPath.split('/').pop();
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
//Old receipt Functuion 06/11/2025 start

//function downloadReceipt() {
//    const element = document.getElementById('receiptContent');
//    const receiptNumber = $('#receiptNumber').text();
//    const studentName = $('#studentName').text().replace(/[^a-zA-Z0-9]/g, '_');

//    // Show loading state
//    const downloadBtn = $('button[onclick="downloadReceipt()"]');
//    const originalHTML = downloadBtn.html();
//    downloadBtn.html('<i class="fas fa-spinner fa-spin me-1"></i>Generating PDF...');
//    downloadBtn.prop('disabled', true);

//    // PDF options
//    const opt = {
//        margin: [1, 0.5, 0.5, 0.5],
//        filename: `Fee_Receipt_${receiptNumber}_${studentName}.pdf`,
//        image: {
//            type: 'jpeg',
//            quality: 1.0
//        },
//        html2canvas: {
//            scale: 2,
//            useCORS: true,
//            allowTaint: true,
//            letterRendering: true,
//            backgroundColor: '#ffffff',
//            logging: false,
//            width: 800,
//            height: 1200
//        },
//        jsPDF: {
//            unit: 'in',
//            format: 'a4',
//            orientation: 'portrait',
//            compress: true
//        }
//    };

//    // Alternative method using html2pdf
//    html2pdf()
//        .from(element)
//        .set(opt)
//        .toPdf()
//        .get('pdf')
//        .then(function (pdf) {
//            // Create download link
//            const blob = pdf.output('blob');
//            const url = window.URL.createObjectURL(blob);
//            const a = document.createElement('a');
//            a.style.display = 'none';
//            a.href = url;
//            a.download = opt.filename;
//            document.body.appendChild(a);
//            a.click();
//            window.URL.revokeObjectURL(url);
//            document.body.removeChild(a);

//            // Reset button and show success
//            downloadBtn.html(originalHTML);
//            downloadBtn.prop('disabled', false);
//            showNotification('Receipt downloaded successfully!', 'success');
//        })
//        .catch(function (error) {
//            console.error('PDF generation failed:', error);

//            // Fallback method: Create a simple PDF using jsPDF
//            generateFallbackPDF();

//            downloadBtn.html(originalHTML);
//            downloadBtn.prop('disabled', false);
//        });
//}

//end rececipt old

// New Receipt download code 06-11-2025
function downloadReceipt() {
    const element = document.getElementById('receiptContent');
    const receiptNumber = $('#receiptNumber').text() || 'NA';
    const studentName = ($('#studentName').text() || 'Student').replace(/[^a-zA-Z0-9]/g, '_');

    const downloadBtn = $('button[onclick="downloadReceipt()"]');
    const originalHTML = downloadBtn.html();
    downloadBtn.html('<i class="fas fa-spinner fa-spin me-1"></i>Generating PDF...');
    downloadBtn.prop('disabled', true);

    const logo = document.getElementById('collegeLogo');

    const ensureLogoLoaded = new Promise((resolve) => {
        if (!logo) return resolve();
        if (logo.complete) return resolve();
        logo.onload = resolve;
        logo.onerror = resolve;
    });

    ensureLogoLoaded.then(() => {
        const opt = {
            margin: [0.5, 0.5, 0.5, 0.5],
            filename: `Fee_Receipt_${receiptNumber}_${studentName}.pdf`,
            image: { type: 'jpeg', quality: 1 },
            html2canvas: {
                useCORS: true,
                allowTaint: false,
                backgroundColor: '#ffffff',
                scale: 2, // high quality across all devices
                scrollY: 0
            },
            jsPDF: {
                unit: 'in',
                format: 'a4',
                orientation: 'portrait'
            },
            pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
        };

        html2pdf()
            .from(element)
            .set(opt)
            .toPdf()
            .get('pdf')
            .then(pdf => {
                const blob = pdf.output('blob');
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = opt.filename;
                a.style.display = 'none';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showNotification('Receipt downloaded successfully!', 'success');
            })
            .catch(err => {
                console.error('PDF generation failed:', err);
                showNotification('Failed to generate PDF. Please try again.', 'error');
            })
            .finally(() => {
                downloadBtn.html(originalHTML);
                downloadBtn.prop('disabled', false);
            });
    });
}




function printReceipt() {
    // Create a new window for printing
    const printWindow = window.open('', '_blank', 'width=800,height=600');

    // Get the receipt content
    const receiptContent = document.getElementById('receiptContent').cloneNode(true);

    // Create print document
    const printDocument = `
                    <!DOCTYPE html>
                    <html>
                    <head>
                        <title>Fee Receipt - ${$('#receiptNumber').text()}</title>
                        <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');


        .receipt-container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            overflow: hidden;
        }

        .receipt-header {

            color: #333;
            padding: 5px;
            text-align: center;
            position: relative;
        }

            .receipt-header::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="white" opacity="0.1"/><circle cx="75" cy="75" r="1" fill="white" opacity="0.1"/><circle cx="50" cy="10" r="0.5" fill="white" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
                pointer-events: none;
            }

        .institute-logo {
            width: 80px;
            height: 80px;
            background: white;
            border-radius: 50%;
            margin: 0 auto 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
            font-size: 16px;
            color: #667eea;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            position: relative;
            z-index: 1;
        }

        .institute-name {
            font-size: 22px;
            font-weight: 700;
            margin-bottom: 8px;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            position: relative;
            z-index: 1;
        }

        .hospital-name {
            font-size: 18px;
            font-weight: 500;
            margin-bottom: 5px;
            position: relative;
            z-index: 1;
        }

        .address {
            font-size: 14px;
            opacity: 0.9;
            margin-bottom: 20px;
            position: relative;
            z-index: 1;
        }

        .receipt-title {
            background: rgba(255, 255, 255, 0.2);
            display: inline-block;
            padding: 12px 30px;
            border-radius: 25px;
            font-size: 20px;
            font-weight: 600;
            letter-spacing: 1px;
            position: relative;
            z-index: 1;
            backdrop-filter: blur(10px);
        }

        .receipt-body {
            padding: 10px;
        }

        .receipt-info {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 10px;
            margin-bottom: 30px;
            border-left: 5px solid #667eea;
        }

            .receipt-info h6 {
                color: #667eea;
                font-weight: 600;
                margin-bottom: 15px;
                font-size: 16px;
            }

        .info-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px 0;
            border-bottom: 1px solid #e9ecef;
        }

            .info-row:last-child {
                border-bottom: none;
            }

        .info-label {
            font-weight: 500;
            color: #495057;
            font-size: 14px;
        }

        .info-value {
            font-weight: 600;
            color: #212529;
            text-align: right;
            font-size: 14px;
        }

        .amount-section {
            background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
            color: white;
            padding: 30px;
            border-radius: 15px;
            text-align: center;
            margin: 30px 0;
            position: relative;
            overflow: hidden;
        }

            .amount-section::before {
                content: '₹';
                position: absolute;
                right: -30px;
                top: -20px;
                font-size: 200px;
                opacity: 0.1;
                font-weight: 700;
            }

        .amount-main {
            font-size: 36px;
            font-weight: 700;
            margin-bottom: 10px;
            position: relative;
            z-index: 1;
        }

        .amount-words {
            font-size: 16px;
            opacity: 0.9;
            font-style: italic;
            margin-bottom: 15px;
            position: relative;
            z-index: 1;
        }

        .receipt-number {
            background: rgba(255, 255, 255, 0.2);
            padding: 10px 20px;
            border-radius: 20px;
            font-weight: 600;
            display: inline-block;
            position: relative;
            z-index: 1;
        }

        .payment-details {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 30px;
            margin-bottom: 30px;
        }

        .detail-card {
            background: white;
            border: 1px solid #e9ecef;
            border-radius: 10px;
            padding: 25px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        }

            .detail-card h6 {
                color: #667eea;
                font-weight: 600;
                margin-bottom: 20px;
                font-size: 16px;
                border-bottom: 2px solid #f8f9fa;
                padding-bottom: 10px;
            }

        .detail-item {
            display: flex;
            justify-content: space-between;
            margin-bottom: 12px;
        }

            .detail-item:last-child {
                margin-bottom: 0;
            }

        .detail-label {
            color: #6c757d;
            font-size: 13px;
            font-weight: 500;
        }

        .detail-value {
            color: #212529;
            font-weight: 600;
            font-size: 13px;
            text-align: right;
            max-width: 60%;
            word-wrap: break-word;
        }

        .signature-section {
            display: flex;
            justify-content: space-between;
            margin-top: 40px;
            padding-top: 30px;
            border-top: 2px dashed #dee2e6;
        }

        .signature-box {
            text-align: center;
            padding: 20px;
            min-width: 200px;
        }

        .signature-line {
            height: 50px;
            border-bottom: 2px solid #495057;
            margin-bottom: 10px;
            position: relative;
        }

        .signature-label {
            font-weight: 600;
            color: #495057;
            font-size: 14px;
        }

        .date-stamp {
            font-size: 12px;
            color: #6c757d;
            margin-top: 8px;
        }

        .watermark {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(-45deg);
            font-size: 80px;
            color: rgba(0, 0, 0, 0.05);
            font-weight: 700;
            pointer-events: none;
            z-index: 0;
        }

        .action-buttons {
            position: sticky;
            bottom: 0;
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            padding: 20px;
            border-top: 1px solid #e9ecef;
        }

        @media print {
            .no-print {
                display: none !important;
            }

            .receipt-container {
                max-width: none;
                margin: 0;
                box-shadow: none;
                border-radius: 0;
            }

            body {
                margin: 0;
                padding: 0;
                background: white !important;
            }

            .modal-body {
                padding: 0 !important;
            }
        }

        @media (max-width: 768px) {
            .payment-details {
                grid-template-columns: 1fr;
                gap: 20px;
            }

            .receipt-body {
                padding: 20px;
            }

            .signature-section {
                flex-direction: column;
                gap: 30px;
            }

            .amount-main {
                font-size: 28px;
            }
        }

        .success-animation {
            animation: successPulse 0.6s ease-out;
        }

        @keyframes successPulse {
            0% {
                transform: scale(1);
            }

            50% {
                transform: scale(1.05);
            }

            100% {
                transform: scale(1);
            }
        }
    </style>
                    </head>
                    <body>
                        ${receiptContent.outerHTML}
                    </body>
                    </html>
                `;

    // Write to print window
    printWindow.document.write(printDocument);
    printWindow.document.close();

    // Wait for content to load then print
    printWindow.onload = function () {
        printWindow.print();
        printWindow.close();
    };
}

function showAlert(message, type = 'info') {
    // Replace with your preferred notification system
    const alertTypes = {
        'success': 'alert-success',
        'error': 'alert-danger',
        'warning': 'alert-warning',
        'info': 'alert-info'
    };

    const alertHtml = `
        <div class="alert ${alertTypes[type]} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;

    // Append to alert container or use toast/modal
    if ($('#alertContainer').length) {
        $('#alertContainer').html(alertHtml);
    } else {
        alert(message); // Fallback
    }
}


//Modal Bankdetails

function openBankDetailsPopup() {
    document.getElementById('bankDetailsOverlay').classList.add('bank-active');
}

function closeBankDetailsPopup() {
    document.getElementById('bankDetailsOverlay').classList.remove('bank-active');
}

function closeBankPopupOnOverlay(e) {
    if (e.target.id === 'bankDetailsOverlay') {
        closeBankDetailsPopup();
    }
}

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        closeBankDetailsPopup();
    }
});