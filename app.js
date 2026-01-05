const API = "https://rickandmortyapi.com/api/character";
const container = document.getElementById("cards");
const getPersons = async () => {
  try {
    const response = await fetch(API, { cache: "no-store" });
    const data = await response.json();
    console.log(data);
    container.innerHTML = ""; 
    data.results.map((person)=>{
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src=${person.image} alt=${person.name}>
        <h2>${person.name}</h2>
        <p>${person.age}</p>
      `;
      container.appendChild(card);
    })
  } catch (err) {
    container.innerHTML = "<p>Ошибка загрузки персонажей</p>";
    console.error(err);
  }
};
getPersons();