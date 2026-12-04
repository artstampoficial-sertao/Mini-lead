# Evidência de reprodutibilidade — 2026-12-04

Comparação direta dos logs de duas execuções bem-sucedidas do workflow SMK37 baseline diagnostic, run 45980353588:

| Data UTC | Job | SHA-256 do pacote |
|---|---|---|
| 2026-11-27 10:15 | [140442380580](https://github.com/artstampoficial-sertao/Mini-lead/actions/runs/45980353588/job/140442380580) | `9fa447161ce8a9e8cc82cca0c11d6de734b673a4a182800314c93767cfcd9842` |
| 2026-12-04 18:07 | [145254769534](https://github.com/artstampoficial-sertao/Mini-lead/actions/runs/45980353588/job/145254769534) | `9fa447161ce8a9e8cc82cca0c11d6de734b673a4a182800314c93767cfcd9842` |

Ambos: upstream `c39e186699a6478502267210579bda81480e3823`, pacote `fmini-1-smk37-2.6.7.fwsc`, 651333 bytes, identidade `SMK-37 Pro_900`, placa `smk37`. Os hashes registrados são idênticos. Isso demonstra reprodutibilidade do pacote segundo os logs, não validação em hardware nem comparação com o binário oficial distribuído. Nenhum binário foi baixado ou publicado nesta revisão.

Próximo gate: alteração mínima de interface em fonte, compilação separada, verificação de identidade e integridade, revisão de licença e teste físico antes de disponibilizar instalação. Presets USB e backup de 200 slots continuam independentes e pendentes de validação de protocolo. BLE fora do caminho crítico.
