this.inherits(ROOM);
this.set({
    name: "扶桑枝",
    desc: "人是从树根旁一处裂口走进扶桑的。树身里面比想象中宽阔得多，焦黑的木质被火烤成了暗金色，年轮一圈一圈嵌在里头，宽得能并排走过三个人。最粗的一根侧枝横斜向上，枝面上并不烫脚，只暖得刚好；每走一步，脚下的木纹便透出一层薄薄的橘光。枝桠间栖着成群的赤鸟，被脚步惊起时，满枝的羽毛一齐飞散，像一把火被风掀开了。尽头处，那根托着日头的最高枝桠就在头顶。",
    exits: { north: "fusang/xifading", south: "fusang/rixia" }
});
this.set_npc("npc/fusang/shouzhiweng", "npc/fusang/zhuoguangque", "npc/fusang/rixiawu");
