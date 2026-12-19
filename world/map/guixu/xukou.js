this.inherits(ROOM);
this.set({
    name: "墟口",
    desc: "弱水水心镜的边缘有一道裂口，黑水到了这里便不往前走了，只在裂口处打着旋，一点一点漏下去。站在裂口边上往下望，看不见底，只看见很深很深的地方浮着一层极淡的光，像远处有一整座城在夜里点着灯。风是从下往上吹的，带着一种极细的、很像人声的呜咽；仔细听，又什么都没有。裂口边缘的石头上，有人用刀刻了一个很旧的「归」字，笔画的凹槽早被风吹得发亮。",
    exits: { north: "guixu/daoxuanchuan" }
});
this.set_npc("npc/guixu/yindengren", "npc/guixu/yindengren", "npc/guixu/yindengren");
