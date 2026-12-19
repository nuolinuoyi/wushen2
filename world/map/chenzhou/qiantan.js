this.inherits(ROOM);
this.set({
    name: "浅滩",
    desc: "河水在这里漫过一片低矮的沙洲，水深刚及膝盖。沙洲上搁着一大片黑黢黢的旧船板，板缝里缠着长长的水草。水面浮着一层油膜似的薄光，低头去看，水里映出的影子里似乎多了一个——披着破蓑衣，正低着头，从你脚边慢慢走过去。抬起头，沙滩上却什么也没有。",
    exits: { north: "chenzhou/jiaban" }
});
this.set_npc("npc/chenzhou/nimin", "npc/chenzhou/nimin", "npc/chenzhou/shuishe");
