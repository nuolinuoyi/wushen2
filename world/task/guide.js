this.inherits(USERTASK);
this.id = "guide";
this.sort = 0;

this.query_title = function (me) {
    var st = me.query_temp("guide_step", 0);
    if (st >= STEPS.length) return "<hic>拾武入门：已成</hic>";
    return "<hic>拾武入门：" + STEPS[st].title + "</hic>";
};

this.query_desc = function (me) {
    var st = me.query_temp("guide_step", 0);
    if (st >= STEPS.length) return "你已经走完了入门这一圈。往后砂城的长街、破局和墟口都开着，自己去走。";
    return STEPS[st].desc;
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    var st = me.query_temp("guide_step", 0);
    if (st >= STEPS.length) return 0;
    return STEPS[st].check(me);
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    var st = me.query_temp("guide_step", 0);
    if (st >= STEPS.length) return;
    if (STEPS[st].check(me) !== 2) return me.notify("这一步你还没做到。");
    STEPS[st].finish(me);
    me.set_temp("guide_step", st + 1);
    var nx = st + 1;
    if (nx < STEPS.length) {
        me.notify("<hic>下一步：" + STEPS[nx].title + "</hic>");
    } else {
        me.notify("<hiy>你走完了入门这一圈。砂城往东，破局在等你。</hiy>");
    }
    return true;
};

this.giveup = function (me) {
    me.notify("入门这条线不兴放弃。走完它，砂城才认你。");
};

const STEPS = [
    {
        title: "认一个武枢",
        desc: "入门室的十一块石台就是武枢。先随便认一个，站在那里看看它刻的凹槽。\n<mem>去授录室拿一张残页，读书，把任意一门基础武枢读到 Lv1。</mem>\n奖励：500 经验。",
        check: function (me) {
            if (!me.skills) return 1;
            for (var id in me.skills) {
                var base = SKILL.get(id);
                if (base && base.type === SKILL_TYPES.BASE) return 2;
            }
            return 1;
        },
        finish: function (me) {
            me.add_exp(500, 0);
            me.notify("你拿到了 500 点经验。");
        }
    },
    {
        title: "读一本武录",
        desc: "武枢只是骨头，真正出手的是武录。授录室的木匣里有几张，挑一本读下去。\n<mem>学成任意一本武录（不是武枢本身）。一阶门槛：对应武枢 Lv1。</mem>\n奖励：800 经验，一卷注疏残卷。",
        check: function (me) {
            if (!me.skills) return 1;
            for (var id in me.skills) {
                var b = SKILL.get(id);
                if (b && b.type === SKILL_TYPES.SKILL && b.grade >= 1) return 2;
            }
            return 1;
        },
        finish: function (me) {
            me.add_exp(800, 0);
            var obj = me.add_obj("book/zhushu");
            if (obj) me.notify("你获得了" + obj.unit_name() + "。");
        }
    },
    {
        title: "把武录装上去",
        desc: "学会了不等于会用。武录要压到某个武枢上，出手才按它走。\n<mem>用 enable 把学到的武录装到对应武枢上，例如 enable 剑枢 拾砂式。</mem>\n奖励：1000 经验。",
        check: function (me) {
            if (!me.skills) return 1;
            for (var id in me.skills) {
                var b = SKILL.get(id);
                if (b && b.type === SKILL_TYPES.BASE && me.skills[id].enable_skill) return 2;
            }
            return 1;
        },
        finish: function (me) {
            me.add_exp(1000, 0);
            me.notify("你拿到了 1000 点经验。");
        }
    },
    {
        title: "打一只垠兽",
        desc: "砂城外面全是砂，砂底下有东西在动。去落砂坳看看，把它从砂里叫出来。\n<mem>进副本（cr xu_01 0 0），往北走到砂窝，kill 砂背兽。</mem>\n奖励：1500 经验，一把砂铁剑。",
        check: function (me) {
            if (me.query_temp("kill_count", 0) > 0) return 2;
            return 1;
        },
        finish: function (me) {
            me.add_exp(1500, 0);
            var obj = me.add_obj("eq/t0/jian");
            if (obj) me.notify("你获得了" + obj.unit_name() + "。");
        }
    },
    {
        title: "在页边写一句",
        desc: "武录谁都会读，会写批注的人才算真读进去。客舍的桌上有一卷注疏残卷。\n<mem>拿着注疏残卷，用 zhushu <武录> <批注> 注一处，例如 zhushu 拾砂式 淬锋。</mem>\n奖励：3000 经验，一袋砂金。",
        check: function (me) {
            if (!me.skills) return 1;
            for (var id in me.skills) {
                if (me.skills[id].addin && me.skills[id].addin.length > 0) return 2;
            }
            return 1;
        },
        finish: function (me) {
            me.add_exp(3000, 0);
            var obj = me.add_obj("money/gold");
            if (obj) me.notify("你获得了" + obj.unit_name() + "。");
        }
    },
    {
        title: "去势力巷认个门",
        desc: "砂城东边、墟口再往东是一条窄巷，六扇不一样的门都开在那儿。\n<mem>走进任意一家的内堂，站一站。</mem>\n奖励：2000 潜能。",
        check: function (me) {
            if (me.environment && me.environment.path.indexOf("men/") === 0 && me.environment.name === "内堂") return 2;
            return 1;
        },
        finish: function (me) {
            me.add_exp(0, 2000);
            me.notify("你拿到了 2000 点潜能。");
        }
    },
    {
        title: "清一趟墟",
        desc: "墟口的碑写着此处向下。下去一趟，把那一层清干净，再走出来。\n<mem>进任意一个墟，每间的怪都打，走到最深，最后 cr over。</mem>\n奖励：3000 潜能，一卷注疏残卷。",
        check: function (me) {
            for (var i = 0; i < 44; i++) {
                if (me.query_temp("fbc_0_" + i, 0) > 0) return 2;
            }
            return 1;
        },
        finish: function (me) {
            me.add_exp(0, 3000);
            var obj = me.add_obj("book/zhushu");
            if (obj) me.notify("你获得了" + obj.unit_name() + "。");
        }
    }
];
