this.inherits(ROOM);
this.set({
    name: "外垣",
    desc: "紫微墟最外一圈的残垣，断断续续围出一个极大的圆。垣墙是以黑砖砌的，砖面上一个挨一个嵌着铜钉，钉头早已锈成了青绿，却仍按周天的方位排得分毫不差。城门早没了，只剩两根门柱孤零零立着，柱顶各蹲着一只缺了耳朵的石兽，望着一片空荡荡的长街。",
    exits: { north: "ziwei/xingshi" }
});
this.set_npc("npc/ziwei/xuwei", "npc/ziwei/xuwei", "npc/ziwei/xuwei");
