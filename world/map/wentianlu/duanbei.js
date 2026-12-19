this.inherits(ROOM);
this.set({
    name: "断碑坡",
    desc: "山道在这里折了一个弯，坡面上散着几十块半截石碑，高的齐腰，矮的只露个碑头。碑上刻的全是名字，有的刀工粗陋，像是赶路人自己拿石头凿的；有的工整端方，像是请人代刻的。碑前偶尔能看见一小撮干了的野花，或是半碗早就风干的浊酒。风穿过这些断碑时呜呜地响，像有许多人在低声念着什么。",
    exits: { north: "wentianlu/yunkai", south: "wentianlu/shanmen" }
});
this.set_npc("npc/wentianlu/qianying", "npc/wentianlu/nianshi", "npc/wentianlu/shiyong");
