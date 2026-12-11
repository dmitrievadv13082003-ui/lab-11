import React from "react";
import ReactDOM from "react-dom";

const lastName = "Дмитриева";
const firstName = "Дарья";
const luckyNumber = 7;

ReactDOM.render(
  <div><h1 style={{ color: "#2868a9", fontSize: "32px", borderBottom: "2px solid #68bfa0", paddingBottom: "12px" }}>Привет {lastName} {firstName}!</h1><p>Твоё счастливое число это {luckyNumber}</p></div>,
  document.getElementById("root")
);
