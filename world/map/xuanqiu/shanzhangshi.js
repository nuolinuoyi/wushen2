this.inherits(ROOM);
this.set({
    name: "山长室",
    desc: "山长室布置得极简，一张榆木长案，案上一方旧砚、一支秃笔，砚池里的墨早已干成了薄壳。壁上挂着一幅玄都旧城的残图，图角被人反复摩挲得起了毛边。陆知白平日里就坐在案后，手里总捏着一枚被盘得温润的铜尺。",
    exits: { south: "xuanqiu/zhongting" }
});
this.no_fight = true;
this.set_npc("npc/xuanqiu/luzhibai");
