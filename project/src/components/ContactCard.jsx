import React from "react";
export default function ContactCard({ name, avatar, phone, email }) {
  return <article className="contact-card">
    <h2>{name}</h2>
    <img src={avatar} alt={`Аватар: ${name}`} width="120" height="120" />
    <p><a href={`tel:${phone.replace(/[ ()-]/g, "")}`}>{phone}</a></p>
    <p><a href={`mailto:${email}`}>{email}</a></p>
  </article>;
}
