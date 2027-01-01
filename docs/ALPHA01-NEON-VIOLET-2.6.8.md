# Alpha 01 — Neon Violet 2.6.8 (patch somente de cores)

Base upstream imutável: `ruppert/fmini-1` commit
`193f47f39cccb9e6f3b45ba98399faa5031bc9a3` (v2.6.8).

Este patch altera somente constantes de cor e o gradiente de fundo em
`firmware/src/fmini_app.c`. Mantém intocados:
- `fa_bake_knob()`, `fa_knob_draw()`, escala, corpo estriado e tampa prateada;
- desenho e geometria de controles, páginas e gráficos;
- motores, filtros, envelopes, FX, presets, editor, USB MIDI e armazenamento.

A alteração é deliberadamente menor que a antiga proposta 2.6.9. Não aplicar
`0002-neon-violet-real-ui-v2.6.9.patch`: ela substitui o knob físico renderizado
por um disco plano, removendo escala, corpo estriado e tampa prateada, o que
contraria o requisito de recuperar os knobs originais.

Cores: destaque #A855F7; texto #FAE8FF; fundo #08030F com gradiente #140A24;
linhas violetas. As cores funcionais FA_RED/FA_BLUE permanecem para não
alterar semântica visual de estados de controle.

Validação necessária: `git apply --check`, compilação BOARD=smk37,
comparação de símbolos/arquivos de motores e suíte de regressão upstream.
Esta branch não contém nem publica FWSC. Nenhum teste em teclado físico foi feito.
