this.inherits(ROOM);
this.set({
    name: "三碗亭",
    desc: "一座六角木亭，亭柱上的红漆几乎剥落干净。亭里摆着一条粗木长桌，桌上三只豁了口的大碗，碗里常年盛着温着的酒。无根客们说，天涯过客，三碗足矣。亭后立着一块碑——「不拜山门者，皆可在此歇脚」。老周常坐在这亭里，与叩玄台上那个扫地的老周长得一模一样。",
    exits: { west: "guanyun/dukou" }
});
this.no_fight = true;
this.set_npc("npc/guanyun/laozhou");
