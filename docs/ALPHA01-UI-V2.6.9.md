# Alpha 01 (revisão): interface real Neon Violet, v2.6.9 (2026-12-06)

**Nada aqui foi instalado ou testado em teclado real.** Os pacotes não estão neste repositório.

## Correção importante sobre a evidência anterior

O patch `0001` (paleta NEON em `gen_ui_palettes.py`/`panel.c`) **não tem efeito visível no aparelho**. Com `FELUCCA_FMINI_ONLY=1` (padrão) a tela real é `firmware/src/fmini_app.c`, que não usa o sistema de paletas do Felucca. As imagens geradas antes vinham da interface do Felucca, que o aparelho não mostra. O `0001` fica inofensivo, mas a identidade visual de verdade está no `0002`.

## O que mudou (`firmware/patches/0002-neon-violet-real-ui-v2.6.9.patch`)

- Todas as cores da tela reais passam para a paleta violeta (#A855F7 de destaque), fundo escuro; as faixas de madeira laterais viraram painel escuro. Nenhum pixel de cor quente restante nas 40 telas renderizadas.
- **Knobs:** o quadrado marrom/dourado do knob antigo foi removido. Agora é um anel fino com arco de valor violeta, ponto redondo na ponta e o número dentro (sem escala nem valor abaixo).
- **Formas de onda dos osciladores:** caixas 44x30 com mais espaço entre elas, traço fino de 1 px, rótulo abaixo; cinza quando inativa, violeta/laranja de destaque quando selecionada. Só o desenho mudou, nenhum oscilador foi tocado.
- Logo "MINI LEAD" no cabeçalho e splash com o logo aprovado (`assets/neon-logo.svg`).
- Versão 2.6.9 (`FMINI_VER_PATCH`, `FW_LATEST` do editor).

Não tocado: motor de som, filtros, envelopes, efeitos, arpejador, sequenciador, presets, 200 slots, MIDI USB, controles.

O arquivo `fmini_splash.h` (gerado, ~490 KB) não está no patch; é regenerado a partir da imagem do splash pelo script do upstream.

Limites: o visualizador de onda aprovado em `docs/NEON-WAVE.md` ainda não foi implementado na tela inicial; a paleta de 4 knobs virtuais aprovada foi seguida, mas sem validação em hardware.

## Compilação (SHA-256)

| Arquivo | SHA-256 |
| --- | --- |
| `fmini-1-smk37-2.6.9.bin` | `f1771e24…2f2ab2` |
| `fmini-1-smk37-2.6.9.fwsc` | `01b6802e…c16da` |
| `loader/ota.bin` | `9dfd90cd…2d3d` |

Compilado duas vezes com resultado idêntico. `tests/smk_pkg_test.py` e `tests/ota_test.c` passaram. Hashes completos e logs em `docs/evidence/ui-v2.6.9/`. Suíte completa `run_tests.sh` não foi executada.

## Instalador

A página do upstream (`web/make_fmini_installer.py`) foi gerada com os 4 pacotes 2.6.9 e testada em Chrome headless: carrega, mostra v2.6.9, sem erro de JS (3 recursos 404 opcionais). Ela ainda usa a marca FMini-1 e precisa de https ou localhost, Chrome/Edge. Não é publicada aqui porque embute binários não validados em hardware.

## Antes de instalar

Faça backup da flash e tenha o pacote original do SMK-37 Pro à mão (ver `ALPHA01-EVIDENCIA.md`, seção Recuperação).

![antes e depois](img/MiniLead-NeonViolet-v2.6.9-antes-depois.png)
