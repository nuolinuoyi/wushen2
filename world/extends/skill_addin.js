// 注疏槽位表：原版 query_slot(index) 会读 SKILL.PROPERTIES[index]，但这张表从未定义，
// 导致「注疏」整条线是死的。这里补上 8 个通用注疏槽。
// item.value(lv, grd) —— lv 为该武学当前等级，grd 为 录阶 + 已注疏数。

// 原来按 lv^1.1 走，1000 级就能加 1500 点攻击，比人物本身还高一截，高阶更离谱。
// 改成和十二阶同底：每 500 录阶 ×1.75，一槽大约给人物当前档位的 3-8%，与设计 4.4 对得上。
const addin_pow = function (lv) {
    if (!lv || lv < 1) lv = 1;
    return Math.pow(1.75, lv / 500);
};

SKILL.PROPERTIES = [
    {
        name: "淬锋", prop: "gj",
        desc: "前人把出刀的落点、手腕的转角写在眉批里。照着练，手上的劲会自己找地方去。",
        value: function (lv, grd) { return Math.round(addin_pow(lv) * 1.5 * (1 + grd * 0.06)); }
    },
    {
        name: "沉肩", prop: "fy",
        desc: "肩一沉，力就落进脚下。挨打时身子不飘，才谈得上不倒。",
        value: function (lv, grd) { return Math.round(addin_pow(lv) * 1.2 * (1 + grd * 0.06)); }
    },
    {
        name: "取准", prop: "mz",
        desc: "批注只标了一个字：慢。慢一点，先看清，再出手。",
        value: function (lv, grd) { return Math.round(addin_pow(lv) * 0.8 * (1 + grd * 0.06)); }
    },
    {
        name: "让位", prop: "ds",
        desc: "让开半步，比硬接一招省力。批注写得很细，连落脚的位置都标了。",
        value: function (lv, grd) { return Math.round(addin_pow(lv) * 0.8 * (1 + grd * 0.06)); }
    },
    {
        name: "引手", prop: "zj",
        desc: "把对方的力引偏，自己的架子就不散。批注里画了三条线，标着「引」。",
        value: function (lv, grd) { return Math.round(addin_pow(lv) * 0.7 * (1 + grd * 0.06)); }
    },
    {
        name: "蓄息", prop: "max_mp",
        desc: "气不必吐尽。留一口在丹田，下一式才有得用。",
        value: function (lv, grd) { return Math.round(addin_pow(lv) * 2 * (1 + grd * 0.06)); }
    },
    {
        name: "养元", prop: "max_hp",
        desc: "伤要养，不要硬扛。这一页讲的全是怎么活得久一点。",
        value: function (lv, grd) { return Math.round(addin_pow(lv) * 4 * (1 + grd * 0.06)); }
    },
    {
        name: "破绽", prop: "bj_per",
        desc: "每个人出手前都有一瞬的空。批注说：只打那一瞬。",
        value: function () { return 3; }
    }
];

// 每本武录最多注三处
SKILL.ADDIN_MAX = 3;

SKILL.prototype.addin_of = function (me) {
    var sk = me.skills[this.id];
    if (!sk) return [];
    if (!sk.addin) sk.addin = [];
    return sk.addin;
};

SKILL.prototype.query_addin_name = function (index) {
    var item = this.query_slot(index);
    return item ? item.name : null;
};
