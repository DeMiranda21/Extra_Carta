# Masmorras e Diplomatas — Auditoria da Travessia

Este lote reproduz as cartas anteriores à revisão de Altar, Voto de Confiança, Salvo-Conduto, Patrulha e Oráculo. Consulte as [regras oficiais](../docs/regras-atuais.md) para jogar na mesa.

O simulador usado no lote usa três chaves, Guardião 38 + 1d6, perda das reservas em caso de derrota e um d6 para qualquer monstro da saída. Os eventos do relatório incluem cartas privadas para conferência posterior à partida.

Para reproduzir o lote de 1.000 sementes (sufixos 11 a 1010) e executar os testes:

```sh
node simulador/travessia.cjs cd01c87ce3c171b8 1000 resultados.json 10
node --test simulador/travessia.test.cjs
```

| Versão | Concluídas | Vitórias individuais | Vitórias de quem abriu | Guardião derrotado / tentativas |
|---|---:|---:|---:|---:|
| Controle anterior | 975 | 703 | 602 | 858 / 1829 |
| Descarte após a resolução | 972 | 702 | 606 | 848 / 1824 |
| Descarte corrigido e contagem das cartas públicas | 978 | 692 | 587 | 831 / 1858 |

O último cenário é o padrão de [travessia.cjs](travessia.cjs). Partidas pausadas por pendência de regra ficam fora dos indicadores.
