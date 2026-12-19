this.inherits(ROOM);
this.set({
    name: "太微殿",
    desc: "太微殿无梁无柱，一整块青玉凿出来似的，殿顶悬着七盏长明灯，灯光清冷。殿心一方石台，台上只有一把没有出鞘的剑——那是太微观的「守约之剑」，据说剑在剑鞘里，便是玄都旧约仍在。凌无涯常年立在台前，白袍垂地，背影比剑还直。",
    exits: { south: "yuqing/yanwuchang" }
});
this.no_fight = true;
this.set_npc("npc/yuqing/lingwuya");
