this.inherits(ROOM);
this.set({
    name: "问律阶",
    desc: "四十九级青石阶，从半山处一直砌到台上，每一级都刻着一条律文，字口极深，像是拿尺子比着一刀一刀凿出来的。石阶正中有一道磨得发亮的凹槽，凹处积着经年的尘，却看不出一级一级的台阶——那是无数人一级一级跪着、问着、爬着上来留下的。阶旁立着两排石桩，桩上系着旧绳索与断了半截的木牌，牌上依稀还看得见谁的名字，风一吹，木牌轻轻一磕，像有人在极低地答了一声。",
    exits: { north: "tianlv/hedaoxin", south: "tianlv/xuanlvlang" }
});
this.set_npc("npc/tianlv/lvxiaqiu", "npc/tianlv/zhixian", "npc/tianlv/xuanlvmei");
