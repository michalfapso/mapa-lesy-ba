# AGENTS.md

Statická Heron/GeoExt/OpenLayers 2 mapa — odľahčená kópia `../maps.sopsr.sk` len s vrstvami pre
LC Bratislava. Architektúra, vzory vrstiev a štýlov: pozri `../maps.sopsr.sk/AGENTS.md`.

## Vzťah k maps.sopsr.sk

- **Zdrojom bratislavských vrstiev je `../maps.sopsr.sk`**, vrstvy sú v oboch mapách. Generátory v
  `../2026-Bratislava-PSoL/scripts/` zapisujú do `../maps.sopsr.sk/bratislava_psol`; potom
  `./sync_z_maps_sopsr.sh` skopíruje GeoJSON, `js/layers/bratislava_psol*.js` a ich `?v=` z tamojšieho
  `index.html`. Súbory `bratislava_psol/*` a `js/layers/bratislava_psol*.js` tu needituj ručne.
- Nová vrstva v `bratislava_psol.js` sa sem dostane syncom, ale do mapy a stromu ju treba pridať aj
  tu (`js/config/heron_layers.js` blok `PSOL_BRATISLAVA_LAYERS`, `js/config/heron_layertree.js`).
  Zmenu vzorov `pattern_psol_*` / `pattern_vt*` v `index.html` treba preniesť ručne (sync na ňu upozorní).
- Vynechané oproti maps.sopsr.sk: Čergov, Starina, zonácie NP, hlucháň, KIMS, RUSES/migrácia, pracovné
  vrstvy iných CHKO, chránené stromy iných krajov, JPRL 2017/2018 (viditeľné len z pracoviska ŠOP), LPIS,
  ekosystémy, biogeografické regióny, pôsobnosti ŠOP/ZTMH/SIŽP, OZ Prales, EFP Horná Orava,
  integrácia dielcov.
- Úvodný výrez: `center`/`zoom` v `js/config/heron_config.js` (stred rozsahu JPRL LC Bratislava, zoom 11).
- Skupina „PSoL Bratislava 2026-2035“ je v strome prvá.
- Commituje agent, pushuje používateľ.

## Overenie zmien

- Názov v strome musí presne sedieť s názvom vrstvy zaradenej v `heron_layers.js`. Kľúč bez definície
  (zmazaný súbor v `js/layers/`) dá v poli `undefined`. Výnimka je uzol „Editor“: nemá definíciu ani
  v maps.sopsr.sk.
- Smoke test v prehliadači: postup v `../2026-Bratislava-PSoL/docs/mapy-notes.md`.
