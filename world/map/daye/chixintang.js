this.inherits(ROOM);
this.set({
    name: "赤心膛",
    desc: "炉膛的最深处，四壁都是烧得发白的赤红，连空气都像在微微发颤。这里静得出奇，只有一种极沉极匀的「咚、咚」声，一下一下从石壁深处传出来——是炉火在跳。膛中悬着几排铁钩，钩上挂着各色的旧兵器，有剑、有刀、有枪，每一件都只剩个形，刃口被火舔得圆钝，像是被人拿来这里试过又忘在这里的。热浪从脚底一直涌到胸口，呼吸间都是铁腥。",
    exits: { north: "daye/dayexin", south: "daye/luzha" }
});
this.set_npc("npc/daye/jiantiepo", "npc/daye/cuihuogui", "npc/daye/luzhajiao");
