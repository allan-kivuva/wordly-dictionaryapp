const form = document.querySelector("#searchForm");
const input = document.querySelector("#input");
const results = document.querySelector("#results");


document.body.addEventListener("dblclick", () => {
    document.body.classList.toggle("dark");
});

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let searchTerm = input.value.trim();

    if (!searchTerm) {
        results.innerHTML = `<p class="error">Kindly search for a word</p>`;
        return;
    }

    results.innerHTML = `<p>Loading...</p>`;

    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${searchTerm}`);

        if (!response.ok) {
            throw new Error("Word not found");
        }

        const data = await response.json();
        displayDefinition(data);

    } catch (error) {
        console.error(error);
        results.innerHTML = `<p class="error">Word not found or something went wrong.</p>`;
    }
});

function displayDefinition(words) {
    results.innerHTML = "";

    if (!Array.isArray(words)) {
        results.innerHTML = `<p class="error">No results found.</p>`;
        return;
    }

    words.forEach(word => {
        const div = document.createElement("div");
        div.classList.add("word");

        const phonetic = word.phonetics?.[0]?.text || "N/A";
        const audio = word.phonetics?.[0]?.audio || "";

        const meaning = word.meanings?.[0];
        const definition = meaning?.definitions?.[0]?.definition || "No definition available";
        const example = meaning?.definitions?.[0]?.example || "No example available";
        const partOfSpeech = meaning?.partOfSpeech || "N/A";
        const synonyms = meaning?.synonyms?.slice(0, 3).join(", ") || "None";

        div.innerHTML = `
            <h2>${word.word}</h2>
            <p><strong>Pronunciation:</strong> ${phonetic}</p>
            <p><strong>Part of Speech:</strong> ${partOfSpeech}</p>
            <p><strong>Definition:</strong> ${definition}</p>
            <p><strong>Example:</strong> ${example}</p>
            <p><strong>Synonyms:</strong> ${synonyms}</p>
            ${audio ? `<audio controls src="${audio}"></audio>` : "<p>No audio available</p>"}
        `;

        results.appendChild(div);
    });
}