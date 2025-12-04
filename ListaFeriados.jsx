import {
  obterInfoExtraFeriado,
  obterMesNumero,
  obterDiaSemana,
} from "../utils/data";

function CartaoFeriado({ feriado, mapaMeses, idExpandido, onAlternarExpandido }) {
  const mesNumero = obterMesNumero(feriado.date);
  const diaSemana = obterDiaSemana(feriado.date);
  const id = feriado.date + feriado.name;
  const expandido = idExpandido === id;
  const extra = obterInfoExtraFeriado(feriado);

  const dia = new Date(feriado.date)
    .getDate()
    .toString()
    .padStart(2, "0");

  function aoPressionarTecla(e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onAlternarExpandido(id);
    }
  }

  return (
    <article
      className={`holiday-card ${expandido ? "expanded" : ""}`}
      onClick={() => onAlternarExpandido(id)}
      tabIndex={0}
      onKeyDown={aoPressionarTecla}
      aria-expanded={expandido}
    >
      <div className="holiday-date">
        <span className="day">{dia}</span>
        <span className="month">{mapaMeses[mesNumero] || "Mês"}</span>
        <span className="weekday">{diaSemana}</span>
      </div>

      <div className="holiday-info">
        <h3>{feriado.name}</h3>

        <p className="holiday-type">
          Tipo: <span className="badge">{feriado.type}</span>{" "}
          {extra.movable ? "• Feriado móvel" : "• Feriado fixo"}
        </p>

        <p className="holiday-date-full">
          Data completa:{" "}
          {new Date(feriado.date).toLocaleDateString("pt-BR")}
        </p>

        {expandido && (
          <div className="holiday-extra">

            <p className="holiday-description">
              <strong>Sobre o feriado:</strong> {extra.description}
            </p>

            <p className="hint">Clique novamente para esconder as informações.</p>

          </div>
        )}
      </div>
    </article>
  );
}

export default function ListaFeriados({
  carregando,
  feriados,
  feriadosFiltrados,
  mapaMeses,
  idExpandido,
  onAlternarExpandido,
}) {
  return (
    <section className="results-section">
      {feriadosFiltrados.length > 0 && (
        <div className="cards-list">
          {feriadosFiltrados.map((feriado) => (
            <CartaoFeriado
              key={feriado.date + feriado.name}
              feriado={feriado}
              mapaMeses={mapaMeses}
              idExpandido={idExpandido}
              onAlternarExpandido={onAlternarExpandido}
            />
          ))}
        </div>
      )}

      {!carregando && feriados.length === 0 && (
        <p className="empty">
          Busque um ano para carregar os feriados da BrasilAPI.
        </p>
      )}

      {!carregando &&
        feriados.length > 0 &&
        feriadosFiltrados.length === 0 && (
          <p className="empty">
            Não há feriados para o mês selecionado nesse ano.
          </p>
        )}
    </section>
  );
}