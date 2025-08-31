const resultsDiv = document.getElementById("results"); 
const refreshBtn = document.getElementById("refreshBtn");
const resetBtn = document.getElementById("resetBtn");

const POSITIONS = [
  { key: "president", label: "President" },
  { key: "vicePresident", label: "Vice President" },
  { key: "treasurer", label: "Treasurer" },
  { key: "secretary", label: "Secretary" },
  { key: "pio", label: "PIO" }
];

async function loadResultsAsync() {
  await new Promise(resolve => setTimeout(resolve, 500)); 
  const data = JSON.parse(localStorage.getItem("electionData")) || { votes: {} };

  POSITIONS.forEach(({ key, label }) => {
    const candidates = data.votes[key] || {};
    const positionTallyDiv = document.getElementById(`${key}-tally`);

    while (positionTallyDiv.children.length > 1) { 
        positionTallyDiv.removeChild(positionTallyDiv.lastChild);
    }

    if (Object.keys(candidates).length === 0) {
      const p = document.createElement("p");
      p.textContent = "No votes yet.";
      positionTallyDiv.appendChild(p);
    } else {
      const sortedCandidates = Object.entries(candidates).sort(([, countA], [, countB]) => countB - countA);

      sortedCandidates.forEach(([candidate, count]) => {
        const p = document.createElement("p");
        p.textContent = `${candidate}: ${count}`;
        positionTallyDiv.appendChild(p);
      });
    }
  });
}

refreshBtn.addEventListener("click", async () => {
  refreshBtn.textContent = "Refreshing...";
  refreshBtn.disabled = true;
  await loadResultsAsync();
  refreshBtn.textContent = "Refresh";
  refreshBtn.disabled = false;
});

resetBtn.addEventListener("click", async () => {
  if (confirm("Are you sure you want to reset all vote counts? This cannot be undone.")) {
    const emptyData = { votes: {}, votedIds: [] };
    localStorage.setItem("electionData", JSON.stringify(emptyData));
    await loadResultsAsync();
    alert("All votes have been reset!");
  }
});

window.addEventListener("storage", async () => {
  await loadResultsAsync();
});

loadResultsAsync();