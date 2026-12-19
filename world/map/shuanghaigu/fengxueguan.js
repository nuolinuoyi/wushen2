this.inherits(ROOM);
this.set({
    name: "风雪关",
    desc: "关墙只剩两截断壁，壁上的垛口被积雪压成圆弧。过了这关，风雪骤然大了，雪片像刀子一样横着刮过脸颊。关墙外的雪原上隆起一座巨大的坟冢，冢前立着一块半人高的石碑，碑上的字被冰覆盖，只隐约透出「镇北」二字。坟冢的封土早已冻裂，裂口里透出一缝暗蓝的光，一明一灭，像是在呼吸。",
    exits: { north: "shuanghaigu/jiangjunzhong", south: "shuanghaigu/dongguyi" }
});
this.set_npc("npc/shuanghaigu/shuanghaibing", "npc/shuanghaigu/xuexiao", "npc/shuanghaigu/xuexiao");
