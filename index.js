const usersContainer = document.querySelector("#usersContainer");
const searchInput = document.querySelector("#searchInput");
const citySelect = document.querySelector("#citySelect");
const statusText = document.querySelector("#status");
const modal = document.querySelector("#modal");
const modalBody = document.querySelector("#modalBody");
const closeModalBtn = document.querySelector("#closeModal");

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

const populateCities = () => {
  cities.forEach((city) => {
    const option = document.createElement("option");
    option.value = city;
    option.textContent = city;
    citySelect.appendChild(option);
  });
};

const loadUsers = async () => {
  const response = await fetch(API_URL);
  users = await response.json();
  renderUsers(users);
  populateCities();
};

const renderUsers = (list) => {
  usersContainer.innerHTML = "";

  if (list.length === 0) {
    statusText.textContent = "No users have been found";
  } else {
    statusText.textContent = `Showing ${list.length} of 10 users`;
  }

  list.forEach((user) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="https://robohash.org/${user.id}?set=set1&size=180x180" alt="Robot ${user.name}" />
      <h3>${user.name}</h3>
      <p>${user.address.city}</p>
    `;
    card.addEventListener("click", () => openModal(user));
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

const openModal = (user) => {
  modal.classList.remove("hidden");
  renderModalContent(user);
};

const closeModal = () => {
  modal.classList.add("hidden");
  modalBody.innerHTML = "";
};

closeModalBtn.addEventListener("click", closeModal);

const renderModalContent = (user) => {
  modalBody.innerHTML = `
    <h2>${user.name}</h2>
    <p><strong>Email:</strong> ${user.email}</p>
    <p><strong>City:</strong> ${user.address.city}</p>
    <h3>Posts</h3>
    <div id="posts"></div>
  `;

  renderPosts(user.id);
};

const renderPosts = async (userId) => {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
  );
  const posts = await response.json();

  const postsContainer = document.querySelector("#posts");

  const firstPosts = posts.slice(0, 3);

  postsContainer.innerHTML = `
  <h3>Recent posts</h3>
  <ul>
    ${firstPosts
      .map((post) => `<li><strong>${post.title}</strong><br>${post.body}</li>`)
      .join("")}
  </ul>`;
};

searchInput.addEventListener("input", filterUsers);
citySelect.addEventListener("change", filterUsers);

window.addEventListener("DOMContentLoaded", loadUsers);
