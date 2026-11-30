const fs=require('fs'),p=require('path');
const ROOT='/home/user/Doubao/chats/9562151181432322/wushen2/world/skill';
const D=[
['sword','shi_sha','拾砂式',1,'三式都是从砂里拾东西来的：弯腰，伸手，拿住。练熟了，剑也这么走。'],
['sword','duan_liu','断流十三剑',2,'十三剑连着一口气使完，中间不留缝。断的不是人，是人的念头。'],
['sword','bai_xian','白线',3,'出手只剩一道白。看过的人都说像砂面上被风划开的一线。'],
['blade','sha_kou_dao','砂口刀法',1,'墟口那些守门人用的刀。不讲究，只讲究快。'],
['blade','luo_ao_zhan','落坳斩',2,'一刀从肩劈到胯。旧庙的墙上有一道这样的痕，很深。'],
['blade','yi_dao_hen','一道痕',3,'刀走完，人身上只留一道。多的没有。'],
['staff','jiu_zhuang','旧桩式',1,'坳口那根半埋的木桩，就是当年练枪用的。戳它，别戳空。'],
['staff','chang_ye','长夜挑灯',2,'夜里看不见，就照着灯芯那点光刺。刺的是光，中的人。'],
['staff','san_dian','三点寒',3,'三下，都在同一个地方。第一下试，第二下定，第三下收。'],
['club','ya_sha','压砂棍',1,'棍子压下去，把砂压实。人也压实。'],
['club','men_shuan','门闩式',2,'客栈的门闩，横过来就是一棍。挡得住人才叫闩。'],
['club','chen_zhong','沉钟',3,'一棍落下去，声音像庙里的钟，闷，久。'],
['whip','chou_feng','抽风',1,'鞭子抽的不是人，是风。风断了，人就慢了。'],
['whip','juan_chen','卷尘',2,'一卷，尘土跟着走。眼睛一迷，鞭就到了。'],
['whip','fu_xing','缚星索',3,'把鞭当绳使。缠住的不是手脚，是退路。'],
['unarmed','kai_men','开门拳',1,'第一拳不为打人，为把门推开。门开了，后面才好走。'],
['unarmed','sui_sha','碎砂掌',2,'掌落下去，砂要碎。碎砂不难，难在掌不疼。'],
['unarmed','kong_shou','空手',3,'手上什么都没有。所以什么都能接。'],
['throwing','zhi_sha','掷砂',1,'一把砂撒出去，先迷眼，再递东西。'],
['throwing','san_dian_yu','三点雨',2,'三枚一起走，落点像下雨。躲得过一滴，躲不过三滴。'],
['throwing','wu_sheng','无声钉',3,'出手没有声音。听见的时候，已经在身上了。'],
['dodge','cai_sha','踩砂',1,'砂上走路不陷，靠的是脚底那点轻。'],
['dodge','sui_feng','随风',2,'风往哪走，人往哪走。风停，人也停。'],
['dodge','ying_bu_liu','影不留',3,'人走了，影子还留在原地。看影子的人，就慢了半拍。'],
['parry','ban_shi','半式',1,'只学半式。半式够挡，全式太慢。'],
['parry','rang_shou','让手',2,'把手让开，力就落空。让不是退。'],
['parry','bu_dong','不动',3,'不动如山。山不挡风，风自己绕。'],
['force','tu_na','吐纳',1,'吸三口，吐两口。多的那口，存着。'],
['force','chang_xi','长息',2,'一口气走完一条长街。走到头，气还没尽。'],
['force','xing_chen','星沉',3,'气沉下去，像星落进砂里。落得越深，起得越猛。'],
['bite','nie_sha','啮砂',1,'牙咬住砂，练的是不松口。'],
['bite','yao_gu','咬骨',2,'咬住就不放。骨头比肉硬，也比肉记得久。'],
['bite','tun_guang','吞光',3,'一口吞掉眼前的光。黑下来的一瞬，谁也看不清谁。']
];
const P={
sword:{a:'剑',w:'WEAPON_TYPE.SWORD',k:'sword',sl:'剑'},
blade:{a:'刀',w:'WEAPON_TYPE.BLADE',k:'blade',sl:'刀'},
staff:{a:'枪',w:'WEAPON_TYPE.STAFF',k:'staff',sl:'枪'},
club:{a:'棍',w:'WEAPON_TYPE.CLUB',k:'club',sl:'棍'},
whip:{a:'鞭',w:'WEAPON_TYPE.WHIP',k:'whip',sl:'鞭'},
unarmed:{a:'拳',w:'',k:'unarmed',sl:'拳'},
throwing:{a:'暗器',w:'WEAPON_TYPE.THROWING',k:'throwing',sl:'暗器'},
dodge:{a:'身法',w:'WEAPON_TYPE.NONE',k:'dodge',sl:'身法'},
parry:{a:'招架',w:'WEAPON_TYPE.NONE',k:'parry',sl:'招架'},
force:{a:'内息',w:'WEAPON_TYPE.NONE',k:'force',sl:'内息'},
bite:{a:'噬咬',w:'WEAPON_TYPE.NONE',k:'bite',sl:'噬咬'}
};
const KEY={sword:'gj',blade:'gj',staff:'gj',club:'gj',whip:'gj',unarmed:'gj',throwing:'gj',dodge:'ds',parry:'zj',force:'max_mp',bite:'gj'};
const KPER={sword:'mz',blade:'mz',staff:'mz',club:'mz',whip:'mz',unarmed:'mz',throwing:'mz',dodge:'mz',parry:'fy',force:'gj',bite:'mz'};
const COEF={1:0.8,2:1.4,3:2.1};
const ACT={
sword:['$N把$W横在身前，脚下不丁不八，照着$n的$l递过去','$N侧身，$W顺着砂面滑出去，落在$n的$l'],
blade:['$N一刀从肩上落下来，砍向$n的$l','$N压腕，$W贴着砂面削过去，抹向$n的$l'],
staff:['$N把$W端平，直直戳向$n的$l','$N抖了一下腕，$W像蛇一样钻向$n的$l'],
club:['$N横过$W，压着风砸向$n的$l','$N抡起$W，一路砸到底，落在$n的$l'],
whip:['$N手腕一抖，$W抽在半空，末梢落在$n的$l','$N绕了一圈，$W从背后卷向$n的$l'],
unarmed:['$N上前半步，一掌推向$n的$l','$N沉肘，拳从下往上打在$n的$l'],
throwing:['$N抬手，几点东西扑向$n的$l','$N袖口一翻，暗光直奔$n的$l'],
dodge:['$N脚下一错，人已经不在原处，$n打了个空','$N顺着风让开半步，$n的力落了空'],
parry:['$N抬手一引，把$n的劲卸到一边','$N架子不动，$n这一下撞在$W上，滑开了'],
force:['$N气息一沉，掌上裹着一层闷劲，压向$n的$l','$N吐出一口长气，气随掌走，撞向$n的$l'],
bite:['$N低头一咬，牙齿扣住$n的$l','$N扑上去，一口咬在$n的$l']
};
const PFM={
sword:'一线',blade:'断口',staff:'定寒',club:'压顶',whip:'缠尾',unarmed:'空手夺',throwing:'落雨',dodge:'残影',parry:'不移',force:'沉星',bite:'吞影'
};
const NEXT={};
for(const [b,id,name,g] of D){ NEXT[b+':'+g]=id; }
let n=0;
for(const [b,id,name,g,desc] of D){
  const upId = NEXT[b+':'+(g+1)] || '';
  const d=p.join(ROOT,b); fs.mkdirSync(d,{recursive:true});
  const info=P[b];
  const gj=(COEF[g]);
  const wline=info.w?`        weapon_type: ${info.w},\n`:'';
  const pfmBlock=g===3?`
this.pfm = {
    burst: {
        name: "${PFM[b]}",
        distime: 9000,
        mp: 18,
        release_time: 0,
${wline}        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，${name}的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.8 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "${name}收式一击，无法招架，伤害为平击的 1.8 倍。";
        }
    }
};
`:`
// 这一录没有独立绝招，靠熟。
`;
  const content=`this.inherits(SKILL);
this.id = "${id}";
this.name = "${name}";
this.grade = ${g};
this.type = SKILL_TYPES.SKILL;
this.desc = "${desc}";
this.upgrade = "${upId}";

this.attack_actions = [
    "${ACT[b][0]}",
    "${ACT[b][1]}"
];
this.can_enables = ["${info.k}"];
this.learn_condition = {
    max_mp: ${[0,30,120,300][g]},
    skill: {
        ${info.k}: ${[0,1,10,20][g]}
    }
};
this.query_prop = function (lv) {
    return { ${KEY[b]}: lv * ${(gj/2).toFixed(1)} };
};
this.query_enable_prop = function (lv) {
    return {
        ${info.k}: {
            ${KEY[b]}: lv * ${gj.toFixed(1)},
            ${KPER[b]}: lv * 0.3${g===3?",\n            bj_per: 2":""}
        }
    };
};
${pfmBlock}
`;
  fs.writeFileSync(p.join(d,id+'.js'),content);
  n++;
}
console.log('生成',n,'本');
