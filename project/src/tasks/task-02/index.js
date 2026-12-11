import React from "react";
import ReactDOM from "react-dom";

const lastName = "Дмитриева";
const firstName = "Дарья";
const luckyNumber = 7;

ReactDOM.render(
  <div><h1>Привет {lastName} {firstName}!</h1><p>Твоё счастливое число это {luckyNumber}</p></div>,
  document.getElementById("root")
);
