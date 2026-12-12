import"./modulepreload-polyfill-P2Xu9kJm.js";var e=`/api/admin`;async function t(t,n={}){try{let r={method:`POST`,headers:{"Content-Type":`application/json`},credentials:`include`};n&&Object.keys(n).length>0&&(r.body=JSON.stringify(n));let i=await(await fetch(`${e}/${t}`,r)).json();return i.code===0&&i.result===`权限不足`?(alert(`权限不足，请重新登录`),window.location.href=`/`,null):i}catch(e){return console.error(`API请求失败:`,e),{code:0,result:`网络请求失败`}}}var n={getServerStatus:()=>t(`getServerStatus`),getSeason:()=>t(`getSeason`),getSeasons:()=>t(`getSeasons`),updateSeason:(e,n)=>t(`updateSeason`,{season_id:e,config:n}),switchSeason:(e,n)=>t(`switchSeason`,{season_id:e,status:n}),searchPlayer:e=>t(`searchPlayer`,{keyword:e}),searchSeasonPlayer:(e,n)=>t(`searchSeasonPlayer`,{season_id:e,keyword:n}),getSeasonPlayers:(e,n,r)=>t(`getSeasonPlayers`,{season_id:e,offset:n,limit:r}),getSeasonPlayerData:(e,n)=>t(`getSeasonPlayerData`,{season_id:e,player_id:n}),getPlayerData:e=>t(`getPlayerData`,{player_id:e}),modifyPlayerStats:(e,n)=>t(`modifyPlayerStats`,{player_id:e,stats:n}),sendItemToPlayer:(e,n,r)=>t(`sendItemToPlayer`,{player_id:e,item_path:n,count:r}),kickPlayer:e=>t(`kickPlayer`,{player_id:e}),sendNotice:e=>t(`sendNotice`,{content:e}),getSeasonLeaderboard:(e,n)=>t(`getSeasonLeaderboard`,{season_id:e,type:n}),modifySeasonPlayer:(e,n,r,i)=>t(`modifySeasonPlayer`,{season_id:e,player_id:n,data:r,season_data:i})},r={dashboard:class{constructor(e,t){this.container=e,this.api=t}async render(){this.container.innerHTML=`<div class="loading">加载中...</div>`;let[e,t]=await Promise.all([this.api.getServerStatus(),this.api.getSeason()]),n=e&&e.code===1?e.result:{},r=t&&t.code===1?t.result:{};this.container.innerHTML=`
            <h2 style="margin-bottom:24px">赛季总览</h2>
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="label">服务器状态</div>
                    <div class="value ${n.online?`success`:``}">${n.online?`在线`:`离线`}</div>
                </div>
                <div class="stat-card">
                    <div class="label">在线玩家</div>
                    <div class="value">${n.player_count||0}</div>
                </div>
                <div class="stat-card">
                    <div class="label">当前赛季</div>
                    <div class="value warning">${r.config?r.config.name:`无`}</div>
                </div>
                <div class="stat-card">
                    <div class="label">赛季状态</div>
                    <div class="value ${n.season_active?`success`:``}">${n.season_active?`进行中`:`未开启`}</div>
                </div>
            </div>

            ${r.config?`
            <div class="card">
                <div class="card-header">赛季详情 - ${r.config.name}</div>
                <div class="card-body">
                    <p><strong>主题：</strong>${r.config.theme}</p>
                    <p><strong>描述：</strong>${r.config.desc}</p>
                    <p><strong>开始时间：</strong>${r.config.start_time}</p>
                    <p><strong>结束时间：</strong>${r.config.end_time}</p>
                    <p><strong>剩余时间：</strong>${n.season_remaining||`未知`}</p>
                    <p><strong>经验倍率：</strong>${r.config.rules.exp_rate}x</p>
                    <p><strong>潜能倍率：</strong>${r.config.rules.pot_rate}x</p>
                    <p><strong>掉落倍率：</strong>${r.config.rules.drop_rate}x</p>
                    <p><strong>属性总和：</strong>${r.config.rules.stat_sum}</p>
                    <h4 style="margin-top:16px">赛季门派</h4>
                    <p>${(r.config.families||[]).join(`, `)}</p>
                    <h4 style="margin-top:16px">赛季套装</h4>
                    <p>${(r.config.sets||[]).join(`, `)}</p>
                    <h4 style="margin-top:16px">里程碑</h4>
                    <table class="table">
                        <thead><tr><th>境界</th><th>奖励</th></tr></thead>
                        <tbody>
                            ${(r.config.milestones||[]).map(e=>`
                                <tr>
                                    <td>${e.level}级</td>
                                    <td>${e.reward.title?`称号: `+e.reward.title+` `:``}${e.reward.items?`物品: `+e.reward.items.join(`, `):``}</td>
                                </tr>
                            `).join(``)}
                        </tbody>
                    </table>
                </div>
            </div>
            `:`
            <div class="card">
                <div class="card-body">
                    <p>当前无活跃赛季。请前往「赛季管理」创建或切换赛季。</p>
                </div>
            </div>
            `}

            <div class="card">
                <div class="card-header">快速操作</div>
                <div class="card-body">
                    <div class="btn-group">
                        <button class="btn btn-primary" onclick="document.querySelector('[data-page=season-manager]').click()">赛季管理</button>
                        <button class="btn btn-primary" onclick="document.querySelector('[data-page=player-search]').click()">玩家搜索</button>
                        <button class="btn btn-success" id="btn-send-notice">发送全服公告</button>
                    </div>
                </div>
            </div>
        `;let i=document.getElementById(`btn-send-notice`);i&&i.addEventListener(`click`,()=>{this.showNoticeModal()})}showNoticeModal(){let e=document.getElementById(`modal-overlay`),t=document.getElementById(`modal-content`);t.innerHTML=`
            <div class="modal-header">发送全服公告</div>
            <div class="form-group">
                <label>公告内容</label>
                <textarea class="form-control" id="notice-content" placeholder="输入公告内容..."></textarea>
            </div>
            <div class="btn-group">
                <button class="btn btn-primary" id="btn-confirm-notice">发送</button>
                <button class="btn" onclick="document.getElementById('modal-overlay').style.display='none'">取消</button>
            </div>
        `,e.style.display=`flex`,document.getElementById(`btn-confirm-notice`).addEventListener(`click`,async()=>{let t=document.getElementById(`notice-content`).value;if(!t)return alert(`请输入公告内容`);let n=await this.api.sendNotice(t);n&&n.code===1?(alert(`公告已发送`),e.style.display=`none`):alert(n?n.result:`发送失败`)})}destroy(){}},"player-search":class{constructor(e,t){this.container=e,this.api=t,this.currentSeasonId=1}async render(){let e=await this.api.getSeason();e&&e.code===1&&e.result.config&&(this.currentSeasonId=e.result.config.id),this.container.innerHTML=`
            <h2 style="margin-bottom:24px">玩家搜索</h2>
            <div class="card">
                <div class="card-header">搜索赛季玩家</div>
                <div class="card-body">
                    <div class="search-bar">
                        <input type="text" class="form-control" id="search-keyword" placeholder="输入玩家名称或ID..." />
                        <button class="btn btn-primary" id="btn-search">搜索</button>
                    </div>
                    <div id="search-results"></div>
                </div>
            </div>
            <div class="card">
                <div class="card-header">赛季玩家列表</div>
                <div class="card-body">
                    <div id="player-list"><div class="loading">加载中...</div></div>
                    <div class="pagination" id="pagination"></div>
                </div>
            </div>
        `,document.getElementById(`btn-search`).addEventListener(`click`,()=>this.search()),document.getElementById(`search-keyword`).addEventListener(`keypress`,e=>{e.key===`Enter`&&this.search()}),this.offset=0,this.limit=20,await this.loadPlayers()}async search(){let e=document.getElementById(`search-keyword`).value.trim();if(!e)return;let t=document.getElementById(`search-results`);t.innerHTML=`<div class="loading">搜索中...</div>`;let n=await this.api.searchSeasonPlayer(this.currentSeasonId,e);if(n&&n.code===1){let e=n.result;t.innerHTML=e.length===0?`<p>未找到匹配的玩家</p>`:`
                    <table class="table">
                        <thead>
                            <tr>
                                <th>角色名</th>
                                <th>ID</th>
                                <th>境界</th>
                                <th>状态</th>
                                <th>操作</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${e.map(e=>`
                                <tr>
                                    <td>${e.player_name}</td>
                                    <td>${e.player_id}</td>
                                    <td>${e.level}</td>
                                    <td><span class="tag tag-active">${e.status===1?`正常`:`异常`}</span></td>
                                    <td>
                                        <button class="btn btn-sm btn-primary" onclick="window.__viewPlayer('${e.player_id}')">查看详情</button>
                                    </td>
                                </tr>
                            `).join(``)}
                        </tbody>
                    </table>
                `}else t.innerHTML=`<p>搜索失败: `+(n?n.result:`网络错误`)+`</p>`}async loadPlayers(){let e=document.getElementById(`player-list`),t=await this.api.getSeasonPlayers(this.currentSeasonId,this.offset,this.limit);if(t&&t.code===1){let{players:n,total:r}=t.result;n.length===0?e.innerHTML=`<p>暂无赛季玩家数据</p>`:(e.innerHTML=`
                    <table class="table">
                        <thead>
                            <tr>
                                <th>角色名</th>
                                <th>ID</th>
                                <th>境界</th>
                                <th>状态</th>
                                <th>创建时间</th>
                                <th>操作</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${n.map(e=>`
                                <tr>
                                    <td>${e.player_name}</td>
                                    <td>${e.player_id}</td>
                                    <td>${e.level}</td>
                                    <td><span class="tag tag-active">${e.status===1?`正常`:`异常`}</span></td>
                                    <td>${e.create_time||`-`}</td>
                                    <td>
                                        <button class="btn btn-sm btn-primary" onclick="window.__viewPlayer('${e.player_id}')">查看详情</button>
                                    </td>
                                </tr>
                            `).join(``)}
                        </tbody>
                    </table>
                `,this.renderPagination(r))}window.__viewPlayer=e=>this.viewPlayer(e)}renderPagination(e){let t=document.getElementById(`pagination`),n=Math.ceil(e/this.limit),r=Math.floor(this.offset/this.limit)+1,i=``;i+=`<button ${r<=1?`disabled`:``} onclick="window.__prevPage()">上一页</button>`,i+=`<span style="padding:6px 12px">第${r}页 / 共${n}页 (${e}条)</span>`,i+=`<button ${r>=n?`disabled`:``} onclick="window.__nextPage()">下一页</button>`,t.innerHTML=i,window.__prevPage=()=>{this.offset=Math.max(0,this.offset-this.limit),this.loadPlayers()},window.__nextPage=()=>{this.offset+=this.limit,this.loadPlayers()}}async viewPlayer(e){let t=document.getElementById(`modal-overlay`),n=document.getElementById(`modal-content`);n.innerHTML=`<div class="loading">加载中...</div>`,t.style.display=`flex`;let r=await this.api.getSeasonPlayerData(this.currentSeasonId,e);if(r&&r.code===1){let e=r.result,t=e.data||{},i=e.season_data||{},a=t.prop||[];n.innerHTML=`
                <div class="modal-header">玩家详情 - ${e.player_name}</div>
                <div style="max-height:60vh;overflow-y:auto">
                    <h4>基本信息</h4>
                    <table class="table">
                        <tr><td>角色ID</td><td>${e.player_id}</td></tr>
                        <tr><td>角色名</td><td>${e.player_name}</td></tr>
                        <tr><td>境界</td><td>${e.level}</td></tr>
                        <tr><td>称号</td><td>${e.title||`-`}</td></tr>
                        <tr><td>用户ID</td><td>${e.userid}</td></tr>
                        <tr><td>服务器ID</td><td>${e.sid}</td></tr>
                    </table>

                    <h4 style="margin-top:16px">属性</h4>
                    <table class="table">
                        <tr><td>臂力</td><td>${a[0]||0}</td><td>根骨</td><td>${a[1]||0}</td></tr>
                        <tr><td>身法</td><td>${a[2]||0}</td><td>悟性</td><td>${a[3]||0}</td></tr>
                        <tr><td>气血</td><td>${a[11]||0}</td><td>内力</td><td>${a[12]||0}</td></tr>
                        <tr><td>经验</td><td>${a[7]||0}</td><td>潜能</td><td>${a[8]||0}</td></tr>
                        <tr><td>金钱</td><td>${a[14]||0}</td><td>元宝</td><td>${a[17]||0}</td></tr>
                    </table>

                    <h4 style="margin-top:16px">赛季数据</h4>
                    <table class="table">
                        <tr><td>赛季经验</td><td>${i.season_exp||0}</td></tr>
                        <tr><td>赛季积分</td><td>${i.season_score||0}</td></tr>
                        <tr><td>已领取里程碑</td><td>${(i.milestones_claimed||[]).join(`, `)||`无`}</td></tr>
                    </table>

                    <h4 style="margin-top:16px">物品栏</h4>
                    <p>物品数量: ${(t.items||[]).length}</p>
                    <p>装备数量: ${(t.eq||[]).filter(e=>e).length}</p>
                    <p>仓库数量: ${(t.stores||[]).length}</p>

                    <h4 style="margin-top:16px">技能</h4>
                    <p>技能数量: ${t.skills?Object.keys(t.skills).length:0}</p>
                </div>
                <div class="btn-group" style="margin-top:20px">
                    <button class="btn btn-primary" onclick="window.__editPlayer('${e.player_id}')">修改属性</button>
                    <button class="btn btn-success" onclick="window.__sendItem('${e.player_id}')">发送物品</button>
                    <button class="btn btn-danger" onclick="window.__kickPlayer('${e.player_id}')">踢出游戏</button>
                    <button class="btn" onclick="document.getElementById('modal-overlay').style.display='none'">关闭</button>
                </div>
            `,window.__editPlayer=e=>this.showEditModal(e),window.__sendItem=e=>this.showSendItemModal(e),window.__kickPlayer=async e=>{if(!confirm(`确定要踢出该玩家吗？`))return;let t=await this.api.kickPlayer(e);alert(t&&t.code===1?`已踢出`:t?t.result:`操作失败`)}}else n.innerHTML=`<div class="modal-header">错误</div><p>${r?r.result:`加载失败`}</p>`}showEditModal(e){let t=document.getElementById(`modal-overlay`),n=document.getElementById(`modal-content`);n.innerHTML=`
            <div class="modal-header">修改玩家属性 - ${e}</div>
            <div class="form-group">
                <label>经验</label>
                <input type="number" class="form-control" id="edit-exp" />
            </div>
            <div class="form-group">
                <label>潜能</label>
                <input type="number" class="form-control" id="edit-pot" />
            </div>
            <div class="form-group">
                <label>金钱</label>
                <input type="number" class="form-control" id="edit-money" />
            </div>
            <div class="form-group">
                <label>元宝</label>
                <input type="number" class="form-control" id="edit-cash" />
            </div>
            <div class="btn-group">
                <button class="btn btn-primary" id="btn-save-stats">保存</button>
                <button class="btn" onclick="document.getElementById('modal-overlay').style.display='none'">取消</button>
            </div>
        `,document.getElementById(`btn-save-stats`).addEventListener(`click`,async()=>{let n={},r=document.getElementById(`edit-exp`).value,i=document.getElementById(`edit-pot`).value,a=document.getElementById(`edit-money`).value,o=document.getElementById(`edit-cash`).value;r&&(n.exp=parseInt(r)),i&&(n.pot=parseInt(i)),a&&(n.money=parseInt(a)),o&&(n.cash_money=parseInt(o));let s=await this.api.modifyPlayerStats(e,n);s&&s.code===1?(alert(`属性已修改`),t.style.display=`none`):alert(s?s.result:`修改失败`)})}showSendItemModal(e){let t=document.getElementById(`modal-overlay`),n=document.getElementById(`modal-content`);n.innerHTML=`
            <div class="modal-header">发送物品 - ${e}</div>
            <div class="form-group">
                <label>物品路径</label>
                <input type="text" class="form-control" id="send-item-path" placeholder="例如: eq/season/s1_dragon_sword" />
            </div>
            <div class="form-group">
                <label>数量</label>
                <input type="number" class="form-control" id="send-item-count" value="1" />
            </div>
            <div class="btn-group">
                <button class="btn btn-primary" id="btn-send-item">发送</button>
                <button class="btn" onclick="document.getElementById('modal-overlay').style.display='none'">取消</button>
            </div>
        `,document.getElementById(`btn-send-item`).addEventListener(`click`,async()=>{let n=document.getElementById(`send-item-path`).value.trim(),r=parseInt(document.getElementById(`send-item-count`).value)||1;if(!n)return alert(`请输入物品路径`);let i=await this.api.sendItemToPlayer(e,n,r);i&&i.code===1?(alert(`物品已发送`),t.style.display=`none`):alert(i?i.result:`发送失败`)})}destroy(){}},"season-manager":class{constructor(e,t){this.container=e,this.api=t}async render(){this.container.innerHTML=`<div class="loading">加载中...</div>`;let[e,t]=await Promise.all([this.api.getSeasons(),this.api.getSeason()]),n=e&&e.code===1?e.result:[],r=t&&t.code===1?t.result:{};this.container.innerHTML=`
            <h2 style="margin-bottom:24px">赛季管理</h2>

            <div class="card">
                <div class="card-header">当前赛季</div>
                <div class="card-body">
                    ${r.current?`
                        <p><strong>赛季ID：</strong>${r.current.season_id}</p>
                        <p><strong>状态：</strong><span class="tag ${r.current.status===`active`?`tag-active`:`tag-ended`}">${r.current.status===`active`?`进行中`:`已结束`}</span></p>
                        <p><strong>最后更新：</strong>${r.current.last_updated}</p>
                        ${r.config?`<p><strong>赛季名称：</strong>${r.config.name}</p>`:``}
                    `:`<p>无当前赛季配置</p>`}
                </div>
            </div>

            <div class="card">
                <div class="card-header">赛季列表</div>
                <div class="card-body">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>名称</th>
                                <th>主题</th>
                                <th>开始时间</th>
                                <th>结束时间</th>
                                <th>操作</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${n.map(e=>`
                                <tr>
                                    <td>${e.id}</td>
                                    <td>${e.name}</td>
                                    <td>${e.theme}</td>
                                    <td>${e.start_time}</td>
                                    <td>${e.end_time}</td>
                                    <td>
                                        <div class="btn-group">
                                            <button class="btn btn-sm btn-primary" onclick="window.__switchSeason(${e.id})">切换到此赛季</button>
                                            <button class="btn btn-sm btn-success" onclick="window.__editSeason(${e.id})">编辑配置</button>
                                            <button class="btn btn-sm" onclick="window.__viewSeasonPlayers(${e.id})">查看玩家</button>
                                        </div>
                                    </td>
                                </tr>
                            `).join(``)}
                        </tbody>
                    </table>
                </div>
            </div>
        `,window.__switchSeason=e=>this.switchSeason(e),window.__editSeason=e=>this.editSeason(e),window.__viewSeasonPlayers=e=>this.viewSeasonPlayers(e)}async switchSeason(e){if(!confirm(`确定要切换到赛季 ${e} 吗？这将更改当前活跃赛季。`))return;let t=await this.api.switchSeason(e,`active`);t&&t.code===1?(alert(`赛季已切换`),this.render()):alert(t?t.result:`切换失败`)}async editSeason(e){let t=document.getElementById(`modal-overlay`),n=document.getElementById(`modal-content`);n.innerHTML=`<div class="loading">加载中...</div>`,t.style.display=`flex`;let r=await this.api.getSeason(),i=null;if(r&&r.code===1&&r.result.config&&r.result.config.id===e&&(i=r.result.config),!i){let t=await this.api.getSeasons();if(t&&t.code===1){let n=t.result.find(t=>t.id===e);n&&(i=n)}}i?(n.innerHTML=`
            <div class="modal-header">编辑赛季配置 - ${i.name||`赛季`+e}</div>
            <div class="form-group">
                <label>赛季配置 (JSON)</label>
                <textarea class="form-control json-editor" id="season-config-json">${JSON.stringify(i,null,2)}</textarea>
            </div>
            <div class="btn-group">
                <button class="btn btn-primary" id="btn-save-season">保存</button>
                <button class="btn" onclick="document.getElementById('modal-overlay').style.display='none'">取消</button>
            </div>
        `,document.getElementById(`btn-save-season`).addEventListener(`click`,async()=>{try{let n=JSON.parse(document.getElementById(`season-config-json`).value),r=await this.api.updateSeason(e,n);r&&r.code===1?(alert(`赛季配置已保存`),t.style.display=`none`,this.render()):alert(r?r.result:`保存失败`)}catch(e){alert(`JSON格式错误: `+e.message)}})):n.innerHTML=`<div class="modal-header">错误</div><p>无法加载赛季配置</p>`}async viewSeasonPlayers(e){let t=document.getElementById(`modal-overlay`),n=document.getElementById(`modal-content`);n.innerHTML=`<div class="loading">加载中...</div>`,t.style.display=`flex`;let r=await this.api.getSeasonPlayers(e,0,100);if(r&&r.code===1){let{players:t,total:i}=r.result;n.innerHTML=`
                <div class="modal-header">赛季 ${e} 玩家列表 (共${i}人)</div>
                <div style="max-height:60vh;overflow-y:auto">
                    ${t.length===0?`<p>暂无玩家数据</p>`:`
                    <table class="table">
                        <thead>
                            <tr><th>角色名</th><th>ID</th><th>境界</th><th>状态</th></tr>
                        </thead>
                        <tbody>
                            ${t.map(e=>`
                                <tr>
                                    <td>${e.player_name}</td>
                                    <td>${e.player_id}</td>
                                    <td>${e.level}</td>
                                    <td><span class="tag tag-active">${e.status===1?`正常`:`异常`}</span></td>
                                </tr>
                            `).join(``)}
                        </tbody>
                    </table>
                    `}
                </div>
                <div class="btn-group" style="margin-top:16px">
                    <button class="btn" onclick="document.getElementById('modal-overlay').style.display='none'">关闭</button>
                </div>
            `}else n.innerHTML=`<div class="modal-header">错误</div><p>${r?r.result:`加载失败`}</p>`}destroy(){}}},i=null;function a(e){document.querySelectorAll(`.menu-item`).forEach(t=>{t.classList.toggle(`active`,t.dataset.page===e)});let t=document.getElementById(`page-content`);i&&i.destroy&&i.destroy();let a=r[e];a&&(i=new a(t,n),i.render())}document.querySelectorAll(`.menu-item`).forEach(e=>{e.addEventListener(`click`,t=>{t.preventDefault(),a(e.dataset.page)})}),a(`dashboard`);