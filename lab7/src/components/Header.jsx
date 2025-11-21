import React, { useState } from "react";

function Header() {
  const variantNumber = 21;
  const firstIndex = (variantNumber % 10) + 1; 
  const secondIndex = firstIndex + 1;          

  const [activeElements, setActiveElements] = useState({
    birthPlace: false,
    education: false,
  });

  const toggleColor = (key) => {
    setActiveElements((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <header>
      <div
          id="bioBlock"
          style={{
            margin: "20px auto",    
            padding: "15px",
            background: "#fcfcfcff",
            borderRadius: "12px",
            boxShadow: "0 2px 10px rgba(109, 40, 217, 0.15)",
            display: "flex",    
            flexDirection: "column",             
          }}
>
        <h2>ІО-32 Пилипчук Вікторія</h2>

        <p
          id="birthPlace"
          onClick={() => toggleColor("birthPlace")}
          style={{
            background: activeElements.birthPlace ? "#ff80ab" : "transparent",
            color: activeElements.birthPlace ? "#fff" : "#3b0764",
            cursor: "pointer",
            padding: "3px 5px",
            borderRadius: "5px",
          }}
        >
          Місце та дата народження: м. Рівне, 06.06.2006
        </p>

        <p
          id="education"
          onClick={() => toggleColor("education")}
          style={{
            background: activeElements.education ? "#80cbc4" : "transparent",
            color: activeElements.education ? "#fff" : "#3b0764",
            cursor: "pointer",
            padding: "3px 5px",
            borderRadius: "5px",
          }}
        >
          Освіта та роки: Хогвартс 2006–2008
        </p>
      </div>
    </header>
  );
}

export default Header;
