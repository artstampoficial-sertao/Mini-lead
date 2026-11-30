# Validação local — 30/11/2026

Arquivo `tools/fmini_readonly_codec.mjs`, recuperado da branch principal. Cópia local verificada com `git hash-object`: `edee6e1bf259dfd6a31661aa6985a4a39f1628f7`, igual ao SHA do blob retornado pelo GitHub.

Ambiente Node.js v22.16.0. Comando `node tools/fmini_readonly_codec.mjs --self-test` (executado sobre cópia local de conteúdo idêntico).

Saída real:
```
200 roundtrips, 600 malformed frames, 2 invalid backups passed
```

Validação exclusivamente sintética: não comprova compatibilidade v2.6.7, formato Save/Open sound, integridade semântica dos registros ou comunicação física. Nenhuma gravação no teclado. Próximo passo: obter exportação real de um timbre e backup integral pelo editor oficial, sem restaurar. Rota B: sem novo build ou log de compilação nesta execução.
