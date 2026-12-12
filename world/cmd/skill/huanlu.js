// 门内换录：拿三枚旧门牌，跟本门执录人换一本旁门的录。
// 用法（站在六家任一家的内堂）：huanlu
this.inherits(COMMAND);
this.command = "huanlu";
this.regex = /^([^\s]*)$/;
this.allow_state = true;
this.allow_fight = false;

const NEED = 3;
// 每门给哪一本：取该枢第二门的头一本，都是能接着往下练的支脉
const GIVE = {
    "men_fan": "hou_chuan",
    "men_hui": "fu_di",
    "men_chang": "dian_shui",
    "men_luo": "kai_tang",
    "men_kong": "kang_bao",
    "men_wu": "da_shui_piao"
};

this.enter = function (me) {
    var npc = null;
    if (me.environment && me.environment.items) {
        for (var i = 0; i < me.environment.items.length; i++) {
            var it = me.environment.items[i];
            if (it.men_id && it.men_skill) { npc = it; break; }
        }
    }
    if (!npc) return me.notify("这里没有执录的人。");
    var sid = GIVE[npc.men_id];
    var sk = sid && SKILL.get(sid);
    if (!sk) return me.notify("这一家的旁门录还没抄出来。");
    var stack = me.find_obj_bypath("xu/xinwu");
    var have = stack ? stack.count : 0;
    if (have < NEED) {
        return me.notify(npc.name + "看了一眼你手上：" + HAVE_TXT(have) + "。三枚换一本，墟里守关的身上有。");
    }
    var book = OBJ.CREATE("book/book#" + sid, 1);
    if (!book) return me.notify("这本书还没抄出来。");
    me.remove_obj(stack, NEED);
    me.add_obj(book);
    me.send_room("<hiy>$N把三枚旧门牌放在案上，$n收起来，推过一页纸。</hiy>", npc);
    return me.notify("<hig>" + npc.name + "收下三枚旧门牌，给了你" + book.color_name + "。</hig>");
}

function HAVE_TXT(n) {
    if (!n) return "你身上一枚旧门牌都没有";
    return "你身上只有 " + n + " 枚旧门牌";
}
