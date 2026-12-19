this.inherits(ROOM);
this.set({
    name: "断简林",
    desc: "竹简堆成的一片林子：断的、散的、烧焦了半边的、泡得发胀的，一卷一卷斜插在地上，高的一张多、矮的只到脚踝，远远看去像一片长歪了的竹林。这里的简大多是「没写完」的——有的写到一半忽然断了笔，有的只写了开头便被人一把扯下，有的通篇只有删划的痕迹，看不见一个完整的字。风穿过这片残简，声音比简廊里杂乱得多，像无数人同时开了口又同时咽了回去。",
    exits: { north: "hanqing/hanqingxin", south: "hanqing/jianlang" }
});
this.set_npc("npc/hanqing/chaoshupo", "npc/hanqing/bianshenggui", "npc/hanqing/duanjianke");
