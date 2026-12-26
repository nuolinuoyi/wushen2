this.inherits(ROOM);
this.set({
    name: "九鼎阶",
    desc: "一道极长的石阶，从鼎门之后盘旋而上，阶不算陡，却长得望不见头。阶面被磨得极平，每隔九级，阶旁便蹲着一尊小小的铜鼎，鼎都不大，只到膝盖，鼎身却被摸得发亮——凡登阶的人，走到这里都要伸手在鼎上按一按，按得久了，鼎口便磨出一道浅浅的凹。石阶两侧没有栏杆，只有一层接一层的云海，云海慢慢翻涌，把阶上的脚步声都吞了进去。阶到半途有一处折台，折台上散着几块旧布与断了的草鞋，还有一柄插在石缝里的旧剑，剑身上落满铜绿，剑柄上却系着一条崭新的红布条，红得扎眼。",
    exits: { north: "wending/wendingping", south: "wending/dingmen" }
});
this.set_npc("npc/wending/judinglishi", "npc/wending/wendingke", "npc/wending/shoudingren");