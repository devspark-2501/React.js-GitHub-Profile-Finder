import React, { useState } from "react";

const Concept = () => {
    const [input, setInput] = useState('');
    const [data, setData] = useState(null);

    async function FetchProfile() {
        if (!input) return;

        const res = await fetch(`https://api.github.com/users/${input}`);
        const result = await res.json();
        setData(result);
    }

    return (
        <div>
            <input 
                type="text" 
                placeholder="Enter Github Profile Name!!"
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />
            <button onClick={FetchProfile}>Click</button>

            {data && (
                <div>
                    <img src={data.avatar_url} alt="avatar" width="100" />
                    <p>{data.login}</p>
                </div>
            )}
        </div>
    )
}

export default Concept;