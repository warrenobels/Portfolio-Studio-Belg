const grid = document.getElementById("grid");
const modal = document.getElementById("modal");
const videoContainer = document.getElementById("video-container");
const closeBtn = document.querySelector(".close");

// Haal projecten op uit video.json
fetch("video.json")
  .then(res => res.json())
  .then(data => {
    data.forEach(video => {
      const div = document.createElement("div");
      div.classList.add("project");

      div.innerHTML = `
        <img src="${video.thumbnail}" alt="${video.title}" />
        <div class="overlay">
          <div style="font-size:40px;">▶</div>
          <h3>${video.title}</h3>
        </div>
      `;

      // Klik opent modal
      div.addEventListener("click", () => openModal(video.videoUrl));

      grid.appendChild(div);
    });
  })
  .catch(err => console.error("Kan video.json niet laden:", err));

// Open modal functie
function openModal(url) {
  modal.style.display = "flex";
  videoContainer.innerHTML = `
    <iframe src="${url}" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>
  `;
}

// Sluit modal via ✕ knop
closeBtn.onclick = function () {
  modal.style.display = "none";
  videoContainer.innerHTML = "";
};

// Sluit modal als je buiten content klikt
window.onclick = function (e) {
  if (e.target == modal) {
    modal.style.display = "none";
    videoContainer.innerHTML = "";
  }
};