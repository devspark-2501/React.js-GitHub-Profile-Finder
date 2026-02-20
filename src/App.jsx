import React, { useState } from "react";

const App = () => {
  const [input, setInput] = useState("");
  const [data, setData] = useState(null);

  const FetchProfile = async () => {
    if (!input) return;

    const res = await fetch(`https://api.github.com/users/${input}`);
    const result = await res.json();
    setData(result);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center py-16 px-4">
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <input
          onChange={(e) => setInput(e.target.value)}
          value={input}
          type="text"
          className="py-4 px-14 text-white bg-slate-800 rounded-full shadow-2xl border-none font-semibold placeholder:text-white text-3xl opacity-70"
          placeholder="Enter Your Profile Name"
        />

        <button
          className="py-4 px-6 text-white font-semibold bg-slate-800 rounded-full placeholder:text-white text-3xl opacity-70"
          onClick={FetchProfile}
        >
          Search
        </button>
      </div>

      {data && (
        <div className="mt-8 w-160 bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 p-8">
          <div className="flex flex-col sm:flex-row items-center gap-8">
            <img
              className="rounded-full w-32 h-32 border-4 border-slate-700 shadow-xl"
              src={data.avatar_url}
              alt="Avatar"
            />

            <div className="text-center sm:text-left">
              <h2 className="text-3xl font-bold text-white">
                {data.name || "No Name"}
              </h2>
              <p className="text-slate-400 text-lg">
                @{data.login}
              </p>
            </div>
          </div>

          <p className="mt-8 text-slate-300 leading-relaxed text-center sm:text-left">
            {data.bio || "No bio available."}
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4 bg-slate-900 p-6 rounded-xl">
            <div className="text-center">
              <p className="text-2xl font-bold text-white">
                {data.public_repos}
              </p>
              <p className="text-slate-400 text-sm">Repositories</p>
            </div>

            <div className="text-center">
              <p className="text-2xl font-bold text-white">
                {data.followers}
              </p>
              <p className="text-slate-400 text-sm">Followers</p>
            </div>

            <div className="text-center">
              <p className="text-2xl font-bold text-white">
                {data.following}
              </p>
              <p className="text-slate-400 text-sm">Following</p>
            </div>
            
          </div>
        </div>
      )}
    </div>
  );
};

export default App;