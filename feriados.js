const BRASIL_API_URL = "https://brasilapi.com.br/api/feriados/v1";

export async function buscarFeriadosPorAno(ano) {
  const resp = await fetch(`${BRASIL_API_URL}/${ano}`);

  if (!resp.ok) {
    throw new Error(`Erro ao buscar feriados (status ${resp.status}).`);
  }

  const data = await resp.json();
  return data;
}