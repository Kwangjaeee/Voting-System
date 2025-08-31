const form = document.getElementById("voteForm");
const message = document.getElementById("message");
const voterIdInput = document.getElementById("voterId");
const submitButton = document.getElementById("submitVoteBtn");

const candidates = {
    president: ["Manny Pacquiao", "Macmac"],
    vicePresident: ["Donato Boy Bati", "Catlibog"],
    treasurer: ["Claudine Co Paldo", "Bi Bi Qouh"],
    secretary: ["Marinela Secretary ni Pleo", "Raven Paralejo"],
    pio: ["Donalduck Bartolome", "Judasantamaria"]
};

const POSITIONS = Object.keys(candidates);

let messageTimeout;

function renderVotingForm() {
    form.innerHTML = '';
    POSITIONS.forEach(position => {
        const section = document.createElement("section");
        const h2 = document.createElement("h2");
        h2.textContent = position.charAt(0).toUpperCase() + position.slice(1).replace(/([A-Z])/g, ' $1');
        section.appendChild(h2);

        candidates[position].forEach(candidate => {
            const label = document.createElement("label");
            const input = document.createElement("input");
            input.type = "radio";
            input.name = position;
            input.value = candidate;
            label.appendChild(input);
            label.appendChild(document.createTextNode(` ${candidate}`));
            section.appendChild(label);
            section.appendChild(document.createElement("br"));
        });
        form.appendChild(section);
    });
}

renderVotingForm();


submitButton.addEventListener("click", (e) => {
    e.preventDefault();

    const voterId = voterIdInput.value.trim();
    if (!voterId) {
        showMessage("Please enter your Student ID.", "error");
        return;
    }

    let data = JSON.parse(localStorage.getItem("electionData")) || { votes: {}, votedIds: [] };

    if (data.votedIds.includes(voterId)) {
        showMessage("This ID has already voted.", "error");
        return;
    }

    const selections = {};
    let valid = true;

    POSITIONS.forEach(position => {
        const choice = form.querySelector(`input[name="${position}"]:checked`);
        if (choice) {
            selections[position] = choice.value;
        } else {
            valid = false;
        }
    });

    if (!valid) {
        showMessage("Please complete all selections.", "error");
        return;
    }

    POSITIONS.forEach(position => {
        const candidate = selections[position];
        if (!data.votes[position]) data.votes[position] = {};
        if (!data.votes[position][candidate]) data.votes[position][candidate] = 0;
        data.votes[position][candidate] += 1;
    });

    data.votedIds.push(voterId);
    localStorage.setItem("electionData", JSON.stringify(data));

    showMessage("Vote submitted successfully!", "success");
    form.reset();
    voterIdInput.value = "";
});

function showMessage(text, type) {
  if (messageTimeout) {
    clearTimeout(messageTimeout);
  }

  message.textContent = text;
  message.className = type;


  messageTimeout = setTimeout(() => {
    message.textContent = '';
    message.className = ''; 
  }, 3000); 
}