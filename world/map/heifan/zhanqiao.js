this.inherits(ROOM);
this.set({
    name: "栈桥",
    desc: "栈桥沿着礁岛的边缘回旋而过，桥下是翻涌的暗礁和白色的泡沫。桥板底下吊着几只生锈的铁笼，笼门敞着，笼底积着厚厚的海盐。桥侧拴着几条小舢板，舢板上堆着来历不明的货箱，箱角还粘着干的珊瑚渣。海风很大，吹得桥上的铁链哗哗地抽打着木桩。",
    exits: { north: "heifan/juyiting", south: "heifan/zhaimen" }
});
this.set_npc("npc/heifan/nushou", "npc/heifan/dushi", "npc/heifan/shuifei");
