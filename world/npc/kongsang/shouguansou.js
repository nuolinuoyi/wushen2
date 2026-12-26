/* 守桑叟 —— 空桑林小怪：守了空桑林一辈子的老人，手里一根桑枝削的剑，连刃都没有。 */
this.inherits(MONSTER);
this.set({
    name: "守桑叟", gender: 1, score: 8,
    desc: "三宿坡的老桑底下坐着个老人，背靠着树洞，膝上横着一根削得极直的桑枝，枝头被削出三寸长的一段平刃，钝得很，连纸都割不破。他的手一直搭在枝条上，顺着木纹慢慢地摸，摸得很安详。老人说，他年轻时是来砍树的，砍了三天，树没倒，他先病倒了；树没赶他走，还让他在树洞里睡了三夜，醒来病就好了，从此便留下看树。他抬眼看你，眼里一点火气都没有：「这林里没有一棵是给人砍的。」他说着，桑枝已经平平递了过来，枝条上不见刃光，破空声却细得像抽丝。",
});
WORLD.XZ.monster(this, 6235, "normal");
this.skill_map(["force", 6235], ["sword", 6215], ["parry", 6210], ["kongsang_yinsi_jing", 6230, "force"], ["kongsang_jian", 6225, "sword"], ["tianxin_shoulu_jue", 6215, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0) {
        this.sou_n = (this.sou_n || 0) + 1;
        if (this.sou_n % 4 === 0) {
            target.send_room("<hir>守桑叟把桑枝往地上一插，方圆三丈的青丝应声而起，一圈圈顺着$N的小腿往上缠，缠到腰际又忽然一紧——「缠根」！</hir>", this);
            target.damage2(Math.round(this.gj * 1.25), this);
            WORLD.COMBAT.killCheck(this, target);
            if (target.hp > 0) target.add_status({ id: "xz_shousang_chan", name: "缠根", duration: 4500, downside: true, no_diff: true, override: 2, desc: "青丝缠到腰间，越收越紧：防御、闪避下降", prop: { fy_per: -12, ds_per: -12 } });
        }
    }
};
this.set_drop(
    { obj: "res/kongsang_si", min: 1, max: 2, odds: 2400 },
    { obj: "eq/kongsang/xue", min: 1, max: 1, odds: 140 },
    { obj: "book/book#kongsang_jian", min: 1, max: 1, odds: 70 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 300 }
);
