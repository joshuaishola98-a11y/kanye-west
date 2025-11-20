let intervalid;

function fetchQuote() {
  fetch("https://api.kanye.rest/")
    .then((response) => response.json())
    .then((data) => {
      document.getElementById("quote").innerText = data.quote;
    })
    .catch((error) => {
      console.error("Error fetching quote:", error);
    });
}

function startGeneratingQuotes() {
  fetchQuote(); // Fetch immediately
  intervalid = setInterval(fetchQuote, 5000); // Fetch every 5 seconds
}

document.getElementById("stopButton").addEventListener("click", () => {
  clearInterval(intervalid);

  document.getElementById("stopButton").disabled = true;
});

window.onload = startGeneratingQuotes;
