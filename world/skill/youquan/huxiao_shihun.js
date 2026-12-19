/* 虎啸噬魂（蓝·噬诀·噬天）—— 先一声虎啸震住群妖，再一口咬下去，连魂带肉。 */
this.inherits(SKILL);
this.id = "huxiao_shihun";
this.name = "虎啸噬魂";
this.grade = 2;
this.can_enables = ["bite"];
this.lianxi_level = 1;
this.desc = "狼背噬法的进境。噬法至此不止是牙口，还有喉咙里那一声「虎啸」——啸声一出，四方敌影俱要腿软；而「狂噬」一开，一口连着一口，咬下的血肉都化作自己的力气。";
this.xuanzhu_desc = "来历：幽泉渊的老人们说，渊底深处住着一头白额吊睛的虎妖，它一啸，整条谷的瘴气都要抖三抖。";
this.query_enable_prop = function (lv) {
    return { bite: { gj: Math.round(lv * 2.1), mz: Math.round(lv * 1.1), str: Math.round(lv * 0.2) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    huxiao: {
        name: "虎啸",
        distime: 18000, mp: 70, release_time: 600,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N深吸一口气，胸腹鼓起，张口发出一声穿云裂石的虎啸——啸声滚过，$n身周的敌影尽皆一颤！</hiw>", target);
            for (let e of WORLD.XZ.enemies(me, 4)) {
                if (e.hp <= 0) continue;
                e.damage2(Math.round(me.gj * (0.55 + lv / 6000)), me);
                if (e.hp > 0) WORLD.XZ.debuff(e, "xz_huxiao", "虎啸", 6000, { gj_per: -18, mz_per: -10 }, "被虎啸震慑，攻命俱降");
                if (e.hp <= 0) C.killCheck(me, e);
            }
        },
        query_desc: function (me, lv) { return "啸声震伤至多4名敌人，并在6秒内令其攻击-18%、命中-10%。"; }
    },
    kuangshi: {
        name: "狂噬",
        distime: 12000, mp: 60, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N双目泛赤，扑在$n身上连撕带咬，一连三四口，每一口都见血。</hiy>", target);
            let sum = 0, n = 3;
            for (let i = 0; i < n && target.hp > 0; i++) {
                sum += C.hit(me, target, { gj: me.gj * (0.65 + lv / 6000), attack_msg: "" });
            }
            if (sum > 0) me.do_recover(Math.round(sum * 0.28));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "连噬三口，并把所造伤害的28%化为自身气血。"; }
    }
};
