// 自然恢复：原版没有被动回血，打完一场就剩一丝血，只能等死或找药。
// 这里给玩家补一个慢回血：不在战斗、不在忙别的事时，每几秒回一点。
(function () {
    var HP_PER = 8;     // 每次回最大血的百分比
    var MP_PER = 8;     // 内力同理
    var TICK = 4;       // 每几秒判定一次（心跳本身就是 5 秒）

    var old_beat = USER.prototype.heart_beat;
    USER.prototype.heart_beat = function (dt) {
        old_beat.call(this, dt);
        this.__regen_tick = (this.__regen_tick || 0) + 1;
        if (this.__regen_tick % TICK !== 0) return;
        if (!this.is_player) return;
        if (this.hp <= 0 || this.fight_type) return;
        if (this.state) return;
        if (this.hp < this.max_hp) {
            var add = Math.max(1, Math.round(this.max_hp * HP_PER / 100));
            this.add_hp(add);
        }
        if (this.max_mp > 0 && this.mp < this.max_mp) {
            var addm = Math.max(1, Math.round(this.max_mp * MP_PER / 100));
            this.mp = Math.min(this.max_mp, this.mp + addm);
        }
    };
})();
