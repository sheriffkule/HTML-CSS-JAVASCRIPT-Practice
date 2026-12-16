let participants = [];
let voteChart;

function addParticipant() {
  const nameInput = document.getElementById('participant-name');
  const name = nameInput.value.trim();

  if (name) {
    participants.push({ name, votes: 0 });
    nameInput.value = '';
    updateVoteSection();
    toggleVotingSection();
    updateChart();
  }
}

function incrementVote(index) {
  if (!participants[index]) return;

  participants[index].votes++;
  updateVoteSection();
  updateChart();
}

function decrementVote(index) {
  if (!participants[index] || participants[index].votes === 0) return;

  participants[index].votes--;
  updateVoteSection();
  updateChart();
}

function updateVoteSection() {
  const voteSection = document.getElementById('vote-section');
  voteSection.innerHTML = '';

  participants.forEach((participant, index) => {
    const participantDiv = document.createElement('div');
    participantDiv.className = 'participant';

    const nameLabel = document.createElement('span');
    nameLabel.textContent = `${participant.name} (${participant.votes})`;

    const voteButtons = document.createElement('div');
    voteButtons.className = 'vote-buttons';

    const addVoteButton = document.createElement('button');
    addVoteButton.textContent = 'Add Vote';
    addVoteButton.addEventListener('click', () => incrementVote(index));

    const voteCount = document.createElement('span');
    voteCount.className = 'vote-count';
    voteCount.textContent = participant.votes;

    const removeVoteButton = document.createElement('button');
    removeVoteButton.textContent = 'Remove Vote';
    removeVoteButton.addEventListener('click', () => decrementVote(index));

    voteButtons.append(addVoteButton, voteCount, removeVoteButton);
    participantDiv.append(nameLabel, voteButtons);
    voteSection.appendChild(participantDiv);
  });
}

function updateChart() {
  const ctx = document.getElementById('vote-chart').getContext('2d');
  const labels = participants.map((p) => p.name);
  const data = participants.map((p) => p.votes);

  if (voteChart) voteChart.destroy();

  voteChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Number of Votes',
          data: data,
          backgroundColor: 'rgba(54, 162, 235, 0.4)',
          borderColor: 'rgba(54, 162, 235, 1)',
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
        },
      },
    },
  });
}

function toggleVotingSection() {
  const votingSection = document.getElementById('voting-section');
  votingSection.hidden = participants.length === 0;
}

document.addEventListener('DOMContentLoaded', () => {
  const nameInput = document.getElementById('participant-name');
  nameInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      addParticipant();
    }
  });
});
