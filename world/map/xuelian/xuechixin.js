this.inherits(ROOM);
this.set({
    name: "血池心",
    desc: "莲台之后是一片豁然开朗的水域，水面不再是渊壁的暗紫，而是浓稠的、缓缓流动的暗红。池水中央长着一株比岸边血莲大出十倍的母莲，花瓣舒展如伞，花心处不是莲蓬，而是半截白骨森森的手掌，五指微曲，像是在等谁来牵。池边立着几根石桩，桩上缠着一些脱落的布条与干涸的血指印。",
    exits: { north: "xuelian/jitan", south: "xuelian/liantai" }
});
this.set_npc("npc/xuelian/xueliankui", "npc/xuelian/panjiao", "npc/xuelian/panjiao");
