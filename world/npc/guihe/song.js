/* 归鹤主·松 —— 归鹤岭首领：归鹤心老松顶上坐着的那个人，年年等鹤归来，等得自己也生了根。 */
this.inherits(MONSTER);
this.set({
    name: "归鹤主·松", gender: 1, score: 38,
    desc: "归鹤心那棵老松的树根底下，盘腿坐着一个人。他的头发是灰的，衣裳是松皮色的，肩头和膝盖上落了一层松针，落得久了，和衣裳长在了一处。他闭着眼，呼吸极慢，慢到一口气要隔很久才续上；你走到跟前，他也不睁眼，只抬起一只手，掌心朝上，任一片松针缓缓落进来。「我在这儿等了很多个秋天。」他终于开口，声音沙哑，像风穿过松林，「鹤来了，落一落，歇一歇，又飞走；我不走，我在这儿等它们回来。」掌心那片松针忽然竖起，竖得笔直，像一根针。他缓缓睁眼：「你也飞了不少路了。既然来了，就陪我坐完这一个秋天。」双臂一振，满树松针齐齐竖起，像一只大鸟抖开了翅膀。",
});
WORLD.XZ.monster(this, 6590, "boss");
this.skill_map(["force", 6590], ["unarmed", 6565], ["parry", 6560], ["dodge", 6560], ["chenglu_jianxin_jing", 6585, "parry"], ["kongsang_yinsi_jing", 6580, "force"], ["guihe_zhang", 6575, "unarmed"], ["huijin_bu", 6570, "dodge"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_guihe_lingsong", "岭松", 999999, { gj_per: 20, fy_per: 24 }, "岭松：松根扎岭，攻击与防御提升");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.zhenyup && this.hp <= this.max_hp * 0.65) {
        this.zhenyup = true;
        this.remove_status("xz_guihe_lingsong", true);
        this.send_room("<hio>归鹤主·松双臂一振，满树松针齐齐离枝，绕着他旋成两道翅形，越转越快，转眼化作两只青绿大翼——他一掌拍出，掌风横扫过整片松坪——「振羽」！</hio>");
        WORLD.XZ.buff(this, "xz_guihe_zhenyu", "振羽", 999999, { gj_per: 26, bj_per: 22, gjsd_per: 18 }, "振羽：松翼展开，攻击、暴击、速度提升");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_guihe_zhua", name: "鹤爪", duration: 6000, downside: true, no_diff: true, override: 2, desc: "被松翼扫得站立不稳：防御、闪避下降", prop: { fy_per: -16, ds_per: -12 }, start_msg: "$n被那一阵掌风扫得向后连退三步，脚下松针乱飞，护身劲气被扫散了一层。" });
            }
        }
    }
    if (!this.guip && this.hp <= this.max_hp * 0.35) {
        this.guip = true;
        this.remove_status("xz_guihe_zhenyu", true);
        this.clear_downside(true);
        this.send_room("<hio>归鹤主·松双掌一收，满坪松针忽然静了，静得连风也停了；两只青绿大翼缓缓合向身形，收得极紧，紧得没有一丝缝——「归岭」！</hio>");
        WORLD.XZ.buff(this, "xz_guihe_guiling", "归岭", 999999, { gj_per: 30, bj_per: 26, diff_sh_per: 18 }, "归岭：鹤归旧巢，攻击、暴击、减伤提升");
        this.set_temp("reflect", { pct: 18 }, 15000);
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_guihe_shouchi", name: "收翅", duration: 6000, downside: true, no_diff: true, override: 2, desc: "被那股收势压着，出手迟滞：命中、普攻速度下降", prop: { mz_per: -16, gjsd_per: -13 }, start_msg: "$n只觉山风也停了一瞬，周身像被一对合拢的翅膀罩住，招式使到一半便滞了。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.song_n = (this.song_n || 0) + 1;
    if (this.song_n % 4 === 0) {
        target.send_room("<hir>归鹤主·松双掌并拢成喙，一啄而下，指尖带着松脂的冷香，正啄在$N胸口最紧要的那一点上——「鹤啄」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.45), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) {
            target.add_status({ id: "xz_hezhuo_debuff", name: "啄伤", duration: 5000, downside: true, no_diff: true, override: 2, desc: "胸口被啄得一闷：防御、闪避下降", prop: { fy_per: -14, ds_per: -12 } });
            target.add_status({ id: "xz_hezhuo_busy", name: "气闷", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n胸口一闷，一口气堵在那儿，上不来也下不去。" });
        }
    }
};
this.set_drop(
    { obj: "res/guihe_ling", min: 4, max: 7, odds: 10000 },
    { obj: "eq/guihe/zhang", min: 1, max: 1, odds: 1600 },
    { obj: "eq/guihe/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/guihe/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/guihe/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#guihe_zhang", min: 1, max: 1, odds: 900 },
    { obj: "book/book#chenglu_jianxin_jing", min: 1, max: 1, odds: 350 },
    { obj: "book/book#bailu_zhandao", min: 1, max: 1, odds: 180 },
    { obj: "st/wudaoshi", min: 4, max: 7, odds: 10000 },
    { obj: "st/xuanjing", min: 380, max: 1040, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 }
);
