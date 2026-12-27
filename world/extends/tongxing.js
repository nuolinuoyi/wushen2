/*
 * 同行（v1.6）：中段副本「可选组队」与同行录。
 *
 * 前半截在副本入口：中段九处副本多开一条「同行通道」（区域标 multi_opt）——
 *   单人三路（普通 / 困难 / 扫荡 / 除墟令）照旧，结伴的人从组队通道进：
 *   队伍共享一份拷贝，每人照扣 10 精力，100% 完成度按 diff 2 记 ×1.2 修为与潜能。
 * 后半截在这里：把每一次并肩通关记进「同行录」。
 *
 *   同行录  tongxing [副本名]   看九处的同契与里程
 *   同契    每处以同行通道首通（队里 ≥2 名真人、100% 完成度）→ 玄晶 ×(120 + 序号×10) ＋ 悟道石 ×1 ＋ 一句同契辞
 *   里程    同行 10 次 → 「同行客」；30 次 → 「并肩人」
 *
 * 只占扁平 temp：tx_cnt（同行通关次数）、tx_<序号>（该处同契已领）。不碰战斗、不碰乘区、不开计时器。
 */
(function () {
    const T = WORLD.TONGXING = {};

    T.FIRST_XJ = 120;     // 同契底礼（玄晶）
    T.FIRST_STEP = 10;    // 每高一个序号多 10 玄晶
    T.FIRST_WS = 1;       // 同契另给悟道石
    T.MILE = [
        { n: 10, title: "同行客", type: "tongxing_ke", line: "同行十次，走熟的关也走出了熟人的默契——同行录上给你记了三个字：「同行客」。" },
        { n: 30, title: "并肩人", type: "tongxing_bing", line: "同行三十次，山高路远，肩挨着肩走出来的交情——从今往后，人敬你一声「并肩人」。" }
    ];

    T.INTRO = "一个人守得住一条道，守不住一条长路。玄枢界里走远了的修士都晓得：有些关不是打不过，是路太长，缺一个替你数着呼吸的人。中段九处旧关的侧门还开着——单走照旧，结伴另开；门楣上不刻名字，只刻一行小字：「同来者，同归。」";

    /* 九处可选组队副本的首通「同契辞」——一句一处，各写各的来历 */
    T.LINES = {
        duxu: "渡虚台的石壁上，那些按进石头的掌印多了一双；坐了不知多少年的背影没有回头，只把台子往旁边让了让——这方台子，原也容得下两个人并肩站着。",
        kunwu: "昆吾山的炉火照见两双手：一炉火，两个人各添了一把炭。守炉的老匠人把锤往砧上一搁，铜屑簌簌落下来——入山这些年，头一回不是一个人受这一炉火。",
        juntian: "钧天阙的钟声照旧按谱子响，只是这一回，阶上站着两双耳朵；那处错了千年的音，是两个人一同听出来的。",
        guixu: "归墟主把那盏将熄的灯往你们面前递了递，又收了回去：「一个人走到这里，得把名字交出来；两个人一同走到这里，名字便不用交了——一个人叫归真，两个人叫同归。」",
        daye: "大冶的锤声停了一拍。炉火里那赤膊人抬头看了看你们，把烧红的铁往水里一淬：「敲了半辈子骨头，头一回敲出两副一样硬的骨节。」",
        changye: "长夜里那面更鼓，两个人一同数到了第十九下。天边那点举了很久的光晃了晃，像是有人终于把举酸的手往下放了放。",
        tianlv: "天律台四十九级石阶上，那杆极长的秤头一回挂上了两个人；秤砣垂着，晃了两晃，竟没有偏——原来规矩也认得同行。",
        wuyiguan: "无衣关前，晒甲的人把粥分成了两碗。缝甲妇看了看你们身上的衣，点了点头：往前去的人，衣裳暖不暖是一回事，身边有没有人，是另一回事。",
        wangji: "忘机渚的白鸥从头到尾没有惊；洲头「鸥鹭忘机」四个字旁，不知谁添了一行小字：忘了机心的人同行，芦花才落得匀。"
    };

    /* 九处可选组队副本（按 fb_index 排，不写死名单） */
    T.areas = function () {
        var out = [];
        var list = WORLD.AREAS || [];
        for (var i = 0; i < list.length; i++) {
            if (list[i] && list[i].multi_opt) out.push(list[i]);
        }
        out.sort(function (a, b) { return (a.fb_index || 0) - (b.fb_index || 0); });
        return out;
    };

    T.bonus = function (area) { return T.FIRST_XJ + ((area && area.fb_index) || 0) * T.FIRST_STEP; };
    T.cnt = function (me) { return me.query_temp("tx_cnt", 0) || 0; };
    T.got = function (me, area) { return !!me.query_temp("tx_" + area.fb_index, 0); };

    /* 队里真人（is_player）几枚：徒弟 / 随从不计 */
    T.teamPlayers = function (team) {
        var n = 0;
        if (!team || !team.length) return 0;
        for (var i = 0; i < team.length; i++) if (team[i] && team[i].is_player) n++;
        return n;
    };

    T.nextMile = function (n) {
        for (var i = 0; i < T.MILE.length; i++) if (n < T.MILE[i].n) return T.MILE[i];
        return null;
    };

    /* 同行通道（diff 2）以 100% 完成度通关：计一笔 → 发同契 → 碰里程。players 只数真人。 */
    T.onClear = function (me, area, players) {
        if (!me || !area || !area.multi_opt) return false;
        if ((players || 0) < 2) return false;
        var n = T.cnt(me) + 1;
        me.set_temp("tx_cnt", n);
        me.notify("<hig>同行录：与同行的人一同走完了「" + area.name + "」（累计同行 " + n + " 次）。</hig>");
        if (!T.got(me, area)) {
            me.set_temp("tx_" + area.fb_index, 1);
            var xj = T.bonus(area);
            me.add_obj("st/xuanjing", xj);
            me.add_obj("st/wudaoshi", T.FIRST_WS);
            me.notify("<hiy>同契 · " + area.name + "：" + (T.LINES[area.id] || "") + "</hiy>");
            me.notify("<wht>同契之礼：玄晶 ×" + xj + "、悟道石 ×" + T.FIRST_WS + "。</wht>");
        }
        for (var i = 0; i < T.MILE.length; i++) {
            var m = T.MILE[i];
            if (n === m.n) {
                if (me.add_title) me.add_title(m.title, m.type);
                me.notify("<hio>同行录上添了一笔：" + m.line + "</hio>");
            }
        }
        return true;
    };

    /* 同行录面板（逐行交给指令去 notify） */
    T.panel = function (me) {
        var out = [];
        var n = T.cnt(me);
        out.push("<hig>—— 同行录 ——</hig>");
        out.push("<wht>" + T.INTRO + "</wht>");
        out.push("");
        var nm = T.nextMile(n);
        if (nm) out.push("<hiy>已同行 " + n + " 次　下一程：「" + nm.title + "」（同行 " + nm.n + " 次，还差 " + (nm.n - n) + " 次）</hiy>");
        else out.push("<hiy>已同行 " + n + " 次　里程已满：同行客 · 并肩人</hiy>");
        var list = T.areas();
        var gotAll = 0;
        out.push("");
        out.push("<wht>九处同契（已领 " + (function () { for (var q = 0; q < list.length; q++) if (T.got(me, list[q])) gotAll++; return gotAll; })() + "/" + list.length + "）：</wht>");
        for (var i = 0; i < list.length; i++) {
            var a = list[i];
            var got = T.got(me, a);
            out.push(" " + (i + 1) + ". <wht>" + a.name + "</wht>　同契玄晶 " + T.bonus(a) + " ＋ 悟道石 " + T.FIRST_WS + "　" + (got ? "<hig>已领</hig>" : "<hik>未领</hik>"));
        }
        out.push("");
        var ms = [];
        for (var k = 0; k < T.MILE.length; k++) ms.push("同行 " + T.MILE[k].n + " 次「" + T.MILE[k].title + "」");
        out.push("<wht>名号：</wht>" + ms.join("　"));
        out.push("<wht>走法：</wht>队里至少两名真人——team add <人名> 邀人同行，江湖面板（jh）点那处副本的「组队进入」，或队长直接 cr <副本 id> 2 0；以 100% 完成度通关才计同行。单人三路（普通 / 困难 / 扫荡 / 除墟令）一切照旧。");
        return out;
    };
})();