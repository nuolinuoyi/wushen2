this.inherits(ROOM);
this.set({
    name: "空桑口",
    desc: "林子入口立着两棵合抱粗的老桑，树干光溜溜地没有树皮，木质却泛着青，敲上去「笃笃」发脆，像敲在一截空心的好木上。两树之间的路不是泥的，是青绿色的，踩上去略有弹性，抬脚时能听见极轻的「嘶」一声——不是草折断，是踩断了些看不见的东西。树干上缠着许多白丝，丝头垂下来，风一吹便轻轻荡，荡过脸侧时有股凉意，像谁用一根细线碰了碰你。路口搁着一只编到一半的竹筐，筐里垫着几片宽大的叶子，叶脉里透着淡淡的青气。",
    exits: { north: "kongsang/canmianjing" }
});
this.set_npc("npc/kongsang/caisangren", "npc/kongsang/caisangren", "npc/kongsang/caisangren");
