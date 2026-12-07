
const textInput = document.getElementById("textInput");
const wordCount = document.getElementById("wordCount");
const charCount = document.getElementById("charCount");

function updateCounter() {
  const text = textInput.value;

  // شمارش کلمات فارسی و انگلیسی
  const words = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;

  // شمارش حروف و اعداد، بدون فاصله و خط جدید
  const characters = text.replace(/\s/g, "").length;

  wordCount.textContent = words;
  charCount.textContent = characters;
}

// هنگام تایپ، نتیجه به‌روز شود
textInput.addEventListener("input", updateCounter);
