this.inherits(SKILL);
this.id = "throwing";
this.name = "暗器枢";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.desc = "十一武枢之一。它不讲道理，只讲距离。";
this.attack_actions = [
    "$N手指一弹，一道细影射向$n的$l",
    "$N袖口翻了一下，$T已经到了$n面前",
    "$N侧手甩出，$T在墙上钉出一个小孔"
];
this.set_default(this.id);
this.query_prop = function (lv) { return { gj: parseInt(lv / 4), mz: lv }; }
