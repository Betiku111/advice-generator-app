// Select DOM elements
const adviceId = document.getElementById("advice-number");
const adviceText = document.getElementById("advice-text");
const diceBtn = document.getElementById("dice-button");

// API URL
const API_URL = "http://api.adviceslip.com/advice";

// Fetch advice from API
async function getAdvice() {
  try {
    diceBtn.disabled = true;

    // Prevent API caching
    const response = await fetch(`${API_URL}?t=${Date.now()}`);

    if (!response.ok) {
      throw new Error("Failed to fetch advice");
    }

    const data = await response.json();
    showAdvice(data.slip);

  } catch (error) {
    showAdvice({
      id: "000",
      advice: "Oops! Something went wrong. Try again."
    });
    console.error(error);

  } finally {
    diceBtn.disabled = false;
  }
}

// Update UI
function showAdvice(advice) {
  adviceId.textContent = advice.id;
  adviceText.textContent = `"${advice.advice}"`;
}

// Click event
diceBtn.addEventListener("click", getAdvice);

// Load advice on page start
// document.addEventListener("DOMContentLoaded", getAdvice);
