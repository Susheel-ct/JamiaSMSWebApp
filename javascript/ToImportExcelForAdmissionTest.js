var DataList = [];

$('#excelForm').on('submit', function (e) {
    e.preventDefault(); // Prevent the default form submission

    // Get the file input element and the selected file
    var fileInput = $('#excelFile')[0];
    var file = fileInput.files[0];

    // Check if a file is selected
    if (file) {
        // Call a function to handle the file import
        handleFileImport(file);
    } else {
        alert('Please select an Excel file.');
    }
});

function handleFileImport(file) {
    var reader = new FileReader();

    reader.onload = function (e) {
        var data = new Uint8Array(e.target.result);
        var workbook = XLSX.read(data, { type: 'array' });

        // Process the workbook and extract the required data
        var worksheet = workbook.Sheets[workbook.SheetNames[0]];
        var jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

        // Clear the table headers and body
        $('#excelTable thead').empty();
        $('#excelTable tbody').empty();

        // Populate the table headers
        var headers = jsonData[0];
        var tableHeaders = '<tr>';
        for (var h = 0; h < headers.length; h++) {
            tableHeaders += '<td>' + headers[h] + '</td>';
        }
        tableHeaders += '</tr>';
        $('#excelTable thead').append(tableHeaders);

        // Populate the table body with the data
        for (var i = 1; i < jsonData.length; i++) {
            var row = jsonData[i];
            var tableRow = '<tr>';
            for (var j = 0; j < row.length; j++) {
                tableRow += '<td>' + row[j] + '</td>';
            }
            tableRow += '</tr>';
            $('#excelTable tbody').append(tableRow);
        }

        // Show the table
        $('#excelTable').show();

        // Convert the extracted data to JSON format
        DataList=[]
        var headers = jsonData[0];
        for (var i = 1; i < jsonData.length; i++) {
            var row = jsonData[i];
            var rowData = {};
            for (var j = 0; j < headers.length; j++) {
                rowData[headers[j]] = row[j];
            }
            DataList.push(rowData);
        }
        console.log(DataList)
        
        //alert(JSON.stringify(tableData));
    };

    reader.readAsArrayBuffer(file);
}

var submitStudentData = function () {

    // Assuming jsonData is your JSON array
    var filteredData = [];
    //console.log(DataList);
 
    //return;
    // Iterate over each object in the JSON array and extract the required fields
    for (var i = 0; i < DataList.length; i++) {
        var row = DataList[i];
        //alert(row.REGID);
        //return;
        // Extract the required fields
        var filteredRow = {
            RollNo: row.RollNo,// row.sno.toString(),
            regNo: row.REGID,
            userName: row.NAME,
            password: '', // You can set a default value or leave it empty
            subjectId: '', // You can set a default value or leave it empty
            CourseId: '', // You can set a default value or leave it empty
            Name: row.NAME,
            FatherName: row.FatherName,
            DOB: row.DOB,
            Cat: row.CAT,
            emailId: row.EMAIL,
            Mobile: row.Mobile,
            Mobile2: row.Mobile2,
            applyDate: '', // You can set a default value or leave it empty
            state: row.STATE,
            roomId: '', // You can set a default value or leave it empty
            councelledBy: '', // You can set a default value or leave it empty
            ExamDateTime: row.ExamDateTime,
            ReportingTimeAtCentre: row.ReportingTime,
            VenueOfTest: row.EaxmCenter,
            SystemNo: '', // You can set a default value or leave it empty
            ExamCenter: row.EaxmCenter,
            Program: row.Program,
            ApplyYear:row.Year
        };

        // Add the filtered row to the filteredData array
        filteredData.push(filteredRow);
    }

    // Use the filteredData array as per your requirements
    console.log(JSON.stringify(filteredData));

    //return;

   /* alert(JSON.stringify(DataList))*/
    var obj = {
        DataList: JSON.stringify(filteredData)
    }
    console.log(JSON.stringify(obj));

    $.ajax({
        url: "https://corncall.com:2087/registration",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        
        statusCode: {
            401: function (response) {
                window.location.href = "../index.html";
            }
        },
        success: function (response) {
            if (response.status == 1) {
               
                alert('Saved Successfully!!');

            }

        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}