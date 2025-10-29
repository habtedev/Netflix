import React, { useState } from "react";

const languages = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "zh", name: "Chinese" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "ar", name: "Arabic" },
  // Add more languages as needed
];

function LanguagB() {
  const [selected, setSelected] = useState("en");

  return (
    <div style={{ padding: "2rem", maxWidth: 400, margin: "0 auto" }}>
      <h2>Choose Your Netflix Language</h2>
      <select
        value={selected}
        onChange={e => setSelected(e.target.value)}
        style={{ fontSize: "1.1rem", padding: "0.5rem", width: "100%" }}
      >
        {languages.map(lang => (
          <option key={lang.code} value={lang.code}>
            {lang.name}
          </option>
        ))}
      </select>
      <div style={{ marginTop: "1.5rem", fontSize: "1.1rem" }}>
        Selected Language: <b>{languages.find(l => l.code === selected)?.name}</b>
      </div>
    </div>
  );
}

export default LanguagB;
