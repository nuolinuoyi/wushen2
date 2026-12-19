this.inherits(ROOM);
this.set({
    name: "不化宫门",
    desc: "宫城正门只剩一根烧不化的门轴，歪斜地钉在两尺高的石墩里，轴身被火燎成了暗金色，伸手一握，掌心先是一凉，随后便是一阵透骨的温热。门轴后面的宫城早已烧成了空地，唯独这块门前的青石板上干干净净，没有灰，也没有屑，像有人日复一日地守在这里，把每一粒落下来的灰都擦去了。门轴前的空地上，一团人形的余烬正安静地亮着。",
    exits: { south: "huozhong/shiqiao" }
});
this.set_npc("npc/huozhong/fenzhu");
