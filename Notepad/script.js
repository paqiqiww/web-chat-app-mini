const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Tambah catatan
function addTask() {
  if (taskInput.value === "") return alert("Catatan tidak boleh kosong!");

  const li = document.createElement("li");
  li.textContent = taskInput.value;

  // Buat tombol aksi
  const actions = document.createElement("div");
  actions.classList.add("actions");

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✔ Selesai";
  completeBtn.onclick = () => li.classList.toggle("completed");

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑 Hapus";
  deleteBtn.onclick = () => li.remove();

  actions.appendChild(completeBtn);
  actions.appendChild(deleteBtn);
  li.appendChild(actions);

  taskList.appendChild(li);
  taskInput.value = "";
}