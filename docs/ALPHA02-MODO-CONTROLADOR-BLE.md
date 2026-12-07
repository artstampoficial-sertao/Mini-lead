# Alpha 02: modo controlador e Bluetooth MIDI, v2.7.0 (2026-12-07)

**Nada aqui foi instalado ou testado em teclado real.** Os pacotes não estão neste repositório.
Patch: `firmware/patches/0003-controller-mode-and-bluetooth-midi-v2.7.0.patch` (aplica sobre 0001 e 0002).

## O que existe

- **Modo controlador:** GLOBAL > MIDI SETTINGS > MODE, SYNTH ou MIDI. Em MIDI o som interno fica mudo (DAC e áudio USB) e teclas, pads, knobs e faders só enviam MIDI (USB e TRS, conforme MIDI OUT). O rodapé da tela mostra MIDI. O teclado sempre liga em SYNTH, para nunca ficar mudo sem querer. O motor de som não foi alterado: só a saída é zerada.
- **Bluetooth MIDI (só na compilação `-ble`):** linha BLUETOOTH logo abaixo de MODE, funciona só em modo MIDI. Aparece como "MINI LEAD" nos apps de Bluetooth MIDI. Só saída: o que chega pelo link é lido e descartado. Estados na tela: OFF, WAITING, LINKED, ERROR.
- **Wi-Fi RTP-MIDI:** não está nesta versão (Alpha 03).

![menu](img/modo-midi-menu.png)

## Dois pacotes para o SMK-37 Pro

| Pacote | O que é | SHA-256 do `.fwsc` |
| --- | --- | --- |
| `fmini-1-smk37-2.7.0.fwsc` | modo controlador, sem rádio (menor risco) | `29784c74…df61` |
| `fmini-1-smk37-2.7.0-ble.fwsc` | o mesmo, com Bluetooth MIDI (experimental) | `87e5a4bb…f4c6` |

Elite e MKE (sem rádio) e FM-1 também foram compilados; hashes completos em `docs/evidence/alpha02-2026-12-07/sha256.txt`. Cada Pro compilado duas vezes saiu idêntico.

## Como o Bluetooth foi ligado

A pilha BLE é a do fm1-base (commit `1842e0b8`, com felucca-bsp `bf64799a`), a mesma que o SMKSYNTH 1.4.3 usa. Ela não é copiada para este repositório: `tools/build.py --wireless-base CAMINHO` lê o checkout fixado. A forma de ligar (ganchos da plataforma, sequência de alimentação no boot, poll no laço principal) segue `smk_radio_native.h` do SMKSYNTH, com os créditos em `CREDITS.md`. Licenças: GPL-3.0-only para o nosso código, MPL-2.0 e Apache-2.0 para a pilha, compatíveis.

Mudanças que isso exigiu:

- Fronteira RAM/pool do `app.ld` de 72/360 KB para 80/352 KB. Compilação com rádio usa 77.236 B dos 81.920 B de RAM (folga de 4.684 B, mínimo do projeto é 4.096) e 351.800 B dos 360.448 B de pool.
- Duas alterações em tempo de compilação, numa cópia do `radio.c` em `build/`: o log do rádio sai de `.noinit` (não há espaço lá) e cai de 32 para 8 linhas. O arquivo original não é modificado.
- `fm1_irq_unmask` no HAL e a sequência de alimentação (`hal/fmini_radio_power.h`, do SMKSYNTH) chamada uma vez no boot, antes dos guardas, só na compilação `-ble`.

## Validação feita

- Compilação das duas variantes, com todos os critérios do `build.sh` (RAM, pool, instruções, acesso a registradores).
- `smk_pkg_test.py` (identidade `SMK-37 Pro_900`, 20 blocos, CRC, tabela de regiões) e `ota_test.c` nos dois pacotes Pro; `smk_pkg_test.py` também no Elite e no MKE.
- Testes de máquina: `smk_flash_test`, `smk_owner_test`, `smk_midi_out_test` (agora com a fila do Bluetooth), `fmini_app_test`, `fmini_bank_test`, `fmini_fx_test`.
- As linhas novas do menu foram desenhadas com o código real da tela (imagem acima).

## Não validado

- **Tudo em hardware:** modo controlador, silêncio do áudio, pareamento, envio de notas, estabilidade com rádio ligado, consumo, interferência no áudio ao ligar a alimentação do rádio no boot.
- `smk_encoder_test` não compila neste ambiente (instrução `csync` da toolchain do host); suíte completa `run_tests.sh` não foi executada.
- Chegada de MIDI pelo Bluetooth (entrada) e Wi-Fi.
- O menu com as linhas novas foi renderizado fora do aparelho, com a configuração do FM-1; a tela do SMK-37 em si não foi renderizada pelo teste.

## Antes de instalar

Backup da flash e pacote original do fabricante à mão (`ALPHA01-EVIDENCIA.md`, seção Recuperação). Comece pelo pacote sem rádio; se estiver bom, teste o `-ble`.
