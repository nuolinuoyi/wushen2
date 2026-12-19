this.inherits(ROOM);
this.set({
    name: "观星云台",
    desc: "台基还在，九丈九的台身塌了半边，碎石堆成一面斜坡，坡面上铺着一层细碎的灰蓝星砂，踩上去沙沙作响。台脚的汉白玉栏杆断断续续，栏板上刻的云纹还清晰可辨；风从高处灌下来，卷起星砂打在脸上，竟带着一点针尖似的凉意。抬头望，台顶的残檐斜斜挑在半空，檐角悬着一盏早已褪色的铜铃，无风自响。",
    exits: { north: "guanxing/xuanjitai" }
});
this.set_npc("npc/guanxing/xingtong", "npc/guanxing/xingtong", "npc/guanxing/xingtong");
