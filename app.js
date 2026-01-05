const API = "http://192.168.31.79:8000/data";
const container = document.getElementById("cards");
const getPersons = async () => {
  try {
    const response = await fetch(API, { cache: "no-store" });
    const data = await response.json();
    console.log(data);
    container.innerHTML = ""; 
    data.map((person)=>{
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="./images/profile.png" alt="profile">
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