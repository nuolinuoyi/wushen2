/*
 * 排行榜（简化重写）：只保留 等级榜 / 修为榜 与帮派榜占位，避免依赖已删除的旧 NPC
 */
(function () {
    const STATS = WORLD.STATS;
    const SIZE = 20;

    function emptyTops() {
        let a = [];
        for (let i = 0; i < SIZE; i++) a.push({ userid: null, name: "虚位以待", title: "", score: 0 });
        return a;
    }
    STATS.load_tops = function (tops, defname) {
        if (typeof tops === 'string') {
            try { tops = JSON.parse(tops); } catch (e) { tops = null; }
        }
        let a = emptyTops();
        if (Array.isArray(tops)) {
            for (let i = 0; i < Math.min(SIZE, tops.length); i++) {
                if (tops[i]) a[i] = Object.assign(a[i], tops[i]);
            }
        }
        if (defname) a.forEach(x => { if (!x.name || x.name === "虚位以待") x.name = defname; });
        return a;
    };
    STATS.saveTops = function (tops) { return JSON.stringify(tops || []); };
    STATS.saveScore = function () { return JSON.stringify(this.SCORE || []); };
    STATS.updateScoreItem = function (me, ary) {
        if (!ary || !WORLD.is_server(me)) return;
        let score = (me.level || 0) * 100000 + Math.floor((me.exp || 0) / 1000);
        let cur = -1;
        for (let i = 0; i < ary.length; i++) {
            if (ary[i].id === me.id) { cur = i; break; }
        }
        let item = { id: me.id, name: me.name, title: me.title || "", score, level: me.level || 0 };
        if (cur >= 0) {
            if (ary[cur] && ary[cur].score >= score) { ary[cur].name = me.name; return; }
            ary.splice(cur, 1);
        }
        let idx = ary.findIndex(x => !x || !x.score || x.score < score);
        if (idx < 0) idx = ary.length - 1;
        if (idx < 0) return;
        if (idx >= ary.length) ary.push(item);
        else ary.splice(idx, 0, item);
        if (ary.length > SIZE) ary.length = SIZE;
    };
    STATS.updateScore = function (me) {
        if (!WORLD.is_server(me)) return;
        if (!this.SCORE) this.SCORE = [];
        this.updateScoreItem(me, this.SCORE);
        if (!this.SC_STATS) this.SC_STATS = {};
        const key = me.family ? me.family.id : "NONE";
        if (!this.SC_STATS[key]) this.SC_STATS[key] = [];
        this.updateScoreItem(me, this.SC_STATS[key]);
    };
    STATS.checkStats = function (player) {
        try { this.updateScore(player); } catch (e) { }
    };
    STATS.updateWeapon = function (player, obj) {
        if (player && obj && player.recount) player.recount();
    };
    STATS.updateEqitem = function () { };
    STATS.loadTopUser = function () { };
    STATS.create_def = function () {
        this.TOPS = emptyTops();
        this.SCORE = [];
        this.EQ_STATS = [];
        this.SC_STATS = {};
        for (let key in FAMILIES) this.SC_STATS[key] = [];
    };
})();