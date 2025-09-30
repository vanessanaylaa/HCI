function openModal(title, body) {
  document.getElementById("modal-title").innerText = title;
  document.getElementById("modal-body").innerHTML = body;
  document.getElementById("modal").style.display = "block";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}


window.onclick = function (event) {
  if (event.target == document.getElementById("modal")) {
    closeModal();
  }
};
