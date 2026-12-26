/* 主线·第七卷「太虚卷」—— 十二步，自六千一百级问心起，拾烬过星原、空桑眠蚕径、白露渡芦汀、归鹤坐松坪、无何入空井、太虚登阙门，终至七千级问心。 */
this.inherits(USERTASK);
this.id = "main7";

this.FB = function (id) {
    return function (me) { return me.query_temp("fbclear_" + id, 0) ? true : false; };
};

this.STEPS = [
    { /* 1 */
        t: "叩破六千一",
        d: "问鼎台的大鼎里，那一轮天光终于散尽，鼎底露出一道细缝，缝里漏出一点极淡的灰。你循着那点灰望出去，看见一片没有天也没有月的黑原，原上散着星星点点的火星。要往那片原上去，先得回叩玄台，过了这道六千一百级的问心。\n（等级达到 6100，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_6100") ? true : false; },
        r: function (me) {
            me.add_exp(2300000000, 2300000000);
            me.add_obj("st/xuanjing", 700);
            me.notify("<hiy>六千一，问心已破。修为、潜能各 +2300000000，玄晶 ×700。</hiy>");
            me.notify("<wht>鼎底漏出的灰往西一直铺开，铺成一片没有月色的黑原——「星烬原」，以 cr xingjin 可往。</wht>");
        }
    },
    { /* 2 */
        t: "拾烬星原",
        d: "星烬原上没有天，只有一层极细的灰落下来，落地不化。原上散着无数点将熄未熄的火星，熄了的那些凑近了看，是没烧尽的纸屑，纸屑上还留着半行字。星烬心的圆坑里埋着半颗星，断口平整，像被什么利器从中剖开；拾烬主·燧坐在那半颗星旁边，膝上摊着一块旧布，布上摆着几十粒星烬。他把最亮的那一粒往你这边一弹，问你：这一路走来，有没有哪一样东西，是你舍不得让它熄灭的。\n（通关副本「星烬原」：cr xingjin）",
        c: this.FB("xingjin"),
        r: function (me) {
            me.add_exp(6700000000, 6700000000);
            me.add_obj("st/wudaoshi", 26);
            me.notify("<hiy>星烬原的火星落了一层。修为、潜能各 +6700000000，悟道石 ×26。</hiy>");
        }
    },
    { /* 3 */
        t: "叩破六千三",
        d: "六千三百级。你把那一粒星烬收进袖里，回头望，灰原已经淡成一条白线。你渐渐想明白拾烬主那一弹：舍不舍得熄，都不要紧；要紧的是你还肯往前，肯去点下一处。回叩玄台，把这一问问心。\n（等级达到 6300，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_6300") ? true : false; },
        r: function (me) {
            me.add_exp(3300000000, 3300000000);
            me.add_obj("st/wudaoshi", 10);
            me.notify("<hiy>六千三，问心已过。修为、潜能各 +3300000000，悟道石 ×10。</hiy>");
            me.notify("<wht>灰原东头树影渐密，一棵棵高得望不到顶，树上没有一片叶子——「空桑林」，以 cr kongsang 可入。</wht>");
        }
    },
    { /* 4 */
        t: "空桑眠枝",
        d: "空桑林的树没有叶子，却年年照旧抽芽；林子里的青丝垂得到处都是，走过时缠手缠脚。三宿坡的老桑树干上各有一个树洞，洞里结着拳头大的丝团；空桑心的空地里立着一棵中空的老桑，树心里悬着一枚比人还高的青茧，茧里盘着一道瘦长的影子，随着你的呼吸一起一伏。空桑主·茧问你：走累了，要不要在枝上睡一觉；睡够了，还走不走。\n（通关副本「空桑林」：cr kongsang）",
        c: this.FB("kongsang"),
        r: function (me) {
            me.add_exp(9800000000, 9800000000);
            me.add_obj("st/wudaoshi", 27);
            me.add_obj("st/xuanjing", 1000);
            me.notify("<hiy>空桑林的青丝落了一地。修为、潜能各 +9800000000，悟道石 ×27，玄晶 ×1000。</hiy>");
        }
    },
    { /* 5 */
        t: "叩破六千五",
        d: "六千五百级。出了空桑林，你肩上还落着几根青丝，一抖，抖不落。你忽然懂了茧主那一问：睡一觉不要紧，要紧的是醒来之后，还认得自己该往哪儿走。回叩玄台，把这一问问心。\n（等级达到 6500，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_6500") ? true : false; },
        r: function (me) {
            me.add_exp(4700000000, 4700000000);
            me.add_obj("st/wudaoshi", 11);
            me.notify("<hiy>六千五，问心已过。修为、潜能各 +4700000000，悟道石 ×11。</hiy>");
            me.notify("<wht>林尽头水声渐起，芦苇一人高，芦叶上永远挂着露珠——「白露汀」，以 cr bailu 可入。</wht>");
        }
    },
    { /* 6 */
        t: "白露裁霜",
        d: "白露汀上满是没不过脚踝的浅水，水底铺着细白的卵石，芦叶上永远挂着晒不干的露珠。沾露滩摆着几只凿了细孔的石盆，盆旁搁着薄如纸的竹刀；穿林径尽头那块青石上放着一只陶碗，碗里盛着新接的露，露面漂着一片芦叶，叶尖朝着来路。白露心圆滩正中，玉盏里积满了满到盏沿却不溢的露水；白露主·霜立在玉盏之下，衣角一垂，冰屑簌簌落入水中。她说：一盏露接满要一整夜，洒了只要一眨眼。\n（通关副本「白露汀」：cr bailu）",
        c: this.FB("bailu"),
        r: function (me) {
            me.add_exp(13300000000, 13300000000);
            me.add_obj("st/wudaoshi", 28);
            me.notify("<hiy>白露汀的雾薄了一层。修为、潜能各 +13300000000，悟道石 ×28。</hiy>");
            me.notify("<wht>水汀尽头地势渐高，风里带了松脂的味道——一条又长又窄的山脊——「归鹤岭」，以 cr guihe 可入。</wht>");
        }
    },
    { /* 7 */
        t: "归鹤坐松",
        d: "归鹤岭是一条长山脊，脊顶生着几株扭着长的老松，风一过，松针翻得发沉。旧松径夹道的卧松弯得极低，枝上垂着细长的白羽；振羽台边立着一只断头的石鹤，收着翅，朝北一动不动；归鹤心只生一棵大松，松顶搭着一只旧鹤巢，巢里只有半片长羽与一样包在布里的东西。归鹤主·松盘腿坐在树根下，肩头落满松针，与衣裳长在一处；他等了很多个秋天，等鹤落一落、歇一歇、又飞走。他问你：陪不陪我坐完这一个秋天。\n（通关副本「归鹤岭」：cr guihe）",
        c: this.FB("guihe"),
        r: function (me) {
            me.add_exp(18400000000, 18400000000);
            me.add_obj("st/wudaoshi", 28);
            me.add_obj("st/xuanjing", 1100);
            me.notify("<hiy>归鹤岭的松风轻了一阵。修为、潜能各 +18400000000，悟道石 ×28，玄晶 ×1100。</hiy>");
        }
    },
    { /* 8 */
        t: "叩破六千七",
        d: "六千七百级。松坪上坐了一遭，你起身时，肩上的松针簌簌落尽，来时带的那点倦也跟着落了。你懂了松主那一问：等不是不走，是走了还会回来。回叩玄台，把这一问问心。\n（等级达到 6700，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_6700") ? true : false; },
        r: function (me) {
            me.add_exp(6500000000, 6500000000);
            me.add_obj("st/wudaoshi", 12);
            me.notify("<hiy>六千七，问心已过。修为、潜能各 +6500000000，悟道石 ×12。</hiy>");
            me.notify("<wht>山脊尽头松风骤停，脚下路还在，路两旁却什么也没有了——「无何乡」，以 cr wuhe 可入。</wht>");
        }
    },
    { /* 9 */
        t: "无何入井",
        d: "无何乡里没有天也没有地，脚下是实的，却分不出是石是泥；无影街上铺面俱在，幌子上的字看久了反倒一个一个从心里滑走。空井巷的井都望不见底，凑近了，连心里刚泛起的念头也要被往里拽一拽；无何心那口大井的井沿上坐着一个「空」，你走近了才看出，那团比四周更白的空白里，隐隐有一张脸。无何主·空问你：愿意把名字、来路、还有一口气，都交给它忘掉么。\n（通关副本「无何乡」：cr wuhe）",
        c: this.FB("wuhe"),
        r: function (me) {
            me.add_exp(25400000000, 25400000000);
            me.add_obj("st/wudaoshi", 29);
            me.add_obj("st/xuanjing", 1200);
            me.notify("<hiy>无何乡的空白往回收了一寸。修为、潜能各 +25400000000，悟道石 ×29，玄晶 ×1200。</hiy>");
            me.notify("<wht>空井井底透出一线极亮的光，顺着光落下去，是一地汉白玉阶与一座无匾的阙——「太虚阙」，以 cr taixu 可往（组队副本，单人亦可入）。</wht>");
        }
    },
    { /* 10 */
        t: "叩破六千九",
        d: "六千九百级。从空井里望见的那一线亮光，落在你心里，怎么也吹不散。你懂了：空主肯让你忘，你偏不肯忘；不是记性好，是那些东西值得你带着往前走。回叩玄台，把这一问问心。\n（等级达到 6900，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_6900") ? true : false; },
        r: function (me) {
            me.add_exp(8900000000, 8900000000);
            me.add_obj("st/wudaoshi", 14);
            me.notify("<hiy>六千九，问心已过。修为、潜能各 +8900000000，悟道石 ×14。</hiy>");
            me.notify("<wht>汉白玉阶的尽头立着一座阙，阙无名，门洞空着——「太虚阙」，以 cr taixu 可入。</wht>");
        }
    },
    { /* 11 */
        t: "太虚登阙",
        d: "太虚阙的台阶一层层往上，阶面光洁得能照出人影，照出来的人影总比人慢半拍。阙门两侧的石人掌心各积着一汪清水，门洞空着，风穿过时像很多扇门被同时推开；残碑林里断碑密立，碑面全被磨平，卧碑上几个刻痕是空的，底下露出的位置比周围暗了一线；悬镜廊的镜子垂在半空，走过时整个人在镜中淡了一圈又一圈；太虚心圆台正中立着一座看不见的座台，四面悬镜都朝着它照。太虚主·虚从座上显形，光里一道端坐的人形问你：这一路背了太多东西，是自己放下，还是由它一并替你摘下来。\n（通关副本「太虚阙」：cr taixu）",
        c: this.FB("taixu"),
        r: function (me) {
            me.add_exp(33300000000, 33300000000);
            me.add_obj("st/wudaoshi", 32);
            me.add_obj("st/xuanjing", 1400);
            me.notify("<hiy>太虚阙的悬镜一齐转正，镜光落了你一身。修为、潜能各 +33300000000，悟道石 ×32，玄晶 ×1400。</hiy>");
            me.notify("<wht>阙上的镜子都静了。回叩玄台，以 tupo 叩破最后一道七千问心，把这卷读到尽头。</wht>");
        }
    },
    { /* 12 */
        t: "叩破七千",
        d: "七千级。阙门空着，镜子静了，你站在太虚心的圆台上，才看清四面镜子照来照去，照的一直都是自己。回叩玄台，以 tupo 答完这一问；答完了，太虚一卷便算走到头，七千级之前的路，再没有缺的了。\n（等级达到 7000，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_7000") ? true : false; },
        r: function (me) {
            me.add_exp(12600000000, 12600000000);
            me.add_obj("st/xuanjing", 1800);
            me.add_obj("st/wudaoshi", 36);
            me.add_title("太虚者", "main7");
            me.notify("<hio>太虚卷毕，太虚之名归你。修为、潜能各 +12600000000，玄晶 ×1800，悟道石 ×36。</hio>");
            me.notify("<wht>七千级问心已过。太虚阙残碑下压着的那半卷红谱，自今日起，你可以参了；往后若再往上走，便是在这一卷之外另开新卷了。</wht>");
        }
    }
];

this.create("task/main7");

this.query_title = function (me) {
    var cur = me.query_temp("main7_step", 1);
    if (cur > this.STEPS.length) return "太虚卷·终";
    return "太虚卷（" + cur + "/" + this.STEPS.length + "）· " + this.STEPS[cur - 1].t;
};

this.query_desc = function (me) {
    var cur = me.query_temp("main7_step", 1);
    if (cur > this.STEPS.length) return "太虚一卷已终。七千级的阙门在身后合拢，门外的路还长。";
    return this.STEPS[cur - 1].d;
};

this.query_state = function (me) {
    if (me.query_temp("main6_step", 1) < 13) return 0;
    var cur = me.query_temp("main7_step", 1);
    if (cur > this.STEPS.length) return 3;
    if (this.STEPS[cur - 1].c.call(this, me)) return 2;
    return 1;
};

this.on_finish = function (me) {
    if (me.query_temp("main6_step", 1) < 13) return false;
    var cur = me.query_temp("main7_step", 1);
    if (cur > this.STEPS.length) return false;
    var st = this.STEPS[cur - 1];
    if (!st.c.call(this, me)) return false;
    me.set_temp("main7_step", cur + 1);
    st.r.call(this, me);
    return true;
};