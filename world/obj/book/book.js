/* 秘籍 —— 用 book/book#<武学id> 创建。研读可提升对应武学熟练，最高至 2000 级。 */
this.inherits(OBJ);
this.set({
    unit: "本",
    name: "武功秘籍",
    desc: "一本武功秘籍",
    max_level: 2000,
    combined: true,
    value: 0
});
this.otype = 1;
this.on_create = function (path, par) {
    if (!par) return;
    par = par.substr(1);
    var skill = SKILL.get(par);
    if (!skill) return;
    this.skill = skill.id;
    this.grade = skill.grade;
    var cc = this.query_grade_color();
    this.name = skill.name + "秘籍";
    this.color_name = "<" + cc + ">" + this.name + "</" + cc + ">";
    this.desc = "一本手抄的秘籍，纸页微黄，字迹细细密密，记着" + skill.color_name + "的修习法门与绝招要诀。";
    var cond = skill.condition_tostring && skill.condition_tostring();
    if (cond) this.desc += "\n学习条件：\n" + cond;
    this.value = (WORLD.DATA.book_values && WORLD.DATA.book_values[this.grade]) || 1000;
    this.transable = false;
};
this.on_study = function (me, skill, lv) {
    if (skill.do_learn && skill.do_learn(me, lv) == false) return false;
    return true;
};
