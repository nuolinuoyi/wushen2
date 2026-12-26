this.inherits(ROOM);
this.set({
    name: "同袍营",
    desc: "一圈半塌的土墙围出个营盘，墙内搭着七八顶旧帐，帐布东一块西一块地补着，补丁用的都是同一种灰黄色的粗布——像是从同一件大袍子上裁下来的。营盘正中烧着一堆火，火不旺，却一直不灭，火边架着一根横木，横木上搭着几件湿透的旧甲，甲缝里的沙被火一烘，簌簌地往下落。火堆旁立着一只半人高的陶瓮，瓮口盖着木板，木板上压着一块石头，石头上不知被谁用刀尖刻了一行歪歪扭扭的字：「夜里冷，粥在里头，自己舀。」",
    exits: { north: "wuyiguan/wuyixin", south: "wuyiguan/gulei" }
});
this.set_npc("npc/wuyiguan/liejiaqi", "npc/wuyiguan/fengjiafu", "npc/wuyiguan/fengshakui");