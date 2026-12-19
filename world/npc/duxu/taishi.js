/* 渡虚者·太始 —— 渡虚台首领：坐在这方台中央，等一个能替他把台子接过去的人。一等，就等成了石壁上的最后一道掌印。 */
this.inherits(MONSTER);
this.set({
    name: "渡虚者·太始", gender: 1, score: 38,
    desc: "渡虚台中央盘膝坐着一个人，白衣胜雪，袍角平铺在墨玉台面上，纹丝不乱。他生得极寻常，眉眼之间看不出年岁，只是那双眼睛很静，静得像把这一路的风霜都看完之后，又倒空了。身后石壁上密密麻麻的浅坑，每一道都像是被他背对着按过。听见你的脚步，他没有回头，只淡淡开口：「走上来，坐我的位子。先让我看看——你接不接得住。」"
});
WORLD.XZ.monster(this, 2990, "boss");
this.skill_map(["force", 2990], ["sword", 2950], ["dodge", 2950], ["parry", 2950], ["jieyu_buzhou_jing", 2990, "force"], ["zhoutian_xingyun_jian", 2990, "sword"], ["lingxu_wuying_bu", 2950, "dodge"], ["buzhou_yutian_jue", 2990, "parry"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_taishi_st1", "太始", 999999, { diff_sh_per: 20, gj_per: 15 }, "太始：一气混元，减伤+20%、攻击+15%");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.xuhua && this.hp <= this.max_hp * 0.7) {
        this.xuhua = true;
        this.remove_status("xz_taishi_st1", true);
        this.send_room("<hio>渡虚者·太始身形忽然淡了一瞬，像一幅被水洇开的画，再看时又清清楚楚地坐在原处——「虚化」。</hio>");
        WORLD.XZ.buff(this, "xz_xuhua_st", "虚体", 999999, { ds_per: 25, mz_per: 20, gjsd_per: 15 }, "虚体：身在虚实之间，躲闪+25%、命中+20%、普攻速度+15%");
    }
    if (!this.guixu && this.hp <= this.max_hp * 0.35) {
        this.guixu = true;
        this.remove_status("xz_xuhua_st", true);
        this.send_room("<hio>太始抬手按在自己的心口，掌下像按开了一口极深的井，井中漆黑一片，吸得四周的云气都朝那边塌了下去——「归墟」！</hio>");
        WORLD.XZ.buff(this, "xz_guixu_st", "归墟·终", 999999, { gj_per: 35, bj_per: 25, add_bjsh_per: 20, gjsd_per: 20 }, "归墟·终：以身归墟，攻击+35%、暴击+25%、暴伤+20%、普攻速度+20%");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_zhuixu", name: "坠虚", duration: 6000, downside: true, no_diff: true, override: 2, desc: "腰间的气直往那口井里坠：防御、命中下降", prop: { fy_per: -15, mz_per: -15 }, start_msg: "$n只觉一股大力自头顶压落，周身的气不受控制地朝太始掌下那口井涌去，护体的气一下子薄了。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.yin_n = (this.yin_n || 0) + 1;
    if (this.yin_n % 3 === 0) {
        target.send_room("<hir>渡虚者·太始看也不看，随手朝$N一按，掌前的虚空塌了一小块，$N整个人被那一点空处拽得往前一栽——「引墟」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.4), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0 && Math.random() < 0.25) {
            target.add_status({ id: "xz_yinxu_dai", name: "踏空", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n脚下一空，整个人晃了两晃，半晌才站稳。" });
        }
    }
};
this.set_drop(
    { obj: "res/xukong_shi", min: 5, max: 7, odds: 10000 },
    { obj: "eq/duxu/jian", min: 1, max: 1, odds: 1600 },
    { obj: "eq/duxu/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/duxu/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/duxu/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#taichu_dingzhu_gun", min: 1, max: 1, odds: 180 },
    { obj: "book/book#lingxu_wuying_bu", min: 1, max: 1, odds: 180 },
    { obj: "book/book#jiejin_fentian_dao", min: 1, max: 1, odds: 100 },
    { obj: "book/book#taiyi_guixu_yin", min: 1, max: 1, odds: 100 },
    { obj: "st/wudaoshi", min: 5, max: 6, odds: 10000 },
    { obj: "st/xuanjing", min: 420, max: 540, odds: 4000 },
    { obj: "st/yuanjing", min: 2, max: 3, odds: 1000 }
);
