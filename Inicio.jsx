export default function Inicio({
  ano,
  mes,
  onMudarAno,
  onMudarMes,
  aoBuscar,
  carregando,
}) {
  function handleSubmit(e) {
    e.preventDefault();
    aoBuscar();
  }

  return (
    <section className="inicio">
      <div className="inicio-content">
        <h1>Calendário de Feriados Nacionais</h1>
        <p>
          Consulte os feriados nacionais brasileiros por ano e filtre por mês,
          usando a BrasilAPI como fonte de dados.
        </p>

        <form className="search-card" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="year">Ano</label>
            <input
              id="year"
              type="number"
              min="1900"
              max="2199"
              value={ano}
              onChange={(e) => onMudarAno(Number(e.target.value))}
            />
          </div>

          <div className="field">
            <label htmlFor="month">Mês</label>
            <select
              id="month"
              value={mes}
              onChange={(e) => onMudarMes(e.target.value)}
            >
              <option value="all">Todos os meses</option>
              <option value="1">Janeiro</option>
              <option value="2">Fevereiro</option>
              <option value="3">Março</option>
              <option value="4">Abril</option>
              <option value="5">Maio</option>
              <option value="6">Junho</option>
              <option value="7">Julho</option>
              <option value="8">Agosto</option>
              <option value="9">Setembro</option>
              <option value="10">Outubro</option>
              <option value="11">Novembro</option>
              <option value="12">Dezembro</option>
            </select>
          </div>

          <button type="submit" disabled={carregando}>
            {carregando ? "Carregando..." : "Buscar feriados"}
          </button>
        </form>
      </div>
    </section>
  );
}