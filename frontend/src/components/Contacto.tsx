'use client'

import React, { useState } from 'react';
import * as emailjs from '@emailjs/browser';

export default function Contacto() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await emailjs.send(
        'service_id', // Reemplaza con tu service ID
        'template_id', // Reemplaza con tu template ID
        formData,
        'public_key' // Reemplaza con tu public key
      );
      alert('Mensaje enviado exitosamente!');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error al enviar mensaje:', error);
      alert('Error al enviar mensaje. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-dark-gradient">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-orbitron text-neon text-center mb-12 drop-shadow-glow">
          Contacto
        </h2>

        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="bg-gray-900/40 p-8 rounded-2xl shadow-glow backdrop-blur-md">
            <div className="mb-6">
              <label htmlFor="name" className="block text-light mb-2">Nombre</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-gray-800 border border-purple-400 rounded-lg text-light focus:outline-none focus:border-neon"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="email" className="block text-light mb-2">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-gray-800 border border-purple-400 rounded-lg text-light focus:outline-none focus:border-neon"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block text-light mb-2">Mensaje</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-2 bg-gray-800 border border-purple-400 rounded-lg text-light focus:outline-none focus:border-neon resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-500 text-white py-3 rounded-lg font-semibold transition-all shadow-glow disabled:opacity-50"
            >
              {loading ? 'Enviando...' : 'Enviar Mensaje'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}