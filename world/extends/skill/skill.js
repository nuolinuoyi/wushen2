PERFORM.prototype.query_releasetime = function (me, lv) {
    var rtime = this.release_time;
    if (!(rtime >= 0)) rtime = me.gjsd;

    if (this.releasetime_key) {
        rtime = rtime - me.query_prop("releasetime") - me.query_prop(this.releasetime_key);
    } else {
        rtime = rtime - me.query_prop("releasetime");
    }

    if (this.releasetime_per_key) {
        rtime = rtime - rtime * (me.query_prop("releasetime_per") + me.query_prop(this.releasetime_per_key)) / 100;
    } else {
        rtime = rtime - rtime * (me.query_prop("releasetime_per")) / 100;
    }
    if (rtime < 500) return 500;
    return parseInt(rtime);
}

PERFORM.prototype.query_distime = function (me, lv, isref) {
    var dis = this.distime;
    if (!dis) dis = me.gjsd;
    if (isref) dis = dis * 2;
    if (this.distime_key) {
        dis = dis - me.query_prop("distime") - me.query_prop(this.distime_key);
    } else {
        dis = dis - me.query_prop("distime");
    }
    if (this.distime_per_key) {
        dis = dis - dis * (me.query_prop("distime_per") + me.query_prop(this.distime_per_key)) / 100;
    } else {
        dis = dis - dis * (me.query_prop("distime_per")) / 100;
    }


    if (dis < 3000) return 3000;
    return parseInt(dis);
}
PERFORM.prototype.query_mp = function (me, lv) {
    var mp = this.mp || 0;

    mp = mp + lv * mp / 20;
    if (this.expend_mp_per_key) {
        mp = mp - mp * (me.query_prop("expend_mp_per")
            + me.query_prop(this.expend_mp_per_key)) / 100;
    } else {
        mp = mp - mp * me.query_prop("expend_mp_per") / 100;
    }
    if (mp < 0) mp = 0;
    return parseInt(mp);
}
/* ===== 《玄枢问天录》武学熟练曲线与品阶文案 ===== */
SKILL.prototype.level_exp = function (lv, me) {
    var grd = this.query_grade(me);
    return (lv + 1) * (grd + 1) * 3;
};
SKILL.prototype.query_needexp = function (level, me) {
    var grd = this.query_grade(me);
    return (grd + 1) * 3 * level * (level + 1) / 2;
};
// 每级熟练百分比在 item_to_json 里仍用 level_exp，保持同步即可
SKILL.prototype.grade_title = function (me) {
    var g = this.query_grade(me);
    return WORLD.BAL ? WORLD.BAL.gradeName(g) : g;
};
// 品阶化描述：保留原引擎 query_desc 的排版，替换品阶名
(function () {
    const _orig = SKILL.prototype.query_desc;
    SKILL.prototype.query_desc = function (me, lv) {
        let s = _orig.call(this, me, lv);
        let g = this.query_grade(me);
        let gname = WORLD.BAL ? WORLD.BAL.gradeName(g) : null;
        if (gname) {
            // 把旧的品阶描述替换为新名（原版为 基本技能/普通技能/…）
            s = s.replace(/基本技能|普通技能|高级技能|稀有武技|绝世武功|绝世神功|无上神武/, gname);
        }
        if (this.xuanzhu_desc) {
            // 自定义的设定文案（来历/脉络）放在最前
            s = s.replace(this.desc, this.desc + "\n<wht>" + this.xuanzhu_desc + "</wht>");
        }
        return s;
    };
})();
// 绝招基础描述：允许 pfm 上声明 desc 字段，query_desc 缺省时用之
(function () {
    const _origUse = PERFORM.prototype.query_desc;
    PERFORM.prototype.query_desc = function (me, lv) {
        if (this.desc) return this.desc;
        if (this._desc) return this._desc;
        return "";
    };
})();
