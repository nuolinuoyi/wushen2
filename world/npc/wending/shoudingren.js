/* 守鼎人 —— 问鼎台小怪：九鼎阶上提着铁索巡阶的守鼎人；铁索一收，九鼎自正，他说谁歪了都不行。 */
this.inherits(MONSTER);
this.set({
    name: "守鼎人", gender: 1, score: 7,
    desc: "九鼎阶上，一个披着青铜色短甲的人正一步一步往阶上走，手里拖着一条极长的铁索，索上隔一段便挂着一枚铜环，铜环磕在石阶上，「当、当」地响，不急不缓。他走得不快，每上一级，就把铁索往上一提，像在量台阶的高度。听见身后有人，他也不回头，只把铁索在臂上绕了两圈：「这索子，九座鼎各拴一根，最后收在守鼎的人手里。走这阶的人，心里哪一根索松了，我这一提，听得出响。」说着他把铁索往你脚下一扫，铜环翻起，带起一片碎响。",
});
WORLD.XZ.monster(this, 5940, "normal");
this.skill_map(["force", 5940], ["whip", 5905], ["parry", 5905], ["baoyi_wending_jing", 5935, "force"], ["jiuding_xuangang_suo", 5935, "whip"], ["tianxin_shoulu_jue", 5930, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_shouding_chan", name: "缠索", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被铁索在腿上缠了一道，步履一沉：普攻速度下降", prop: { gjsd_per: -12 } });
        target.send_room("<hiy>守鼎人铁索一抖，索上铜环贴着石阶打了个旋，正绕在$N踝上：「索松了，就该收一收。」$N脚下顿时一沉，步子跟着慢了下来。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wending_tong", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wending/huan", min: 1, max: 1, odds: 120 },
    { obj: "book/book#jiuding_xuangang_suo", min: 1, max: 1, odds: 20 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);