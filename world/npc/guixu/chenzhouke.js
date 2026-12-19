/* 沉舟客 —— 归墟小怪：在倒悬川上撑一条倒扣的旧船走了几百年的人，船底朝天，他走得稳稳当当。 */
this.inherits(MONSTER);
this.set({
    name: "沉舟客", gender: 1, score: 8,
    desc: "一个皮肤被水汽泡得发白的中年人，肩上扛着一条倒扣过来的旧船，船底朝天，船帮上长满了银白的荧草。他走得很慢，每一步都稳稳地踏在半空，仿佛脚下有一条看不见的河道。他的眼睛一直看着头顶——那里是倒悬川真正的河床。有人挡在前面，他也不绕，只把肩上的小船卸下来，横过来往人前一递：「让一让，我赶着顺流。」"
});
WORLD.XZ.monster(this, 3930, "normal");
this.skill_map(["force", 3930], ["staff", 3890], ["dodge", 3890], ["doubing_huitian_qiang", 3920, "staff"], ["zoubi_linyuan_bu", 3910, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_chenzhouke_ya", name: "舟压", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被船帮压了一下，肩背发沉：普攻速度下降", prop: { gjsd_per: -12 } });
        target.send_room("<hiy>沉舟客把倒扣的小船一横，船底重重压在$N肩头，$N只觉像是被一整条河的水压在身上。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/guixu_ying", min: 1, max: 2, odds: 2400 },
    { obj: "eq/guixu/yi", min: 1, max: 1, odds: 150 },
    { obj: "book/book#xuanji_yuheng_zhu", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
