this.inherits(ROOM);
this.set({
    name: "问天崖",
    desc: "云是灰的，压得很低，低到伸手就能摸到。崖边那块刻着「问天处」的黑石还在，石面上凝着一层薄薄的霜。周围的云气缓缓地绕着崖转，越转越快，转到后来，你忽然发觉那转动是有声音的——像是千百个人同时在你耳边低声念着同一句话。念的是什么？你侧耳去听，听清了，那是你自己的名字。",
    exits: { north: "xinmo/xinjingtai" }
});
this.set_npc("npc/xinmo/xinmoying", "npc/xinmo/xinmoying", "npc/xinmo/zhinian");
