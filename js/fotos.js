// Fotos reais (Wikimedia Commons, licenças livres) de cada destino e atrativo da demonstração.
// O banco não guarda imagens: a foto é escolhida pelo nome.
const FOTOS = {
 "destinos": {
  "Bonito e Serra da Bodoquena": {
   "img": "img/lugares/bonito-e-serra-da-bodoquena.jpg",
   "credito": "Caio Vilela · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Arquipélago de Fernando de Noronha": {
   "img": "img/lugares/arquipelago-de-fernando-de-noronha.jpg",
   "credito": "Tiago Scharfy · CC BY 2.0 · Wikimedia Commons"
  },
  "Chapada dos Veadeiros": {
   "img": "img/lugares/chapada-dos-veadeiros.jpg",
   "credito": "MTur Destinos · domínio público · Wikimedia Commons"
  },
  "Lençóis Maranhenses": {
   "img": "img/lugares/lencois-maranhenses.jpg",
   "credito": "Julius Dadalti · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Jalapão": {
   "img": "img/lugares/jalapao.jpg",
   "credito": "@raphaelcoelhophoto · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Chapada Diamantina": {
   "img": "img/lugares/chapada-diamantina.jpg",
   "credito": "Rafael Cristo Watanabe · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Jericoacoara": {
   "img": "img/lugares/jericoacoara.jpg",
   "credito": "Antônio Marcos Capobianco · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Ilha Grande": {
   "img": "img/lugares/ilha-grande.jpg",
   "credito": "Tatiana Lemos Guapé · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Parque Nacional do Iguaçu": {
   "img": "img/lugares/parque-nacional-do-iguacu.jpg",
   "credito": "Claudio Elias · domínio público · Wikimedia Commons"
  },
  "Chapada dos Guimarães": {
   "img": "img/lugares/chapada-dos-guimaraes.jpg",
   "credito": "Chostakovis · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Pantanal de Poconé": {
   "img": "img/lugares/pantanal-de-pocone.jpg",
   "credito": "User:Rodz · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Anavilhanas": {
   "img": "img/lugares/anavilhanas.jpg",
   "credito": "Jason Auch from Calgary, Canada · CC BY 2.0 · Wikimedia Commons"
  },
  "Abrolhos": {
   "img": "img/lugares/abrolhos.jpg",
   "credito": "Marinha do Brasil · CC BY-SA 2.0 · Wikimedia Commons"
  },
  "Serra da Capivara": {
   "img": "img/lugares/serra-da-capivara.jpg",
   "credito": "Artur Warchavchik · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Delta do Parnaíba": {
   "img": "img/lugares/delta-do-parnaiba.jpg",
   "credito": "Cristiano Quintino · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Aparados da Serra": {
   "img": "img/lugares/aparados-da-serra.jpg",
   "credito": "Vinicios de Moura · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Parque Nacional do Itatiaia": {
   "img": "img/lugares/parque-nacional-do-itatiaia.jpg",
   "credito": "Gabrielrvallim · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Monte Roraima": {
   "img": "img/lugares/monte-roraima.jpg",
   "credito": "Paolo Costa Baldi · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Costa dos Corais": {
   "img": "img/lugares/costa-dos-corais.jpg",
   "credito": "edmarpazfotografias · CC BY 3.0 · Wikimedia Commons"
  },
  "Cânions do Xingó": {
   "img": "img/lugares/canions-do-xingo.jpg",
   "credito": "Ajuliafotos · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Cânions de Furnas": {
   "img": "img/lugares/canions-de-furnas.jpg",
   "credito": "Luiz coelho · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Paraty e Serra da Bocaina": {
   "img": "img/lugares/paraty-e-serra-da-bocaina.jpg",
   "credito": "Marinelson Almeida - Traveling through Brazil from Niteroi,  · CC BY 2.0 · Wikimedia Commons"
  }
 },
 "atrativos": {
  "Gruta do Lago Azul": {
   "img": "img/lugares/gruta-do-lago-azul.jpg",
   "credito": "Marcel Favery · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Flutuação no Rio Sucuri": {
   "img": "img/lugares/flutuacao-no-rio-sucuri.jpg",
   "credito": "Matheusfo · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Balneário Municipal": {
   "img": "img/lugares/balneario-municipal.jpg",
   "credito": "Moisés Aguiar 1989 · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Baía do Sancho": {
   "img": "img/lugares/baia-do-sancho.jpg",
   "credito": "Dronepicr · CC BY 3.0 · Wikimedia Commons"
  },
  "Piscina natural do Atalaia": {
   "img": "img/lugares/piscina-natural-do-atalaia.jpg",
   "credito": "Lgjunior · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Trilha dos Saltos do Rio Preto": {
   "img": "img/lugares/trilha-dos-saltos-do-rio-preto.jpg",
   "credito": "Adelano Lázaro · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Vale da Lua": {
   "img": "img/lugares/vale-da-lua.jpg",
   "credito": "Emilia Abreu · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Lagoa Azul": {
   "img": "img/lugares/lagoa-azul.jpg",
   "credito": "Iain and Sarah from London, UK · CC BY 2.0 · Wikimedia Commons"
  },
  "Circuito Lagoa Bonita": {
   "img": "img/lugares/circuito-lagoa-bonita.jpg",
   "credito": "Luiza Nunes · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Fervedouro do Ceiça": {
   "img": "img/lugares/fervedouro-do-ceica.jpg",
   "credito": "Amanda Santiago · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Cachoeira da Velha": {
   "img": "img/lugares/cachoeira-da-velha.jpg",
   "credito": "Felipe Manhães · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Cachoeira da Fumaça": {
   "img": "img/lugares/cachoeira-da-fumaca.jpg",
   "credito": "Jack5599 · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Morro do Pai Inácio": {
   "img": "img/lugares/morro-do-pai-inacio.jpg",
   "credito": "Anne Moraes · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Pedra Furada": {
   "img": "img/lugares/pedra-furada.jpg",
   "credito": "Rosanetur from Rio de Janeiro, Brazil · CC BY 2.0 · Wikimedia Commons"
  },
  "Lagoa do Paraíso": {
   "img": "img/lugares/lagoa-do-paraiso.jpg",
   "credito": "C. R. Malaquias · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Praia de Lopes Mendes": {
   "img": "img/lugares/praia-de-lopes-mendes.jpg",
   "credito": "Fulviusbsas · domínio público · Wikimedia Commons"
  },
  "Lagoa Azul de Ilha Grande": {
   "img": "img/lugares/lagoa-azul-de-ilha-grande.jpg",
   "credito": "Ana Carolina do Nascimento Guimarães · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Trilha das Cataratas": {
   "img": "img/lugares/trilha-das-cataratas.jpg",
   "credito": "Mariordo (Mario Roberto Durán Ortiz) · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Garganta do Diabo": {
   "img": "img/lugares/garganta-do-diabo.jpg",
   "credito": "Thaismay · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Cachoeira Véu de Noiva": {
   "img": "img/lugares/cachoeira-veu-de-noiva.jpg",
   "credito": "Milels · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Cidade de Pedra": {
   "img": "img/lugares/cidade-de-pedra.jpg",
   "credito": "Macawills · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Observação de aves na Transpantaneira": {
   "img": "img/lugares/observacao-de-aves-na-transpantaneira.jpg",
   "credito": "Bernard DUPONT · CC BY-SA 2.0 · Wikimedia Commons"
  },
  "Observação de onças no Rio Cuiabá": {
   "img": "img/lugares/observacao-de-oncas-no-rio-cuiaba.jpg",
   "credito": "Charles J. Sharp · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Arquipélago de Anavilhanas": {
   "img": "img/lugares/arquipelago-de-anavilhanas.jpg",
   "credito": "Guillermo Vizaco · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Encontro com o Rio Negro": {
   "img": "img/lugares/encontro-com-o-rio-negro.jpg",
   "credito": "Fernando Dall'Acqua · CC BY 2.0 · Wikimedia Commons"
  },
  "Ilha de Santa Bárbara": {
   "img": "img/lugares/ilha-de-santa-barbara.jpg",
   "credito": "Marinha do Brasil · CC BY-SA 2.0 · Wikimedia Commons"
  },
  "Observação de baleias-jubarte": {
   "img": "img/lugares/observacao-de-baleias-jubarte.jpg",
   "credito": "Amnemona (Marina C. Vinhal) · CC BY 2.0 · Wikimedia Commons"
  },
  "Boqueirão da Pedra Furada": {
   "img": "img/lugares/boqueirao-da-pedra-furada.jpg",
   "credito": "Artur Warchavchik · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Pinturas rupestres da Serra da Capivara": {
   "img": "img/lugares/pinturas-rupestres-da-serra-da-capivara.jpg",
   "credito": "Josias de Melo Xavier · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Passeio pelo Delta": {
   "img": "img/lugares/passeio-pelo-delta.jpg",
   "credito": "MTur Destinos · domínio público · Wikimedia Commons"
  },
  "Revoada dos guarás": {
   "img": "img/lugares/revoada-dos-guaras.jpg",
   "credito": "Renato Augusto Martins · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Cânion Itaimbezinho": {
   "img": "img/lugares/canion-itaimbezinho.jpg",
   "credito": "Vinicios de Moura · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Cânion Fortaleza": {
   "img": "img/lugares/canion-fortaleza.jpg",
   "credito": "Jjunoo · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Pico das Agulhas Negras": {
   "img": "img/lugares/pico-das-agulhas-negras.jpg",
   "credito": "Alexhubner · domínio público · Wikimedia Commons"
  },
  "Cachoeira Véu de Noiva do Itatiaia": {
   "img": "img/lugares/cachoeira-veu-de-noiva-do-itatiaia.jpg",
   "credito": "1973amw · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Subida ao Monte Roraima": {
   "img": "img/lugares/subida-ao-monte-roraima.jpg",
   "credito": "Photo by Yosemite. · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Cachoeiras do Monte Roraima": {
   "img": "img/lugares/cachoeiras-do-monte-roraima.jpg",
   "credito": "Mauricio Campello · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Piscinas naturais de Maragogi": {
   "img": "img/lugares/piscinas-naturais-de-maragogi.jpg",
   "credito": "Tiago Leite · CC BY 2.0 · Wikimedia Commons"
  },
  "Passeio de barco pelos cânions": {
   "img": "img/lugares/passeio-de-barco-pelos-canions.jpg",
   "credito": "Ajuliafotos · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Cânions de Furnas": {
   "img": "img/lugares/canions-de-furnas.jpg",
   "credito": "Luiz coelho · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Cachoeira da Filó": {
   "img": "img/lugares/cachoeira-da-filo.jpg",
   "credito": "Ana Di Tullio · CC BY-SA 4.0 · Wikimedia Commons"
  },
  "Saco do Mamanguá": {
   "img": "img/lugares/saco-do-mamangua.jpg",
   "credito": "Pedrogabrielmaciel · CC BY-SA 3.0 · Wikimedia Commons"
  },
  "Caminho do Ouro": {
   "img": "img/lugares/caminho-do-ouro.jpg",
   "credito": "Glauco Umbelino from Diamantina, Brasil · CC BY 2.0 · Wikimedia Commons"
  }
 }
};

const _slugFoto = t => String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
function fotoDe(grupo, nome) {
  const lista = FOTOS[grupo] || {};
  const k = Object.keys(lista).find(n => _slugFoto(n) === _slugFoto(nome));
  return k ? lista[k] : null;
}
// <img> com o crédito, ou a ilustração quando não há foto
function fotoOuArte(grupo, nome, tipoArte, semente, classe = '') {
  const f = fotoDe(grupo, nome);
  if (!f) return Arte.cena(tipoArte, semente);
  return `<img class="foto-real ${classe}" src="${f.img}" alt="${esc(nome)}" loading="lazy"><small class="credito-foto">${esc(f.credito)}</small>`;
}
