import React, { useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contacto() {
  const [formData, setFormData] = useState({ nombre: "", email: "", mensaje: "" });
  const [success, setSuccess] = useState("");

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs.send(
      "TU_SERVICE_ID",
      "TU_TEMPLATE_ID",
      formData,
      "TU_PUBLIC_KEY"
    )
    .then(() => setSuccess("Mensaje enviado correctamente"))
    .catch(() => setSuccess("Error al enviar mensaje"));
  };

  return (
    <section id="contacto" className="min-h-screen bg-dark-gradient flex flex-col items-center justify-center px-4 py-12">
      <h2 className="text-neon text-4xl md:text-5xl font-orbitron drop-shadow-glow mb-6">
        Contacto
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-lg">
        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={formData.nombre}
          onChange={handleChange}
          className="p-3 rounded bg-gray-800 text-light placeholder-grayLight focus:outline-none focus:ring-2 focus:ring-neon"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="p-3 rounded bg-gray-800 text-light placeholder-grayLight focus:outline-none focus:ring-2 focus:ring-neon"
          required
        />
        <textarea
          name="mensaje"
          placeholder="Mensaje"
          value={formData.mensaje}
          onChange={handleChange}
          className="p-3 rounded bg-gray-800 text-light placeholder-grayLight focus:outline-none focus:ring-2 focus:ring-neon"
          required
        />
        <button type="submit" className="bg-neon text-dark font-semibold p-3 rounded hover:bg-neon-soft transition-colors">
          Enviar
        </button>
      </form>
      {success && <p className="text-neon mt-4">{success}</p>}
    </section>
  );
}
