this.inherits(ROOM);
this.set({
    name: "河心渡",
    desc: "栈桥到这里断了，眼前却是一块实实在在的平地——一圈暗青色的水面稳稳地托着一方浮雪似的白地，踩上去不沉不晃，像踩在一块冻了千年的冰上。四面苍茫一片，看不出对岸在哪头，只有脚下这一方地上落着几行湿脚印，来来回回走了不知多少趟，最后都朝着深处那一处白影去了。",
    exits: { north: "tianmen/biuan", south: "tianmen/zhanqiao" }
});
this.set_npc("npc/tianmen/chenshi", "npc/tianmen/shuilang", "npc/tianmen/muzhuang");
