export default function Status({
  mensagemErro,
  mensagemStatus,
  total,
  totalFiltrado,
  ano,
  mes,
  mapaMeses,
}) {
  return (
    <section className="status-section">
      {mensagemErro && <p className="error">{mensagemErro}</p>}
      {mensagemStatus && <p className="status">{mensagemStatus}</p>}
      {total > 0 && (
        <p className="status secondary">
          Mostrando <strong>{totalFiltrado}</strong> de{" "}
          <strong>{total}</strong> feriados para {ano}
          {mes !== "all" && ` (${mapaMeses[Number(mes)]}).`}
        </p>
      )}
    </section>
  );
}