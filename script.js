const input = document.querySelector("input");
const img = document.querySelector("img");
const generateBtn = document.querySelector("#Generate");
const downloadBtn = document.querySelector("#download");
const QR_text = document.querySelector("#QR-text");
const warning = document.querySelector("#alert-box");

const qrApi = "https://quickchart.io/qr?text=";

generateBtn.addEventListener("click", async () => {
  if (input.value.trim() == "") {
    warning.classList.add("alert-box");
    setTimeout(() => {
      warning.classList.remove("alert-box");
    }, 1500);
    input.focus();
  } else {
    img.src = qrApi + input.value;
    QR_text.style.display = "block";
    QR_text.textContent = `QR Code for:  ${input.value}`;
    input.value = "";
    input.focus();
    img.parentElement.classList.add("show-img");
  }
});

img.onload = () => {
  downloadBtn.style.display = "block";
};

downloadBtn.addEventListener("click", () => {
  // const link = document.createElement("a");
  // link.href = img.src;
  // link.download;
  // link.click();
  downloadImage(img.src, "QR-code.png");
});

input.addEventListener("keypress", (e) => {
  if (e.key == "Enter") {
    generateBtn.click();
  }
});

function downloadImage(url, fileName) {
  fetch(url)
    .then((res) => {
      return res.blob();
    })
    .then((blob) => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      link.click();
      URL.revokeObjectURL(link.href);
    })
    .catch((e) => {
      console.log(e);
    });
}
