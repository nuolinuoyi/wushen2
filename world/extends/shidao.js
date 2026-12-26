/*
 * 试道碑（v0.9）：叩玄台旁五座残碑，碑上道影按玩家当前等级重塑。
 * 本文件只放「五碑名录」与「首胜结算」；每一碑的数值与招式手感写在 world/npc/shidao/*.js 里，各自独立。
 */
(function () {
    const ORDER = ["wufeng", "liuying", "buzhou", "changye", "zhouliu"];
    const INFO = {
        wufeng: {
            name: "无锋碑", ghost: "道影·无锋客", style: "剑",
            stele: "碑面只刻一柄未开刃的剑，剑脊上细细密密排着旧划痕，像是有人在这里练过很多年的收势。",
            rule: "藏锋→出鞘：先以暴击压人，每三击补一记回锋；半血以下藏锋碎、剑出鞘。"
        },
        liuying: {
            name: "流影碑", ghost: "道影·踏影人", style: "身法·器",
            stele: "碑上无画无字，只有一片被风磨得发亮的斜影，你的影子凑上去，竟比你先一步站定。",
            rule: "镜花水月：闪避极高；每闪开一击便借势回敬一记反击，并乱你耳目。"
        },
        buzhou: {
            name: "不周碑", ghost: "道影·负碑客", style: "守·重兵",
            stele: "这块碑是斜的，像被谁扛在肩上走过很远的路；碑角压出来的凹痕里，积着经年的雨水。",
            rule: "负山不周：减伤、护体、反震，挨满五击便举碑砸来一记狠的。"
        },
        changye: {
            name: "长夜碑", ghost: "道影·秉烛客", style: "噬",
            stele: "碑身漆黑，正中一点烛火般的凹孔，明明灭灭；你凑近看时，那点光正照着你的喉咙。",
            rule: "秉烛→烛尽：命中夺血自养；血残时烛火将尽，反而烧得更凶。"
        },
        zhouliu: {
            name: "百兵碑", ghost: "道影·周流客", style: "百家",
            stele: "碑上刻满刀剑枪索的浅印，一圈压着一圈，最底下那层已被岁月磨平，只留下一道转圜的弧。",
            rule: "百兵轮转：随失血依次转剑、刀、枪、索四相，每转一相夺你一分势。"
        }
    };

    const SH = WORLD.SHIDAO = {
        ORDER, INFO,
        entry() { return "qingwu/kouxuantai"; },
        needLevel: 300,
        reward(level) { return { pt: 1, ws: 3, xj: Math.round((level || 0) * 0.35) }; },
        doneCount(me) {
            let n = 0;
            for (const id of ORDER) if (me.query_temp("sd_ok_" + id, 0)) n++;
            return n;
        },
        /* 道影散尽：首胜结算 + 送还叩玄台 + 散碑境 */
        finish(self, killer) {
            if (!killer || !killer.is_player) return;
            const id = self.trial_id;
            const env = self.environment;
            if (!env) return;
            const key = "sd_ok_" + id;
            const first = !killer.query_temp(key, 0);
            killer.set_temp(key, 1);
            const back = ROOM.Get(SH.entry());
            if (back) killer.moveto(back, "$N收势退步，身影自碑影里淡出，落回叩玄台。", "$N自云纹中踏出，衣上还带着一丝碑石的凉意。");
            env.clear_by_area(env.parent, env.owner);
            const nm = INFO[id] ? INFO[id].name : id;
            if (!first) {
                killer.notify("<wht>「" + nm + "」的道影散了又聚，朝你略一点头。碑上早已刻着你的名字，这一回只是再印证一遍。</wht>");
                return;
            }
            const r = SH.reward(self.trial_lv || killer.level || 0);
            killer.add_temp("wudao_pt", r.pt);
            killer.add_obj("st/wudaoshi", r.ws);
            killer.add_obj("st/xuanjing", r.xj);
            killer.notify("<hiy>【试道碑·" + nm + "】首胜！悟道点 +" + r.pt + "，悟道石 +" + r.ws + "，玄晶 +" + r.xj + "。（已过 " + SH.doneCount(killer) + "/5）</hiy>");
            if (SH.doneCount(killer) >= ORDER.length && !killer.query_title("shidao")) {
                killer.add_title("五碑留痕", "shidao");
                killer.notify("<hiw>五座残碑同时轻轻一颤，你方才站位的那块碑面上，慢慢浮出一行新字——「五碑留痕」。此号已入你名下。</hiw>");
            }
        }
    };
})();