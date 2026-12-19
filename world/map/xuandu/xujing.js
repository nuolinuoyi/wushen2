this.inherits(ROOM);
this.set({
    name: "墟井",
    desc: "街尽头是一口白玉砌的井，井沿雕着九九八十一道镇纹，如今裂了大半，裂纹里渗出蓝得发黑的光。探头往下看，井底没有水，只有一团缓缓旋转的光雾——光雾深处隐约锁着一条粗大的黑影，随着光雾的明灭一缩一胀，像一颗还在跳的心脏。井台四周跪着几尊石像，原本该是守井的卫兵，此刻面孔都朝着井底，脊背上爬满了新的裂缝。井底的光每亮一次，那些裂缝就跟着张开一分。",
    exits: { north: "xuandu/nantai", south: "xuandu/changjie" }
});
this.set_npc("npc/xuandu/shixiang", "npc/xuandu/shixiang", "npc/xuandu/shixiang");
