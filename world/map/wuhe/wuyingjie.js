this.inherits(ROOM);
this.set({
    name: "无影街",
    desc: "一条街，街两边的铺面都能看明白：有门板，有檐角，有挑出去的布幌子，幌子上还写着字，可那些字看久了，就一个一个从记忆里滑走，怎么也念不出来。铺子里摆着货：碗、布、旧书、秤砣，摆得整整齐齐，可拿起来掂一掂，分量轻得像空纸扎的。街上没有影子。偶尔有人从街那头走过来，走到一半，人就淡了，淡成一道淡淡的轮廓，再淡，就只剩下脚还在走；你等一会儿，脚也不见了。脚下青石板是一整块一整块铺的，走起来「嗒、嗒」有回声，回声却是从前头传来的，像是你先走到了前面。",
    exits: { north: "wuhe/kongjingxiang", south: "wuhe/kongbaidi" }
});
this.set_npc("npc/wuhe/wangxiangke", "npc/wuhe/shiwusou", "npc/wuhe/tunshengtong");
