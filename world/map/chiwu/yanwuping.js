this.inherits(ROOM);
this.set({
    name: "演武坪",
    desc: "一座磨得干干净净的赤石坪台，台面上尽是兵器磕出的白痕。坪中央立着一根合抱粗的试力木桩，桩身被拳掌打得坑坑洼洼，底座却是铁铸的，纹丝不动。每天天不亮，燕七就会在坪上领着一众弟子打拳练枪，呼喝声能传到山门外。",
    exits: { south: "chiwu/shanmen", north: "chiwu/chiwudian", east: "chiwu/ronglu", west: "chiwu/shiliandongkou" }
});
this.no_fight = true;
this.set_npc("npc/chiwu/yanqi");
