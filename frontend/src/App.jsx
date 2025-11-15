import React from "react";
import Header from "./components/Header";
import Inicio from "./components/Inicio";
import Instrucciones from "./components/Instrucciones";
import Comparador from "./components/Comparador";
import Contacto from "./components/Contacto";

export default function App() {
  return (
    <div>
      <Header />
      <Inicio />
      <Instrucciones />
      <Comparador />
      <Contacto />
    </div>
  );
}
