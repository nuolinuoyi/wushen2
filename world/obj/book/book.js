this.inherits(OBJ);
this.set({
    unit: "张",
    name: "武录残页",
    desc: "一张薄砂纸，上面印着淡淡的字。",
    max_level: 100,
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
    this.name = skill.name + "残页";
    this.color_name = "<" + cc + ">" + this.name + "</" + cc + ">";
    this.desc = "一张薄砂纸，记着" + skill.color_name + "的练法。边角被砂磨得发毛。";
    var cond = skill.condition_tostring();
    if (cond) {
        this.desc = this.desc + "\n学习条件：\n" + cond;
    } else {
        this.desc = this.desc + "\n学习条件：无";
    }
    this.value = WORLD.DATA.book_values[this.grade] * COMBINED[this.grade];
}
this.on_study = function (me, skill, lv) {
    if (skill.do_learn && skill.do_learn(me, lv) == false) return false;
    return true;
}
const COMBINED = [1, 10, 30, 50, 100, 200, 500];

this.add_action('sbook', '存到技能仓库', function (me) {
    WORLD.COMMANDS.sbook.enter(me, this.id);
});
this.add_action('split', '拆分', function (me) {
    WORLD.COMMANDS.sbook.split_book(me, this);
});
