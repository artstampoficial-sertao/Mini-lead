# Alpha 01 — gate de recuperação (2026-12-15)

Candidato experimental, não autorizado para gravação. [Artefato CI](https://github.com/artstampoficial-sertao/Mini-lead/actions/runs/49611811222/artifacts/16914596921), expira em 22/12/2026. FWSC esperado: 651333 bytes; SHA-256 `d68a7436a366389ba969215c6ea0cf16e2b72703596d9c754d8bcc6fd255f4c7` (evidência anterior).

## Gate antes de qualquer escrita

- Confirmar modelo SMK-37 Pro e identificação do chip/flash; obter pacote de fábrica específico e atualizador.
- Usar [M-Flasher](https://github.com/jvitkauskas/m-flasher) como opção de leitura USB; registrar versão e checksum da ferramenta. Não instalar bootloader alternativo.
- Fazer duas leituras integrais independentes de 1048576 bytes, comparar SHA-256 e validar marcador `trimdat` em 0xC1224. Guardar cópias localmente; não publicar dumps (contêm dados únicos).
- Exportar os 200 slots pelo editor original se já estiver usando FMini-1; verificar que a exportação pode ser lida. Não confundir backup de presets com backup integral.
- Conferir plano de escrita e recuperação para o mesmo aparelho. Não apagar USRFLASH (0xC2000–0xEAFFF) para voltar ao stock: há relato de perda de calibração/pareamento quando stock inicia com essa área vazia. Restaurar dados do próprio aparelho, nunca de outro. Não escrever boot, calibração, BTIF ou key/MAC manualmente.
- Antes de liberar candidato: suíte completa de regressão, conferência visual dos knobs originais e validação do procedimento de recuperação. Registrar evidências; nenhuma recuperação física foi comprovada aqui.

Fontes: [FMini-1 SMK37](https://github.com/ruppert/fmini-1/blob/main/SMK37.md), [wiki de recuperação](https://fm1-dev.github.io/wiki/Recovery.html), [M-Flasher usage](https://github.com/jvitkauskas/m-flasher/blob/main/docs/usage.md).
