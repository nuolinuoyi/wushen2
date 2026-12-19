this.inherits(ROOM);
this.set({
    name: "赤梧殿",
    desc: "大殿是照着一座倒扣下来的大熔炉造的，穹顶漆黑，四壁却被炉火映得通红。殿心一只丈高的巨鼎，鼎里无火，鼎沿却常年烧得赤亮。山主赫连烈平日里就坐在鼎前那张粗铁椅上，椅背搭着一张不知是什么兽的厚皮。",
    exits: { south: "chiwu/yanwuping" }
});
this.no_fight = true;
this.set_npc("npc/chiwu/helianlie");
