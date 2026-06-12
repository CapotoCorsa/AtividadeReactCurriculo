import { useState } from 'react';
import Sidebar from './components/BarraLateral';
import Navegacao from './components/Navegacao';
import CardHabilidade from './components/CardHabilidades'; 
import Rodape from './components/Rodape';
import './App.css';
import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaJava } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { SiSpringboot, SiPostgresql } from "react-icons/si";

export default function App() {
  const [abaAtiva, setAbaAtiva] = useState('habilidades');

  const habilidades = [
    { id: 1, titulo: "HTML5", icone: <FaHtml5 size={45} /> },
    { id: 2, titulo: "CSS3", icone: <FaCss3Alt size={45} /> },
    { id: 3, titulo: "JavaScript", icone: <IoLogoJavascript size={45} /> },
    { id: 4, titulo: "React", icone: <FaReact size={45} /> },
    { id: 5, titulo: "Node.js", icone: <FaNodeJs size={45} /> },
    { id: 6, titulo: "Java", icone: <FaJava size={45} /> },
    { id: 7, titulo: "Spring Boot", icone: <SiSpringboot size={45} /> },
    { id: 8, titulo: "PostgreSQL", icone: <SiPostgresql size={45} /> },
  ];

  return (
    <div className="container tema-outer-wilds">
      <div className="layout-principal">
        <Sidebar />
        
        <main className="conteudo-direito">
          <Navegacao abaAtiva={abaAtiva} setAbaAtiva={setAbaAtiva} />
          
          <div className="area-conteudo-dinamico">
            
            {abaAtiva === 'habilidades' && (
              <div className="secao-habilidades">
                <h2 className="titulo-secao">Minhas Habilidades</h2>
                <div className="grade-habilidades">
                  {habilidades.map((hab) => (
                    <CardHabilidade 
                      key={hab.id} 
                      titulo={hab.titulo} 
                      icone={hab.icone} 
                    />
                  ))}
                </div>
              </div>
            )}

            {abaAtiva === 'trajetoria' && (
              <div className="texto-grande painel-vidro">
                <h3>Sobre mim</h3>
                <p>Sou um desenvolvedor focado em criar soluções tecnológicas acessíveis e eficientes, com base sólida em Java, Spring Boot e PostgreSQL, além de conhecimentos em Front-end e versionamento (Git/GitHub). Construí minha base técnica através de cursos do SENAI e projetos práticos, como o VitaLink e projetos acadêmicos onde atuei na liderança e organização de equipes usando metodologias ágeis (Kanban). Nos próximos anos, meu objetivo é atuar como desenvolvedor Back-End ou Full Stack em uma empresa reconhecida, participando de projetos complexos, aprimorando minha comunicação em inglês técnico e aplicando boas práticas de arquitetura de software para gerar impacto positivo na sociedade.</p>
              </div>
            )}

            {abaAtiva === 'comportamental' && (
              <div className="texto-grande painel-vidro">
                <h3>Perfil Comportamental</h3>
                <p>Sou um profissional proativo, com forte capacidade de resolução de problemas e trabalho em equipe. Busco sempre otimizar processos e aprender novas tecnologias para agregar valor aos meus projetos.</p>
              </div>
            )}

          </div>
        </main>
      </div>
      <Rodape />
    </div>
  );
}