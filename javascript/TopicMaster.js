var TopicMasterById = 0;
$(document).ready(function () {
    numberofrows();

    numberoftotalrows();
    getTopicList();
    //indexnum();
});
var numberofrows = function () {
    $('#numofrows option').remove();
   /* $('#numofrows').append($('<option value="50">50</option>')); */   
    var originalNumber = 50;
    for ( multiple = originalNumber; multiple <= 5000; multiple += originalNumber) {
        // Use multiple however you want to
        $('#numofrows').append($('<option value="' + multiple + '">' + multiple + '</option>'));
    }
}
var objnull = {
    PageSize: null,
    PageIndex: null
}
var numberoftotalrows = function () {
    $.ajax({
        url: baseURL + "TopicMaster/getAllTopicMaster",
        method: "POST",
        data: JSON.stringify(objnull),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },       
        success: function (response) {           
            var totalrows = response.responseValue.topicMaster[0].totalrow;
            // alert(totalrows);
            // alert(totalrows);
           
             $('.pagination').bootpag({
                 total: Math.ceil(totalrows / $('#numofrows option:selected').val()), //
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
                 /*alert(num);*/
                 getTopicList(num);

                 //$("#content").html("Page " + num); // or some ajax content loading...
             });
        },  
    });
}
var saveTopic = function () {
    if ($('#txtName').val().trim() == "") {
        alert("Please Provide Topic Detail!!");
        return false;
    }
    var $myForm = $('#frmTopicMaster');
    if (!$myForm[0].checkValidity()) {
        $('<input type="submit">').hide().appendTo($myForm).click().remove();
        return;
    }
    else {
        if ($('#btnSave').html() == 'Save') {
            securl = "TopicMaster/insertTopicMaster"
            var obj = {
                name: $('#txtName').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId
            }
        }
        else {
            securl = "TopicMaster/updateTopicMaster"
            obj = {
                name: $('#txtName').val(),
                userId: JSON.parse(localStorage.getItem('userDetails')).userId,
                id: TopicMasterById
            }
        }
        console.log(obj)
        $.ajax({
            url: baseURL + securl,
            method: "POST",
            data: JSON.stringify(obj),
            contentType: "application/json; charset=utf-8",
            headers: {
                accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
            },
            statusCode: {
                401: function (response) {
                    window.Topic.href = "../index.html";
                }
            },
            success: function (response) {
                if (response.status == 1) {
                    if ($('#btnSave').html() == 'Save') {
                        alert('Topic Information Saved Successfully !!');
                    }
                    else {
                        alert('Topic Information Updated Successfully !!');
                    }
                    getTopicList();
                    $('#txtName').focus();
                    clearControls();
                }
                else {
                    alert(response.message);
                }
            }, complete: function () {
            }, error: function (error) {
                alert(error.responseJSON);
            }, failure: function (data) {
                console.log(data);
            }
        });
    }
}
var num = 1; 
var getTopicList = function (num) {
    var obj = {
        PageSize: $('#numofrows option:selected').val(),
        PageIndex: num
    }
    $.ajax({
        url: baseURL + "TopicMaster/getAllTopicMaster",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.Topic.href = "../index.html";
            }
        },
        success: function (response) {
            var totalrows=response.responseValue.topicMaster[0].totalrow
            if (response.responseValue != null) {
                if (response.status == 1) {
                    $("#dtTopicList tbody tr").remove();
                    var row = $("#dtTopicList thead tr").clone();
                    $.each(response.responseValue.topicMaster, function (i) {
                        $('.td_srno', row).text(i + 1);
                        $('.td_TopicName', row).text(this.name);
                        $('.td_action', row).html('<a href="javascript:;" onclick="getTopicMasterById(' + this.id + ')" ><img src="../images/edit.png" title="Edit"></a>&nbsp;&nbsp;<a href="javascript:;" onclick="DeleteTopicMaster(' + this.id + ')"><img src="../images/dustbin.png" title="Delete"></a>');
                        $("#dtTopicList tbody").append(row);
                        row = $("#dtTopicList thead tr:last").clone();
                    });
                }
                else {
                    alert(response.responseValue);
                }
            }
            else {
                $('#dtTopicList tbody').html("<tr><td colspan='4' style='text-align:center;color:red'>No Record Found</td></tr>");
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var indexnum = function () {
    //alert($('#numofrows option:selected').val());
    // document.getElementById('pagination').innerHTML = "";
    
}
var getTopicMasterById = function (id) {
    TopicMasterById = id;
    var obj = {
        id: id
    }
    $.ajax({
        url: baseURL + "TopicMaster/getTopicMasterById",
        method: "POST",
        data: JSON.stringify(obj),
        contentType: "application/json; charset=utf-8",
        headers: {
            accessToken: JSON.parse(localStorage.getItem('userDetails')).accessToken
        },
        statusCode: {
            401: function (response) {
                window.Topic.href = "../index.html";
            }
        },
        success: function (response) {

            if (response.status == 1) {
                var val = response.responseValue.topicMaster[0];
                $('#txtName').val(val.name);
                $('#btnSave').html('Update');
            }
            else {
                alert(response.responseValue);
            }
        }, complete: function () {
        }, error: function (error) {
            alert(error.responseJSON);
        }, failure: function (data) {
            console.log(data);
        }
    });
}
var DeleteTopicMaster = function (id) {
    return new Promise(function (resolve, reject) {
        $.confirm({
            title: 'Are you sure you want to delete?',
            buttons: {
                Yes: {
                    text: 'Yes',
                    action: function () {
                        var obj = {
                            id: id,
                            userId: JSON.parse(localStorage.getItem('userDetails')).userId
                        };
                        $.ajax({
                            url: baseURL + "TopicMaster/deleteTopicMaster",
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
                                    showSnackbar();
                                    resolve(response); // Resolve the promise with the response
                                    getTopicList();

                                } else {
                                    reject(response.responseValue); // Reject with the error message
                                }
                            },
                            error: function (error) {
                                reject('Error deleting item.'); // Reject with a generic error message
                                console.error(error);
                            }
                        });
                    }
                },
                No: {
                    text: 'No',
                    action: function () {
                        reject('User cancelled'); // Reject with a cancellation message
                    }
                }
            }
        });
    });
};






























