this.inherits(ROOM);
this.set({
    name: "墨池",
    desc: "洞底一汪极黑的墨池，池面平得没有一丝波纹，四周的石岸被墨浸得发亮。池边立着一排大小不一的旧砚，有几方还剩着半池干硬的残墨，有几方早已裂成两半，像是被谁一怒之下摔过的。空气里那股墨香浓得化不开，吸一口，喉咙里都带着微苦；低头看池面，自己的影子沉在墨里，模模糊糊，像一个小时候被写坏了的字。",
    exits: { north: "hanqing/jianlang" }
});
this.set_npc("npc/hanqing/modu", "npc/hanqing/modu", "npc/hanqing/modu");
