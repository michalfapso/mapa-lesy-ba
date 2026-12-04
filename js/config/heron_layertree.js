var treeDefault = [
    {
        nodeType: "gx_baselayercontainer",
        expanded: true,
        text: "My base layers"
    },
    {
        nodeType: "gx_overlaylayercontainer",
        draggable: false,
        // render the nodes inside this container with a radio button,
        // and assign them the group "foo".
        loader: {
            baseAttrs: {
                //			        radioGroup: "foo",
                //			        uiProvider: "layerNodeUI",
                uiProvider: "use_radio",
            }
        }

    }
];

var treeTheme = [
    {
        text: "PSoL Bratislava 2026-2035", expanded: true, draggable: true, children: [
                {nodeType: "gx_layer", layer: "PSoL Bratislava — Štátne lesy (LESY SR, š.p.)"},
                {nodeType: "gx_layer", layer: "PSoL Bratislava — Mestské lesy Bratislava"},
                {nodeType: "gx_layer", layer: "PSoL Bratislava — Ostatné subjekty"},
                {nodeType: "gx_layer", layer: "Maloplošné chránené územia", text: "Maloplošné chránené územia SR (ŠOP SR)", qtip: "&copy; ŠOP SR"},
                {nodeType: "gx_layer", layer: "PSoL Bratislava — Plánovaná ťažba (štátne lesy)"},
                {nodeType: "gx_layer", layer: "PSoL Bratislava — Bezzásahové referenčné plochy do 31.12.2025 (štátne lesy)"},
                {nodeType: "gx_layer", layer: "PSoL Bratislava — LESY SR: Vekové triedy VT1-4"},
                {nodeType: "gx_layer", layer: "PSoL Bratislava — LESY SR: VT5-6 (81-120r)"},
                {nodeType: "gx_layer", layer: "PSoL Bratislava — LESY SR: VT7 (120+r)"},
                {nodeType: "gx_layer", layer: "CHA Devínske Karpaty — Návrh zonácie A/B (25.11.2026)"},
                {nodeType: "gx_layer", layer: "PSoL Bratislava — JPRL (hranice a čísla, plán 2016-2025)"},
                {nodeType: "gx_layer", layer: "PSoL Bratislava — Celý LC: Plánovaná ťažba"},
                {nodeType: "gx_layer", layer: "PSoL Bratislava — Celý LC: Ťažba určená len na celý dielec"},
                {nodeType: "gx_layer", layer: "PSoL Bratislava — Celý LC: Vekové triedy VT1-4"},
                {nodeType: "gx_layer", layer: "PSoL Bratislava — Celý LC: VT5-6 (81-120r)"},
                {nodeType: "gx_layer", layer: "PSoL Bratislava — Celý LC: VT7 (120+r)"},
                {nodeType: "gx_layer", layer: "bezzasah - navrh SOP SR - DL"},
                {nodeType: "gx_layer", layer: "riedkolesy - navrh SOP SR - DL"}
        ]
    },
    {
        text: "S-CHKO Malé Karpaty — plány lesov", expanded: true, draggable: true, children: [
                {nodeType: "gx_layer", layer: "hniezdne okrsky CN"},
                {nodeType: "gx_layer", layer: "mikropovodia mimo okrskov CN"},
                {nodeType: "gx_layer", layer: "otázky k okrskom CN (dočasné)"},
                {nodeType: "gx_layer", layer: "toky k otázkam CN (dočasné)"},
                {nodeType: "gx_layer", layer: "EFP1_návrh_šopsr_MK (bezzásah celoročný)"},
                {nodeType: "gx_layer", layer: "EFP2_návrh_šopsr_MK (bezzásah sezónny)"},
                {nodeType: "gx_layer", layer: "EFP rozdiely PS CHKO a PS CHVÚ"},
                {nodeType: "gx_layer", layer: "Malé Karpaty — Lesné celky (všetky)"},
                {text: "Vybrané lesné celky", expanded: false, draggable: true, children: [
                    {nodeType: "gx_layer", layer: "LC Bratislava (GS118)", text: "Bratislava"},
                    {nodeType: "gx_layer", layer: "LC Chtelnica (GS092)", text: "Chtelnica"},
                    {nodeType: "gx_layer", layer: "LC Dechtice (GS070)", text: "Dechtice"},
                    {nodeType: "gx_layer", layer: "LC Galanta (GS112)", text: "Galanta"},
                    {nodeType: "gx_layer", layer: "LC Hlohovec (GS067)", text: "Hlohovec"},
                    {nodeType: "gx_layer", layer: "LC Jablonové (VT010)", text: "Jablonové"},
                    {nodeType: "gx_layer", layer: "LC Lozorno (GS058)", text: "Lozorno"},
                    {nodeType: "gx_layer", layer: "LC Majdán (GS068)", text: "Majdán"},
                    {nodeType: "gx_layer", layer: "LC Martinský háj (GS072)", text: "Martinský háj"},
                    {nodeType: "gx_layer", layer: "LC Mestské lesy Modra (GS074)", text: "Mestské lesy Modra"},
                    {nodeType: "gx_layer", layer: "LC Mestské lesy Pezinok (GS076)", text: "Mestské lesy Pezinok"},
                    {nodeType: "gx_layer", layer: "LC Moravany (GS095)", text: "Moravany"},
                    {nodeType: "gx_layer", layer: "LC Nitra (GS101)", text: "Nitra"},
                    {nodeType: "gx_layer", layer: "LC Pezinok (GS075)", text: "Pezinok"},
                    {nodeType: "gx_layer", layer: "LC Píla (GS073)", text: "Píla"},
                    {nodeType: "gx_layer", layer: "LC Sološnica (GS059)", text: "Sološnica"},
                    {nodeType: "gx_layer", layer: "LC Stará Turá (GS091)", text: "Stará Turá"},
                    {nodeType: "gx_layer", layer: "LC Stupava (GS117)", text: "Stupava"},
                    {nodeType: "gx_layer", layer: "LC Trstín (GS069)", text: "Trstín"},
                    {nodeType: "gx_layer", layer: "LC Vrbové (GS094)", text: "Vrbové"}
                ]},
                {nodeType: "gx_layer", layer: "Malé Karpaty — Plánovaná ťažba (všetky LC)"},
                {nodeType: "gx_layer", layer: "Malé Karpaty — Ťažba určená len na celý dielec"},
                {nodeType: "gx_layer", layer: "Malé Karpaty — Vekové triedy VT1-4"},
                {nodeType: "gx_layer", layer: "Malé Karpaty — VT5-6 (81-120r)"},
                {nodeType: "gx_layer", layer: "Malé Karpaty — VT7 (120+r)"}
        ]
    },
    {
        //                text:'Základné mapy', expanded: true, draggable: true, children:
        text: __('BaseMaps'), expanded: true, draggable: true, children:
            [

                //{nodeType: "gx_layer", layer: "MAPY.CZ_letecka", qtip: "pre interné použitie", text: "<span style=\"font-weight: bold;\">MAPY.CZ_letecka</span>"},
                { nodeType: "gx_layer", layer: "OpenStreetMap" },
                { nodeType: "gx_layer", layer: "OpenTopoMap" },
                { nodeType: "gx_layer", layer: "Tieňovaný reliéf" },
                { nodeType: "gx_layer", layer: "Digitálny model reliéfu" },
                { nodeType: "gx_layer", layer: "Ortofotomozaika" },
                { nodeType: "gx_layer", layer: "Ortofotomozaika_freemap" },
                //				{nodeType: "gx_layer", layer: "Ortofotomozaika (cez ŠOP)"},

                { nodeType: "gx_layer", layer: "ZBGIS" },
                { nodeType: "gx_layer", layer: "Topografické mapy RETM (TM50, TM25)" },
                { nodeType: "gx_layer", layer: "Základné mapy SR (ZM1000000 - ZM10000)" },
                { nodeType: "gx_layer", layer: "Turistický atlas 1:50 000" },
                { nodeType: "gx_layer", layer: "Bez podkladovej mapy" },

                //			]
                //	},
                {
                    text: 'Historické mapy', expanded: false, draggable: true, children:
                        [
                            { nodeType: "gx_layer", layer: "Špeciálna mapa 1:75 000" },
                            //					        {nodeType: "gx_layer", layer: "SMO5" },
                            { nodeType: "gx_layer", layer: "TM10 1957-1971" },
                            { nodeType: "gx_layer", layer: "TM25 1952-1957" },
                            { nodeType: "gx_layer", layer: "TM5 1955-1961" },
                            { nodeType: "gx_layer", layer: "Vojenská mapa 1764-1787" },
                            { nodeType: "gx_layer", layer: "Vojenská mapa 1810-1869" },
                            { nodeType: "gx_layer", layer: "Vojenská mapa 1875-1884" },
                            //					        {nodeType: "gx_layer", layer: "Vojenská mapa 1897 (V.Tatry)" },
                            { nodeType: "gx_layer", layer: "Vojenská mapa 1920-1934" },
                            //					        {nodeType: "gx_layer", layer: "Vojenská mapa 1931 (V.Tatry)" },
                        ]
                },
            ]
    },
    {
        text: __('Base Layers'), expanded: true, draggable: false, children:
            [
                { nodeType: "gx_layer", layer: "Geomorfologické jednotky" },
                {
                    text: "<b style=\"color: green;\">Ochrana prírody</b>", expanded: true, draggable: false, qtip: "Štátna ochrana prírody SR", children:
                        [
                            { nodeType: "gx_layer", layer: "Chránené stromy", text: "<span style=\"color: green;\">Chránené stromy SR</span>", qtip: "&copy; ŠOP SR" },
                            {
                                text: "Chránené stromy (podklad pre revíziu)", expanded: false, draggable: false, qtip: "Štátna ochrana prírody SR", children:
                                    [
                                        { nodeType: "gx_layer", layer: "Chránené stromy v BSK (podklad pre revíziu chránených stromov)", text: "<span>v Bratislavskom kraji</span>", qtip: "&copy; ŠOP SR" },
                                        { nodeType: "gx_layer", layer: "Chránené stromy v BSK (OP) (podklad pre revíziu chránených stromov)", text: "<span style=\"margin-left: 7px;\">+ ochranné pásmo</span>", qtip: "&copy; ŠOP SR" },
                                    ]
                            },
                            { nodeType: "gx_layer", layer: "Chránené vtáčie územia", text: "<span style=\"color: green;\" title=\"Chránené vtáčie územia - CHVÚ\">Chránené vtáčie územia</span>", qtip: "&copy; ŠOP SR" },
                            { nodeType: "gx_layer", layer: "Územia európskeho významu", text: "<span style=\"color: green;\" title=\"Územia európskeho významu - ÚEV\">Územia európskeho významu</span>", qtip: "&copy; ŠOP SR" },
                            { nodeType: "gx_layer", layer: "Veľkoplošné chránené územia", text: "<span style=\"color: green;\">Veľkoplošné chránené územia SR</span>", qtip: "&copy; ŠOP SR" },
                            { nodeType: "gx_layer", layer: "Maloplošné chránené územia", qtip: "&copy; ŠOP SR", text: "<table style=\"display: inline-block; vertical-align: bottom; color: green; font-size:x-small;\"><tr><td>Maloplošné chránené územia SR</td></tr><!--tr><td style=\"font-size: xx-small; text-align: center;\">(01.12.2017)</td></tr--></table>" },
                            { nodeType: "gx_layer", layer: "Stupne ochrany", qtip: "&copy; ŠOP SR", text: "<table style=\"display: inline-block; vertical-align: bottom; color: green; font-size:x-small;\"><tr><td>Stupne ochrany</td></tr><!--tr><td style=\"font-size: xx-small; text-align: center;\">(01.12.2017)</td></tr--></table>" },
                            {
                                text: '<b style=\"color: red;\">Konsolidované UEV</b>', expanded: false, draggable: false, children:
                                    [
                                        { nodeType: "gx_layer", layer: "Konsolidované UEV" }
                                    ]
                            },
                            {
                                text: "<b style=\"color: green;\">Ekologicko-funkčné priestory</b>", expanded: false, draggable: false, qtip: "", children:
                                    [
                                        { nodeType: "gx_layer", layer: "EFP: CHKO Malé Karpaty", text: "CHKO Malé Karpaty", qtip: "&copy; ŠOP SR (source: S-CHKO Malé Karpaty" },
                                    ]
                            },
                            {
                                text: 'Územia medzinárodného významu', expanded: true, draggable: false, children:
                                    [
                                        { nodeType: "gx_layer", layer: "Ramsarské lokality" },
                                        { nodeType: "gx_layer", layer: "Lokality svetového dedičstva UNESCO" },
                                        { nodeType: "gx_layer", layer: "Biosférické rezervácie" },
                                        { nodeType: "gx_layer", layer: "Európsky diplom pre chránené územia" },

                                    ]
                            },
                        ]
                },
                {
                    text: 'Národné lesnícke centrum', expanded: false, draggable: false, qtip: "&copy;&nbsp;NLC Zvolen", children:
                        [
                            { nodeType: "gx_layer", layer: "Lesné oblasti" },
                            { nodeType: "gx_layer", layer: "Lesné hospodárske celky" },
                            { nodeType: "gx_layer", layer: "Poľovné revíry" },
                            { nodeType: "gx_layer", layer: "Trvalé monitorovacie plochy" },
                            { nodeType: "gx_layer", layer: "Trvalé výskumné plochy" },
                            { nodeType: "gx_layer", layer: "Vodné toky" },
                            { nodeType: "gx_layer", layer: "Lesné cesty" },
                            { nodeType: "gx_layer", layer: "Lesné pôdne typy" },
                            { nodeType: "gx_layer", layer: "Lesné typy" },
                            { nodeType: "gx_layer", layer: "Jednotky priestorového rozdelenia lesa" },
                            { nodeType: "gx_layer", layer: "Drevinové zloženie" },
                            //		        {nodeType: "gx_layer", layer: "Porastová mapa", qtip: "LVU-NLC" },
                            //{nodeType: "gx_layer", layer: "MIG"},
                        ]
                },
                {
                    text: 'Úrad geodézie, kartografie a katastra SR', expanded: false, draggable: false, qtip: "&copy;&nbsp;ÚGKK SR", children:
                        [
                            { nodeType: "gx_layer", layer: "C parcely (spracované ŠOPSR)" },
                            { nodeType: "gx_layer", layer: "E parcely (spracované ŠOPSR)" },
                            { nodeType: "gx_layer", layer: "Parcely registra C" },
                            { nodeType: "gx_layer", layer: "Parcely registra E" },
                            { nodeType: "gx_layer", layer: "Obce" },
                            { nodeType: "gx_layer", layer: "Katastrálne územia" },
                            { nodeType: "gx_layer", layer: "Okresy" },
                            { nodeType: "gx_layer", layer: "Kraje" },
                        ]
                },

                {
                    text: 'Slovenský vodohospodársky podnik', expanded: false, draggable: false, qtip: "&copy;&nbsp;SVP", children:
                        [
                            { nodeType: "gx_layer", layer: "SVP - Vodné toky" },
                        ]
                },
                {
                    text: 'FREEMAP.sk', expanded: false, draggable: false, qtip: "&copy;&nbsp;FREEMAP", children:
                        [
                            { nodeType: "gx_layer", layer: "Turistické chodníky (freemap)" },
                            { nodeType: "gx_layer", layer: "Cyklotrasy (freemap)" }
                        ]
                },
                {
                    text: 'Gridy', expanded: true, draggable: false, children:
                        [
                            { nodeType: "gx_layer", layer: "GRID: ETRS 100km" },
                            { nodeType: "gx_layer", layer: "GRID: ETRS 10km" },
                            { nodeType: "gx_layer", layer: "GRID: ETRS 1km" },
                            {
                                text: 'Gridy - iné', expanded: false, draggable: false, children:
                                    [
                                        { nodeType: "gx_layer", layer: "GRID: DFS" },
                                        { nodeType: "gx_layer", layer: "GRID: 50x50 km" },
                                        { nodeType: "gx_layer", layer: "GRID: 50000" },
                                        { nodeType: "gx_layer", layer: "GRID: 25000" },
                                        { nodeType: "gx_layer", layer: "GRID: 10000" },
                                        { nodeType: "gx_layer", layer: "GRID: 5000" },
                                        { nodeType: "gx_layer", layer: "GRID: KM-sieť" },
                                        { nodeType: "gx_layer", layer: "GRID: KM-sieť: 3.,4. pásmo" },
                                    ]
                            },
                        ]
                },

                {
                    text: 'Editor', expanded: false, draggable: false, children:
                        [
                            //			{nodeType: "gx_layer", layer: "My Upload" },
                            { nodeType: "gx_layer", layer: "Editor", text: "Moje vytvorené geometrie" },
                        ]
                },
            ]
    },
];

// Replace default layer browser DefaultConfig.js
// Pass our theme tree config as an option
Ext.namespace("Heron.options.layertree");
Heron.options.layertree.tree = treeTheme;
