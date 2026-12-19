this.inherits(ROOM);
this.set({
    name: "天垣",
    desc: "内城的尽头是一座不设屋顶的高台，台面铺着整块的墨玉，光洁得能映出天。台心刻着一张极大的星图，图的中心，正是你脚下站着的这一点。抬头看天，天上那片星的正中，恰有一粒星悬在这高台的正上方，不偏不倚，像是从铺台那天起就一直在等着谁。台边摆着一张石案，案上摊着一卷没写完的旧图。",
    exits: { south: "ziwei/neiyuan" }
});
this.set_npc("npc/ziwei/tianshu");
