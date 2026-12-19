this.inherits(ROOM);
this.set({
    name: "日下滩",
    desc: "东海崖下一条狭长的黑沙滩，沙粒细得像碾碎的墨，踩上去却是温的。滩上铺着一层被日头晒干的海藻，海藻间散着许多亮晶晶的东西——凑近看，是些碎了的日光的壳，薄薄的、圆圆的，捏在手里一握便化成一缕暖烟。抬头望，那株扶桑的树冠遮住了半边天，火光从枝叶间漏下来，在地上撒成一片一片跳动的金斑；偶尔一只烧红的羽毛缓缓飘落，一触地便化作一小撮细灰。",
    exits: { north: "fusang/sangzhi", south: "fusang/donghai" }
});
this.set_npc("npc/fusang/rixiawu", "npc/fusang/rixiawu", "npc/fusang/zhuoguangque");
