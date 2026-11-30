this.inherits(FAMILY);

this.id = "NONE";
this.name = "散人";
this.gender = 0;
this.top_name = "拾武人头领";
this.top_family = "无";
this.can_battle = false;

this.call = function (player, isbad) {
    var age = player.query_age();
    if (player.gender == 2) {
        if (age < 18) return isbad ? "小丫头" : "小妹妹";
        return isbad ? "那女人" : "姑娘";
    }
    if (age < 20) return isbad ? "小子" : "小兄弟";
    return isbad ? "那家伙" : "朋友";
}

this.call_me = function (player, isbad) {
    return isbad ? "我" : "在下";
}

this.set_titles("拾武人", "拾武人", "拾武人", "拾武人", "拾武人", "拾武人", "拾武人");

const TITLES = ['杂役', '学徒', '掌灯', '执事', '管事', '供奉'];

this.query_task_title = function (me) {
    let level = me.query_temp('sm_level', 0);
    return "砂城" + TITLES[level];
}

this.query_job_title = function (level) {
    return TITLES[level];
}
