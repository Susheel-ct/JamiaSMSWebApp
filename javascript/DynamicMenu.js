$(document).ready(function () {
    //console.log(JSON.parse(localStorage.getItem('menuDetails')));
    //loadMenu();
    //alert();
});

var loadMenu = function () {
  
  $('#sidemenu').empty();
   var parentMenu;

   //$('#sidemenu')
    $.each(JSON.parse(localStorage.getItem('menuDetails')), function () {
       
        if (this.parentID === 0)
        {
           // alert('dfgfgg');
            parentMenu = '<li><a onClick="hi(this.href)" class="collapsed toggle-switch" data-toggle="collapse" aria-expanded="false" aria-controls="master" href="#master"><span class="sidebar-icon"><i class="fa fa-list"></i></span><span class="nav">'+this.menuName+'</span><b class="caret"></b></a></li>';
            //$.each(JSON.parse(localStorage.getItem('menuDetails')), function () {

            //}); 

            $('#sidebar ul').append(parentMenu);

           // $('#sidebar ul').append('<li><a onClick="hi(this.href)" class="collapsed toggle-switch" data-toggle="collapse" aria-expanded="false" aria-controls="master" href="#master"><span class="sidebar-icon"><i class="fa fa-list"></i></span><span class="nav">' + this.menuName +'</span><b class="caret"></b></a></li>');
           
           // parentMenu = '';
        }
     
    });
}