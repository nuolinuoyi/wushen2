this.inherits(ROOM);
this.set({
    name: "星渡口",
    desc: "一带青石驳岸，石缝里生着发亮的细苔，苔光冷白，照得岸上像落了半寸薄霜。岸边竖着一排木桩，桩上系着旧缆，缆绳早已被水气浸成了深褐色，握上去却还是干的。水是黑的，黑得沉，只在浪头触岸的一瞬翻出一点碎光，那光像星子，亮一下就没了。渡口最外头站着一块歪斜的木牌，牌面上除了「长庚」二字，还刻着许多细小的横痕，一道挨着一道，是摆渡的人记下的数——数到后来刻满了，便往牌背刻，牌背也快满了。",
    exits: { north: "changgeng/chenxingtan" }
});
this.set_npc("npc/changgeng/shixingtong", "npc/changgeng/shixingtong", "npc/changgeng/shixingtong");