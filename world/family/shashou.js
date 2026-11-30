this.inherits(FAMILY);

this.id = "SHASHOU";
this.name = "无声";
this.gender = 0;
this.top_name = "无声之首";
this.top_family = "暗";
this.can_battle = false;

this.call = function (player, isbad) {
    return isbad ? "影子" : "阁下";
}

this.call_me = function (player, isbad) {
    return "我";
}

this.set_titles("无声之首", "持灯者", "执刃者", "听风者", "无声者", "无声者", "无声者");

this.query_task_title = function (me) {
    return "无声者";
}

this.query_job_title = function (level) {
    return "无声者";
}
