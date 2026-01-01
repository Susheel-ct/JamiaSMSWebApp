// Import the Select2 library (make sure to include jQuery first)
var baseURL = "http://localhost:59136/API/";
//var baseURL = "http://52.172.134.222:785/API/";

// Include Select2 CSS
document.write('<link href="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/css/select2.min.css" rel="stylesheet" />');

// Include Select2 JS
document.write('<script src="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js"><\/script>');
$(document).ready(function () {
    //SelectCollege();
	//alert(JSON.parse(localStorage.getItem('userDetails')).role);
    if (JSON.parse(localStorage.getItem('userDetails')) == null) {
        window.location.href = "../index.html";
    }
    if (JSON.parse(localStorage.getItem('userDetails')).role == "Student") {

        $('#header').load('StudentHeader2.html');
        //  alert();
    }
    else if (JSON.parse(localStorage.getItem('userDetails')).role == "Teacher") {
        //$('#header').load('TeacherHeader1.html');
        $('#header').load('Header1.html');
    }
	else if (JSON.parse(localStorage.getItem('userDetails')).role == "Parent") {
        $('#header').load('ParentHeader1.html');
    }
    else {
        
        $('#header').load('Header1.html');
        loadMenu();
        
       // $('#menuClass').append('<ul><li>Saddam</li></ul>');
      //  $(".menuClass").append("<p>Test</p>");
        
    }
    $("#footer").load("footer.html");
    $("#txtSearch").on("keyup", searchData);
    $("#txtSearch1").on("keyup", searchData);
    $("#ddlSubject").on("click", searchData);
    $("table").on("mouseover", function () {
        $("table tbody tr td").removeAttr("onclick");
        $('table thead tr td').css('cursor', 'pointer');
        return;
    });
    $("table").on("mouseleave", function () {
        $('table thead tr td').css('cursor', 'default');
        $("table tbody tr td").removeAttr("onclick");
        return;
    });


    // Call the function to make all select elements searchable
   // searchAbleDropdown();

});
function clearLocalStorage() {
    window.localStorage.clear();
    window.location.href = "../index.html";
}
function showHideNav() {
    var width = document.getElementById("mySidenav").style.width;
    if (width == "0px") {
        document.getElementById("mySidenav").style.width = "26.8rem";
    }
    else {
        document.getElementById("mySidenav").style.width = "0";
    }
}
function closeNav() {
    document.getElementById("mySidenav").style.width = "0";
}
function userOptions() {
    document.getElementById("userDropdown").classList.toggle("show");
}
var GetTodayDate = function () {
    var todayDate = new Date();
    var dd = todayDate.getDate();
    var MM = todayDate.getMonth();
    var yyyy = todayDate.getFullYear();
    var currentDate = (MM + 1) + "/" + dd + "/" + yyyy;
    return currentDate;
}
function showAlert(alertClass, alertType, alertMsg) {
    var msg = alertMsg;
    $('#alert').html("<div class='alert " + alertClass + "'><strong>" + alertType + "! </strong> " + alertMsg + "</div>");
    $('#alert').fadeIn('slow', function () {
        $(this).delay(2000).fadeOut('slow');
    });
}
var clearControls = function () {
    $('input').val('');
    $('select').val('');
    $('#btnSave').html('Save');
    SelectCollege();
}
var deleteRow = function (e) {
    $(e).closest('tr').remove();
}
function searchData() {
    var value = $(this).val().toLowerCase();
    $("tbody tr").filter(function () {
        $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1)
    });
}
function sortData(n) {
    var table, rows, switching, i, x, y, shouldSwitch, dir, switchcount = 0;
    var numbers = /^[0-9]+$/;
    table = document.querySelector("table");
    switching = true;
    //Set the sorting direction to ascending:
    dir = "asc";
    /*Make a loop that will continue until
    no switching has been done:*/

    while (switching) {
        //start by saying: no switching is done:
        switching = false;
        rows = table.rows;
        /*Loop through all table rows (except the
        first, which contains table headers):*/
        for (i = 1; i < (rows.length - 1); i++) {
            //start by saying there should be no switching:
            shouldSwitch = false;
            /*Get the two elements you want to compare,
            one from current row and one from the next:*/
            x = rows[i].getElementsByTagName("TD")[n];
            y = rows[i + 1].getElementsByTagName("TD")[n];
            /*check if the two rows should switch place,
            based on the direction, asc or desc:*/
            var xValue = x.innerHTML;
            var yValue = y.innerHTML;
            if (dir == "asc") {
                if (xValue.match(numbers) && yValue.match(numbers)) {

                    if (parseInt(x.innerHTML) > parseInt(y.innerHTML)) {
                        //if so, mark as a switch and break the loop:
                        shouldSwitch = true;
                        break;
                    }
                }
                else {
                    if (x.innerHTML.toLowerCase() > y.innerHTML.toLowerCase()) {
                        //if so, mark as a switch and break the loop:
                        shouldSwitch = true;
                        break;
                    }
                }
            } else if (dir == "desc") {
                if (xValue.match(numbers) && yValue.match(numbers)) {

                    if (parseInt(x.innerHTML) < parseInt(y.innerHTML)) {
                        //if so, mark as a switch and break the loop:
                        shouldSwitch = true;
                        break;
                    }
                }
                else {
                    if (x.innerHTML.toLowerCase() < y.innerHTML.toLowerCase()) {
                        //if so, mark as a switch and break the loop:
                        shouldSwitch = true;
                        break;
                    }
                }
            }
        }
        if (shouldSwitch) {
            /*If a switch has been marked, make the switch
            and mark that a switch has been done:*/
            rows[i].parentNode.insertBefore(rows[i + 1], rows[i]);
            switching = true;
            //Each time a switch is done, increase this count by 1:
            switchcount++;
        } else {
            /*If no switching has been done AND the direction is "asc",
            set the direction to "desc" and run the while loop again.*/
            if (switchcount == 0 && dir == "asc") {
                dir = "desc";
                switching = true;
            }
        }
    }
}
var SelectCollege = function () {
    $('#ddlCollege').val(JSON.parse(localStorage.getItem('userDetails')).collegeId);
    //if (JSON.parse(localStorage.getItem('userDetails')).role != 'Admin') {
    //    $('#ddlCollege').attr('disabled', 'disabled');
    //}
}
//--------Autocomplete off -------
$("input, select, textarea").attr("autocomplete", "off");
var loadMenu = function () {

    //$('#sidemenu').empty();
    
}
//serach able dropdown
var searchAbleDropdown = function () {
    // Select all 'select' elements by their tag name
    const selectElements = document.getElementsByTagName('select');

    // Loop through the selected 'select' elements and apply Select2 to each of them
    for (const selectElement of selectElements) {
        // Check if the 'multiple' attribute is present
        const isMultiple = selectElement.hasAttribute('multiple');

        // Apply Select2 only if it's not a multi-select dropdown
        if (!isMultiple) {
            $(selectElement).select2({
                // Your other Select2 configuration options here
            });
        }
    }
}
//AIMAN BASHARAT (13-06-2024)
function showSnackbar() {
    var snackbar = document.getElementById("snackbar");
    snackbar.className = "show";
    setTimeout(function () {
        snackbar.className = snackbar.className.replace("show", "");
    }, 2000); // 5 seconds timeout
}
function closesnack(e) {
    e.parentElement.className = e.parentElement.className.replace("show", "");
}


