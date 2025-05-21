document.querySelectorAll('.dropdown ul li a').forEach(item => {
    item.addEventListener('click', async (event) => {
      event.preventDefault();
      const classType = event.target.textContent.trim();
      const response = await fetch('csvjson.json');
      const data = await response.json();
      
      

      const filteredItems = data.filter(weapon => {
        return weapon.CLASS === classType
      });
      const resultDiv = document.createElement('div');
      resultDiv.classList.add('results');
      resultDiv.innerHTML = `<h2>${classType} Weapons</h2>`;
      filteredItems.forEach(weapon => {
        const weaponElement = document.createElement('p');
        weaponElement.textContent = weapon.NAME;
        resultDiv.appendChild(weaponElement);
      });

      const contentDiv = document.querySelector('.content');
      const existingResults = document.querySelector('.results');
      if (existingResults) {
        existingResults.remove();
      }
      contentDiv.appendChild(resultDiv);
    });
  });
