this.inherits(ROOM);
this.set({
    name: "残星图",
    desc: "半壁石台斜斜嵌在地里，台面上是一整幅青铜铸的星图，方圆数丈，铸满密密麻麻的星点与连线的刻痕。图上原本该有三百六十五颗星，如今只剩三百来颗，空出来的位置一个个都是光滑的小坑，坑沿被磨得极亮——像是有人日复一日拿指尖在那里抠。星图正中的紫微垣缺了一颗，小坑里积着薄薄一层灰白的夜露。",
    exits: { north: "guanxing/ding", south: "guanxing/xuanjitai" }
});
this.set_npc("npc/guanxing/yunhe", "npc/guanxing/yunhe", "npc/guanxing/xingtong");
