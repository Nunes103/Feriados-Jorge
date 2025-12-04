import { useState } from "react";
import "./app.css";

import Navbar from "./componentes/Navbar";
import Inicio from "./componentes/Inicio";
import Status from "./componentes/Status";
import ListaFeriados from "./componentes/ListaFeriados";

import { MESES_MAPA, obterMesNumero } from "./utils/data";
import { buscarFeriadosPorAno } from "./utils/feriados";

function Rodape() {
  return (
    <footer className="footer">
      <p>Feriados BrasilAPI</p>
    </footer>
  );
}

function App() {
  const [ano, setAno] = useState(new Date().getFullYear());
  const [mes, setMes] = useState("all");
  const [feriados, setFeriados] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [mensagemStatus, setMensagemStatus] = useState("");
  const [mensagemErro, setMensagemErro] = useState("");
  const [idExpandido, setIdExpandido] = useState(null);

  async function buscar() {
    setMensagemErro("");
    setMensagemStatus("");
    setFeriados([]);
    setIdExpandido(null);

    if (!ano || ano < 1900 || ano > 2199) {
      setMensagemErro("Ano deve estar entre 1900 e 2199.");
      return;
    }

    setCarregando(true);
    try {
      const data = await buscarFeriadosPorAno(ano);
      setFeriados(data);

      if (data.length === 0) {
        setMensagemStatus(`Nenhum feriado encontrado para ${ano}.`);
      } else {
        setMensagemStatus(`Encontrados ${data.length} feriados para ${ano}.`);
      }
    } catch (err) {
      console.error(err);
      setMensagemErro(err.message || "Não foi possível conectar à BrasilAPI.");
    } finally {
      setCarregando(false);
    }
  }

  const feriadosFiltrados = feriados.filter((feriado) => {
    const m = obterMesNumero(feriado.date);
    if (mes !== "all" && String(m) !== String(mes)) return false;
    return true;
  });

  const total = feriados.length;
  const totalFiltrado = feriadosFiltrados.length;

  function alternarExpandido(id) {
    setIdExpandido((atual) => (atual === id ? null : id));
  }

  return (
    <div className="app">
      <Navbar />
      <main className="page">
        <Inicio
          ano={ano}
          mes={mes}
          onMudarAno={setAno}
          onMudarMes={setMes}
          aoBuscar={buscar}
          carregando={carregando}
        />
        <Status
          mensagemErro={mensagemErro}
          mensagemStatus={mensagemStatus}
          total={total}
          totalFiltrado={totalFiltrado}
          ano={ano}
          mes={mes}
          mapaMeses={MESES_MAPA}
        />
        <ListaFeriados
          carregando={carregando}
          feriados={feriados}
          feriadosFiltrados={feriadosFiltrados}
          mapaMeses={MESES_MAPA}
          idExpandido={idExpandido}
          onAlternarExpandido={alternarExpandido}
        />
      </main>
      <Rodape />
    </div>
  );
}

export default App;