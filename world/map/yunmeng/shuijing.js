this.inherits(ROOM);
this.set({
    name: "水镜台",
    desc: "一片伸进泽里的浅滩，滩上是一面平得出奇的浅水，浅得刚没过脚背，却一眼望不到底。水面一动不动，映着灰白的天，也映着来人的影子；你低头看时，水里的那个人却比你慢了半拍才抬起头来。浅滩边立着几根挂满水草的旧木桩，桩上系着些锈了的铜铃，无风自响，声音闷闷的。",
    exits: { north: "yunmeng/zhelou", south: "yunmeng/wujin" }
});
this.set_npc("npc/yunmeng/wuying", "npc/yunmeng/wuying", "npc/yunmeng/shuijiao");
