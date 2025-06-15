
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

async function saveItems() {
const response = await fetch('https://kool.krister.ee/chat/Terraria_weapon_search', {
  method: 'POST',
  headers: {
    'Content-type': 'application/json'
  }
  ,body: JSON.stringify(filteredItems)
});
if (response.ok) {
  alert('Filtered items saved to database!');
} else {
  alert('Faild to save filtered items.');
}
}

async function fetchData() {
const res = await fetch('https://kool.krister.ee/chat/Terraria_weapon_search');
const data = await response.json();
return data;
}