function selectClass() {
    const dropdown = document.getElementById('classDropdown');
    if (dropdown) {
        dropdown.classList.toggle('show');
    } else {
        console.error("Element with ID 'classDropdown' not found.");
    }
}
  
  window.onclick = function (event) {
    if (!event.target.matches('.dropButton')) {
      var dropdowns = document.getElementsByClassName('dropdown-content');
      var i;
      for (i = 0; i < dropdowns.length; i++) {
        var openDropdown = dropdowns[i];
        if (openDropdown.classList.contains('show')) {
          openDropdown.classList.remove('show');
        }
      }
    }
  };
  
  function selectGameFase() {
    const dropdown = document.getElementById('gfDropdown');
    if (dropdown) {
      dropdown.classList.toggle('show');
    } else {
      console.error("Element with ID 'gfDropdown' not found.");
    }
  }
  