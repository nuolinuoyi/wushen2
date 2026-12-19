/* 燕七 —— 赤梧山演武坪教习，授枪法与掌法。 */
this.inherits(NPC);
this.set({
    name: "燕七", title: "赤梧山真传弟子", gender: 1, age: 28, per: 25, score: 10,
    family: FAMILIES.CHIWU, family_level: 1, level: 3,
    desc: "演武坪上那个精赤上身的汉子就是燕七，一条胳膊上纹着七道墨线——他说那是他挨过的七次败仗，每一道都记着一个对手的招式。他手里那杆枪的枪缨早被火燎秃了，枪杆却被手心磨得油亮。他教弟子从不讲大道理，一个一个喂招：「再来！疼了才记得住！」"
});
this.set_objects(["eq/heifan/qiang", 1, 1]);
this.skill_map(
    ["staff", 800], ["unarmed", 800], ["force", 700], ["parry", 700], ["dodge", 700],
    ["lieyun_qiangfa", 800, "staff"], ["lieyun_chuanxiao", 800, "staff"], ["chiwu_lieyun_qiangu", 800, "staff"],
    ["kaibei_zhang", 800, "unarmed"], ["bengyue_zhang", 800, "unarmed"], ["hantian_zhang", 800, "unarmed"],
    ["chiwu_liantijue", 700, "force"], ["chiwu_fenxuejing", 700, "force"]
);
this.on_master = function (me) {
    return true;
};
