/* 拾烬主·燧 —— 星烬原首领：半颗星坑底的那个人，捡了一辈子没烧完的火，也替这原上守着最后一点光。 */
this.inherits(MONSTER);
this.set({
    name: "拾烬主·燧", gender: 1, score: 38,
    desc: "坑底那半颗星旁边，坐着一个人。他背对着你，膝上摊着一块旧布，布上摆着几十粒星烬，正用一根细铜签一粒一粒地拨着，拨一下，便凑到眼前看一看，看完再放回去。他穿得极其单薄，衣服是灰的，头发也是灰的，连睫毛上都挂着灰，整个人像是从这原上的灰里长出来的。听见脚步，他头也不抬：「这原上的火，都是我看着熄的。每一粒灭下去，我都在场；每一粒还亮着的，我都没让风吹灭过。」他把铜签一搁，慢慢起身，掌心摊开，里面是一粒比别处都亮的星烬：「你来得正好。这半颗星缺了个引子——你把它点着，它能亮到天明；点不着，它陪我再烧一夜。」话说完，把那一粒星烬往你这边一弹，弹出去的时候，整座坑底的灰都跟着亮了一圈。",
});
WORLD.XZ.monster(this, 6140, "boss");
this.skill_map(["force", 6140], ["throwing", 6120], ["parry", 6110], ["dodge", 6110], ["sword", 6110], ["taixu_baoyi_jing", 6135, "force"], ["huijin_bu", 6125, "dodge"], ["tianxin_shoulu_jue", 6120, "parry"], ["shijin_jue", 6135, "throwing"], ["zhending_jian_jing", 6125, "sword"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_xingjin_shou", "守火", 999999, { gj_per: 20, fy_per: 22 }, "守火：一原之火在身，攻击与防御提升");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.yinp && this.hp <= this.max_hp * 0.65) {
        this.yinp = true;
        this.remove_status("xz_xingjin_shou", true);
        this.send_room("<hio>拾烬主·燧把手往坑底一按，厚厚一层星烬无风自起，绕着他缓缓旋成一道灰白的火柱；他立在柱中，掌心的星烬一粒粒亮起来，亮得整座坑底如同白昼——「引火」！</hio>");
        WORLD.XZ.buff(this, "xz_xingjin_yinhuo", "引火", 999999, { gj_per: 26, bj_per: 22, gjsd_per: 18 }, "引火：满原星烬皆为火引，攻击、暴击、速度提升");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_yinhui", name: "引灰", duration: 6000, downside: true, no_diff: true, override: 2, desc: "灰雾沾身，热气被一点点抽走：防御、闪避下降", prop: { fy_per: -16, ds_per: -12 }, start_msg: "$n护身的热气被那一圈灰雾一点点抽走，露在外头的手脚凉得像浸了冷水。" });
            }
        }
    }
    if (!this.ranp && this.hp <= this.max_hp * 0.35) {
        this.ranp = true;
        this.remove_status("xz_xingjin_yinhuo", true);
        this.clear_downside(true);
        this.send_room("<hio>拾烬主·燧弯下腰，把掌心那一粒星烬按进了半颗星的断口里；断口里的一线亮光陡然涨满，整块坑底都烧了起来，火不烫人，却烧得人心里发空——「星燃」！</hio>");
        WORLD.XZ.buff(this, "xz_xingjin_xingran", "星燃", 999999, { gj_per: 30, bj_per: 26, diff_sh_per: 18 }, "星燃：星芯燃尽，攻击、暴击、减伤提升");
        this.set_temp("reflect", { pct: 16 }, 15000);
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_xingran_jin", name: "炽", duration: 6000, downside: true, no_diff: true, override: 2, desc: "被星火一燎，气机紊乱：命中、普攻速度下降", prop: { mz_per: -15, gjsd_per: -12 }, start_msg: "$n衣角无火自燃，烧出一圈细细的灰边，$n手忙脚乱地拍了两下，越拍越乱。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.sui_n = (this.sui_n || 0) + 1;
    if (this.sui_n % 4 === 0) {
        target.send_room("<hir>拾烬主·燧两指一弹，一粒星烬穿过灰雾直取$N眉心；星烬在中途炸开，化作漫天火星兜头洒落——「弹烬」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.45), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) {
            target.add_status({ id: "xz_sui_tang", name: "烫", duration: 5000, downside: true, no_diff: true, override: 2, desc: "一身都是火星烫出来的小坑：防御、闪避下降", prop: { fy_per: -14, ds_per: -12 } });
            target.add_status({ id: "xz_sui_busy", name: "灼", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n被那一蓬火星燎得眼前一白，只顾着拍打，竟忘了还手。" });
        }
    }
};
this.set_drop(
    { obj: "res/xingjin_sha", min: 4, max: 7, odds: 10000 },
    { obj: "eq/xingjin/zhen", min: 1, max: 1, odds: 1600 },
    { obj: "eq/xingjin/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/xingjin/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/xingjin/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#shijin_jue", min: 1, max: 1, odds: 900 },
    { obj: "book/book#huijin_bu", min: 1, max: 1, odds: 350 },
    { obj: "st/wudaoshi", min: 4, max: 7, odds: 10000 },
    { obj: "st/xuanjing", min: 320, max: 860, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 }
);
