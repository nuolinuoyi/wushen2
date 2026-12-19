this.inherits(ROOM);
this.set({
    name: "观云渡口",
    desc: "青石台阶一级级没入湫水，水面比青芜镇那边宽了许多，一眼望不到对岸。渡口的缆桩上缠满新旧船缆，岸边长着一棵歪脖子老柳。北去是观云长街，东边三碗亭的酒旗在风里猎猎作响，西边荒祠的飞檐从树影里露出来，南边一座青石牌坊，额上刻着「五方渡」三个朱字。",
    exits: { north: "guanyun/changjie", east: "guanyun/sanwanting", south: "guanyun/wufangdu", west: "guanyun/huangci" }
});
this.no_fight = true;
this.set_npc("npc/guanyun/aying");
