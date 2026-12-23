# MAPA — ror2-catalogo

Montador de builds + catálogo de Risk of Rain 2 em PT-BR.
Abra `index.html` no navegador (funciona sem servidor, até por duplo clique).

## Pastas e arquivos
- `index.html` — página principal (abas: Montar Build, Sobreviventes, Itens, Equipamentos, Artefatos, Skins, Guia).
- `css/style.css` — visual (tema escuro, cores de raridade e do texto do jogo, versão celular).
- `js/app.js` — lógica: rotas `#/aba/id`, filtros, busca, painel de detalhes, alternar texto original (EN).
- `js/montador.js` — aba Montar Build: escolha de habilidades, itens, cálculo de atributos, tooltip, link e builds salvas.
- `js/builds.js` — dados da comunidade por sobrevivente: resumo de jogabilidade, combinações de habilidades, builds de itens, dicas e itens a evitar. Edite aqui para mudar as recomendações.
- `js/combinacoes.js` — itens que não combinam entre si (Vazio, sorte, Transcendência, Gesto, ombreiras etc.) e avisos de itens. Edite aqui para adicionar regras.
- `js/sinergias.js` — itens que combinam bem (procs + vel. de ataque, crítico, Anéis, cura, mísseis etc.). Aparece como ✅ no tooltip, ✚ na lista e "Combos na sua build" com sugestões.
- `js/desafios.js` — como liberar personagens, habilidades, itens e artefatos (desafios traduzidos da Wiki).
- `data/interativos.js` — totens/santuários, baús, portais etc. com o que cada um faz e o risco (aba "🗿 Totens e Locais").
- `js/builds-claude.js` — "Builds do Claude": uma build sugerida por sobrevivente (habilidades padrão, quantidades realistas e itens raros para pegar se aparecerem). Aba "🤖 Builds do Claude".
- `js/quebradas.js` — builds quebradas (combinações famosas por serem fortes demais), gerais ou de um personagem. Aba "🔥 Builds Quebradas" e bloco na lateral do montador.
- `js/textos.js` — textos fixos em PT-BR: raridades, DLCs, nomes de atributos, glossário e palavras-chave.
- `data/catalogo.js` — todos os dados do jogo já traduzidos (`window.RORDATA`). Gerado por script; não editar à mão.
- `img/` — ícones baixados da wiki: `item/`, `eq/` (equipamentos), `art/` (artefatos), `surv/` (retratos), `skill/` (habilidades), `skin/` (ícones de skin), `skinr/` (imagens das skins).
- `_dev/` — material de trabalho para atualizar os dados:
  - `catalog_en.json` — dados originais em inglês extraídos da wiki.
  - `traducao/*.tsv` — traduções (id ⇥ nome ⇥ citação ⇥ descrição). Edite aqui para corrigir textos.
  - `scripts/merge.py` e `scripts/mkdata.py` — juntam EN + traduções e geram `data/catalogo.js`.

## Conteúdo (dez/2026)
21 sobreviventes, 194 habilidades, 228 itens, 46 equipamentos, 20 artefatos, 63 skins + visual padrão.
Inclui jogo base e DLCs: Survivors of the Void (SotV), Seekers of the Storm (SotS), Alloyed Collective (AC) e Hallowed Concepts (HC).

## Marcação de cor nos textos
`[d]` dano · `[h]` cura · `[u]` utilidade · `[s]` acúmulo · `[hp]` desvantagem · `[v]` Vazio · `[k]` palavra-chave — fecha com `[/]`.

## Montar Build
Cada item do montador tem um botão **i**: abre o painel lateral com todos os detalhes (e botões para adicionar/tirar) sem sair da montagem.
Também há a **Build livre** (#/montar/livre): só itens, sem personagem, com atributos base do Comando.
Fluxo: escolher sobrevivente → 1. Habilidades (lateral com como jogar, combinações populares e builds) → 2. Itens (inventário com +/−, atributos calculados por nível, chances ao acertar com sorte, tooltip ao passar o mouse).
A build fica no endereço da página (#/montar/...), então o link copiado abre a build igual. Builds salvas ficam no navegador.

## Próximos passos (ideias)
Artefatos na build, comparação entre duas builds, exportar imagem da build.

- `fonts/` — fontes do site hospedadas localmente (Chakra Petch e Barlow).
