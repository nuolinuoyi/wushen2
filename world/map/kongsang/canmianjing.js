this.inherits(ROOM);
this.set({
    name: "蚕眠径",
    desc: "一条很窄的小径，两边是低矮的桑丛，丛上挂满了一粒粒蚕茧，茧不是白的，是淡青的，薄得透光，里头蜷着的东西一动一动，像还没睡醒。小径中央有一道被踩得很实的浅沟，沟里落满了细碎的白丝，脚步轻的人走过去几乎不出声，脚步重的人一踩，白丝便贴着鞋底缠上一圈，走几步就得停下来扯。林子深处有人在低声哼着什么，哼得断断续续，听着像哄孩子睡觉的调子；每哼一声，两边的蚕茧便齐齐动一下，像听得懂。",
    exits: { north: "kongsang/sansupo", south: "kongsang/kongsangkou" }
});
this.set_npc("npc/kongsang/canniang", "npc/kongsang/shouguansou", "npc/kongsang/suzhike");
