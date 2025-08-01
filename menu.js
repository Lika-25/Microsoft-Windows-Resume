$(document).ready(function () {
  var menuVisible = false;
  $("#menu-table").hide();

  $("#menu-button").click(function () {
    if (!menuVisible) {
      $("#menu-table").show();
      menuVisible = true;
    } else {
      $("#menu-table").hide();
      menuVisible = false;
    }
  });

  $(document).click(function (e) {
    if (!$(e.target).closest("#menu-button, #menu-table").length && menuVisible) {
      $("#menu-table").hide();
      menuVisible = false;
    }
  });
});
