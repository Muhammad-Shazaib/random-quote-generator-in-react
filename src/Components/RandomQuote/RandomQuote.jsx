import React, { useState } from "react";
import "./RandomQuote.css";
import { FaFacebookSquare } from "react-icons/fa";
import { TfiReload } from "react-icons/tfi";

export const RandomQuote = () => {

    let quotes = [];

  const [quote, setQuote] = useState({
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  });
  return (
    <div className="container">
      <div className="quote"> {quote.text}</div>
      <div className="line">
        <div className="bottom">
          <div className="author">- {quote.author}</div>
          <div className="icons">
            <TfiReload />
            <FaFacebookSquare />
          </div>
        </div>
      </div>
    </div>
  );
};
