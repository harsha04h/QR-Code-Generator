const qrForm = document.getElementById("qrForm");
const textInput = document.getElementById("textInput");
const message = document.getElementById("message");
const qrImage = document.getElementById("qrImage");
const qrPlaceholder = document.getElementById("qrPlaceholder");
const downloadBtn = document.getElementById("downloadBtn");

qrForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const text = textInput.value.trim();
  message.textContent = "";

  if (!text) {
    message.textContent = "Please enter text or a link.";
    return;
  }

  try {
    qrForm.querySelector("button").disabled = true;
    qrForm.querySelector("button").textContent = "Generating...";

    const response = await fetch("/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong.");
    }

    qrImage.src = data.qrCode;
    downloadBtn.href = data.qrCode;
    qrImage.style.display = "block";
    downloadBtn.style.display = "inline-flex";
    qrPlaceholder.style.display = "none";
  } catch (error) {
    message.textContent = error.message;
  } finally {
    qrForm.querySelector("button").disabled = false;
    qrForm.querySelector("button").textContent = "Generate QR Code";
  }
});