const userInput = document.getElementById('userInput');
const searchBtn = document.getElementById('searchBtn');
const resultArea = document.getElementById('resultArea');
const profileCard = document.getElementById('profileCard');
const reposGrid = document.getElementById('reposGrid');
const statusMessage = document.getElementById('statusMessage');

// Event Listeners
searchBtn.addEventListener('click', () => fetchUser(userInput.value));
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') fetchUser(userInput.value);
});

async function fetchUser(username) {
    if (!username.trim()) {
        alert("Please enter a username!"); // Mandatory Error Handling [cite: 82]
        return;
    }

    // Reset UI
    statusMessage.innerHTML = "Searching...";
    resultArea.classList.add('hidden');
    
    try {
        const userRes = await fetch(`https://api.github.com/users/${username}`);
        
        if (!userRes.ok) {
            throw new Error("User not found"); // Mandatory Error Handling [cite: 81]
        }

        const userData = await userRes.json();
        const repoRes = await fetch(userData.repos_url);
        const repoData = await repoRes.json();

        displayUser(userData);
        displayRepos(repoData);
        
        statusMessage.innerHTML = "";
        resultArea.classList.remove('hidden');
        resultArea.classList.add('fade-in');

    } catch (err) {
        statusMessage.innerHTML = `<span class="text-red-500">${err.message}. Please try another word.</span>`;
    }
}

function displayUser(user) {
    profileCard.innerHTML = `
        <img src="${user.avatar_url}" class="w-32 h-32 rounded-full border-4 border-[#D4AF37]">
        <div class="text-center md:text-left flex-1">
            <h2 class="text-3xl font-bold text-[#D4AF37]">${user.name || user.login}</h2>
            <p class="text-gray-400 mb-2">@${user.login}</p>
            <p class="mb-4">${user.bio || 'This profile has no bio'}</p>
            <div class="flex flex-wrap gap-4 justify-center md:justify-start text-sm">
                <span><i class="fas fa-map-marker-alt text-[#D4AF37]"></i> ${user.location || 'N/A'}</span>
                <span><i class="fas fa-users text-[#D4AF37]"></i> ${user.followers} Followers</span>
                <span><i class="fas fa-star text-[#D4AF37]"></i> ${user.following} Following</span>
            </div>
            <a href="${user.html_url}" target="_blank" class="inline-block mt-4 text-black bg-[#D4AF37] px-4 py-1 rounded font-bold hover:bg-white transition-colors">View Profile</a>
        </div>
    `;
}

function displayRepos(repos) {
    reposGrid.innerHTML = '';
    // Sorting by stars or date can be added here
    repos.slice(0, 10).forEach(repo => {
        const card = document.createElement('div');
        card.className = 'repo-card bg-[#1a1a1a] border border-[#D4AF37]/20 p-4 rounded-lg transition-all duration-300';
        card.innerHTML = `
            <h3 class="font-bold text-[#D4AF37] truncate"><a href="${repo.html_url}" target="_blank">${repo.name}</a></h3>
            <p class="text-gray-400 text-sm h-10 overflow-hidden mt-2">${repo.description || 'No description available'}</p>
            <div class="mt-4 flex items-center gap-4 text-xs text-gray-300">
                <span><i class="fas fa-code text-[#D4AF37]"></i> ${repo.language || 'Plain Text'}</span>
                <span><i class="fas fa-star text-[#D4AF37]"></i> ${repo.stargazers_count}</span>
            </div>
        `;
        reposGrid.appendChild(card);
    });
}