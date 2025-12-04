export const HOLIDAY_INFO = {
  "Confraternização mundial": {
    description:
      "Marca o início do ano civil e é um momento de celebração e renovação.",
    movable: false,
  },
  Carnaval: {
    description:
      "Feriado móvel ligado à tradição cristã, muito forte na cultura brasileira.",
    movable: true,
  },
  "Sexta-feira Santa": {
    description:
      "Dia cristão que relembra a crucificação de Jesus Cristo. Feriado nacional em todo o país.",
    movable: true,
  },
  Páscoa: {
    description:
      "Celebração cristã da ressurreição de Jesus. A data varia todos os anos.",
    movable: true,
  },
  Tiradentes: {
    description:
      "Homenagem a Joaquim José da Silva Xavier, mártir da Inconfidência Mineira.",
    movable: false,
  },
  "Dia do trabalho": {
    description:
      "Celebra os trabalhadores e a luta por direitos trabalhistas.",
    movable: false,
  },
  "Corpus Christi": {
    description:
      "Celebração católica que ocorre 60 dias após a Páscoa, com procissões e tapetes de rua em muitas cidades.",
    movable: true,
  },
  "Independência do Brasil": {
    description:
      "Comemora a declaração de independência do Brasil em 7 de setembro de 1822.",
    movable: false,
  },
  "Nossa Senhora Aparecida": {
    description:
      "Padroeira do Brasil, feriado nacional de forte tradição religiosa.",
    movable: false,
  },
  Finados: {
    description:
      "Dia de homenagens aos entes queridos falecidos, com grande movimento em cemitérios.",
    movable: false,
  },
  "Proclamação da República": {
    description:
      "Marca a mudança do regime monárquico para república em 15 de novembro de 1889.",
    movable: false,
  },
  "Dia da consciência negra": {
    description:
      "Celebra a luta e a contribuição da população negra na formação do país.",
    movable: false,
  },
  Natal: {
    description:
      "Comemoração do nascimento de Jesus Cristo, uma das datas mais importantes do calendário cristão.",
    movable: false,
  },
};

// Mapa de meses
export const MESES_MAPA = {
  1: "Janeiro",
  2: "Fevereiro",
  3: "Março",
  4: "Abril",
  5: "Maio",
  6: "Junho",
  7: "Julho",
  8: "Agosto",
  9: "Setembro",
  10: "Outubro",
  11: "Novembro",
  12: "Dezembro",
};

export function obterInfoExtraFeriado(feriado) {
  const base = HOLIDAY_INFO[feriado.name] || {};
  const movable = base.movable ?? false;

  return {
    description:
      base.description ||
      "Feriado nacional brasileiro. Celebração oficial prevista no calendário.",
    movable,
  };
}

export function obterMesNumero(dataStr) {
  const d = new Date(dataStr);
  if (Number.isNaN(d.getTime())) return null;
  return d.getMonth() + 1;
}

export function obterDiaSemana(dataStr) {
  const d = new Date(dataStr);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("pt-BR", { weekday: "long" });
}