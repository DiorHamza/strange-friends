const usersContainer = document.querySelector("#usersContainer");
const searchInput = document.querySelector("#searchInput");
const citySelect = document.querySelector("#citySelect");
const statusText = document.querySelector("#status");

let users = [];
const API_URL = "https://jsonplaceholder.typicode.com/users";

const cities = [
  "Gwenborough",
  "Wisokyburgh",
  "McKenziehaven",
  "South Elvis",
  "Roscoeview",
  "South Christy",
  "Howemouth",
  "Aliyaview",
  "Bartholomebury",
  "Lebsackbury",
];

cities.forEach((city) => {
  const option = document.createElement("option");
  option.value = city;
  option.textContent = city;
  citySelect.appendChild(option);
});

const loadUsers = async () => {
  const response = await fetch(API_URL);
  users = await response.json();
  renderUsers(users);
};

const renderUsers = (list) => {
  usersContainer.innerHTML = "";
  statusText.textContent = `Showing ${list.length} of 10 users`;

  list.forEach((user) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="https://robohash.org/${user.id}?set=set1&size=180x180" alt="Robot ${user.name}" />
      <h3>${user.name}</h3>
      <p>${user.address.city}</p>
    `;
    usersContainer.appendChild(card);
  });
};

const filterUsers = () => {
  const searchValue = searchInput.value.toLowerCase();
  const selectedCity = citySelect.value;

  const filtered = users.filter((user) => {
    const matchesName = user.name.toLowerCase().includes(searchValue);
    const matchesCity =
      selectedCity === "all" || user.address.city === selectedCity;
    return matchesName && matchesCity;
  });

  renderUsers(filtered);
};

searchInput.addEventListener("input", filterUsers);
citySelect.addEventListener("change", filterUsers);

window.addEventListener("DOMContentLoaded", loadUsers);
