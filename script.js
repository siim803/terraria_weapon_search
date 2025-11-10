
let selectedClass = null;
let selectedFaze = null;


async function updateOutput() {
  if (selectedClass && selectedFaze) {
    const response = await fetch('csvjson.json');
    const data = await response.json();

    const filteredItems = data.filter(
      weapon => weapon.CLASS === selectedClass && weapon["GAME PROGRESSION"] === selectedFaze
    );

    let outputText = `${selectedClass} Weapons (${selectedFaze}):\n`;
    filteredItems.forEach(weapon => {
      outputText += `${weapon.NAME}\n`;
    });
    document.querySelector('textarea.output').value = outputText;
  } else {
    document.querySelector('textarea.output').value = "";
  }
}

document.querySelectorAll('.class-dropdown ul li a').forEach(item => {
  item.addEventListener('click', event => {
    event.preventDefault();
    selectedClass = event.target.textContent.trim();
    updateOutput();
  });
});

document.querySelectorAll('.faze-dropdown ul li a').forEach(item => {
  item.addEventListener('click', event => {
    event.preventDefault();
    selectedFaze = event.target.textContent.trim();
    updateOutput();
  });
});

function saveItems() {
  fetch("https://kool.krister.ee/chat/Terraria_weapon_search")
  .then(response => response.json())
  .then(json => {
    let row = '<tr><th>Name</th><th>Class</th><th>Game Progression</th></tr>';
    json.forEach(item => {
      li += '<tr><td>${item.NAME} 
    
      '
    })
  })
}
