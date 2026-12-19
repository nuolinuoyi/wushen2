this.inherits(ROOM);
this.set({
    name: "云开处",
    desc: "石阶走到这里便断了一截，再往上，脚下的青石被一层厚厚的白雾托着，踩上去软中带硬，像踩在结了薄冰的云上。雾在两侧缓缓分开，让出一条只容一人通过的路。路旁的山壁上嵌着一块巨大的青石，石面被无数人的手指摸得发光，上面刻着满满当当的字，从石顶一直刻到石脚。你伸手碰了碰石面，指尖传来一阵微凉，像是摸到了许多年前另一个人留下的体温。",
    exits: { north: "wentianlu/wentiangtai", south: "wentianlu/duanbei" }
});
this.set_npc("npc/wentianlu/nianshi", "npc/wentianlu/nianshi", "npc/wentianlu/qianying");
