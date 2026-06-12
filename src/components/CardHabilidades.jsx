export default function CardHabilidades({ titulo, icone }) {
  return (
    <div className="card-habilidade">
      <div className="icone-habilidade">
        {icone}
      </div>
      <p>{titulo}</p>
    </div>
  );
}