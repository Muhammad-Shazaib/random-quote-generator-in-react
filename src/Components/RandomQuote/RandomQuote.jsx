// import React, { useState, useEffect } from "react";
// import "./RandomQuote.css";
// import { FaFacebookSquare } from "react-icons/fa";
// import { TfiReload } from "react-icons/tfi";

// export const RandomQuote = () => {
//   let quotes = [];

//   // async function loadQuotes() {
//   //   const response = await fetch("https://api.allorigins.win/raw?url=https://type.fit/api/quotes");
//   //   const data = await response.json();
    
//   // }
//   const loadQuotes = async () => {
//   try {
//     const res = await fetch("https://dummyjson.com/quotes");
//     const data = await res.json();

//     setQuotes(data.quotes);

//     const index = Math.floor(Math.random() * data.quotes.length);
//     setCurrentQuote(data.quotes[index]);
//     setLoading(false);
//   } catch (error) {
//     console.error("Error:", error);
//     setLoading(false);
//   }
// };

//   const random = () => {
//     const select = quotes[Math.floor(Math.random() * quotes.length)];
//     setQuote(select);
//   };

//   const [quote, setQuote] = useState({
//     text: "The only way to do great work is to love what you do.",
//     author: "Steve Jobs",
//   });

//   loadQuotes();
//   return (
//     <div className="container">
//       <div className="quote"> {quote.text}</div>
//       <div className="line">
//         <div className="bottom">
//           <div className="author">- {quote.author}</div>
//           <div className="icons">
//             <TfiReload onClick={() => {random()}} />
//             <FaFacebookSquare />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

import { useEffect, useState } from "react";
import "./RandomQuote.css";

function RandomQuote() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dark, setDark] = useState(false);

  // 🔹 Load quote
  const loadQuote = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://dummyjson.com/quotes/random");
      const data = await res.json();
      setQuote(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  // 🔹 Copy quote
  const copyQuote = async () => {
    await navigator.clipboard.writeText(
      `"${quote.quote}" — ${quote.author}`
    );
    alert("Quote copied!");
  };

  // 🔹 Facebook share
  const shareFacebook = () => {
    const text = `"${quote.quote}" — ${quote.author}`;
    const url = `https://www.facebook.com/sharer/sharer.php?u=&quote=${encodeURIComponent(
      text
    )}`;
    window.open(url, "_blank");
  };

  // 🔹 Add to favorites
  const addToFavorites = () => {
    const oldFavs = JSON.parse(localStorage.getItem("quotes")) || [];
    localStorage.setItem("quotes", JSON.stringify([...oldFavs, quote]));
    alert("Added to favorites ❤️");
  };

  useEffect(() => {
    loadQuote();
  }, []);

  // 🔹 Loader
  if (loading) return <div className="loader"></div>;

  return (
    <div className={`quote-card ${dark ? "dark" : ""}`}>
      <h2>"{quote?.quote}"</h2>
      <p>— {quote?.author}</p>

      {/* 🔘 BUTTONS */}
      <div style={{ marginTop: "20px" }}>
        <button onClick={loadQuote}>New</button>
        <button onClick={copyQuote}>Copy</button>
        <button onClick={shareFacebook}>Facebook</button>
        <button onClick={addToFavorites}>❤️</button>
        <button onClick={() => setDark(!dark)}>
          {dark ? "Light" : "Dark"}
        </button>
      </div>
    </div>
  );
}

export default RandomQuote;


