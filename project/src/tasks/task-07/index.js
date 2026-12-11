import React from "react";
import ReactDOM from "react-dom";
import ContactCard from "../../components/ContactCard.jsx";

ReactDOM.render(
  <div><h1>Мои контакты</h1><div className="contacts">
  <ContactCard name="Дарья Дмитриева" avatar="./images/avatar-1.jpg" phone="+7 (900) 000-00-01" email="darya@example.com" />
  <ContactCard name="Анна Иванова" avatar="./images/avatar-2.jpg" phone="+7 (900) 000-00-02" email="anna@example.com" />
  <ContactCard name="Иван Петров" avatar="./images/avatar-3.jpg" phone="+7 (900) 000-00-03" email="ivan@example.com" />
</div></div>,
  document.getElementById("root")
);
