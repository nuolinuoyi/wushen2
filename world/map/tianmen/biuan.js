this.inherits(ROOM);
this.set({
    name: "彼岸台",
    desc: "河心白地的尽头是一方石台，石台三面临水，临水的那一面石壁上密密麻麻刻着数不清的名字，有新有旧，刻工潦草，像是过河的人临走前随手添上去的。台心摆着一条翻过来晾着的旧船，船底朝天，船身早已被水泡得发白；船旁站着一个披蓑衣的人，背对着来路，望着水面上一片渺茫的雾气。",
    exits: { south: "tianmen/hexi" }
});
this.set_npc("npc/tianmen/wuzhou");
