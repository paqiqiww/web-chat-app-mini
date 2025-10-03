const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("userInput");

// Fungsi kirim pesan user
function kirimPesan() {
  const pesan = userInput.value.trim();
  if (pesan === "") return;

  // Tambah pesan user
  tambahPesan(pesan, "user");

  // Reset input
  userInput.value = "";

  // Auto-reply bot
  setTimeout(() => {
    botReply(pesan);
  }, 800);
}

// Fungsi tambah pesan ke chatbox
function tambahPesan(teks, tipe) {
  const div = document.createElement("div");
  div.classList.add("message", tipe);
  div.textContent = teks;
  chatBox.appendChild(div);

  // Scroll otomatis ke bawah
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Fungsi balasan bot sederhana
function botReply(pesan) {
  let balasan = "Saya tidak mengerti, coba kata lain.";

  if (pesan.toLowerCase().includes("halo")) {
    balasan = "Hai! 👋 Ada yang bisa saya bantu?";
  } else if (pesan.toLowerCase().includes("siapa kamu")) {
    balasan = "Saya adalah bot chat mini buatanmu 🤖";
  } else if (pesan.toLowerCase().includes("terima kasih")) {
    balasan = "Sama-sama! 😊";
  }

  tambahPesan(balasan, "bot");
}