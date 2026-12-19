this.inherits(ROOM);
this.set({
    name: "落槎滩",
    desc: "一片被虚潮磨得发圆的碎石滩，滩上横七竖八搁着十几条旧星槎的残骸。船板朽成了灰白色，手一碰就簌簌落粉，唯有龙骨还硬，一根根翘向天空，像一群不肯合眼的骨头。滩边立着一块半埋在碎石里的木牌，牌上的字被潮气蚀得只剩半边，隐约看得出「槎」和「归」两个字。抬头望去，没有天，只有更高处翻涌不息的灰白。",
    exits: { north: "xuhai/suicha" }
});
this.set_npc("npc/xuhai/chagu", "npc/xuhai/chagu", "npc/xuhai/chagu");
