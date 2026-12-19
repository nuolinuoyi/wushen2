this.inherits(ROOM);
this.set({
    name: "剑冢入口",
    desc: "雾是灰白色的，像一层蒙在眼上的薄纱。脚下是青石铺成的旧道，道旁每隔数步便立着一块无字石碑，碑前插着一柄断剑，剑柄上缠的布早已腐朽，风一吹就化作粉末。越往里走，空气越凉，凉意里带着一种极细的金属气息，吸进肺里，连心跳都跟着慢了下来。",
    exits: { north: "jianzhong/duanjianlin" }
});
this.set_npc("npc/jianzhong/canjianling", "npc/jianzhong/canjianling", "npc/jianzhong/jiankui");
