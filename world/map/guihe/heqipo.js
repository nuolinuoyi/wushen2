this.inherits(ROOM);
this.set({
    name: "鹤栖坡",
    desc: "山脊的起点是一道缓坡，坡上铺着一层厚厚的松针，踩上去软软的，没有一点声音。坡顶并排生着三株老松，松枝都往西边探，探得很低，低得像三只收翅的鹤并头立着。松下的石头被磨得溜光，石面上留着几道浅浅的爪痕，一道连着一道，绕着松根转了一圈。坡边立着一块半人高的界石，石上没刻字，只凿着两只交叠的鹤翼纹，纹路被风雨磨得圆钝，凑近看，翼纹里竟然还嵌着几根极细的白羽，羽梗已经泛黄。风从坡下卷上来，带着松脂味，吹得满坡松针一齐轻轻翻了个身。",
    exits: { north: "guihe/jiusongjing" }
});
this.set_npc("npc/guihe/shusongtong", "npc/guihe/shusongtong", "npc/guihe/shusongtong");
