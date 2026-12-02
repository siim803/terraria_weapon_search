
let selectedClass = null;
let selectedFaze = null;

function setOutputText(text) {
  const output = document.getElementById('weaponOutput');
  if (output) {
    output.textContent = text;
  }
}

async function updateOutput() {
  if (selectedClass && selectedFaze) {
    const response = await fetch('csvjson.json');
    const data = await response.json();

    const filteredItems = data.filter(
      weapon => weapon.CLASS.trim().toLowerCase() === selectedClass.trim().toLowerCase()
        && weapon["GAME PROGRESSION"] === selectedFaze
    );

    let outputText = `${selectedClass} Weapons (${selectedFaze}):\n`;
    filteredItems.forEach(weapon => {
      outputText += `${weapon.NAME}\n`;
    });
    setOutputText(outputText);
    
    // Make weapon names clickable to save
    const weapons = filteredItems.map(w => w.NAME);
    window.currentWeapons = weapons;
  } else {
    setOutputText("");
    window.currentWeapons = [];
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

async function saveItems(weaponName) {
  if (!weaponName || !selectedClass || !selectedFaze) {
    alert("Please select a class, game progression, and provide a weapon name");
    return null;
  }
  
  try {
    const response = await fetch("https://kool.krister.ee/chat/Terraria_weapon_search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          search: weaponName,
          class: selectedClass,
          progression: selectedFaze
        })
    });

    if (!response.ok) {
        throw new Error("Request failed:" + response.status);
      }

    const data = await response.json();
    alert("Weapon saved successfully!");
    return data;

    }catch (err) {
      console.error("Error:", err);
      return null;
  
  }
}

async function getSavedItems() {
  try {
    const response = await fetch("https://kool.krister.ee/chat/Terraria_weapon_search", {
      method: "GET"
    });

      if (!response.ok) {
        throw new Error("Request faild:" + response.status);
      }

      const text = await response.text();
      console.log("Response text:", text);
      
      if (!text) {
        throw new Error("Empty response from server");
      }
      
      const savedItems = JSON.parse(JSON.parse(text));
      
      let outputText = "Saved Items:\n";
      savedItems.forEach(item => {
        outputText += `${item.id} (${item.class} - ${item.progression})\n`;
      });
      setOutputText(outputText);
      
      return savedItems;

    } catch (err){
      console.error("Error", err);
      return null;
    } 
}