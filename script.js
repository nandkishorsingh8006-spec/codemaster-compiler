
function runCode() {
  const code = document.getElementById("code").value;
  const language = document.getElementById("language").value;
  const output = document.getElementById("output");

  if (language === "Python") {
    output.textContent =
      "Python execution ke liye compiler API connect karna hoga.";
  } else {
    output.textContent =
      language + " execution ke liye compiler API connect karna hoga.";
  }
}

function clearCode() {
  document.getElementById("code").value = "";
  document.getElementById("output").textContent = "Output cleared!";
}
