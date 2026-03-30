import { useState } from "react";

function App() {
    const [prompt, setPrompt] = useState("");
    const [genre, setGenre] = useState("horror");
    const [length, setLength] = useState("short");
    const [story, setStory] = useState("");

    const generateStory = async () => {
        const res = await fetch("/api/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ prompt, genre, length }),
        });

        const data = await res.json();
        setStory(data.story);
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>AI Story Generator</h1>

            <input
                type="text"
                id="prompt"
                name="prompt"
                placeholder="Enter story idea..."
                onChange={(e) => setPrompt(e.target.value)}
            />

            <br /><br />

            <select id="genre" onChange={(e) => setGenre(e.target.value)}>
                <option value="horror">Horror</option>
                <option value="thriller">Thriller</option>
                <option value="romance">Romance</option>
            </select>

            <select id="length" onChange={(e) => setLength(e.target.value)}>
                <option value="short">Short</option>
                <option value="medium">Medium</option>
                <option value="long">Long</option>
            </select>

            <br /><br />

            <button onClick={generateStory}>Generate Story</button>

            <p style={{ marginTop: "20px" }}>{story}</p>
        </div>
    );
}

export default App;