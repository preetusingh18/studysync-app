
document.addEventListener("DOMContentLoaded", function () {

  console.log("StudySync Working!");

  // Search Function
  const searchInput = document.getElementById("searchInput");

  if (searchInput) {
    searchInput.addEventListener("input", function () {

      let filter = this.value.toLowerCase();
      let notes = document.querySelectorAll(".note-card");

      notes.forEach(note => {
        let text = note.innerText.toLowerCase();

        note.style.display = text.includes(filter)
          ? ""
          : "none";
      });

    });
  }

});

