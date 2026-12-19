this.inherits(ROOM);
this.set({
    name: "古道口",
    desc: "一座歪斜的石坊横在山道入口，坊上刻着「问天」二字，字口里长满了青苔。坊下是一条整整齐齐的青石阶，宽得能并排走四个人，每一级都磨得极平，平得像一面面小镜子，映着灰白的天色。石坊两侧本该立着两尊石兽，如今只剩左边一尊还在，半边身子埋在土里，露出半张憨厚的石脸。山风从阶上吹下来，带着很高处才有的那种清冷。",
    exits: { north: "wentianlu/duanbei" }
});
this.set_npc("npc/wentianlu/shiyong", "npc/wentianlu/shiyong", "npc/wentianlu/shiyong");
