import { useState } from 'react';
import FotoPerfil from '../assets/FotoPerfil.jpeg'; 

export default function Sidebar() {
  const [mostrarContato, setMostrarContato] = useState(false);

  return (
    <aside className="sidebar painel-vidro">
      
      <div className="foto-perfil">
        <img src={FotoPerfil} alt="Foto de Douglas Mathias Barboza" className="img-perfil" />
      </div>

      <h2>Douglas Mathias Barboza</h2>
      <p>Estudante de TI buscando se tornar um desenvolvedor Full-Stack apaixonado por criar projetos uteis.</p>
      
      <button 
        className="btn-tema" 
        onClick={() => setMostrarContato(!mostrarContato)}
      >
        {mostrarContato ? "Ocultar Contato" : "Mostrar Contato"}
      </button>

      {mostrarContato && (
        <div className="contato-info">
          <p>📞 (21) 99999-9999</p>
          <p>✉️ douglas@email.com</p>
        </div>
      )}
    </aside>
  );
}