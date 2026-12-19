this.inherits(ROOM);
this.set({
    name: "试剑坪",
    desc: "一座天然形成的石坪，坪面被千百年的刀刃磨得光滑如镜。坪四周立着几柄插在岩石里的试剑石柱，每一根石柱上都嵌着深浅不一的刀痕。坪角立着一座半塌的刀架，架上还栖着半截没柄的刀。头顶的洞顶裂开一条缝，缝隙里的热风呼呼地往下灌，吹得人脸颊发烫。",
    exits: { north: "shiliandong/rongyanku", south: "shiliandong/dongmen" }
});
this.set_npc("npc/shiliandong/chilinxi", "npc/shiliandong/chilinxi", "npc/shiliandong/ronghuoling");
