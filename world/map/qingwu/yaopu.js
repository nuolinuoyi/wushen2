this.inherits(ROOM);
this.set({
    name: "青芜药铺",
    desc: "药铺不大，四面墙的药柜一直码到房梁，每个小抽屉上都贴着褪色的药名。炉上煎着一罐黑黢黢的药汁，咕嘟咕嘟冒着泡。柜台后站着的柳三娘总是一手拿戥子，一手扇着蒲扇。",
    exits: { south: "qingwu/laojie" }
});
this.no_fight = true;
this.set_npc("npc/qingwu/liusan");
