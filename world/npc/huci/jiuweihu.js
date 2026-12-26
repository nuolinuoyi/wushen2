/* 九尾幼狐 —— 荒祠狐火首领：幻惑削命中；狐火引爆（延时伤害）；气血半时九尾齐燃。 */
this.inherits(MONSTER);
this.set({
    name: "九尾幼狐", gender: 2, score: 54,
    desc: "它看起来只是一只幼狐，白得像是从雪里剜出来的一团。可它的身后铺着九条尾巴，每条尾巴尖上都燃着一簇绿火，九簇火一齐明灭，把整间阁楼映得忽青忽白。它抬起脸，一双眼睛弯成月牙，竟像是在笑。这笑不是对着你，是对着你身后某个你看不见的东西。"
});
WORLD.XZ.monster(this, 290, "boss");
this.skill_map(["bite", 290], ["dodge", 260], ["parry", 260], ["force", 250], ["sword", 290], ["qingming_jianlan", 290, "sword"], ["qingluan_chengfeng", 260, "dodge"], ["qingming_tuna", 250, "force"]);
this.tail_count = 0;
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    if (sh > 0 && Math.random() < 0.4) {
        WORLD.XZ.debuff(target, "huang_huo", "幻惑", 7000, { mz_per: -18 }, "被九尾幼狐的幻术所迷：命中下降 18%");
        target.send_room("<hiz>$N眼前一花，九条雪白的尾巴在视野里叠成了无数条。</hiz>", this);
    }
    if (sh > 0 && Math.random() < 0.3) {
        this.tail_count = (this.tail_count + 1) % 3;
        if (this.tail_count === 0) {
            let d = Math.round(this.gj * 2.0);
            target.send_room("<hir>九尾一尾接一尾地点燃，攒了三息的那簇狐火在$N脚边轰然炸开！</hir>", this);
            const boss = this; this.call_out(function () {
                if (!target.hp || target.environment !== this.environment) return;
                target.send_room("<hir>狐火引爆！</hir>");
                target.damage2(d, boss);
                WORLD.COMBAT.killCheck(boss, target);
            }, 3000);
        }
    }
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0) return;
    if (!this.half_done && this.hp <= this.max_hp * 0.5) {
        this.half_done = true;
        this.send_room("<hiz>九尾幼狐发出一声称不上凶狠的尖啸，九条尾巴一齐燃起熊熊绿焰，整间阁楼都亮如白昼！</hiz>");
        WORLD.XZ.buff(this, "jiuhuo", "九尾燃", 20000, { gj_per: 25, ds_per: 25 }, "九尾齐燃：攻击与躲闪提高 25%");
    }
};
this.set_drop(
    { obj: "res/huhuo_dengxin", min: 3, max: 4, odds: 10000 },
    { obj: "eq/huci/suo", min: 1, max: 1, odds: 1600 },
    { obj: "eq/huci/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/huci/huan", min: 1, max: 1, odds: 1300 },
    { obj: "book/book#qingming_jianlan", min: 1, max: 1, odds: 700 },
    { obj: "book/book#qingluan_chengfeng", min: 1, max: 1, odds: 700 },
    { obj: "st/wudaoshi", min: 1, max: 1, odds: 10000 },
    { obj: "wen/huixiang", min: 1, max: 1, odds: 1200 }
);
