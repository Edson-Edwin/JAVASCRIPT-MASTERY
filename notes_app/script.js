const titleInput = document.getElementById("title");
const bodyInput = document.getElementById("body");
const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notesContainer");
const searchInput = document.getElementById("search");
const charWarning = document.getElementById("charWarning");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

// -------- SAVE --------
function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

// -------- RENDER --------
function renderNotes(filteredNotes = notes) {
  notesContainer.innerHTML = "";

  if (!filteredNotes.length) {
    notesContainer.innerHTML = `<p class="empty">No notes yet</p>`;
    return;
  }

  filteredNotes
    .sort((a, b) => b.updated - a.updated)
    .forEach(note => {
      const div = document.createElement("div");
      div.className = "note";
      div.dataset.id = note.id;

      div.innerHTML = `
        <h3 contenteditable="true" class="edit-title">${note.title}</h3>
        <p contenteditable="true" class="edit-body">${note.body}</p>
        <button class="delete">Delete</button>
      `;

      notesContainer.appendChild(div);
    });
}

// -------- ADD --------
addBtn.addEventListener("click", () => {
  if (!titleInput.value || !bodyInput.value) {
    alert("Both fields required");
    return;
  }

  const newNote = {
    id: crypto.randomUUID(),
    title: titleInput.value,
    body: bodyInput.value,
    updated: Date.now()
  };

  notes = [newNote, ...notes];
  saveNotes();
  renderNotes();

  titleInput.value = "";
  bodyInput.value = "";
});

// -------- DELETE + EDIT (EVENT DELEGATION) --------
notesContainer.addEventListener("click", e => {
  if (e.target.classList.contains("delete")) {
    const id = e.target.parentElement.dataset.id;

    if (confirm("Delete this note?")) {
      notes = notes.filter(n => n.id !== id);
      saveNotes();
      renderNotes();
    }
  }
});

// -------- INLINE EDIT --------
notesContainer.addEventListener("input", e => {
  const card = e.target.closest(".note");
  if (!card) return;

  const id = card.dataset.id;

  notes = notes.map(note => {
    if (note.id === id) {
      return {
        ...note,
        title: card.querySelector(".edit-title").innerText,
        body: card.querySelector(".edit-body").innerText,
        updated: Date.now()
      };
    }
    return note;
  });

  saveNotes();
});

// -------- CHARACTER WARNING --------
bodyInput.addEventListener("input", () => {
  charWarning.textContent =
    bodyInput.value.length > 500 ? "Exceeded 500 characters!" : "";
});

// -------- DEBOUNCED SEARCH --------
function debounce(fn, delay) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
}

searchInput.addEventListener("input", debounce(() => {
  const term = searchInput.value.toLowerCase();
  const filtered = notes.filter(n =>
    n.title.toLowerCase().includes(term) ||
    n.body.toLowerCase().includes(term)
  );
  renderNotes(filtered);
}, 300));

// -------- INIT --------
renderNotes();