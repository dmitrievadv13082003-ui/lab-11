import React, { useState } from "react";
export default function HelloForm() {
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  function handleSubmit(event) {
    event.preventDefault(); // Форма меняет состояние, страница не перезагружается.
    setName(text.trim());
  }
  return <div className="form-demo">
    <h1>Hello{name ? ` ${name}` : ""}</h1>
    <form onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="name">Текст приветствия</label>
      <input id="name" name="name" autoComplete="given-name" placeholder="What's your name?"
        value={text} onChange={event => setText(event.target.value)} />
      <button type="submit">Submit</button>
    </form>
  </div>;
}
