this.inherits(ROOM);
this.set({
    name: "拾烬台",
    desc: "灰原在这里忽然高了半步，是一口井塌下去之后留下的台地。台地正中凿着一只石槽，槽沿被磨得圆润，槽里盛着半槽细灰，灰上搁着一把铁镊子，镊尖磨得极薄极亮，亮得不像在灰里用过很久的样子。石槽四角各嵌着一块铜片，铜面上凿着一道道横痕，数不清有多少，有的深有的浅，像是每一次捡满一槽灰，就在上面刻一道。台地边沿围着一圈矮矮的石墩，墩上搁着破碗，碗里是余温未尽的水。风到这里会绕开，所以台上的灰总是浮在槽面不落，远看像一汪极浅的星色水面。",
    exits: { north: "xingjin/xingjinxin", south: "xingjin/lengxingyuan" }
});
this.set_npc("npc/xingjin/pengjiuren", "npc/xingjin/shoudenghuo", "npc/xingjin/chuihuike");
