/*
 * 全服数据（玄枢）：去掉旧门派依赖，只保存排行榜与消息
 */
(function () {
    const STATS = WORLD.STATS;
    const DATA = WORLD.DATA;
    const FAMS = ["TAIWEI", "XUANQIU", "CHIWU", "YOUQUAN", "NONE"];

    DATA.exps = [15, 20, 30, 40, 50, 100, 200, 80, 90, 100, 110, 120, 130];
    DATA.get_exp = function (me) {
        return me.random(5) + this.exps[Math.min(me.level || 0, 12)];
    };

    function safeLoadTops(v) {
        if (typeof STATS.load_tops === "function") return STATS.load_tops(v);
        return [];
    }

    DATA.on_save = function (str) {
        try {
            str.push(',tops:', JSON.stringify(STATS.TOPS || []));
            str.push(',score:', JSON.stringify(STATS.SCORE || []));
            str.push(',messages:', WORLD.MESSAGE.save());
            str.push(',notices:', WORLD.MESSAGE.saveNotice());
            for (let key of FAMS) {
                let t = STATS['tops_' + key];
                if (t) str.push(',tops_', key, ':', JSON.stringify(t));
            }
            str.push(',score_stats:', JSON.stringify(STATS.SC_STATS || {}));
        } catch (e) {
            console.error("DATA.on_save", e);
        }
    };

    DATA.on_load = function (data) {
        data = data || {};
        try {
            WORLD.MESSAGE.load(data);
        } catch (e) { console.error("message load", e); }
        STATS.TOPS = safeLoadTops(data.tops);
        STATS.SCORE = Array.isArray(data.score) ? data.score : [];
        STATS.EQ_STATS = [];
        STATS.SC_STATS = {};
        for (let key of FAMS) {
            STATS['tops_' + key] = safeLoadTops(data['tops_' + key]);
            STATS.SC_STATS[key] = (data.score_stats && data.score_stats[key]) || [];
        }
        if (!STATS.SCORE.length) STATS.SCORE = [];
        console.log("全局数据已加载");
    };

    DATA.create_def_tops = function () {
        for (let key of FAMS) STATS['tops_' + key] = safeLoadTops(null);
    };
    DATA.create_def_eqs = function () { STATS.EQ_STATS = []; };
    DATA.create_def_scs = function () {
        STATS.SC_STATS = {};
        for (let key of FAMS) STATS.SC_STATS[key] = [];
    };
    DATA.reset_famtops = function (me, fam) {
        me.remove_temp('top_fam_sc');
        me.remove_temp('top_fam');
        let tops = STATS['tops_' + (fam && fam.id)];
        if (tops) {
            for (let i = 0; i < tops.length; i++) {
                if (tops[i].userid === me.id) { tops[i].userid = null; tops[i].name = "虚位以待"; break; }
            }
        }
        let sc = STATS.SC_STATS && STATS.SC_STATS[fam && fam.id];
        if (sc) {
            for (let i = 0; i < sc.length; i++) {
                if (sc[i].id === me.id) { sc.splice(i, 1); break; }
            }
        }
    };
})();