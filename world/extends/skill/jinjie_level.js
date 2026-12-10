// 转进等级校准：原版 grade_up 直接按经验折算，新录等级可能越过角色当前修为上限。
// 这里重写一版，把新录等级压到 skill_limit()-1，其余流程与原版一致。
SKILL.prototype.grade_up = function (me, target_skill) {
    var skill = me.skills[this.id];
    if (!skill || !(skill.level >= 1000)) return false;
    if (!target_skill) return false;

    // 先按原公式算出目标等级，再决定是否要截断
    var pot = this.query_needexp(skill.level, me);
    var lv = pot * 2 / 5 / (target_skill.grade + 1);
    var newLv = parseInt(Math.pow(lv, 0.5));
    if (me.skill_limit) {
        var cap = Math.max(1, me.skill_limit() - 1);
        if (newLv > cap) newLv = Math.min(newLv, cap);
    }

    if (me.remove_skill(this.id) === false) return false;
    me.notify('{type:"dialog",dialog:"skills",remove:"' + this.id + '"}');
    me.skills[target_skill.id] = { level: newLv, exp: 0 };
    var str = ['{type:"dialog",dialog:"skills",item:'];
    target_skill.item_to_json(str, me.skills[target_skill.id], me);
    str.push("}");
    me.notify(str.join(""));
    me.add_score(target_skill.query_score(newLv, me));
    target_skill.attach_prop(me, newLv);
    me.recount();
    return true;
};
