export default function Navegacao({ abaAtiva, setAbaAtiva }) {
  return (
    <nav className="navegacao">
      <button 
        className={`btn-pilula ${abaAtiva === 'habilidades' ? 'ativo' : ''}`} 
        onClick={() => setAbaAtiva('habilidades')}
      >
        Minhas Habilidades
      </button>
      
      <button 
        className={`btn-pilula ${abaAtiva === 'trajetoria' ? 'ativo' : ''}`} 
        onClick={() => setAbaAtiva('trajetoria')}
      >
        Trajetória Profissional
      </button>
      
      <button 
        className={`btn-pilula ${abaAtiva === 'comportamental' ? 'ativo' : ''}`} 
        onClick={() => setAbaAtiva('comportamental')}
      >
        Currículo Comportamental
      </button>
    </nav>
  );
}