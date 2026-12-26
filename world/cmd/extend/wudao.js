this.inherits(COMMAND);
this.command = "wudao";
this.allow_state = true;
this.allow_fight = false;
this.allow_busy = true;
this.regex = /^(\S+)?(?:\s+(\d+))?$/;

var WUDAO_KEYS = {
    feng: "feng", gu: "gu", ji: "ji", ming: "ming", yan: "yan", shi: "shi",
    "锋": "feng", "固": "gu", "疾": "ji", "明": "ming", "衍": "yan", "势": "shi"
};

this.WUDAO_DESC = {
    feng: "锋——磨砺攻伐之本。每点悟道：外功伤害 +3%。",
    gu: "固——凝实根骨之基。每点悟道：防御 +3%，气血 +3%。",
    ji: "疾——轻身迅影之要。每点悟道：身法 +4%，命中 +2%。",
    ming: "明——澄澈灵台之窍。每点悟道：悟性 +5%，修为获取 +2%。",
    yan: "衍——广博内息之源。每点悟道：内力 +4%，绝招威能 +1%。",
    shi: "势——审时度势之眼。每点悟道：暴击 +1%，暴击伤害 +3%。"
};

this.enter = function (me, arg, num) {
    var key = arg ? WUDAO_KEYS[arg] : null;
    if (arg && !key) {
        return me.notify("悟道六途为：锋、固、疾、明、衍、势。用法：wudao 查看，wudao 锋 [点数]。");
    }
    var pt = me.query_temp("wudao_pt", 0);
    if (!key) {
        var lines = [];
        lines.push("<hig>—— 悟道录 ——</hig>");
        lines.push("未用的悟道点：<hig>" + pt + "</hig>");
        for (var k in this.WUDAO_DESC) {
            lines.push(this.WUDAO_DESC[k] + "（已投 " + me.query_temp("wudao_" + k, 0) + " 点）");
        }
        lines.push("以 <wht>wudao 锋 1</wht> 的形式投入悟道点；道途一经择定，不可回头。");
        lines.push("<wht>悟道点另可往玄枢盘铭刻十一枢印（gouji 查看）——那是横向的构筑，不占六途。</wht>");
        lines.push("<wht>招式之间另有「连珠」（lianzhu 查看）：起手接续招，串起三珠得【连珠三叠】。此事不吃悟道点，只吃你手里那两门功夫接不接得上。</wht>");
        lines.push("<wht>器物之纹另成一路「器纹」（qiwen 查看）：只应平砍，不占悟道点、不抢绝招的乘区，是玄枢盘与连珠之外的第三条腿。</wht>");
        for (var i = 0; i < lines.length; i++) me.notify(lines[i]);
        return;
    }
    var n = parseInt(num || "1");
    if (!n || n < 1) return me.notify("投入的悟道点数须为正整数。");
    if (pt < n) return me.notify("你的悟道点不足（现有 " + pt + " 点）。");
    me.add_temp("wudao_pt", -n);
    me.add_temp("wudao_" + key, n);
    me.recount();
    return me.notify("<hig>你于「" + arg + "」之一道有所得，悟道点 -" + n + "，此道已投 " + me.query_temp("wudao_" + key, 0) + " 点。</hig>");
}