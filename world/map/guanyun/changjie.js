this.inherits(ROOM);
this.set({
    name: "观云长街",
    desc: "长街比青芜镇的老街阔出两倍，沿街酒肆茶馆一家挨着一家，南来北往的江湖客把门槛踩得发亮。街心那间百宝阁朱漆门面，檐下挂着一只金算盘形状的木幌子，风一吹就哗啦啦地响。街西头通往玄丘书院的白墙，街东头是赤梧山的山门方向。",
    exits: { north: "guanyun/suoyaotaqian", south: "guanyun/dukou", west: "xuanqiu/shuyuanmen", east: "chiwu/shanmen" }
});
this.no_fight = true;
this.set_npc("npc/guanyun/jinsuanpan");
