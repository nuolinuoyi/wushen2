this.inherits(ROOM);
this.set({
    name: "长庚舟",
    desc: "一条寻常的乌篷渡船，船篷上补着七块颜色不一的旧布，每块布角都绣着一颗极小的星。走进船篷，才发现里头比外头大得多——舱壁一直往深处退，退到看不见的地方，篷顶也不存在了，只剩下一整片缓缓旋转的夜，星子从头顶一颗一颗落下来，落在船板上，滚两圈，又从船尾滑回水里。船不靠桨，靠的是船头那一点星纹：它亮一分，船便走一程。舱中有一张矮几，几上放着一只缺了口的粗瓷灯盏，灯芯早凉了，灯底却还存着一点没干透的灯油，被人小心地盖着一片枯叶。",
    exits: { north: "changgeng/changgengxin", south: "changgeng/chenxingtan" }
});
this.set_npc("npc/changgeng/daiduke", "npc/changgeng/chengzhouweng", "npc/changgeng/chenxingmei");