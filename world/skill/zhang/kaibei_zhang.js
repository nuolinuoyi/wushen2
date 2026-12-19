/* 开碑掌（绿·拳掌·撼岳）—— 掌风到处，石碑也要裂开一道缝。 */
this.inherits(SKILL);
this.id = "kaibei_zhang";
this.name = "开碑掌";
this.grade = 1;
this.can_enables = ["unarmed"];
this.lianxi_level = 1;
this.desc = "赤梧山外门掌法。掌力不求花哨，只求穿透——碎石一式，掌劲能透过护体玄息震伤内腑；震掌一式，一掌拍在胸口，对手半晌喘不上气。";
this.xuanzhu_desc = "来历：赤梧山脚碑林里有半块断碑，断口平滑如镜，碑上无字，只有一枚掌印。";
this.query_enable_prop = function (lv) {
    return { unarmed: { gj: Math.round(lv * 1.3), mz: Math.round(lv * 0.7), str: Math.round(lv * 0.1) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    suishi: {
        name: "碎石",
        distime: 7000, mp: 20, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N沉腰坐马，一掌平平推出，掌风到处，$n的护体玄息竟像薄纸一样被掌劲透了过去。</hiy>", target);
            C.hit(me, target, { gj: me.gj * (1.3 + lv / 4000), diff_fy: 30, attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "穿透护体的一掌，无视对方30%的防御。"; }
    },
    zhenzhang: {
        name: "震掌",
        distime: 10000, mp: 22, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N手腕一翻，掌心正正拍在$n胸口，一股暗劲透体而入，震得人五脏六腑都错了个位。</hiy>", target);
            C.hit(me, target, { gj: me.gj * (1.05 + lv / 5000), attack_msg: "" });
            if (target.hp > 0 && me.random(100) < 38 + Math.floor(lv / 50)) {
                target.add_status({ id: "xz_busy", name: "震掌", duration: 2500, is_busy: true, no_diff: true, override: 2, start_msg: "$n被这一掌震得气血翻腾，一时提不起劲来。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "透体震掌，有较高几率令对手忙乱2.5秒。"; }
    }
};
