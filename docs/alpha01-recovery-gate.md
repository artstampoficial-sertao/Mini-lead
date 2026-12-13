# Alpha 01 — critérios de recuperação (não autoriza instalação)

Base: FMini-1 [SMK37.md](https://github.com/ruppert/fmini-1/blob/193f47f39cccb9e6f3b45ba98399faa5031bc9a3/SMK37.md), e [guia do port](https://github.com/genkigenki/fm1-to-smk37/blob/main/docs/02-update-and-recovery.md), consultados em 2026-12-13.

## Antes de liberar

- [ ] Confirmar pacote oficial e atualizador do SMK-37 Pro (não Elite/MKE), compatíveis com a unidade.
- [ ] Confirmar método de entrada UBOOT sem escrever a área do aplicativo; o guia do port relata sucesso em uma unidade stock v016, não nesta unidade.
- [ ] Ler flash duas vezes, 1.048.576 bytes cada, comparar SHA-256 e marcador ASCII `trimdat` no offset `0xC1224`. Guardar cópias privadas; não publicar dumps, que contêm calibração, pareamento e chaves individuais.
- [ ] Exportar separadamente os 200 slots pelo editor original quando disponível; verificar restauração. A primeira inicialização pode limpar dados de outro firmware.
- [ ] Confirmar recuperação após interrupção e retorno ao stock em hardware de teste. Dongle de recuperação extrema não foi comprovado no SMK-37 Pro pelo guia consultado.
- [ ] Confirmar direitos de distribuição dos componentes JieLi incorporados antes de disponibilizar FWSC.

## Critérios de integridade do candidato

Modelo SMK-37 Pro; 651333 bytes; SHA-256 `d68a7436a366389ba969215c6ea0cf16e2b72703596d9c754d8bcc6fd255f4c7`. Exigir testes de pacote, OTA e backup do workflow. Testes host não equivalem a recuperação física. Não publicar binário enquanto os critérios acima estiverem pendentes.

Nenhuma operação de escrita ou apagamento de flash é autorizada por este documento. Bluetooth/Wi-Fi não condicionam a primeira entrega USB.
