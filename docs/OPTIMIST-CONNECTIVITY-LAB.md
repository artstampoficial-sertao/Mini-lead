# Optimist / fm1-base — laboratório opcional (2026-12-19)

## Isolamento
Não altera a primeira entrega USB, o motor FMini-1 2.6.8, os presets ou o workflow Alpha 01. Não criar FWSC, não gravar no instrumento e não modificar terceiros. O destino é uma prova de viabilidade da camada MIDI, não a adoção do firmware Optimist inteiro.

## Revisões verificadas
- Optimist: [7dd2f9c](https://github.com/w0ts/optimist/commit/7dd2f9ccc61bfc026df1075bfa276b1c558f0896), gitlink `fm1base` = `04a39341e58dc17199a83e6235e020f7a5c4e2b4`.
- [Fork fm1-base fixado](https://github.com/w0ts/fm1-base/tree/04a39341e58dc17199a83e6235e020f7a5c4e2b4), gitlink BSP = `46911bd654df378b22f8d10e3f6e18aab957ccbb`.
- [BSP placas](https://github.com/hugelton/felucca-bsp/tree/46911bd654df378b22f8d10e3f6e18aab957ccbb/boards): FM-1, Galaxia, PocketAMP. Não existe alvo SMK-37 nesse diretório.
- [Configuração da aplicação](https://github.com/w0ts/fm1-base/blob/04a39341e58dc17199a83e6235e020f7a5c4e2b4/optimist/fm1.toml): ID FM-1_709, BLE own stack e A2DP para **transmitir** áudio a fones/caixas, não recepção de áudio Bluetooth do celular. O mapa de flash não é o do SMK-37. Não contornar a identificação do pacote.

## Teste executado nesta sessão
Linux x86-64, GCC 14.2.0, UBSan com `-fno-sanitize-recover=all`. TLS impediu o clone Git direto; foram recuperados 25 arquivos fonte pela API autenticada do GitHub na revisão fixada, todos verificados contra o SHA-1 Git blob fornecido pela API (25/25). Compilação e execução local dos sete testes C originais, com as opções do runner upstream (UBSan isolado nesta execução). Os sete retornaram código zero. O script de reprodução adicionado neste ramo passou pela verificação de sintaxe; a execução local usou as mesmas linhas de compilação com o subconjunto verificado, não um checkout completo. Não são testes de RF real.

| Teste | Resultado |
|---|---|
| ble_midi | PASS — 20.050 eventos aleatórios em 803 pacotes; mensagens, SysEx e tempos |
| ble_time | PASS — 0 falhas; reconstrução temporal simulada |
| bt_coex | PASS — inicialização compartilhada BLE e BR/EDR, modelo host |
| bt_avdtp | PASS — negociação de parâmetros SBC/AVDTP |
| bt_rate | PASS — reamostragem de áudio Bluetooth |
| wifi_sta | PASS — 101 verificações, 0 falhas (WPA2 e IP simulados) |
| wifi_nets | PASS — 114 verificações, 0 falhas |

A coex testada acima é BLE + Bluetooth Classic na inicialização simulada, não Wi-Fi + BLE simultâneos no instrumento. Nenhum teste de RTP-MIDI fim a fim, latência RF, A2DP Sink ou hardware SMK-37.

## Próxima decisão técnica
1. Comparar as interfaces de MIDI de FMini-1 e os pontos `plat_midi_in` / `plat_midi_out` no fm1-base; manter DSP FMini-1.
2. Identificar as diferenças de painel, RF, calibração, flash e interrupções entre BSP FM-1 e SMK-37; usar SMKSYNTH como referência específica, somente código licenciado.
3. Prova de conceito isolada BLE MIDI sem áudio ou Wi-Fi primeiro; medir RAM e CPU. Alpha 01 registrou apenas 4.200 B livres na RAM principal; A2DP adiciona buffers significativos. Não alterar motor para encaixar.
4. Só após compilar para SMK-37 corretamente e aprovar integridade, backup dos 200 presets e recuperação, considerar teste físico. A2DP Sink permanece pesquisa; Wi-Fi RTP-MIDI opcional depois de BLE.
5. Licenças: Optimist GPL-3.0-only; pilhas Bluetooth/Wi-Fi possuem alternativa MPL-2.0, consultar licenças e notices por arquivo. Não distribuir SDK nem firmware não validado.

## Reprodução
`bash tools/optimist_connectivity_host_test.sh` (Linux, git, compilador C com UBSan; download do fork fixado, sem submodules ou SDK). Alternativamente passe checkout limpo dessa revisão como argumento. Logs produzidos em `optimist-host-results`. Nenhuma gravação física.

### Resultado bruto
```text

--- results/ble_midi.log ---
one note on at 0                                                         ok
running status: without a timestamp (same time), with one (its time)     ok
a low timestamp wrapping: 127 then 1 -> high + 1; 3 (that high); 2 -> high + 1 again ok
the last timestamp of that packet                                        ok
the high part wraps 63 -> 0                                              ok
real time between running-status messages keeps the status               ok
SysEx in one packet: F0 01 02 (CIN 4), 03 04 F7 (CIN 7) at the F7's time ok
SysEx over three packets, real time inside: F0 01 02 | F8 | 03 04 05 | F7 ok
SysEx cut short by a status: dropped, the note played                    ok
system common: F2 (CIN 3), F1 (CIN 2), F6 (CIN 5), F3; no running status after ok
program change, running status: three                                    ok
a message cut at a packet's end: lost (nothing half-played)              ok
header 0x40 / 0xC0: not a packet                                         ok
a header alone: nothing                                                  ok
a lone F7, an undefined F4: ignored                                      ok
nothing added: length 0                                                  ok
header, timestamps, running status, real time keeps it, a new status     ok
running status not carried into a new packet                             ok
the high part steps inside a packet (low 127 -> 1)                       ok
a jump past the next high part: needs a new packet                       ok
time going back: needs a new packet                                      ok
packing to 20 octets: header + 4 + 5 x 3 = 20                            ok
SysEx: F0 01 02 03 04 05 fills 8 octets; the end needs the next packet   ok
continuation packet: header, data at once, timestamp before F7           ok
dropped: CIN 0 / 1, a status not its CIN's, a data octet with bit 7, a continuation with no SysEx open ok
a whole SysEx F0 F7 in one USB packet                                    ok
  (20050 events in 803 packets)
round trip: random events through packets of 20..244 octets, same events and times ok
BLE-MIDI: all passed

--- results/ble_time.log ---
ble_time: bunching: offset 425 us, worst change 1457 us
ble_time: bunching: never a time after the arrival                                         ok
ble_time: bunching: the sent spacing kept within 1.5 ms (connection events 30 ms apart)    ok
ble_time: one late message: its time where it was sent (the offset kept)                   ok
ble_time: 24 late in a row: the offset taken from them                                     ok
ble_time: a sender whose stamps stay 0: the times its arrivals (within an event)           ok
ble_time: the stamps wrapping at 8.192 s: spaced as sent                                   ok
ble_time: odd stamp 0: the others at most 0 us from the times without it
ble_time: one stamp 1.3 s behind: its time its arrival, the others as without it           ok
ble_time: odd stamp 1: the others at most 0 us from the times without it
ble_time: one packet's newest 1.3 s ahead: its time its arrival, the others as without it  ok
ble_time: odd stamp 2: the others at most 1747 us from the times without it
ble_time: one stamp 1.3 s ahead: the others as without it                                  ok
ble_time: a sender's clock 2 s back: never a time far old, then followed                   ok
ble_time: 0 failed

--- results/bt_avdtp.log ---
DISCOVER, label 1: 10 01                                                 ok
OPEN SEID 3, label 4: 40 06 0C                                           ok
header of an accept: label 1, accept, DISCOVER                           ok
a fragmented packet is not read                                          ok
DISCOVER answer: the free sink is SEID 3                                 ok
... none when only a source                                              ok
GET_CAPABILITIES answer: SBC FF FF 02 35                                 ok
... no codec, no SBC                                                     ok
SBC choice: 44.1 kHz joint stereo, 16 blocks 8 subbands loudness, bitpool 2..53 ok
... 48 kHz stereo when that is all, bitpool capped at 53                 ok
... no choice without 16 blocks                                          ok
SET_CONFIGURATION parameters: ACP 3, INT 1, transport, SBC               ok
bt_avdtp_test: all ok

--- results/bt_coex.log ---
BLE alone: one radio start-up, one LE init with BLE's window (as before)                                               ok
BR/EDR alone: one radio start-up, one LE init with its stand-in window (as before), none again on the next run         ok
BLE up, then BR/EDR: the radio not started again (BLE's link not retuned under it)                                     ok
... and no LE init over BLE's: its window and interrupt enables kept                                                   ok
... a second BR/EDR run (a page after the scan): still nothing again                                                   ok
BR/EDR up, then BLE: the radio not started again (the audio link not retuned under it)                                 ok
... BLE's LE init runs: its window replaces BR/EDR's stand-in (no link in that one)                                    ok
... BR/EDR again after BLE: its LE init stays done (BLE's window kept)                                                 ok
rfs_le_br with BLE's window set: refused (0), rfs_rf_up a second time: 0                                               ok
bt_coex test passed

--- results/bt_rate.log ---
   100 Hz: 249900 frames, level -0.00 dB, the rest -75.2 dB ok
  1000 Hz: 249900 frames, level +0.00 dB, the rest -70.2 dB ok
  5000 Hz: 249900 frames, level +0.00 dB, the rest -65.5 dB ok
 10000 Hz: 249900 frames, level +0.01 dB, the rest -61.7 dB ok
 15000 Hz: 249900 frames, level +0.01 dB, the rest -56.4 dB ok
 18000 Hz: 249900 frames, level -0.57 dB, the rest -23.4 dB ok
bt rate test passed

--- results/wifi_nets.log ---
wifi_nets_test: 114 checks, 0 failed

--- results/wifi_sta.log ---
wifi_sta_test: 101 checks, 0 failed

```

### Integridade dos arquivos consultados (SHA-1 de Git blob)
```
4d2821bbf16f802e72d5c5d0a90bc5f2bc711e91  bt/ble/ble_time.c
7d221644627374b81e4e6a948be0fb1abbc766bb  bt/ble/ble_cfg.h
27502c3e562b5fbf3e464f1bcbe6d85999c8e567  bt/ble/ble_time.h
cc0ee4964f8bc3cb70503e7ab9f415fab69b4f72  bt/ble/ble_midi.h
24e44b9d9f4f7ba05805bab53aeb2cd14e2b3de7  bt/ble/rf_share.h
8ff9fef9685b7a0dd5e491d5ee90aef41e6b5385  bt/br/bt_avdtp.c
15b8c074dbbabd634b13b7deccd7dde247a1ec7d  bt/br/bt_avdtp.h
af815c9a4f2ec7fba69ca6ce043d4b25fc250050  bt/ble/ble_midi.c
70bea1b8fb3b2cafa78cd48baf08857fbce784c2  tests/wifi/wifi_nets_test.c
e8c1452fb39e22f1a4a07567b0fbf468f09b7b89  tests/bt/bt_coex_test.c
64eb870649387648c28584b09a23b9f4bcef42bb  tests/bt/ble_time_test.c
025377d0f2d7cf6241d8f86b5bd5b53663ac5b79  tests/bt/bt_avdtp_test.c
d81934483fb7003fa78522ff7c9063e19b4b44be  bt/br/bt_rate.c
c237f564350eb10b4b830cd76396d1f62b74df9d  tests/bt/bt_rate_test.c
5597c57c9450724157a339480c3e1d399e5ddd61  host/wifi_fake/fm1_wifi.h
7bf704638b224f6a5f1aa599703fe2bf76389f67  tests/bt/ble_midi_test.c
8f307a965774fd1f367cbc2d77c9e84d082edea7  wifi/wifi_ip.h
4360d945c293d23b210245b0e2f56f9c68080efc  wifi/wifi_sta.c
75a43c51998a7c73f939055244d962b90560fa99  wifi/wifi_crypto.h
4b633643d2e1579858317345b1cd11bf7b4556f6  wifi/wifi_nets.h
97724f8951f32240b48cbd1283c14b44cc14b19d  wifi/wifi_nets.c
7e90f8f91d084966546d9c0db2feee91a46615d0  wifi/wifi_crypto.c
163c4c6df5762c9e6be0ad2dcca93058cba2af4f  tests/wifi/wifi_sta_test.c
3bcfdc1f4f573e28d71a551170d2eec51f176b16  wifi/wifi_ip.c
188677d18925550264bea96b98a7d143cc3831c0  wifi/wifi_sta.h
```
