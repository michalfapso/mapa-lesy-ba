layers = [

    Heron.scratch.layermap.osm,
    Heron.scratch.layermap.opentopomap,

    Heron.scratch.layermap.geoportal_ortofotomozaika,
    Heron.scratch.layermap.ortofotomozaika_freemap,

    //	Heron.scratch.layermap.sop_geoportal_ortofotomozaika,

    Heron.scratch.layermap.geoportal_relief_dmr,
    Heron.scratch.layermap.geoportal_relief_tien,

    Heron.scratch.layermap.bez,
    Heron.scratch.layermap.konsolidovane_UEV,
    //Heron.scratch.layermap.navrhovane_rozsirenie_UEV,
    //Heron.scratch.layermap.navrhovane_zmeny_stupna_ochrany_UEV,
    Heron.scratch.layermap.orog,

    Heron.scratch.layermap.chvu,
    Heron.scratch.layermap.skuev,
    //	Heron.scratch.layermap.skuev_D_1,
    //	Heron.scratch.layermap.skuev_D_2,
    //	Heron.scratch.layermap.skuev_C_plus,

    Heron.scratch.layermap.vchu,
    Heron.scratch.layermap.mchu,
    Heron.scratch.layermap.degree,
    Heron.scratch.layermap.ramsar,
    //	Heron.scratch.layermap.chu,

    Heron.scratch.layermap.grid_kmsiet,
    Heron.scratch.layermap.grid_kmsiet_3a4pasmo,
    Heron.scratch.layermap.grid_dfs,
    Heron.scratch.layermap.grid_klad_5000,
    Heron.scratch.layermap.grid_klad_10000,
    Heron.scratch.layermap.grid_klad_25000,
    Heron.scratch.layermap.grid_klad_50000,
    Heron.scratch.layermap.grid_etrs100,
    Heron.scratch.layermap.grid_etrs10,
    Heron.scratch.layermap.grid_etrs1,
    Heron.scratch.layermap.kml_grid_50,
    //	Heron.scratch.layermap.SOP_2007,
    //	Heron.scratch.layermap.SOP_2012,
    //	Heron.scratch.layermap.SOP_2014,
    Heron.scratch.layermap.sop_posobnost,
    Heron.scratch.layermap.svp_vodstvo,
    Heron.scratch.layermap.geoportal_zbgis,
    Heron.scratch.layermap.geoportal_retm,
    Heron.scratch.layermap.geoportal_zmsr,
    Heron.scratch.layermap.tur_atlas_50,
    Heron.scratch.layermap.hist_sm75,
    //	Heron.scratch.layermap.hist_smo5,
    Heron.scratch.layermap.hist_tm10_1957,
    Heron.scratch.layermap.hist_tm25_1952,
    Heron.scratch.layermap.hist_tm5_1955,
    Heron.scratch.layermap.voj_1764,
    Heron.scratch.layermap.voj_1810,
    Heron.scratch.layermap.voj_1875,
    //	Heron.scratch.layermap.voj_1897,
    Heron.scratch.layermap.voj_1920,
    //	Heron.scratch.layermap.voj_1931,
    Heron.scratch.layermap.nlc_lhc,
    Heron.scratch.layermap.nlc_lo,
    Heron.scratch.layermap.nlc_tmp,
    Heron.scratch.layermap.nlc_tvp,
    Heron.scratch.layermap.nlc_tokysr,
    Heron.scratch.layermap.nlc_podnetypy,
    Heron.scratch.layermap.nlc_lestypy,
    Heron.scratch.layermap.nlc_lescesty,
    Heron.scratch.layermap.nlc_jprl,
    Heron.scratch.layermap.nlc_drevzlozenie,
    Heron.scratch.layermap.nlc_polreviry,

    //	Heron.scratch.layermap.lvu_nlcsk_porastova,

    Heron.scratch.layermap.sop_kataster_c,
    Heron.scratch.layermap.sop_kataster_e,

    Heron.scratch.layermap.geoportal_eskn_parcely_c,
    Heron.scratch.layermap.geoportal_eskn_parcely_e,
    Heron.scratch.layermap.geoportal_eskn_obec,
    Heron.scratch.layermap.geoportal_eskn_parcely_ku,
    Heron.scratch.layermap.geoportal_eskn_parcely_okres,
    Heron.scratch.layermap.geoportal_eskn_parcely_kraj,
    Heron.scratch.layermap.chranene_stromy,

    //SM, 09.06.2020 >>>
    Heron.scratch.layermap.chranene_stromy_bsk_revizia,
    Heron.scratch.layermap.chranene_stromy_op_bsk_revizia,
    //SM, 09.06.2020 <<<

    Heron.scratch.layermap.europsky_diplom,
    Heron.scratch.layermap.biosfericke_rezervacie,
    Heron.scratch.layermap.unesco,
    //SM, 23.01.2020 >>>
    //	Heron.scratch.layermap.mchu_pr_pralesy,
    //SM, 23.01.2020 <<<
    //	Heron.scratch.layermap.mapyCZletecka,
    //	Heron.scratch.layermap.hiking_tzt,
    //	Heron.scratch.layermap.hiking_cykloznacky,
    Heron.scratch.layermap.freemap_tch,
    Heron.scratch.layermap.freemap_cyclo,

    //SM, 24.02.2020 >>>
    //	Heron.scratch.layermap.np_muranskaplanina_zonacia_zony,
    //SM, 24.02.2020 <<<

    //SM, 18.01.2021 >>>
    Heron.scratch.layermap.sop_efp_malekarpaty,
    //SM, 18.01.2021 <<<

// PSOL_BRATISLAVA_LAYERS_START
    Heron.scratch.layermap.psol_bratislava_statne_lesy,
    Heron.scratch.layermap.psol_bratislava_mestske_lesy,
    Heron.scratch.layermap.psol_bratislava_ostatni,
    Heron.scratch.layermap.psol_bratislava_tazba,
    Heron.scratch.layermap.psol_bratislava_bezzasahove_do_2025_12_31,
    Heron.scratch.layermap.psol_bratislava_vek_vt1_4,
    Heron.scratch.layermap.psol_bratislava_vt5_6,
    Heron.scratch.layermap.psol_bratislava_vt7,
    Heron.scratch.layermap.psol_bratislava_dk_zonacia,
    Heron.scratch.layermap.psol_bratislava_jprl_zhluky,
    Heron.scratch.layermap.psol_bratislava_jprl_cisla,
    Heron.scratch.layermap.psol_ba_lc_tazba,
    Heron.scratch.layermap.psol_ba_lc_tazba_nepriradena,
    Heron.scratch.layermap.psol_ba_lc_vt1_4,
    Heron.scratch.layermap.psol_ba_lc_vt5_6,
    Heron.scratch.layermap.psol_ba_lc_vt7,
    Heron.scratch.layermap.psol_dl_bezzasah,
    Heron.scratch.layermap.psol_dl_riedkolesy,
    Heron.scratch.layermap.psol_mk_lesne_celky,
    Heron.scratch.layermap.psol_cn_mikropovodia,
    Heron.scratch.layermap.psol_cn_okrsky,
    Heron.scratch.layermap.psol_cn_otazky,
    Heron.scratch.layermap.psol_cn_otazky_toky,
    Heron.scratch.layermap.psol_mk_efp_rozdiely,
    Heron.scratch.layermap.psol_mk_efp2,
    Heron.scratch.layermap.psol_mk_efp1,
    Heron.scratch.layermap.psol_mk_tazba,
    Heron.scratch.layermap.psol_mk_tazba_nepriradena,
    Heron.scratch.layermap.psol_mk_vt1_4,
    Heron.scratch.layermap.psol_mk_vt5_6,
    Heron.scratch.layermap.psol_mk_vt7,
    Heron.scratch.layermap.psol_mk_lc_GS118,
    Heron.scratch.layermap.psol_mk_lc_GS092,
    Heron.scratch.layermap.psol_mk_lc_GS070,
    Heron.scratch.layermap.psol_mk_lc_GS112,
    Heron.scratch.layermap.psol_mk_lc_GS067,
    Heron.scratch.layermap.psol_mk_lc_VT010,
    Heron.scratch.layermap.psol_mk_lc_GS058,
    Heron.scratch.layermap.psol_mk_lc_GS068,
    Heron.scratch.layermap.psol_mk_lc_GS072,
    Heron.scratch.layermap.psol_mk_lc_GS074,
    Heron.scratch.layermap.psol_mk_lc_GS076,
    Heron.scratch.layermap.psol_mk_lc_GS095,
    Heron.scratch.layermap.psol_mk_lc_GS101,
    Heron.scratch.layermap.psol_mk_lc_GS075,
    Heron.scratch.layermap.psol_mk_lc_GS073,
    Heron.scratch.layermap.psol_mk_lc_GS059,
    Heron.scratch.layermap.psol_mk_lc_GS091,
    Heron.scratch.layermap.psol_mk_lc_GS117,
    Heron.scratch.layermap.psol_mk_lc_GS069,
    Heron.scratch.layermap.psol_mk_lc_GS094,
// PSOL_BRATISLAVA_LAYERS_END

];
if (Heron.options.map.layers) {
    Heron.options.map.layers.push(...layers);
} else {
    Heron.options.map.layers = layers;
}
