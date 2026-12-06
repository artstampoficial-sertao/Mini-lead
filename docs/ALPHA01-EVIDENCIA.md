# Alpha 01: evidência de compilação (2026-12-06)

Firmware FMini-1 v2.6.8 compilado para o M-Vave SMK-37 Pro, sem e com a paleta Neon Violet.
**Nenhum destes pacotes foi instalado ou testado em um teclado real.**

## Origem fixada

| Item | Valor |
| --- | --- |
| Upstream | `ruppert/fmini-1` `main`, commit `193f47f39cccb9e6f3b45ba98399faa5031bc9a3` ("v2.6.8: FM-1 LCD init from M-VAVE's sequence; ARP keeps its phase on a Hold replacement") |
| Submódulo `firmware/engines` | `c46e0086f69bdc26df1cd144dca9e683cc4531dd` |
| Licença | GPL-3.0-only (FMini-1 e Felucca) |
| Toolchain JieLi | `jieli-linux-toolchains-20260730.1.tar.xz`, SHA-256 `a1545cddbc451a06bac43eb5cd96d831470c42a97c5c0b1f98879a20fc7647bd`; `clang version 4.0.1`, alvo `x86_64-unknown-linux-gnu` (Linux x86-64) |
| SDK AC79 (3 arquivos, Apache-2.0) | `uboot.boot` `4e3b4c22…ded4`, `cfg_tool.bin` `27657995…d1b`, `cfg/eq_cfg_hw.bin` `41167491…ea7d`; idênticos aos hashes fixados em `tools/build.py` |

O SDK e o toolchain não estão neste repositório (não redistribuídos).

## Comandos

```sh
export JIELI_TOOLCHAIN=$HOME/.jieli/toolchain AC79_SDK=$HOME/fw-AC79_AIoT_SDK
BOARD=smk37 ./build.sh
```

## Resultado (SHA-256)

| Build | `fmini-1-smk37-2.6.8.bin` | `.fwsc` | Tamanho do app |
| --- | --- | --- | --- |
| Baseline (upstream puro) | `afc9597b…1347` | `d3d36c85…323d` | 421.960 B |
| Neon Violet (este patch) | `0a4b9765…cc87` | `d68a7436…f4c7` | 421.980 B |

`loader/ota.bin` é igual nos dois: `9dfd90cd…2d3d`. Hashes completos em `docs/evidence/alpha01-2026-12-06/`.

**Reprodutibilidade:** o baseline foi compilado duas vezes e o `.fwsc` saiu idêntico (`d3d36c85…`).

## Alteração gráfica mínima

`firmware/patches/0001-neon-violet-default-palette.patch` (2 arquivos, 5 linhas a mais, 1 trocada):

- `tools/gen_ui_palettes.py`: nova paleta **NEON** acrescentada ao fim da lista (os ids salvos são índices, então só se acrescenta). Fundo `#0A0612`, superfície `#1C1230`, texto `#F0E8FC`, tema `#C084FC`, acento **`#A855F7`**.
- `firmware/src/panel.c`: NEON passa a ser a paleta padrão em instalação nova ou configuração zerada.

A cor do tema não é exatamente `#A855F7` porque, com ela, o texto sobre a seleção ficava em 3,6:1 e o gerador exige 4,5:1. Com `#C084FC` no tema e `#A855F7` no acento, todos os critérios de contraste passam. Se for preferível o violeta puro no tema, é preciso rever esse critério conscientemente.

Não foi tocado: osciladores, filtros, envelopes, efeitos, arpejador, sequenciador, presets, editor, MIDI USB e controles.

## Validação feita

- `tests/smk_pkg_test.py` nos dois pacotes: identidade `SMK-37 Pro_900`, 20 blocos com CRC ok, `flash.bin` de 0x9D000 B, tabela de regiões igual à de fábrica v016, cabeçalho presente. Passou.
- `tests/ota_test.c` (`-DBOARD_SMK37=1 -DOWN_PKG=1`) nos dois pacotes. Passou.
- Orçamento de instruções, RAM (69.528 B de 73.728 B) e acesso a registradores: `ok` no próprio `build.sh`.

## Não feito (pendente)

- Suíte completa `tests/run_tests.sh` (20 a 30 min; seções conhecidas como falhas no upstream não foram reavaliadas).
- Teste em hardware real, incluindo backup e restauração dos 200 slots.
- Backup completo da flash antes de instalar (kit fm1-to-smk37, `docs/02-update-and-recovery.md`, seção 3, referenciado em `SMK37.md` do upstream).

## Recuperação

Segundo o `SMK37.md` do upstream: o pacote mantém o nome do modelo, então o atualizador do fabricante aceita o pacote de fábrica do SMK-37 Pro para voltar ao firmware original. Tenha esse pacote e o backup da flash em mãos antes de instalar. A primeira inicialização apaga as configurações do firmware de fábrica na área de dados compartilhada.
