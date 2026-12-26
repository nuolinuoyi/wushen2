/* 拾烬诀（蓝·气诀·拾烬）—— 星烬原上的火烧了几百年，火头早没了，灰底下还埋着一点没熄透的烬；拾起来，吹一吹，还能烫手。 */
this.inherits(SKILL);
this.id = "shijin_jue";
this.name = "拾烬诀";
this.grade = 2;
this.can_enables = ["throwing"];
this.lianxi_level = 1;
this.desc = "星烬原上寸草不生，地面是一层被天火反复舔过的黑灰，一脚踩下去，灰底下还透着温。原上有些拾荒的人，专在灰里翻捡那种没熄透的星烬，捡回来装在陶罐里，夜里用它引火、暖手，也能拿它防身。这路气诀便由拾烬人传下来：一把星烬扣在指间，先「拾烬」——低头从灰里捡起一撮余温，掌心里攒成一层「烬」；再「吹烬」——攒到三层，撮口一吹，那一撮烬便炸成一片亮得刺眼的火星子，朝人兜头罩去。拾烬人常说，火会灭，烬不会，只要还肯弯腰去捡。";
this.xuanzhu_desc = "来历：星烬原一处旧灰堆里埋着只豁口陶罐，罐底积着薄薄一层暗红星砂，伸手一探还是温的，罐壁上有指头划出的两个字：「别灭」。";
this.query_enable_prop = function (lv) {
    return { throwing: { gj: Math.round(lv * 4.3), mz: Math.round(lv * 2.0), bj_per: Math.floor(lv / 80), ds: Math.round(lv * 0.6) } };
};
const C = WORLD.COMBAT;
const JIN = "烬：指间攒着的一撮星烬余温，每层攻击+3%、命中+2%，上限3层；「吹烬」可将其尽数吹出";
function addJin(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "sj_jin", "烬", 3, { prop: { gj_per: 3, mz_per: 2 }, duration: 14000, desc: JIN });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && me.random(100) < 42) addJin(me, 1);
};
this.pfm = {
    shijin: {
        name: "拾烬",
        distime: 8000, mp: 65, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N两指在灰地里一拈，像从地上捡起一粒看不见的东西，屈指一弹，那粒星烬带着余温直取$n面门——「拾烬」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.08 + lv / 4600), attack_msg: "" });
            addJin(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "拈灰拾烬：造成约 108% 基础伤害并凝 1 层【烬】。"; }
    },
    chuijin: {
        name: "吹烬",
        distime: 15000, mp: 100, release_time: 380,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "sj_jin");
            if (n < 1) { me.notify("指间无烬可吹，这一口气吹不出火星。"); return false; }
            C.take(me, "sj_jin");
            me.send_room("<hic>$N把攒下的" + n + "层星烬拢在掌心，凑到口边轻轻一吹；那一口湿气过了灰面，灰底下忽然亮起一片刺眼的火星，朝$n兜头罩去——「吹烬」！</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.25 + n * 0.26 + lv / 4400), no_dodge: n >= 2, attack_msg: "" });
            if (target.hp > 0 && n >= 2) {
                WORLD.XZ.debuff(target, "xz_chuijin_debuff", "燎灰", 6000, { fy_per: -12, mz_per: -10 }, "燎灰：满天火星糊了满脸，防御-12%、命中-10%");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【烬】≥1层：耗尽烬，一口吹起漫天火星（约 125% + 每层 26%；≥2层无视闪避，并令目标 6 秒内防御-12%、命中-10%）。"; }
    }
};