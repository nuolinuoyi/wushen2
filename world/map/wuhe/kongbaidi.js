this.inherits(ROOM);
this.set({
    name: "空白地",
    desc: "一块看不出材质的平地，踩上去是实的，分不出是石是泥。地上什么也没有，连影子都没有——抬头看，天上一片白，看不出日头在哪，低头看，脚下也没有自己的影子。地上偶尔落着些零碎的东西：一只没有底的瓦罐，一件拆了线的旧衣，一柄只有鞘没有身的刀。这些东西都干干净净，没有灰，也没有锈，像是被谁认认真真地忘了很久。再远一点，隐约立着几根柱子的影子，柱子颜色比四周的空白略深一点，走近去，柱子却在，伸手一摸，摸到的却是空的。",
    exits: { north: "wuhe/wuyingjie" }
});
this.set_npc("npc/wuhe/wuyingren", "npc/wuhe/wuyingren", "npc/wuhe/wuyingren");
