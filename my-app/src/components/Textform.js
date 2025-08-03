import React, { useState } from "react";

export default function Textform() {
  const handleUpClick = () => {
    console.log("Uppercase was clicked." + text);
    let newText = text.toUpperCase();
    setText(newText);
  };
   const handleUpClick2 = () => {
    console.log("Lowercase was clicked." + text);
    let newText = text.toLowerCase();
    setText(newText);
  };
  const handleOnChange = (event) => {
    console.log("On Change");
    setText(event.target.value);
  };

  const [text, setText] = useState("");
  return (
    <>
    <div className="container">
      <div className="mb-3">
        <label htmlFor="mybox" className="form-label"></label>
        <textarea
          className="form-control"
          value={text}
          onChange={handleOnChange}
          id="mybox"
          rows="8"
        ></textarea>
      </div>
      <button className="btn btn-primary mx-2" onClick={handleUpClick}>
        Convert to Uppercase
      </button>
      <button className="btn btn-primary mx-2" onClick={handleUpClick2}>
        Convert to Lowercase
      </button>
    </div>
    <div className="container my-3">
<h2>Your text summary</h2>
<p>{text.split(" ").length} words and {text.length} characters</p>
    </div>
    </>

    
  );
}
