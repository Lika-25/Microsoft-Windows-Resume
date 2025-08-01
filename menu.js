
  document.addEventListener("DOMContentLoaded", function() {
    const menuButton = document.getElementById("menu-button");
    const menuTable = document.getElementById("menu-table");

    menuButton.addEventListener("click", function() {
      if (menuTable.style.display === "none" || menuTable.style.display === "") {
        menuTable.style.display = "table";
      } else {
        menuTable.style.display = "none";
      }
    });
  });
