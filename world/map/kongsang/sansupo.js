this.inherits(ROOM);
this.set({
    name: "三宿坡",
    desc: "小径到这里忽然向上抬成一个缓坡，坡上铺着一层厚厚的青丝，踩下去的脚印半天弹不回来。坡顶生着三棵并排的老桑，树干上各有一个碗口大的树洞，洞里的丝结成了一个个拳头大的团，团上还挂着没有化开的露珠。老人说，这林里的桑没有年轮，数它几岁要数它留住过多少个过夜的人——头一夜睡在树上的人，桑会记住他的呼吸；睡到第三夜，桑便替他把这段呼吸缠进丝里，缠得谁也解不开。坡上风很轻，夜里睡在这里的旅人，第二天一早总会在枕边摸到一粒温热的青色小茧。",
    exits: { north: "kongsang/kongsangxin", south: "kongsang/canmianjing" }
});
this.set_npc("npc/kongsang/shouguansou", "npc/kongsang/suzhike", "npc/kongsang/canniang");
