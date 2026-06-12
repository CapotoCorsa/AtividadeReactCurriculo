export default function CardProjetos({ titulo, categoria }) {
  return (
    <div className="card-projetos painel-vidro">
      <h3>{titulo}</h3>
      <p>{categoria}</p>
    </div>
  );
}