this.inherits(ROOM);
this.set({
    name: "外城废墟",
    desc: "玄都外城的城门只剩半座拱券，门额上“玄都”二字被什么东西啃去了半边，剩下的一横一竖像两道未干的血痕。城内没有一星灯火，却在每一块断砖的缝里渗出幽蓝的微光，顺着街道一路铺向城心。风从长街那头吹过来，带着铁锈与旧纸灰的味道；风里还夹着极轻的咀嚼声，像有什么东西蹲在暗处，正把一段骨头慢慢磨成粉。",
    exits: { north: "xuandu/changjie" }
});
this.set_npc("npc/xuandu/xushou", "npc/xuandu/xushou", "npc/xuandu/xushou");
