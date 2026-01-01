
var TopicMasterById = 0;

$(document).ready(function () {

    numberofrows();
   // getTopicList();
    //$('.pagination').bootpag({
    //    total: 50,
    //    page: 2,
    //    maxVisible: 10,
    //    leaps: true,
    //    firstLastUse: true,
    //    first: 'First',
    //    last: 'Last',
    //    prev: 'Prev',
    //    next: 'Next',
    //    wrapClass: 'pagination',
    //    activeClass: 'active',
    //    disabledClass: 'disabled',
    //    nextClass: 'next',
    //    prevClass: 'prev',
    //    lastClass: 'last',
    //    firstClass: 'first'
    //}).on("page", function (event, num) {
    //    getTopicList(num);
       
    //    //$("#content").html("Page " + num); // or some ajax content loading...
    //});

    indexnums();


});

var numberofrows = function () {
   // $('#numofrows option').remove();
   // $('#numofrows').append($('<option value="25">Number of rows</option>'));    
    
        var originalNumber = 50;
    for ( multiple = originalNumber; multiple <= 1000; multiple += originalNumber) {
        // Use multiple however you want to
        $('#numofrows').append($('<option value="' + multiple + '">' + multiple + '</option>'));
    }
}

var indexnum = function () {
    //alert("indexClick");
    $('.pagination').bootpag({
        total: 50,
        page: 2,
        maxVisible: 5,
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
        getTopicList(num);

        //$("#content").html("Page " + num); // or some ajax content loading...
    });
}
var indexnums = function () {
    //alert("indexClick");
    $('#itemCount').val(4690);



    setTimeout(function () {
        $('.custom-pagination').rpmPagination({
            limit: parseInt($('#pageLimit').val()),
            total: parseInt($('#itemCount').val()),
            domElement: '.table-row'
        });
    }, 100);
    getTopicList();
}

var saveTopic = function () {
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
var num = "";
var getTopicList = function () {
    //alert($('#itembuttons').text());
    //alert(num);
    //indexnum();
    var obj = {
        PageSize: $('#pageLimit').val(),
        PageIndex: $('#itembuttons').text()
    }
    console.log(obj);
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
    $.confirm({
        title: 'Are you want to delete ?',
        buttons: {
            confirm: function () {
                var obj = {
                    id: id
                }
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
                            window.Topic.href = "../index.html";
                        }
                    },
                    success: function (response) {
                        if (response.status == 1) {
                            $.alert('Topic Information Deleted Successfully !!');
                            getTopicList();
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
            }, cancel: function () {
            }
        }
    });
}