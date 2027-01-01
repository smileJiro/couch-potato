import{A as o,B as e,C,D as tt,E as i,F as a,G as t,H as s,I as c,J as l,K as u,L as d,M as f,N,O,P,R as n,S,T as ee,U as te,V as ne,W as re,_ as ie,a as ae,b as oe,c as se,d as ce,f as le,g as ue,h as de,i as et,j as r,k as nt,l as rt,m as it,n as at,o as ot,p as st,q,r as ct,s as y,t as lt,u as ut,v,w as dt,x as en,y as tn,z as nn}from"./index-DlEqeCZb.js";var x=class extends Error{};function rn(e,t){let n=e.toLowerCase(),r=e=>e.includes(n)||e&&n.includes(e)?.5:function(e,t){let n=Array.from({length:t.length+1},(e,t)=>t);for(let r=1;r<=e.length;r++){let i=[r];for(let a=1;a<=t.length;a++)i[a]=Math.min(n[a]+1,i[a-1]+1,n[a-1]+(e[r-1]===t[a-1]?0:1));n=i}return n[t.length]}(n,e),i=t.map(e=>({c:e,d:Math.min(r(e.id.toLowerCase()),r(e.name.replace(/\s/g,``)))})).filter(({d:e})=>e<=Math.max(2,n.length/3)).sort((e,t)=>e.d-t.d).slice(0,3);return i.length?` 혹시 ${i.map(({c:e})=>e.id===e.name?e.id:`${e.id}(${e.name})`).join(`, `)}?`:``}var _=e=>[...e].map(({id:e,name:t})=>({id:e,name:t})),g=e=>e.replace(/\s/g,``).toLowerCase();function w(e,t,n){let r=t.find(t=>g(t.id)===g(e))??t.find(t=>g(t.name)===g(e));if(r)return r;throw new x(`${n}에 "${e}"은(는) 없어요.${rn(e,t)}`)}var an=e=>{throw new x(`${e}을(를) 적어 주세요.`)};function T(e,t,n,{or:r,whole:i=!1,quick:a=[],words:o={},blank:s}={}){let c=r!==void 0||s!==void 0;return{label:e,range:[`${t}~${n}`,...Object.keys(o)].join(` 또는 `),field:{type:`number`,min:t,max:n,step:i?1:.1,quick:[...a.map(String),...Object.keys(o)]},blank:c?s??String(r):null,options:()=>Object.entries(o).map(([e,{name:t}])=>({id:e,name:t})),read(a,s){if(a===null)return c?r:an(e);let l=Object.hasOwn(o,a)?o[a].value(s):Number(a);if(a.trim()===``||!Number.isFinite(l)||l<t||l>n||i&&!Number.isInteger(l))throw new x(`${e} "${a}"은(는) ${t}부터 ${n}까지의 ${i?`정수`:`수`}여야 해요.`);return l}}}function E(e,t,{or:n,blank:r}={}){let i=n!==void 0||r!==void 0;return{label:e,range:e,field:{type:`pick`},blank:i?r??String(n):null,options:t,read:(r,a)=>r===null?i?n:an(e):w(r,t(a),e).id}}function D(e,t,n){return{label:e,range:`${e},…`,field:{type:`text`},blank:n,options:t,read:(n,r)=>n?.split(`,`).filter(Boolean).map(n=>w(n,t(r),e).id)}}var on=[{id:`on`,name:`켜기`},{id:`off`,name:`끄기`}],sn=()=>({label:`켜고 끄기`,range:`on 또는 off`,field:{type:`flip`},blank:`반대로`,options:()=>on,read:e=>e===null?void 0:w(e,on,`켜고 끄기`).id===`on`});function cn(e,{blank:t,rest:n=!1,options:r=()=>[]}={}){return{label:e,range:e,field:{type:`text`},blank:t??null,rest:n,options:r,read:n=>n??(t===void 0?an(e):void 0)}}var ln={lou:{name:`루`,at:({game:e})=>e.player.position},core:{name:`지킬 곳`,at:({game:e})=>e.world.stage.core}},un=/^ahead:(\d+(?:\.\d+)?)$/,dn=/^@(-?[\d.]+),(-?[\d.]+)$/,er=/^[a-z]+:(\d+),(\d+)(?:,\d)?$/,tr=/^(\d+),(\d+)$/;function m(e=`자리`,t=`aim`){let n=({game:e})=>[...e.world.stage.spawns.keys()].map(t=>({id:t,name:`입구 ${e.world.stage.json.entrances[t]}`})),r=e=>[{id:`aim`,name:`커서`},...Object.entries(ln).map(([e,{name:t}])=>({id:e,name:t})),{id:`ahead:4`,name:`루 앞 4m`},...n(e)];return{label:e,range:`aim, lou, core, 입구 번호, ahead:4, 열,줄`,field:{type:`text`},blank:t,options:r,read(n,i){n??=t;let{player:a,world:{stage:o}}=i.game,s=(e,t)=>o.tile(Number(e),Number(t))??(()=>{throw new x(`${e},${t}은(는) 맵 밖이에요. 이 맵은 ${o.cols}열 ${o.rows}줄이에요.`)})(),c=dn.exec(n);if(c)return{x:Number(c[1]),z:Number(c[2])};if(c=er.exec(n)){let e=s(c[1],c[2]);return{x:e.x,z:e.z,tile:e,key:n}}if(c=tr.exec(n)){let e=s(c[1],c[2]);return{x:e.x,z:e.z,tile:e}}if(c=un.exec(n)){let e=i.yaw;return{x:a.position.x+Math.sin(e)*Number(c[1]),z:a.position.z+Math.cos(e)*Number(c[1])}}let{id:l}=w(n,r(i),e);if(Object.hasOwn(ln,l)){let{x:e,z:t}=ln[l].at(i);return{x:e,z:t}}let u=o.spawns.get(l);if(u){let e=u[u.length>>1];return{x:e.x,z:e.z,tile:e,gate:l}}let d=i.aim();if(!d)throw new x(`커서가 아무것도 가리키지 않아요. 바닥이나 벽을 겨누거나 자리를 적어 주세요.`);return{x:d.point.x+d.normal.x*.3,z:d.point.z+d.normal.z*.3,hit:d}}}}function k(e){return{...e,args:e.args??{},run:(t,n)=>e.run(t,n)}}function A(e){let{id:t,name:n}=e;return{...e,holds:!0,args:{on:sn()},run(r,i){let a=i.on??!r.holds.has(t);return a?r.holds.put({id:t,line:`${t} on`,text:n,start:()=>e.hold(r)}):r.holds.drop(t),`${n} ${a?`켰어요`:`껐어요`}`},state:({holds:e})=>e.get(t)?.text??null}}function nr(e){let{id:t,off:n}=e;return{...e,holds:!0,args:{value:e.value},run(r,i){let a=i.value;return a===n?r.holds.drop(t):r.holds.put({id:t,line:`${t} ${a}`,text:e.text(a),start:()=>e.hold(r,a)}),e.text(a)},state:({holds:e})=>e.get(t)?.text??null}}var j=(e,t,n)=>({name:e,order:t,cheats:n}),M=`cheat`,rr=class extends dt{jobs=new Set;fixedUpdate(e){for(let t of[...this.jobs])t(e)}};function p(e,t){let{jobs:n}=e.system(rr)??e.addSystem(new rr);return n.add(t),()=>{n.delete(t)}}var h=({world:e})=>e.tagged(`enemy`),ir=[{id:`all`,name:`모두`},{id:`aim`,name:`커서에 가장 가까운 적`},{id:`boss`,name:`보스`},{id:`half`,name:`하나 걸러 하나`}];function F(e,t){let n=h(e.game);if(t===`all`)return n;if(t===`boss`)return n.filter(e=>e.tags.has(`boss`));if(t===`half`)return n.filter((e,t)=>t%2==0);let r=e.aim()?.point??e.game.player.position;return[...n].sort((e,t)=>O(e.position,r)-O(t.position,r)).slice(0,1)}function ar({player:e,world:t}){if(!t.tagged(`held`).length)return;let{current:n}=e.get(y);n.detachFrom(e),n.attachTo(e)}function or(e,t=h(e)){ar(e);let n=t.filter(e=>e.tags.has(`enemy`));for(let e of n){let t=e.get(v);t.hp=Math.min(t.hp,1),e.events.emit(`damageRequest`,{amount:1e9,source:M})}return n.length}function sr(e){ar(e);let t=h(e);for(let n of t)n.tags.delete(`enemy`),e.world.destroy(n);return e.world.sweep(),t.length}var cr=({world:e},t,n)=>{let r=e.stage.tileAt(t,n);return!!r?.walkable&&Number.isFinite(e.system(S).distanceOf(r))},lr=1.2;function ur(e,{x:t,z:n},r,i){let{player:a,world:{stage:o}}=e,s=i*2+.15,c=o.groundAt(t,n),l=(t,n)=>[[0,0],[i,0],[-i,0],[0,i],[0,-i]].every(([r,i])=>cr(e,t+r,n+i))&&O(a.position,{x:t,z:n})>lr+i&&Math.abs(o.groundAt(t,n)-c)<1.5,u=[];for(let e=0;u.length<r&&e*s<40;e++){let i=e?Math.floor(Math.PI*2*e*s/s):1;for(let a=0;a<i&&u.length<r;a++){let r=a/i*Math.PI*2,[o,c]=[t+Math.sin(r)*e*s,n+Math.cos(r)*e*s];l(o,c)&&u.push({x:o,z:c})}}if(!u.length){let r=e.world.system(S).nearest({x:t,y:c,z:n});u.push({x:r.x,z:r.z})}return Array.from({length:r},(e,t)=>u[t%u.length])}function dr(e,t,n){let{game:r,host:i}=e,{gates:a,world:o}=r,{data:s,stage:c}=o;n.gate&&a.isClosed(n.gate)&&a.open(n.gate);let l=t.flatMap(({enemy:e,count:t})=>Array.from({length:t},()=>e)),u=ur(r,n,l.length,Math.max(...l.map(e=>s.enemy(e).radius))),d=n.gate??[...c.spawns.keys()][0];return l.map((e,t)=>{let{x:r,z:a}=u[t],l={x:r,y:c.groundAt(r,a)+.1,z:a},f=o.spawn(ot(o,e,l));return s.bosses.has(e)?(o.bus.emit(`bossArrived`,{actor:f,spawn:d}),n.gate||i.screen?.session.cutFilm()):n.gate&&o.bus.emit(`enemySummoned`,{actor:f,at:l,spawn:d}),f})}function ei(e){let t=e.get(en);t.body.setTranslation({x:e.position.x,y:e.position.y+t.height/2,z:e.position.z},!0),t.body.setLinvel({x:0,y:0,z:0},!0)}function ti({waves:e}){if(e.phase===`won`||e.phase===`lost`)throw new x(`이미 끝난 판이에요. restart로 다시 여세요.`)}var ni=({data:e})=>_(e.enemies.values()),ri=({data:e})=>[...e.enemies.values()].filter(({abilities:t,id:n})=>!t.includes(`boss`)&&![...e.bosses.values()].some(e=>e.litter===n)).map(({id:e})=>e),ii={id:`mix`,name:`섞어서`},ai=.5,oi=()=>E(`누구`,()=>ir,{or:`all`}),si=j(`적`,40,[k({id:`spawn`,name:`적 부르기`,help:`커서 자리나 입구에 적을 부른다. 입구로 부른 보스는 등장 컷씬까지 나온다. 싸우는 중에 보스가 쓰러지면 규칙대로 판을 이긴다`,args:{enemy:E(`적`,ni),count:T(`마리`,1,200,{or:1,whole:!0}),at:m()},run(e,{enemy:t,count:n,at:r}){return dr(e,[{enemy:t,count:n}],r),`${e.data.enemy(t).name} ${n}마리`},state:({game:e})=>`${h(e).length}마리`,tried:{line:`spawn fluff_big 10 1`,then:({game:e})=>h(e).length===10&&h(e).every(t=>e.gates.entranceOf(t)===`1`)}}),k({id:`crowd`,name:`섞어 부르기`,help:`여러 종류를 돌아가며 한꺼번에 부른다. 종류를 비우면 보스가 아닌 모든 적이다. 무리의 성능과 그림을 볼 때 쓴다`,args:{count:T(`마리`,1,200,{or:24,whole:!0,quick:[24,40,80]}),at:m(`자리`,`ahead:8`),kinds:D(`적`,ni,`보스 빼고 모두`)},run(e,{count:t,at:n,kinds:r=ri(e)}){return dr(e,Array.from({length:t},(e,t)=>({enemy:r[t%r.length],count:1})),n),`${r.length}종류 ${t}마리`},tried:{line:`crowd 40`,then:({game:e})=>h(e).length===40&&new Set(h(e).map(e=>e.typeId)).size>8}}),k({id:`lineup`,name:`줄 세우기`,help:`종류마다 하나씩 루 앞에 멈춰 세운다. 생김새를 견줄 때 쓴다. freeze off로 풀어 준다`,args:{kinds:D(`적`,ni,`보스 빼고 모두`),far:T(`거리`,2,20,{or:5})},run(e,{kinds:t=ri(e),far:n}){let{game:{player:{position:r}},yaw:i}=e,[a,o]=[{x:Math.sin(i),z:Math.cos(i)},{x:-Math.cos(i),z:Math.sin(i)}];return t.forEach((s,c)=>{let[l,u]=[c%6,Math.floor(c/6)],d=(l-(Math.min(6,t.length-u*6)-1)/2)*2,f={x:r.x+a.x*(n+u*2.4)+o.x*d,z:r.z+a.z*(n+u*2.4)+o.z*d};for(let t of dr(e,[{enemy:s,count:1}],ur(e.game,f,1,.3)[0]))t.yaw=i+Math.PI}),e.run(`freeze on`),`${t.length}종류를 세웠어요`},tried:{line:`lineup fluff_big,pudding; step 120`,then:({game:e})=>h(e).length===2&&h(e).every(e=>e.tags.has(`still`))}}),A({id:`freeze`,name:`적 세우기`,help:`적을 그 자리에 멈춰 세운다. 새로 나온 적도 선다. 맞고 쓰러지는 것은 그대로다`,hold({game:e}){let{world:t}=e,n=()=>{for(let t of h(e))t.tags.add(C)};n();let r=[t.bus.on(`actorSpawned`,({actor:e})=>{e.kind===`enemy`&&e.tags.add(C)}),p(t,()=>{n();for(let e of[...t.tagged(C)])e.tags.has(`enemy`)?ei(e):e.tags.delete(C)})];return()=>{for(let e of r)e();for(let e of[...t.tagged(C)])e.tags.delete(C)}},tried:{line:`spawn fluff_small 3 1; step 30; freeze on; tp core; step 120`,then:({game:e})=>h(e).length===3&&h(e).every(e=>Math.hypot(e.position.x-e.prevPosition.x,e.position.z-e.prevPosition.z)<1e-6)}}),A({id:`undying`,name:`적 죽지 않기`,help:`적이 맞기는 해도 체력이 바로 다시 찬다. 무리를 그대로 두고 오래 볼 때 쓴다`,hold({game:e}){let{world:t}=e,n=new Map,r=e=>{let t=e.get(v);n.set(e,e.get(tn).add(oe.last,e=>Math.min(e,Math.max(0,t.hp-1))))};h(e).forEach(r);let i=[t.bus.on(`actorSpawned`,({actor:e})=>{e.kind===`enemy`&&r(e)}),t.bus.on(`actorRemoved`,({actor:e})=>n.delete(e)),p(t,()=>{for(let e of n.keys()){let{hp:t,maxHp:n}=e.get(v);t<n&&e.events.emit(`healRequest`,{amount:n})}})];return()=>{for(let e of[...i,...n.values()])e()}},tried:{line:`undying on; spawn fluff_small 3 1; hurt 9999; step 1`,then:({game:e})=>h(e).length===3&&h(e).every(e=>e.get(v).hp===e.get(v).maxHp)}}),k({id:`status`,name:`상태 걸기`,help:`적에게 상태를 건다. 보스에게는 규칙대로 그로기 게이지로 쌓인다`,args:{status:E(`상태`,({data:e})=>[..._(ee.map(t=>e.statuses.row(t))),ii]),who:oi(),seconds:T(`초`,.1,999,{blank:`상태마다 다름`})},run(e,{status:t,who:n,seconds:r}){let i=F(e,n),a=i.filter((e,n)=>{let i=t===ii.id?ee[n%ee.length]:t;return e.events.emit(`statusRequest`,{kind:i,source:M,...r?{duration:r}:{},...i===`slow`?{amount:ai}:{}}),e.get(ie).has(i)});return`${i.length}마리 가운데 ${a.length}마리에게 걸렸어요`},tried:{line:`spawn fluff_big 3 1; status wet`,then:({game:e})=>h(e).every(e=>e.get(ie).has(`wet`))}}),k({id:`hp`,name:`체력 바꾸기`,help:`체력을 최대의 몇 퍼센트로 맞춘다. 보스의 고비는 다음에 맞을 때 넘는다`,args:{percent:T(`%`,1,100,{quick:[1,30,50,100]}),who:E(`누구`,()=>[...ir,{id:`lou`,name:`루`},{id:`core`,name:`지킬 곳`}],{or:`all`})},run(e,{percent:t,who:n}){let{core:r,player:i}=e.game,a=n===`lou`?[i]:n===`core`?[r]:F(e,n);for(let e of a){let n=e.get(v);n.alive&&(n.hp=n.maxHp*t/100,e.events.emit(`healthChanged`,{hp:n.hp,maxHp:n.maxHp}))}return`${a.length}명의 체력을 ${t}%로`},tried:{line:`spawn fluff_big 2 1; hp 50; hp 10 core`,then:({game:e})=>h(e).every(e=>{let t=e.get(v);return t.hp===t.maxHp/2})&&e.core.get(v).hp===e.core.get(v).maxHp/10}}),k({id:`hurt`,name:`때리기`,help:`적에게 피해를 준다. 막기와 상태의 배율을 평소처럼 거친다. 속성을 적으면 불과 냉기처럼 닿는다`,args:{amount:T(`피해`,0,99999,{or:50}),who:oi(),element:E(`속성`,({data:e})=>[...new Set([...e.traps.values()].map(e=>e.element).filter(Boolean))].map(e=>({id:e,name:e})),{blank:`없음`})},run(e,{amount:t,who:n,element:r}){let i=F(e,n);for(let e of i)e.events.emit(`damageRequest`,{amount:t,source:M,element:r});return`${i.length}마리에게 ${t}`},tried:{line:`spawn fluff_big 2 1; hurt 20`,then:({game:e})=>h(e).every(e=>{let t=e.get(v);return t.maxHp-t.hp===20})}}),k({id:`fling`,name:`날리기`,help:`적을 커서가 보는 쪽으로 날려 보낸다. 무거우면 덜 날아가고 보스는 날지 않는다`,args:{power:T(`세기 (m/s)`,1,40,{or:9}),who:oi()},run(e,{power:t,who:n}){let r=F(e,n);for(let n of r)n.events.emit(`launchRequest`,{velocity:{x:Math.sin(e.yaw)*t,y:t*.8,z:Math.cos(e.yaw)*t},source:M});return`${r.length}마리를 날렸어요`},tried:{line:`spawn fluff_small 2 1; fling; step 6`,then:({game:e})=>h(e).every(t=>t.position.y>e.world.stage.groundAt(t.position.x,t.position.z)+.3)}}),k({id:`kill`,name:`쓰러뜨리기`,help:`적을 쓰러뜨린다. 골드와 처치는 평소처럼 센다. 아직 나오지 않은 적은 그대로 온다`,args:{who:oi()},run:(e,{who:t})=>`${or(e.game,F(e,t))}마리를 쓰러뜨렸어요`,tried:{line:`spawn fluff_big 4 1; setgold 0; kill`,then:({game:e})=>!h(e).length&&e.economy.coins>0}}),k({id:`clear`,name:`적 지우기`,help:`나와 있는 적을 없앤다. 골드도 처치도 없다`,run:({game:e})=>`${sr(e)}마리를 지웠어요`,tried:{line:`spawn fluff_big 4 1; setgold 0; clear`,then:({game:e})=>!h(e).length&&e.economy.coins===0}})]),I=Math.PI/180,ci=e=>`${Math.round((e/I%360+360)%360)}도`,li=j(`루`,50,[A({id:`god`,name:`무적`,help:`루가 다치지 않는다. 밀리고 느려지는 것은 그대로다`,hold:({game:{player:e}})=>e.get(tn).add(oe.last,()=>0),tried:{line:`god on; hurtlou 50`,then:({game:e})=>e.player.get(v).hp===e.player.get(v).maxHp}}),A({id:`safecore`,name:`지킬 곳 무적`,help:`적이 닿아도 지킬 곳의 체력이 줄지 않는다. 닿은 적은 평소처럼 사라진다`,hold({game:{core:e}}){let t=e.add(new tn);return t.add(oe.last,()=>0),()=>e.remove(t)},tried:{line:`safecore on; spawn fluff_small 3 core; step 120`,then:({game:e})=>e.core.get(v).hp===e.core.get(v).maxHp&&!e.world.tagged(`enemy`).length}}),k({id:`hurtlou`,name:`루 때리기`,help:`루에게 피해를 준다. 100이면 기절한다`,args:{amount:T(`피해`,1,9999,{or:30,quick:[30,100]})},run({game:{player:e}},{amount:t}){return e.events.emit(`damageRequest`,{amount:t,source:M}),`루의 체력 ${Math.ceil(e.get(v).hp)}`},state:({game:e})=>`체력 ${Math.ceil(e.player.get(v).hp)}`,tried:{line:`hurtlou 999`,then:({game:e})=>e.player.tags.has(`down`)}}),A({id:`nowait`,name:`기다림 없애기`,help:`무기의 스킬과 물통이 바로 다시 찬다`,hold:({game:{player:e,world:t}})=>p(t,()=>{let{current:t}=e.get(y);t.cooldown>0&&t.refresh(),e.get(se)?.fill()}),tried:{line:`weapon water_gun; nowait on; step 30; use 60; use 1`,then:({game:e})=>e.player.get(y).current.cooldown===0&&e.world.tagged(`puddle`).length>0}}),k({id:`use`,name:`스킬 쓰기`,help:`든 무기의 고유 스킬을 쓰고 이만큼 보낸다`,args:{steps:T(`걸음`,0,600,{or:1,whole:!0})},run({game:{player:e},host:t},{steps:n}){return e.get(le).skill=!0,t.advance(n),`스킬을 썼어요`},tried:{line:`weapon water_gun; step 30; use 60`,then:({game:e})=>e.player.get(y).current.cooldown>0}}),nr({id:`louspeed`,name:`루의 빠르기`,help:`걷고 달리는 빠르기에 곱한다. 1이면 보통이다`,value:T(`배`,.2,5,{or:1,quick:[.5,1,2,3]}),off:1,text:e=>`루 ${e}배`,hold({game:{player:e}},t){return e.events.emit(`paceChanged`,{by:M,factor:t}),()=>e.events.emit(`paceChanged`,{by:M,factor:1})},tried:{line:`louspeed 2`,then:({holds:e})=>e.has(`louspeed`)}}),k({id:`tp`,name:`순간 이동`,help:`루를 옮긴다. 방향을 적으면 그쪽을 본다 (0 남, 90 동, 180 북, 270 서)`,args:{at:m(),yaw:T(`방향(도)`,-360,360,{blank:`그대로`})},run(e,{at:t,yaw:n}){let{game:{player:r,world:i},host:a}=e,{stage:o}=i,{x:s,z:c}=o.tileAt(t.x,t.z)?.walkable?t:i.system(S).nearest({x:t.x,y:o.groundAt(t.x,t.z),z:t.z});r.events.emit(`teleportRequest`,{x:s,z:c}),n!==void 0&&(r.yaw=n*I,a.screen&&(a.screen.session.rig.yaw=n*I));let l=o.tileAt(s,c);return`${l.col},${l.row} 칸`},state:({game:{player:{position:{x:e,z:t}},world:{stage:n}}})=>{let r=n.tileAt(e,t);return r?`${r.col},${r.row}`:null},tried:{line:`tp core 90`,then:({game:{player:e,world:{stage:t}}})=>Math.hypot(e.position.x-t.core.x,e.position.z-t.core.z)<6&&Math.abs(e.yaw-Math.PI/2)<1e-6}}),k({id:`look`,name:`바라보기`,help:`시점을 그곳이 화면 가운데에 오게 돌린다. 커서로 겨누는 명령과 함정 놓기를 이어서 쓴다`,needs:`screen`,harmless:!0,args:{at:m(`자리`,`core`),up:T(`바닥에서 높이 (m)`,-2,10,{or:.5})},run({screen:{session:e},game:{world:t}},{at:n,up:r}){let{rig:i}=e,a={x:n.x,y:t.stage.groundAt(n.x,n.z)+r,z:n.z};if(i.loose){let{x:e,y:t,z:n}=i.camera.position;Object.assign(i,{yaw:Math.atan2(a.x-e,a.z-n),pitch:Math.atan2(t-a.y,Math.hypot(a.x-e,a.z-n))})}else for(let e=0;e<3;e++)Object.assign(i,i.facing(a,0,0,Math.PI/4)),i.update(.5,1,0);return`${ci(i.yaw)}를 봐요`},tried:{line:`look core`,then:({screen:{session:{rig:e}},game:{player:t,world:{stage:{core:n}}}})=>Math.cos(e.yaw-Math.atan2(n.x-t.position.x,n.z-t.position.z))>.7}}),k({id:`turn`,name:`시점 정하기`,help:`시점을 도로 정한다. 0이 남쪽, 90이 동쪽이고, 높이는 클수록 내려다본다`,needs:`screen`,harmless:!0,args:{yaw:T(`방향(도)`,-360,360),pitch:T(`높이(도)`,-60,80,{blank:`그대로`})},run({screen:{session:{rig:e}}},{yaw:t,pitch:n}){return e.yaw=t*I,n!==void 0&&(e.pitch=n*I),`${ci(e.yaw)}를 봐요`},state:({host:e})=>ci(e.yaw),tried:{line:`turn 90 20`,then:({screen:{session:{rig:e}}})=>Math.abs(e.yaw-Math.PI/2)<1e-6&&Math.abs(e.pitch-Math.PI/9)<1e-6}}),k({id:`weapon`,name:`무기 바꾸기`,help:`무기를 든다. 가져오지 않은 것이면 준비물에 더한다`,args:{weapon:E(`무기`,({data:e})=>_(e.weapons.values()))},run({data:e,game:{build:t,loadout:n,player:r}},{weapon:i}){return n.weapons.includes(i)||n.weapons.push(i),t.select(null),r.get(y).equip(i),`${e.weapon(i).name}을(를) 들었어요`},state:({game:e})=>e.player.get(y).current.row.name,tried:{line:`weapon broom`,then:({game:{player:e}})=>{let t=e.get(y),n=t.current.row.id===`broom`;return t.swap(),t.swap(),t.swap(),n&&t.current.row.id===`broom`}}})]),L=99999,ui=({economy:e},t)=>e.earn(t-e.coins),di=j(`돈`,20,[k({id:`gold`,name:`골드 더하기`,help:`골드를 더한다. 빼려면 음수를 적는다`,args:{amount:T(`골드`,-99999,L,{or:1e3,whole:!0,quick:[1e3,5e3]})},run({game:e},{amount:t}){return e.economy.earn(t),`골드 ${e.economy.coins}`},state:({game:e})=>`${e.economy.coins}`,tried:{line:`setgold 100; gold 500`,then:({game:e})=>e.economy.coins===600}}),k({id:`setgold`,name:`골드 정하기`,help:`골드를 이만큼으로 맞춘다`,args:{amount:T(`골드`,0,L,{whole:!0,quick:[0]})},run({game:e},{amount:t}){return ui(e,t),`골드 ${t}`},tried:{line:`setgold 777`,then:({game:e})=>e.economy.coins===777}}),A({id:`infgold`,name:`무한 골드`,help:`써도 줄지 않는다. 끄면 켜기 전의 골드로 돌아간다`,hold({game:e}){let t=e.economy.coins;ui(e,L);let n=e.world.bus.on(`coinsChanged`,({coins:t})=>{t<L&&ui(e,L)});return()=>{n(),ui(e,t)}},tried:{line:`infgold on; gold -500`,then:({game:e})=>e.economy.coins===L}})]),ea=class{live=new Map;onChange=()=>{};has(e){return this.live.has(e)}get(e){return this.live.get(e)}get all(){return[...this.live.values()]}put(e){this.release(e.id),this.live.set(e.id,{...e,undo:e.start()}),this.onChange()}drop(e){this.release(e)&&this.onChange()}clear(){if(this.live.size){for(let e of[...this.live.keys()])this.release(e);this.onChange()}}renew(){let e=this.all;for(let{id:t}of e)this.release(t);for(let t of e)try{this.live.set(t.id,{...t,undo:t.start()})}catch(e){console.warn(`${t.text}: 새 판에는 걸지 못했어요.`,e)}e.length&&this.onChange()}release(e){let t=this.live.get(e);return this.live.delete(e),t?.undo(),!!t}},ta=/(?:([a-z]+)=)?(?:"([^"]*)"?|(\S+))/gy;function na(e){let t=[];for(let n=0;n<e.length;){if(/\s/.test(e[n])){n++;continue}ta.lastIndex=n;let r=ta.exec(e);t.push({name:r[1],text:r[2]??r[3],at:n}),n=ta.lastIndex}return t}var R=e=>/[\s;]/.test(e)?`"${e.replaceAll(`"`,``)}"`:e;function z({id:e,args:t}){return[e,...Object.entries(t).map(([e,{blank:t,field:n,label:r}])=>n.type===`flip`?`[on|off]`:t===null?`<${e}: ${r}>`:`[${e}: ${r} = ${t}]`)].join(` `)}var ra=()=>_(Z.values()),ia=class{host;holds=new ea;ctx;constructor(e){this.host=e;let{holds:t}=this,n=()=>{if(!e.game)throw new x(`열린 판이 없어요. 먼저 판을 여세요. 예: stage yard_1`);return e.game};this.ctx={data:e.data,host:e,holds:t,get game(){return n()},get screen(){if(!e.screen)throw new x(`화면이 있어야 하는 명령이에요.`);return e.screen},get yaw(){return e.yaw},aim:()=>e.aim(),run:e=>this.run(e).map(e=>e.text).join(`
`)}}run(e){let t=(e.match(/(?:"[^"]*"?|[^;\n"])+/g)??[]).map(e=>e.trim()).filter(Boolean);return t.map(e=>{try{return this.one(e)}catch(n){throw!(n instanceof x)||t.length===1?n:new x(`"${e}"에서 멈췄어요. ${n.message}`)}})}ask(e){let t=this.run(e);return t.at(-1)?.value??t.map(e=>e.text).join(`
`)}moved(e){e?(this.holds.all.some(({id:e})=>!Z.get(e).harmless)&&this.host.stain(),this.holds.renew()):this.holds.clear()}one(e){let[t,...n]=na(e),r=Z.get(w(t.text,ra(),`명령`).id),{needs:i=`run`,harmless:a}=r;i!==`none`&&this.ctx.game,i===`screen`&&this.ctx.screen;let o=this.read(r,e,n),s=()=>{!a&&this.host.game&&this.host.stain()};s();let c=r.run(this.ctx,o);return s(),typeof c==`string`?{line:e,text:c}:{line:e,...c}}read(e,t,n){let r=new Map,i=Object.keys(e.args),a=t=>{throw new x(`${t} 쓰는 법: ${z(e)}`)};for(let{at:o,name:s,text:c}of n){s&&!i.includes(s)&&a(`"${s}="은(는) 모르는 자리예요.${rn(s,i.map(e=>({id:e,name:e})))}`);let n=s??i.find(e=>!r.has(e))??a(`"${c}"은(는) 남는 말이에요.`);if(e.args[n].rest&&!s){r.set(n,aa(t.slice(o)));break}r.set(n,c)}return Object.fromEntries(Object.entries(e.args).map(([e,t])=>{try{return[e,t.read(r.get(e)??null,this.ctx)]}catch(e){return e instanceof x?a(e.message):(()=>{throw e})()}}))}hint(e){let t=function(e){let[t,n]=[0,!1];for(let r=0;r<e.length;r++)e[r]===`"`?n=!n:e[r]===`;`&&!n&&(t=r+1);return t}(e),n=e.slice(t),r=na(n),i=/\S$/.test(n)?r.at(-1):{text:``,at:n.length,name:void 0},a=i.text||i.name?r.slice(0,-1):r;if(!a.length){let e=Z.get(i.text);return{from:t+i.at,options:oa(ra(),i.text,e=>Z.get(e.id).help),usage:e?z(e):``}}let o=Z.get(a[0].text)??[...Z.values()].find(e=>e.name.replace(/\s/g,``)===a[0].text);if(!o)return{from:e.length,options:[],usage:``};let s=Object.keys(o.args),c=new Set;for(let e of a.slice(1)){let t=e.name??s.find(e=>!c.has(e));t&&c.add(t)}let l=o.args[i.name??s.find(e=>!c.has(e))??``],u=i.text.lastIndexOf(`,`)+1,d=t+i.at+(i.name?i.name.length+1:0)+u,f=[];try{f=l?.options(this.ctx)??[]}catch(e){if(!(e instanceof x))throw e}return{from:d,options:oa(f,i.text.slice(u)),usage:z(o)}}},aa=e=>e.trim().replace(/^"([^"]*)"$/,`$1`);function oa(e,t,n=()=>``){let r=t.toLowerCase().replace(/\s/g,``),i=e=>{let[t,i]=[e.id.toLowerCase(),e.name.replace(/\s/g,``).toLowerCase()];return t.startsWith(r)?0:i.startsWith(r)?1:t.includes(r)||i.includes(r)?2:n(e).replace(/\s/g,``).includes(r)?3:9};return e.map(e=>({c:e,r:i(e)})).filter(({r:e})=>e<9).sort((e,t)=>e.r-t.r).map(({c:e})=>e)}var sa=({name:e,line:t})=>`${e}: ${t}`,ca=`# 이름 붙인 상황. 한 줄이 하나다:  이름: 명령; 명령; ...
# 창의 "상황"에서 만든 것은 그 옆의 "줄 복사"로 이 모양 그대로 가져와 여기에 붙인다.
# 실행하면 켜 둔 것을 먼저 모두 끄고, 앞에서부터 차례로 실행한다. 시험(tests/cheats.test.ts)이 줄마다 한 번씩 돌려 본다.

튜토리얼 처음부터: tutorial yard_1
부엌 3 보스 앞: stage kitchen_3; notips on; setgold 6000; layout 14; wave last; rest on
마지막 보스 앞: stage lou_room_3; notips on; setgold 6000; layout 14; wave last; rest on
마지막 보스 쓰러지기 직전: stage lou_room_3; notips on; skipfilms on; wave last; start; step 60; god on; hp 31 boss
적 40마리 부하: stage yard_3; notips on; god on; safecore on; undying on; layout 24; crowd 40 ahead:10; stats on
적 80마리 부하: stage kitchen_2; notips on; god on; safecore on; undying on; layout 24; crowd 80 ahead:10; stats on
함정 종류마다 하나씩: stage livingroom_3; notips on; infgold on; each 1; ranges on
몬스터 줄 세우기: stage yard_2; notips on; lineup
상태를 섞어 건 무리: stage livingroom_2; notips on; god on; crowd 28 ahead:7; freeze on; status mix all 60
함정이 모두 고장 난 웨이브: stage yard_3; notips on; layout 18; trapstate broken 60; start
`.split(/\r?\n/).map(e=>e.trim()).filter(e=>e&&!e.startsWith(`#`)).map(e=>{let t=e.indexOf(`: `);if(t<1)throw Error(`scenes.txt: "${e}"은(는) "이름: 명령" 모양이어야 합니다.`);return{name:e.slice(0,t),line:e.slice(t+2),own:!1}}),la=`couchpotato.cheats`,ua=null,B={get(){let e={saved:{},recent:[],shut:[]};if(ua)return{...e,...ua};try{return{...e,...JSON.parse(et(la)??`{}`)}}catch{return e}},set(e){let t={...B.get(),...e};ua=ae(la,JSON.stringify(t))?null:t}};function da(){let{saved:e}=B.get();return[...ca.filter(t=>!Object.hasOwn(e,t.name)),...Object.entries(e).map(([e,t])=>({name:e,line:t,own:!0}))]}var eo=e=>String(Math.round(e*10)/10);function to({game:e,holds:t,yaw:n}){let{build:r,core:i,economy:a,loadout:o,player:s,waves:c,world:l}=e,u=c.phase===`won`||c.phase===`lost`,d=c.building?c.wave+1:c.wave,f=s.get(y).current.row.id,{hp:N,maxHp:O}=i.get(v),{x:P,z:C}=s.position,S=e=>Z.get(e.id).needs===`none`;return[...t.all.filter(S).map(e=>e.line),`stage ${l.info.id} ${o.weapons.join()} ${o.traps.join()}`,...t.all.filter(e=>!S(e)).map(e=>e.line),...d>1&&!u?[`wave ${d}`]:[],...l.tagged(`trap`).map(e=>{let{placement:{key:t,yaw:n},row:i}=e.get(de);return`trap ${i.id} ${t}${r.canTurn(i.id)?` ${(Math.round(n/(Math.PI/2))%4+4)%4}`:``}`}),...N<O&&N>0?[`hp ${Math.max(1,Math.round(N/O*100))} core`]:[],...f===o.weapons[0]?[]:[`weapon ${f}`],`tp @${eo(P)},${eo(C)} ${Math.round(Math.atan2(Math.sin(n),Math.cos(n))*180/Math.PI)}`,...c.phase===`fight`?[`start`]:[],`setgold ${Math.max(0,a.coins)}`].join(`; `)}function no(e,t){let{core:n,economy:r,player:i,waves:a,world:o}=e,s=o.stage.tileAt(i.position.x,i.position.z);return{stage:o.info.id,phase:a.phase,wave:a.wave,waves:a.total,time:Math.round(o.time*100)/100,gold:r.coins,core:n.get(v).hp,lou:{hp:i.get(v).hp,down:i.tags.has(`down`),at:s&&[s.col,s.row],weapon:i.get(y).current.row.id},enemies:ro(o.tagged(`enemy`).map(e=>e.typeId)),traps:ro(o.tagged(`trap`).map(e=>e.typeId)),on:t}}var ro=e=>e.reduce((e,t)=>({...e,[t]:(e[t]??0)+1}),{}),io=()=>da().map(({name:e})=>({id:e,name:e})),ao=()=>da().filter(e=>e.own).map(({name:e})=>({id:e,name:e})),oo=[{id:`line`,name:`명령`},{id:`url`,name:`주소`}],so=j(`상황`,0,[k({id:`do`,name:`상황 실행`,help:`이름 붙인 상황을 만든다. 켜 둔 것은 먼저 모두 끈다. 이름에 빈칸이 있으면 따옴표로 싸거나 빈칸을 빼고 적는다`,needs:`none`,args:{name:E(`상황`,io)},run(e,{name:t}){let n=da().find(e=>e.name===t);return e.holds.clear(),e.run(n.line),`"${t}" 만들었어요`},tried:{line:`do "튜토리얼 처음부터"`,then:({game:e})=>e.world.info.id===`yard_1`}}),k({id:`save`,name:`상황 저장`,help:`이름을 붙여 이 브라우저에 저장한다. 명령을 비우면 지금 상황을 저장한다`,needs:`none`,harmless:!0,args:{name:cn(`이름`),line:cn(`명령`,{blank:`지금 상황`,rest:!0})},run(e,{name:t,line:n}){if(t.includes(`: `))throw new x(`이름에는 ": "을 쓸 수 없어요.`);let r=n??to(e);return B.set({saved:{...B.get().saved,[t]:r}}),{text:`"${t}" 저장했어요`,value:r}},tried:{line:`save 시험 "stage yard_2; gold 5"; do 시험`,then:({game:e,run:t})=>{let n=e.world.info.id===`yard_2`;return t(`forget 시험`),n}}}),k({id:`forget`,name:`저장한 상황 지우기`,help:`이 브라우저에 저장한 상황을 지운다`,needs:`none`,harmless:!0,args:{name:cn(`이름`,{options:ao})},run(e,{name:t}){let{[w(t,ao(),`저장한 상황`).id]:n,...r}=B.get().saved;return B.set({saved:r}),`"${t}" 지웠어요`},tried:{line:`save 지울것 "gold 5"; forget 지울것`,then:()=>!ao().some(e=>e.id===`지울것`)}}),k({id:`copy`,name:`지금 상황 복사`,help:`스테이지, 웨이브, 함정, 루의 자리, 골드, 켜 둔 것을 다시 만드는 명령이나 주소로 적는다. 나와 있는 적은 담지 않는다`,harmless:!0,args:{form:E(`모양`,()=>oo,{or:`line`})},run(e,{form:t}){let n=to(e),r=t===`url`?function(e){let t=new URL(location.href);return t.searchParams.set(`cheats`,e),t.href}(n):n;return{text:r,value:r}},tried:{line:`wave 2; layout 5; tp core 90; god on; copy`,then:e=>{let t=to(e);return e.run(`off; ${t}`),to(e)===t}}}),k({id:`off`,name:`모두 끄기`,help:`켜 둔 것을 모두 끈다`,needs:`none`,harmless:!0,run({holds:e}){let t=e.all.length;return e.clear(),`${t}가지를 껐어요`},tried:{line:`god on; infgold on; off`,then:({holds:e})=>!e.all.length}}),k({id:`info`,name:`지금 상태`,help:`스테이지, 웨이브, 골드, 적과 함정의 수 따위를 돌려준다. 스크립트가 쓴다`,harmless:!0,run({game:e,holds:t}){let n=no(e,t.all.map(e=>e.line));return{text:JSON.stringify(n),value:n}},tried:{line:`info`,then:({game:e})=>no(e,[]).stage===e.world.info.id}}),k({id:`help`,name:`도움말`,help:`명령의 쓰는 법을 적는다. 비우면 모든 명령이다`,needs:`none`,harmless:!0,args:{command:cn(`명령`,{blank:`모두`,options:()=>[...Z.values()]})},run(e,{command:t}){return(t?[Z.get(w(t,[...Z.values()],`명령`).id)]:X.flatMap(e=>e.cheats)).map(e=>`${z(e)}
    ${e.name}. ${e.help}`).join(`
`)},tried:{line:`help spawn`,then:()=>!0}})]),co=({data:e})=>[...e.stages.values()].map(({row:e})=>({id:e.id,name:e.title})),V;function lo(e,t,{traps:n,weapons:r}={},i={}){let{row:a}=e.data.stage(t),o=e.data.controls.keys(`trap`).length;if(n&&n.length>o)throw new x(`함정은 ${o}가지까지 가져갈 수 있어요.`);return V!==void 0&&(Math.random=tt(V)),e.host.open(t,{weapons:[...r??a.weapons],traps:[...n??a.traps]},{seed:V,...i}),`${a.title}을(를) 열었어요`}var uo=j(`스테이지`,70,[k({id:`stage`,name:`스테이지 열기`,help:`잠겨 있어도 바로 연다. 준비물을 비우면 그 스테이지의 추천이다. 켜 둔 것은 이어진다`,needs:`none`,args:{stage:E(`스테이지`,co),weapons:D(`무기`,({data:e})=>_(e.weapons.values()),`추천`),traps:D(`함정`,({data:e})=>_(e.traps.values()),`추천`)},run:(e,{stage:t,weapons:n,traps:r})=>lo(e,t,{weapons:n,traps:r}),state:({game:e})=>e.world.info.title,tried:{line:`stage kitchen_2 broom,plunger toaster`,then:({game:{loadout:e,world:t}})=>t.info.id===`kitchen_2`&&e.weapons.join()===`broom,plunger`&&e.traps.join()===`toaster`}}),k({id:`restart`,name:`다시 시작`,help:`같은 스테이지를 같은 준비물로 다시 연다`,run:e=>lo(e,e.game.world.info.id,e.game.loadout),tried:{line:`step 60; restart`,then:({game:e})=>e.world.time===0}}),nr({id:`seed`,name:`난수 고정`,help:`이 뒤에 명령으로 여는 판의 난수를 정한다. 같은 수면 같은 판이고 화면의 흔들림도 같다. 0이면 다시 아무렇게나다`,needs:`none`,value:T(`난수`,0,65535,{whole:!0}),off:0,text:e=>e?`난수 ${e}`:`난수 풀기`,hold(e,t){let n=Math.random;return Math.random=tt(t),V=t,()=>{Math.random=n,V=void 0}},tried:{line:`seed 7; restart`,then:({game:e,run:t})=>{let n=e.world.rng();return t(`restart`),n>0&&V===7}}}),A({id:`skipfilms`,name:`컷씬 건너뛰기`,help:`시작, 보스 등장, 끝 장면이 나오자마자 끝낸다`,needs:`screen`,hold({screen:{session:e}}){let t=()=>{e.cutFilm()};return t(),e.eachFrame.add(t),()=>{e.eachFrame.delete(t)}},tried:{line:`skipfilms on; spawn fridge 1 1; frame 2`,then:({screen:e})=>!e.session.cutFilm()}}),k({id:`tutorial`,name:`튜토리얼 처음부터`,help:`안내를 하나도 본 적이 없는 사람의 판으로 연다. 비우면 지금 스테이지다. 저장은 그대로다`,needs:`none`,args:{stage:E(`스테이지`,co,{blank:`지금`})},run:(e,{stage:t})=>t?lo(e,t,{},{fresh:!0}):lo(e,e.game.world.info.id,e.game.loadout,{fresh:!0}),tried:{line:`tutorial yard_1`,then:({game:e,host:t})=>!t.screen||!!e.world.system(ct).opens}}),A({id:`notips`,name:`안내 끄기`,help:`튜토리얼과 한 줄 안내가 나오지 않는다. 잠근 것과 멈춘 것도 풀린다. 끄면 다음에 여는 판부터 다시 나온다`,needs:`screen`,hold:({game:e})=>(e.world.system(ct).quit(),()=>{}),tried:{line:`notips on; tutorial`,then:({game:e})=>!e.world.system(ct).current}}),k({id:`forgettips`,name:`본 안내 지우기`,help:`저장에 남은, 이미 본 안내를 지운다`,needs:`screen`,run({screen:e}){return e.forgetTips(),`본 안내를 지웠어요`},tried:{line:`forgettips`,then:()=>!0}}),A({id:`nopause`,name:`멈추지 않기`,help:`다른 창으로 가거나 Esc를 눌러도 멈춤 화면이 뜨지 않는다`,needs:`screen`,hold:({screen:e})=>(e.stay(!0),()=>e.stay(!1)),tried:{line:`nopause on`,then:({holds:e})=>e.has(`nopause`)}})]),es=j(`시간`,10,[nr({id:`speed`,name:`배속`,help:`시간의 빠르기를 바꾼다. 걸음의 수가 바뀔 뿐이라 결과는 같다. 1이면 보통이다`,needs:`screen`,value:T(`배`,.1,8,{or:1,quick:[.1,.5,1,2,4,8]}),off:1,text:e=>`배속 ${e}배`,hold:({screen:{session:e}},t)=>(e.pace=t,()=>{e.pace=1}),tried:{line:`speed 4`,then:({screen:e})=>e.session.pace===4}}),A({id:`pause`,name:`시간 멈춤`,help:`세계만 멈춘다. 둘러보고 함정을 놓을 수 있다`,needs:`screen`,hold:({screen:{session:e}})=>(e.halted=!0,()=>{e.halted=!1}),tried:{line:`pause on`,then:({screen:e})=>e.session.halted}}),k({id:`step`,name:`걸음 보내기`,help:`세계를 바로 보낸다. 1초는 60걸음이다. 시간을 멈춘 채로 하면 한 걸음씩 본다`,args:{steps:T(`걸음`,1,7200,{or:1,whole:!0,quick:[1,10,60,600]})},run({host:e},{steps:t}){let n=e.advance(t);return{text:`${n}걸음(${(n/60).toFixed(2)}초) 보냈어요${n<t?`. 컷씬이나 안내가 세계를 멈췄어요`:``}`,value:n}},tried:{line:`step 30`,then:({game:e})=>Math.abs(e.world.time-.5)<1e-6}}),A({id:`byhand`,name:`한 장씩 넘기기`,help:`화면이 스스로 그리지 않고, frame을 부를 때만 그린다. 시계도 함께 멈춘다. seed와 함께 쓰면, 새로 연 페이지에서 같은 명령은 늘 같은 그림이 된다`,needs:`screen`,harmless:!0,hold({screen:e}){e.loop(!1);let t=performance.now;return ts.passed=0,performance.now=()=>ts.passed,()=>{performance.now=t,e.loop(!0)}},tried:{line:`byhand on; frame 6`,then:()=>Math.abs(ts.passed-100)<1e-6}}),k({id:`frame`,name:`장 넘기기`,help:`화면을 바로 그린다. 한 장은 1/60초다. 0초짜리 장이면 세계는 그대로 두고 그리기만 한다`,needs:`screen`,harmless:!0,args:{frames:T(`장`,1,600,{or:1,whole:!0}),ms:T(`한 장의 시간(ms)`,0,100,{or:1e3/60,blank:`16.7`})},run({screen:e},{frames:t,ms:n}){for(let r=0;r<t;r++)ts.passed+=n,e.frame(n/1e3);return`${t}장 그렸어요`},tried:{line:`frame 2`,then:()=>!0}})]),ts={passed:0},ns={lego_field:1,spring_cushion:.6,fan:.4,bug_zapper:1.3,junk_box:1.4,balloon_launcher:.8,sticky_mat:.25,vacuum_cleaner:.4,paint_bucket:.4,dart_turret:1.2,beehive:.9,cardboard_lou:.35,clothesline:.9,cooking_oil:.5,electric_grill:1.2,cola_fountain:.8,toaster:1.1,mouse_trap:.9,piggy_bank:.3,speaker:.5,bubble_machine:.5,treadmill:.45,mirror:.5,falling_ladder:1.2,power_strip:.25,mini_fridge:.7,swing_lamp:1,blanket_drop:.45,robot_vacuum:.8},rs=new Set([`parcel_wall`]),is=[1,.6,.3],as=7,os=[0,.25,.5,.75,1],ss=1.2,cs={x:0,y:1,z:0},ls=class{g;sites=[];lanes=[];faces;taste=new Map;used=new Set;same=new Map;all;placed=[];constructor(e,t,n){this.g=e;let{world:{stage:r,data:i},paths:a}=e;if(!r.json.spots?.length)throw Error(`${r.json.id}.json: 명당(spots)이 없어 자동 플레이가 함정 자리를 고를 수 없습니다.`);for(let e of r.spawns.keys())for(let t of[!1,!0])for(let n of os)this.lanes.push({spawn:e,fly:t,tiles:a.route(e,n,t?`fly`:`walk`)});this.all=this.lanes.map(()=>0),this.faces=this.facesOf();let o=tt(n*977);for(let e of t){if(rs.has(e))continue;let t=i.trap(e);for(let e of t.surface===`object`?t.trigger===`topple`?this.onFalls(t):this.onMounts(t):this.onSpots(t))e.cover.some(e=>e>0)&&(this.sites.push(e),this.taste.set(e,.8+o()*.4))}}onSpots(e){let{world:{stage:t}}=this.g,n=new Map,r=(t,r)=>{let i=n.get(t.key);(!i||t.advised&&!i.advised)&&n.set(t.key,{...t,trap:e.id,cover:r})};for(let{id:n,at:[a,o,s,c],traps:l,phase:u}of t.json.spots){if(u>t.phase)continue;let d=l.includes(e.id),f=(e,t)=>e.col>=a-t&&e.col<=s+t&&e.row>=o-t&&e.row<=c+t;if(e.surface===`wall`)for(let{tile:t,dir:a,from:o,lead:s,open:c}of this.faces){if(!f(c,1))continue;let{dc:l,dr:u}=i[a],N=e.trigger===`span`?this.spanCover(e,o,a):this.zoneCover(e,o,a*Math.PI/2,s);N&&r({key:`wall:${t.col},${t.row},${a}`,hit:{point:o,normal:{x:l,y:0,z:u},distance:3},rotation:0,x:c.x,z:c.z,spot:n,advised:d},N)}else for(let i of t.tiles.filter(e=>f(e,0)&&this.isOpen(e))){if(e.surface===`ceiling`&&i.ceiling===null)continue;let t={x:i.x,y:i.y,z:i.z},a=(this.upstream(i)+ +(e.trigger===`swing`))%4;r({key:`${e.surface}:${i.col},${i.row}`,hit:{point:t,normal:cs,distance:3},rotation:a,x:i.x,z:i.z,spot:n,advised:d},this.floorCover(e,t,a))}}return[...n.values()]}isOpen(e){return e.walkable&&e.char!==`C`&&e.char!==`D`&&!this.g.world.stage.isSpawn(e)}facesOf(){let{build:e,world:{stage:t}}=this.g,{tileSize:n}=t.json,r=ce(t);return t.tiles.filter(e=>this.isOpen(e)||e.char===`o`&&r.has(e)).flatMap(r=>[0,1,2,3].flatMap(a=>{let{dc:o,dr:s}=i[a];if(!t.isFace(r,a)||e.mounts.some(e=>e.on===`S`&&e.tile===r&&e.dir===a))return[];let c={x:r.x-o*n/2,y:r.y+ss,z:r.z-s*n/2},l=ue(t,{key:``,surface:`wall`,...c,yaw:a*Math.PI/2}),u=t.tile(r.col+o*l/n,r.row+s*l/n);return u&&this.isOpen(u)?[{tile:r,dir:a,from:c,lead:l,open:u}]:[]}))}onMounts(e){let{build:t,world:{physics:n,stage:r}}=this.g,i=r.json.spots.filter(t=>t.phase<=r.phase&&t.traps.includes(e.id)),a=(e.params[`turret.pastRails`]?n.castShot:n.castStatic).bind(n);return t.mounts.map(t=>{let n={x:t.x,y:t.y+.75,z:t.z},o=r=>{let i=O(r,t);if(i>=e.zoneLength||i<.5)return!1;let o={x:r.x-n.x,y:r.y+.7-n.y,z:r.z-n.z},s=Math.hypot(o.x,o.y,o.z),c={x:o.x/s,y:o.y/s,z:o.z/s};return s<1.6||!a({x:n.x+c.x*1.3,y:n.y+c.y*1.3,z:n.z+c.z*1.3},c,s-1.3-.3)},s=new Map,c=e=>{let t=s.get(e);return t===void 0&&s.set(e,t=o(e)),t},l=this.lanes.map(({tiles:e})=>Math.min(1.5,e.filter(c).length*r.json.tileSize/12)),u=i.find(({at:[e,n,r,i]})=>t.tile.col>=e-1&&t.tile.col<=r+1&&t.tile.row>=n-1&&t.tile.row<=i+1);return{trap:e.id,key:t.key,hit:{point:{x:t.x,y:t.y,z:t.z},normal:cs,distance:3},rotation:0,x:t.x,z:t.z,spot:u?.id??``,cover:l,advised:!!u}})}onFalls(e){let{build:t,world:n}=this.g,{stage:r}=n,i=r.json.spots.filter(t=>t.phase<=r.phase&&t.traps.includes(e.id));return t.mounts.flatMap(t=>{let r=[0,1,2,3].flatMap(r=>{let i=r*Math.PI/2,{lead:a,length:o,refused:s}=rt(n,{key:t.key,surface:`object`,x:t.x,y:t.y,z:t.z,yaw:i,on:t.on},e.zoneLength,e.params[`topple.least`]);if(s)return[];let c=nt(i),l=n=>{let r=(n.x-t.x)*c.x+(n.z-t.z)*c.z;return Math.abs((n.x-t.x)*c.z-(n.z-t.z)*c.x)<e.zoneWidth/2&&r>a&&r<a+o},u=this.lanes.map(({tiles:e,fly:t})=>!t&&e.some(l)?1:0);return[{rotation:r,cover:u,sum:u.reduce((e,t)=>e+t,0)}]}).sort((e,t)=>t.sum-e.sum);if(!r.length)return[];let a=i.find(({at:[e,n,r,i]})=>t.tile.col>=e-1&&t.tile.col<=r+1&&t.tile.row>=n-1&&t.tile.row<=i+1);return[{trap:e.id,key:t.key,hit:{point:{x:t.x,y:t.y,z:t.z},normal:cs,distance:3},rotation:r[0].rotation,x:t.x,z:t.z,spot:a?.id??``,cover:r[0].cover,advised:!!a}]})}zoneCover(e,t,n,r){let i=r!==void 0,{physics:a}=this.g.world,o=nt(n),s=e.cooldown<=1,c=n=>{let[s,c]=[n.x-t.x,n.z-t.z],l=s*o.x+c*o.z;return Math.abs(s*o.z-c*o.x)>e.zoneWidth/2+.3||(i?l<0||l>r+e.zoneLength+.3:Math.abs(l)>e.zoneLength/2+.3)?!1:!i||l<.5||!a.castStatic({x:t.x+o.x*.2,y:t.y,z:t.z+o.z*.2},{x:s/Math.hypot(s,c),y:0,z:c/Math.hypot(s,c)},Math.hypot(s,c)-.3)};return this.lanes.map(({tiles:t,fly:n})=>{if(n&&e.surface===`floor`&&e.trigger!==`column`)return 0;let r=t.filter(c).length;return s?r:Math.min(1,r)})}floorCover(e,t,n){if(e.trigger!==`swing`&&e.trigger!==`patrol`)return this.zoneCover(e,t,0);let r=n*Math.PI/2,i=nt(r),a=e.trigger===`patrol`?e.zoneLength/2:0;return this.zoneCover(e,{x:t.x+i.x*a,y:t.y,z:t.z+i.z*a},r)}spanCover(e,{x:t,y:n,z:r},i){let a=ut(this.g.world,{key:``,surface:`wall`,x:t,y:n,z:r,yaw:i*Math.PI/2},e.zoneLength);return a.refused?null:this.lanes.map(({tiles:e,fly:t})=>!t&&e.some(e=>a.tiles.includes(e))?1:0)}upstream(e){let t=this.g.paths.next(e,.5,`walk`);if(!t)return 2;let[n,r]=[e.x-t.x,e.z-t.z];return Math.abs(n)>Math.abs(r)?n>0?1:3:r>0?0:2}flow(e){let{waves:t,world:{data:n}}=this.g,r=this.lanes.map(()=>0),i=0,a=t.building?t.wave+1:t.wave;return is.forEach((o,s)=>{for(let{enemy:c,count:l,spawn:u}of t.preview(a+s)){let t=n.enemy(c),a=t.abilities.includes(`fly`),s=Math.min(t.hp,1500)*l*o;i+=s,this.lanes.forEach((t,n)=>{t.spawn===u&&t.fly===a&&(r[n]+=s*(e.goodAgainst.includes(c)?1.6:1)/os.length)})}}),r.map(e=>e/(i||1))}next(e){let{data:t}=this.g.world,n=new Map,r=null,i=0;for(let a of this.sites){let o=t.trap(a.trap);if(this.used.has(a.key)||o.cost>e||o.surface===`object`&&this.crowded(a))continue;let s=n.get(a.trap);s||n.set(a.trap,s=this.flow(o));let c=this.same.get(a.trap),l=0;if(a.cover.forEach((e,t)=>{e&&(l+=s[t]*e/((1+(c?.[t]??0))*(1+.12*this.all[t])))}),!l)continue;let u=this.placed.filter(e=>O(e,a)<as).length;(l*=(ns[a.trap]??.7)/o.cost*(a.advised?1.5:1)*(1+Math.min(3,u)*.12)*this.taste.get(a))>i&&(i=l,r=a)}return r}crowded(e){let t=this.g.world.data.get(`build.mountGap`)-1e-6;return this.sites.some(n=>this.used.has(n.key)&&n.key!==e.key&&/^(object|shelf):/.test(n.key)&&O(n,e)<t)}done(e,t){if(this.used.add(e.key),!t)return;let n=this.same.get(e.trap)??this.lanes.map(()=>0);e.cover.forEach((e,t)=>{n[t]+=e,this.all[t]+=Math.min(1,e)}),this.same.set(e.trap,n),this.placed.push({x:e.x,z:e.z})}post(e){let{paths:t,world:{stage:n}}=this.g,r=null,i=0;for(let{spawn:a,fly:o,tiles:s}of this.lanes)if(!o&&e.has(a))for(let e of s){let a=t.distanceOf(e)*n.json.tileSize;if(a<6)continue;let o=this.placed.filter(t=>O(t,e)<as).length+.5-a*.01;o>i&&(i=o,r=e)}return r}},us=1e3,H=({game:e})=>e.world.tagged(`trap`),ds=({game:e},t)=>{let[n,r]=t.slice(t.indexOf(`:`)+1).split(`,`).map(Number);return e.world.stage.tile(n,r)},ec=e=>e.get(de).placement.key;function tc({game:{build:e}},t,{hit:n,key:r,tile:i},a){if(a!==void 0&&(e.rotation=a),n)return e.seat(t,n);let o=i?e.waysOn(t,i):[],s=o.filter(e=>typeof e!=`string`);return(r?s.find(e=>e.key===r):a!==void 0&&s.find(e=>e.key.endsWith(`,${a}`)&&e.key.split(`,`).length>2)||s[0])??o.find(e=>typeof e==`string`)??`이 함정이 들어갈 자리가 아니에요`}var nc=[{id:`fine`,name:`멀쩡하게`},{id:`broken`,name:`고장`},{id:`iced`,name:`얼음`}],rc=j(`함정`,60,[k({id:`trap`,name:`함정 놓기`,help:`커서 자리에 함정을 놓는다. 돈, 거리, 튜토리얼의 잠금, 간격, 개수를 따지지 않고, 있던 함정은 갈아 치운다. 방향은 0 남, 1 동, 2 북, 3 서`,args:{trap:E(`함정`,({data:e})=>_(e.traps.values())),at:m(),dir:T(`방향`,0,3,{whole:!0,blank:`지금 방향`})},run(e,{trap:t,at:n,dir:r}){let i=e.data.trap(t),{build:a}=e.game,o=tc(e,i,n.hit||n.tile?n:{...n,tile:e.game.world.stage.tileAt(n.x,n.z)},r),s=typeof o==`string`?o:a.plant(i,o);if(typeof s==`string`)throw new x(`${i.name}: ${s}.`);return{text:`${i.name} (${ec(s)})`,value:ec(s)}},state:e=>`${H(e).length}개`,tried:{line:`setgold 0; trap lego_field 27,30; trap lego_field 27,30`,then:e=>H(e).length===1&&e.game.economy.coins===0}}),k({id:`layout`,name:`길에 깔기`,help:`가져온 함정을 자동 플레이가 고르는 좋은 자리에 한꺼번에 깐다. 다음 웨이브의 적과 맵의 명당을 본다`,args:{count:T(`개`,1,60,{or:12,whole:!0,quick:[6,12,24]})},run(e,{count:t}){let{build:n,loadout:r}=e.game,i=new ls(e.game,r.traps,1),a=new Set(H(e).map(ec));for(let e of i.sites)a.has(e.key)&&i.done(e,!0);let o=0;for(;o<t;){let t=i.next(1/0);if(!t)break;let r=e.data.trap(t.trap),a=tc(e,r,{x:t.x,z:t.z,key:t.key,tile:ds(e,t.key)},t.rotation),s=typeof a!=`string`&&typeof n.plant(r,a)!=`string`;i.done(t,s),s&&o++}return`함정 ${o}개를 깔았어요`},tried:{line:`layout 12`,then:e=>H(e).length===12}}),k({id:`each`,name:`종류마다 깔기`,help:`가져온 함정을 종류마다 몇 개씩 루의 둘레에 깐다. 함정의 그림과 성능을 볼 때 쓴다`,args:{count:T(`개씩`,1,10,{or:1,whole:!0,quick:[1,3,5]})},run(e,{count:t}){let{build:n,loadout:r,player:{position:i},world:{stage:a}}=e.game,o=a.tiles.filter(e=>O(e,i)<30).sort((e,t)=>O(e,i)-O(t,i)),s=new Set(H(e).map(ec)),c=0;for(let i of r.traps){let r=e.data.trap(i),a=t;for(let e of o.flatMap(e=>n.waysOn(r,e))){if(!a)break;typeof e==`string`||s.has(e.key)||typeof n.plant(r,e)==`string`||(s.add(e.key),a--,c++)}}return`함정 ${c}개를 깔았어요`},tried:{line:`each 2`,then:e=>H(e).length===e.game.loadout.traps.length*2}}),k({id:`cleartraps`,name:`함정 지우기`,help:`놓인 함정을 모두 치운다. 골드는 돌려받지 않는다`,run(e){let t=H(e);for(let n of t)e.game.build.remove(n);return e.game.world.sweep(),`함정 ${t.length}개를 치웠어요`},tried:{line:`layout 6; setgold 0; cleartraps`,then:e=>!H(e).length&&e.game.economy.coins===0}}),A({id:`trapfast`,name:`함정 쉬지 않기`,help:`함정이 쉬는 시간 없이 다시 작동한다`,hold({game:{world:e}}){let t=e.system(st);return t.base=us,()=>{t.base=1}},tried:{line:`trapfast on`,then:({game:e})=>e.world.system(st).base===us}}),k({id:`trapstate`,name:`고장과 얼음`,help:`놓인 함정을 모두 고장 내거나, 얼리거나, 고친다`,args:{state:E(`상태`,()=>nc),seconds:T(`초`,1,999,{or:15})},run(e,{state:t,seconds:n}){for(let r of H(e)){let e=r.get(it);e.repair(),t===`broken`?e.broken(n):t===`iced`&&e.freeze(n)}return`함정 ${H(e).length}개: ${nc.find(e=>e.id===t).name}`},tried:{line:`trap lego_field 27,30; trapstate iced`,then:e=>H(e).every(e=>e.get(it).iced)}})]);r.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new t},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},o.line={uniforms:re.merge([r.common,r.fog,r.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var ic=class extends s{constructor(e){super({type:`LineMaterial`,uniforms:re.clone(o.line.uniforms),vertexShader:o.line.vertexShader,fragmentShader:o.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},ac=new f,oc=new u,sc=class extends a{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new P([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new P([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===t.length/6)n.data.array=t,n.data.needsUpdate=!0;else{let e=new c(t,6,1);this.setAttribute(`instanceStart`,new d(e,3,0)),this.setAttribute(`instanceEnd`,new d(e,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===t.length/6)n.data.array=t,n.data.needsUpdate=!0;else{let e=new c(t,6,1);this.setAttribute(`instanceColorStart`,new d(e,3,0)),this.setAttribute(`instanceColorEnd`,new d(e,3,3))}return this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new l(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new f);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),ac.setFromBufferAttribute(t),this.boundingBox.union(ac))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new te),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)oc.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(oc)),oc.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(oc));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}},cc=new q,lc=new u,uc=new u,U=new q,W=new q,G=new q,dc=new u,el=new e,K=new n,tl=new u,nl=new f,rl=new te,b=new q,J,Y;function il(e,t,n){return b.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),b.multiplyScalar(1/b.w),b.x=Y/n.width,b.y=Y/n.height,b.applyMatrix4(e.projectionMatrixInverse),b.multiplyScalar(1/b.w),Math.abs(Math.max(b.x,b.y))}var al=class extends ne{constructor(e=new sc,t=new ic({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)lc.fromBufferAttribute(t,e),uc.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+lc.distanceTo(uc);let i=e.attributes.instanceDistanceStart;if(i!==void 0&&i.count===t.count)i.data.array=r,i.data.needsUpdate=!0;else{let t=new c(r,2,1);e.setAttribute(`instanceDistanceStart`,new d(t,1,0)),e.setAttribute(`instanceDistanceEnd`,new d(t,1,1))}return this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;J=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material,c,l;Y=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),rl.copy(o.boundingSphere).applyMatrix4(a),c=n?Y*.5:il(r,Math.max(r.near,rl.distanceToPoint(J.origin)),s.resolution),rl.radius+=c,J.intersectsSphere(rl)!==!1&&(o.boundingBox===null&&o.computeBoundingBox(),nl.copy(o.boundingBox).applyMatrix4(a),l=n?Y*.5:il(r,Math.max(r.near,nl.distanceToPoint(J.origin)),s.resolution),nl.expandByScalar(l),J.intersectsBox(nl)!==!1&&(n?function(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){K.start.fromBufferAttribute(i,r),K.end.fromBufferAttribute(a,r),K.applyMatrix4(n);let o=new u,s=new u;J.distanceSqToSegment(K.start,K.end,s,o),s.distanceTo(o)<Y*.5&&t.push({point:s,pointOnLine:o,distance:J.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}(this,t):function(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),d=-t.near;J.at(1,G),G.w=1,G.applyMatrix4(t.matrixWorldInverse),G.applyMatrix4(r),G.multiplyScalar(1/G.w),G.x*=i.x/2,G.y*=i.y/2,G.z=0,dc.copy(G),el.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(U.fromBufferAttribute(s,t),W.fromBufferAttribute(c,t),U.w=1,W.w=1,U.applyMatrix4(el),W.applyMatrix4(el),U.z>d&&W.z>d)continue;if(U.z>d){let e=U.z-W.z,t=(U.z-d)/e;U.lerp(W,t)}else if(W.z>d){let e=W.z-U.z,t=(W.z-d)/e;W.lerp(U,t)}U.applyMatrix4(r),W.applyMatrix4(r),U.multiplyScalar(1/U.w),W.multiplyScalar(1/W.w),U.x*=i.x/2,U.y*=i.y/2,W.x*=i.x/2,W.y*=i.y/2,K.start.copy(U),K.start.z=0,K.end.copy(W),K.end.z=0;let o=K.closestPointToPointParameter(dc,!0);K.at(o,tl);let l=nn.lerp(U.z,W.z,o),f=l>=-1&&l<=1,N=dc.distanceTo(tl)<Y*.5;if(f&&N){K.start.fromBufferAttribute(s,t),K.end.fromBufferAttribute(c,t),K.start.applyMatrix4(a),K.end.applyMatrix4(a);let r=new u,i=new u;J.distanceSqToSegment(K.start,K.end,i,r),n.push({point:i,pointOnLine:r,distance:J.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}(this,r,t)))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(cc),this.material.uniforms.resolution.value.set(cc.z,cc.w))}},ol=2048,sl=class e{sketch;static NAME=`cheat-lines`;lines=new al(new sc,new ic({linewidth:2.5,vertexColors:!0,transparent:!0,opacity:.85,depthTest:!1,depthWrite:!1,fog:!1}));at=new Float32Array;tone=new Float32Array;count=0;color=new N;constructor(t,n){this.sketch=n,this.lines.name=e.NAME,this.lines.frustumCulled=!1,this.lines.renderOrder=99,t.add(this.lines)}draw=()=>{let e=this.at;this.count=0,this.sketch((e,t,n)=>this.put(e,t,n));let{geometry:t}=this.lines;this.at!==e&&(t.dispose(),t.setPositions(this.at),t.setColors(this.tone)),t.instanceCount=this.count,this.lines.visible=this.count>0;for(let e of[`instanceStart`,`instanceColorStart`]){let n=t.attributes[e];n&&(n.data.needsUpdate=!0)}};put(e,t,n){let r=this.count++*6;r>=this.at.length&&([this.at,this.tone]=[this.at,this.tone].map(e=>{let t=new Float32Array(Math.max(e.length*2,ol*6));return t.set(e),t}));let{r:i,g:a,b:o}=this.color.setHex(n);this.at.set(e,r),this.at.set(t,r+3),this.tone.set([i,a,o,i,a,o],r)}dispose(){this.lines.removeFromParent(),this.lines.geometry.dispose(),this.lines.material.dispose()}},cl=0xffd23c,ll=0xff4a3c,ul=0xff9a3c,dl=.12,eu=36;function tu(e,{world:{stage:t}},n,r,i,a){let o=e=>{let a=e/eu*Math.PI*2,[o,s]=[n+Math.sin(a)*i,r+Math.cos(a)*i];return[o,t.groundAt(o,s)+dl,s]};for(let t=0;t<eu;t++)e(o(t),o(t+1),a)}var nu=e=>t=>{let{world:n}=e;for(let r of n.tagged(`trap`)){let{floor:i,lead:a,placement:o,row:s}=r.get(de),c=lt(s);if(c){tu(t,e,o.x,o.z,c,cl);continue}let{fall:l,span:u,track:d}=at(n,s,o),f=u?.length??l?.length??(d?d.front+d.back:s.zoneLength),N=s.surface===`wall`?u?0:a:l?l.lead:d?-d.back:-f/2,O=nt(o.yaw),P=(e,t)=>[o.x+O.x*e+O.z*t,i+dl,o.z+O.z*e-O.x*t],C=s.zoneWidth/2,S=[P(N,-C),P(N,C),P(N+f,C),P(N+f,-C)];S.forEach((e,n)=>t(e,S[(n+1)%4],cl)),t(S[0],S[2],cl)}for(let r of n.tagged(`enemy`)){let{aggroRange:i,attackDamage:a,attackRange:o}=n.data.enemy(r.typeId);a<=0||(tu(t,e,r.position.x,r.position.z,o,ll),i>o&&tu(t,e,r.position.x,r.position.z,i,ul))}},ru=({world:e})=>t=>{let{colors:n,vertices:r}=e.physics.raw.debugRender(),i=new N;for(let e=0;e<r.length/6;e++){let[a,o]=[e*6,e*8];t([r[a],r[a+1],r[a+2]],[r[a+3],r[a+4],r[a+5]],i.setRGB(n[o],n[o+1],n[o+2]).getHex())}},iu=[0xff6b5e,0xffc23c,7067258,0xb98cff,0xff8fd0,0xffffff],au=9430015,ou=[0,.25,.5,.75,1],su=({paths:e,world:{stage:t}})=>n=>{[...t.spawns.keys()].forEach((t,r)=>{for(let[i,a,o,s]of[[`walk`,.22,iu[r%iu.length],ou],[`fly`,1.6,au,[.5]]])for(let r of s){let s=e.route(t,r,i);for(let e=1;e<s.length;e++)n([s[e-1].x,s[e-1].y+a,s[e-1].z],[s[e].x,s[e].y+a,s[e].z],o)}})},cu=11,lu=3,uu=[`look`,`mute`,`pause`,`start`,`skip`],du=.5,ed=({info:e})=>{let{calls:t,triangles:n}=e.render;return{calls:t,triangles:n}},td=(e,t,n,r,i=``)=>A({id:e,name:t,help:n,needs:`screen`,harmless:!0,hold:({game:e,screen:{session:t}})=>{let n=new sl(t.scene,r(e));return t.eachFrame.add(n.draw),n.draw(),()=>{t.eachFrame.delete(n.draw),n.dispose()}},tried:{line:`${i}${e} on; frame 2`,then:({screen:{session:e}})=>e.scene.children.some(e=>e.name===sl.NAME&&e.visible)}}),nd=j(`화면`,80,[A({id:`hidehud`,name:`HUD 숨기기`,help:`그림을 찍을 때 화면의 글과 칸을 모두 숨긴다. 켜 둔 것의 표시도 창을 닫으면 숨는다`,needs:`screen`,harmless:!0,hold(){return document.body.classList.add(`cheat-bare`),()=>document.body.classList.remove(`cheat-bare`)},tried:{line:`hidehud on`,then:()=>document.body.classList.contains(`cheat-bare`)}}),td(`ranges`,`닿는 범위`,`함정이 닿는 바닥(노랑), 적이 때리는 거리(빨강)와 덤비는 거리(주황)를 그린다`,nu,`trap lego_field 27,30; `),td(`bodies`,`충돌 몸`,`물리의 몸을 선으로 그린다. 눈에 보이는 모양과 견줄 때 쓴다`,ru),td(`routes`,`적의 길`,`입구마다 적이 걷는 줄과 나는 줄을 그린다. 싸우는 동안에도 보인다`,su),A({id:`stats`,name:`숫자 보기`,help:`드로우콜, 삼각형, 적과 함정의 수, 한 장의 시간을 적는다`,needs:`screen`,harmless:!0,hold({game:{world:e},screen:{renderer:t,session:n}}){let r=document.createElement(`div`);r.className=`cheat-stats`,document.body.append(r),t.info.autoReset=!1;let[i,a,o]=[0,0,0],s=n=>{let{calls:s,triangles:c}=ed(t);t.info.reset(),i+=n,a++,o=Math.max(o,n),i<du||(r.textContent=[`드로우콜 ${s}`,`삼각형 ${(c/1e3).toFixed(0)}천`,`적 ${e.tagged(`enemy`).length} 함정 ${e.tagged(`trap`).length}`,`한 장 ${(i/a*1e3).toFixed(1)}ms (긴 것 ${(o*1e3).toFixed(0)})`].join(`
`),[i,a,o]=[0,0,0])};return n.eachFrame.add(s),()=>{n.eachFrame.delete(s),t.info.autoReset=!0,r.remove()}},tried:{line:`stats on; frame 40`,then:({holds:e})=>e.has(`stats`)}}),k({id:`measure`,name:`성능 재기`,help:`세계를 멈춘 채 같은 장면을 여러 번 그려 잰다. cpu는 그리기를 부르는 시간, full은 그래픽 카드까지 끝난 시간(ms)이고 가운데값이다`,needs:`screen`,harmless:!0,args:{frames:T(`장`,1,300,{or:40,whole:!0})},run({screen:{frame:e,renderer:t}},{frames:n}){let r=t.getContext(),i=new Uint8Array(4),a=()=>r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,i),[o,s]=[[],[]],{info:c}=t,l=c.autoReset;a(),c.autoReset=!1;let u={calls:0,triangles:0};for(let r=0;r<n;r++){c.reset();let n=performance.now();e(0);let r=performance.now();a(),o.push(r-n),s.push(performance.now()-n),u=ed(t)}c.autoReset=l;let d=e=>Number(e.sort((e,t)=>e-t)[e.length>>1].toFixed(2)),f={cpu:d(o),full:d(s),...u};return{text:`cpu ${f.cpu}ms, 그래픽까지 ${f.full}ms, 드로우콜 ${f.calls}, 삼각형 ${f.triangles}`,value:f}},tried:{line:`measure 3`,then:()=>!0}}),k({id:`shot`,name:`그림 떠내기`,help:`게임 화면을 PNG 주소(data:)로 돌려준다. HUD는 들어가지 않는다`,needs:`screen`,harmless:!0,run({screen:{frame:e,renderer:t}}){return e(0),{text:`그림을 떴어요. 스크립트에서 받아 쓰세요`,value:t.domElement.toDataURL(`image/png`)}},tried:{line:`shot`,then:()=>!0}}),A({id:`freecam`,name:`자유 카메라`,help:`루를 두고 카메라만 난다. 걷는 키로 날고, 점프로 오르고, 달리기로 빨라진다. 커서로 겨누는 명령은 카메라가 보는 곳에 듣는다`,needs:`screen`,harmless:!0,hold({screen:{input:e,session:t}}){let{rig:n}=t;n.loose=!0;let r=!1,i=e.gate.lock(`camera`,{opens:()=>r?null:uu}),a=t=>{r=!0;let[i,a,o,s]=[e.axis(`back`,`forward`),e.axis(`left`,`right`),Number(e.held(`jump`)),e.held(`sprint`)];r=!1;let{camera:{position:c},direction:l,yaw:u}=n,d=Math.min(t,.1)*cu*(s?lu:1);c.x+=(l.x*i-Math.cos(u)*a)*d,c.y+=(l.y*i+o)*d,c.z+=(l.z*i+Math.sin(u)*a)*d};return t.eachFrame.add(a),()=>{t.eachFrame.delete(a),i(),n.loose=!1}},tried:{line:`freecam on; frame 2`,then:({screen:{input:e,session:t}})=>t.rig.loose&&!e.gate.allows({id:`attack`})&&e.gate.allows({id:`look`})}})]),rd=20,id=(e,t)=>(ti(e.game),e.game.waves.finish(t),t===`won`?`이겼어요`:`졌어요`),ad=j(`웨이브`,30,[k({id:`start`,name:`바로 시작`,help:`다음 웨이브를 시작한다`,run({game:{waves:e}}){if(!e.building)throw new x(`쉬는 시간에만 시작할 수 있어요.`);return e.startNext(),`웨이브 ${e.wave} 시작`},state:({game:{waves:e}})=>({prep:`준비`,fight:`싸움`,break:`쉬는 시간 ${Math.ceil(e.breakLeft)}초`,won:`이김`,lost:`짐`})[e.phase],tried:{line:`start`,then:({game:e})=>e.waves.phase===`fight`&&e.waves.wave===1}}),k({id:`wave`,name:`웨이브 건너뛰기`,help:`그 웨이브의 바로 앞 쉬는 시간으로 간다. 나와 있던 적은 없애고, 그때까지 열렸을 문을 연다`,args:{wave:T(`웨이브`,1,99,{whole:!0,words:{last:{name:`마지막`,value:({game:e})=>e.waves.total}}})},run(e,{wave:t}){let{gates:n,waves:r}=e.game;if(ti(e.game),t>r.total)throw new x(`이 스테이지는 웨이브가 ${r.total}까지예요.`);e.host.screen?.session.cutFilm(),sr(e.game);for(let e=1;e<t;e++)for(let t of n.openingAt(e))n.open(t);return r.goTo(t),`웨이브 ${t} 앞이에요`},state:({game:{waves:e}})=>`${e.wave} / ${e.total}`,tried:{line:`wave last; start`,then:({game:{waves:e}})=>e.wave===e.total&&e.phase===`fight`}}),k({id:`endwave`,name:`웨이브 끝내기`,help:`이번 웨이브의 남은 적을 모두 쓰러뜨린다. 골드는 평소처럼 받는다. 마지막 웨이브면 이긴다`,run({game:e}){let{waves:t,world:n}=e;if(t.phase!==`fight`)throw new x(`싸우는 중이 아니에요. start로 먼저 시작하세요.`);let{wave:r}=t,i=n.time,a=t.remaining;t.callOff(),or(e);let o=p(n,()=>{t.phase!==`fight`||t.wave!==r||n.time-i>rd?o():or(e)});return`남은 ${a}마리를 치웠어요`},tried:{line:`start; step 120; endwave; step 300`,then:({game:{waves:e}})=>e.phase===`break`&&e.wave===1}}),A({id:`rest`,name:`쉬는 시간 멈추기`,help:`다음 웨이브가 저절로 시작되지 않는다`,hold({game:{waves:e,world:t}}){let n=e.breakLeft;return p(t,()=>{e.phase===`break`?(n=Math.max(1,n||e.breakLeft),e.breakLeft=n):n=0})},tried:{line:`wave 2; rest on; step 2400`,then:({game:{waves:e}})=>e.phase===`break`&&e.breakLeft>29}}),k({id:`win`,name:`이기기`,help:`판을 바로 이긴다`,run:e=>id(e,`won`),tried:{line:`win`,then:({game:e})=>e.waves.phase===`won`}}),k({id:`lose`,name:`지기`,help:`판을 바로 진다`,run:e=>id(e,`lost`),tried:{line:`lose`,then:({game:e})=>e.waves.phase===`lost`&&!h(e).length}})]),od=Object.assign({"./list/enemies.ts":si,"./list/lou.ts":li,"./list/money.ts":di,"./list/scenes.ts":so,"./list/stage.ts":uo,"./list/time.ts":es,"./list/traps.ts":rc,"./list/view.ts":nd,"./list/waves.ts":ad}),sd=new Map;for(let e of Object.values(od)){let t=sd.get(e.name);sd.set(e.name,t?{...t,order:Math.min(t.order,e.order),cheats:[...t.cheats,...e.cheats]}:e)}var X=[...sd.values()].sort((e,t)=>e.order-t.order),Z=new Map(X.flatMap(e=>e.cheats).map(e=>[e.id,e])),cd=X.flatMap(e=>e.cheats).map(e=>e.id),ld=cd.find((e,t)=>cd.indexOf(e)<t);if(ld)throw Error(`명령 "${ld}"이(가) 두 번 나옵니다.`);var ud=8,dd=8,ef=400,tf=`상황`;function Q(e,t=``,n=``){let r=document.createElement(e);return r.className=t,r.textContent=n,r}function $(e,t,n=``){let r=Q(`button`,``,e);return r.type=`button`,r.title=n,r.addEventListener(`click`,t),r}var nf=class{runner;door;root=Q(`div`,`cheat-panel`);field=Q(`input`,`cheat-field`);options=Q(`div`,`cheat-options`);answer=Q(`output`,`cheat-answer`);recent=Q(`div`,`cheat-recent`);list=Q(`div`,`cheat-list`);aim=Q(`div`,`cheat-aim`);rows=[];sceneBox;shown=!1;holding=!1;before=null;timer=0;hint={from:0,options:[],usage:``};at=-1;past=-1;constructor(e,t){this.runner=e,this.door=t;let{aim:n,answer:r,field:i,list:a,options:o,recent:s,root:c}=this;Object.assign(i,{placeholder:`찾기, 또는 명령 (gold 500; speed 4)`,spellcheck:!1,autocomplete:`off`});let l=Q(`header`),u=Q(`b`,``,`치트`),d=Q(`small`,``,`게임 화면을 누르면 창을 둔 채 놀아요`);l.append(u,d,$(`모두 끄기`,()=>this.run(`off`),`켜 둔 것을 모두 끄기`),$(`×`,()=>this.close(),`닫기`)),c.append(l,i,o,r,s,a),this.build(),function(e,t,n){e.addEventListener(`keydown`,e=>{if(e.stopPropagation(),e.isComposing)return;if(e.key===`Escape`){e.preventDefault(),n.leave();return}if(e.target!==t)return;let r={Enter:()=>n.enter(),Tab:()=>n.complete(),ArrowUp:()=>n.move(-1),ArrowDown:()=>n.move(1)}[e.key];r&&(e.preventDefault(),r())}),e.addEventListener(`keyup`,e=>e.stopPropagation()),e.addEventListener(`mousedown`,e=>{e.target.closest(`button`)&&e.preventDefault()})}(c,i,{enter:()=>this.enter(),complete:()=>this.complete(),move:e=>this.move(e),leave:()=>this.close()}),i.addEventListener(`input`,()=>{/[`₩]/.test(i.value)&&(i.value=i.value.replace(/[`₩]/g,``)),this.past=-1,this.suggest()}),o.addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.i;t&&this.take(Number(t))}),t.canvas.addEventListener(`click`,()=>{this.holding&&this.give()}),n.append(Q(`i`))}toggle(){this.holding?this.close():this.open()}open(){this.shown||(this.shown=!0,document.body.append(this.root,this.aim),this.timer=window.setInterval(()=>this.states(),ef),this.moved()),this.seize()}close(){this.shown&&(this.shown=!1,clearInterval(this.timer),this.give(),this.root.remove(),this.aim.remove())}again(){let[e]=B.get().recent;e&&this.run(e)}seize(){this.holding||(this.before=document.activeElement),this.holding=!0,document.body.classList.add(`cheat-holding`),this.door.letGo(),this.field.focus(),this.field.select(),this.suggest()}give(){this.holding&&(this.holding=!1,document.body.classList.remove(`cheat-holding`),document.activeElement?.blur(),this.before?.isConnected&&this.before.focus(),this.options.replaceChildren(),this.door.takeBack())}moved(){this.holding&&this.door.letGo(),this.shown&&(this.fill(),this.refresh())}run(e){let t=!0;try{this.say(this.runner.run(e).map(e=>e.text).join(`
`))}catch(e){if(!(e instanceof x))throw this.say(`명령이 멈췄어요: ${e instanceof Error?e.message:String(e)}`,!0),e;this.say(e.message,!0),t=!1}if(t){let{recent:t}=B.get();B.set({recent:[e,...t.filter(t=>t!==e)].slice(0,ud)})}return this.refresh(),t}say(e,t=!1){this.answer.textContent=e,this.answer.classList.toggle(`wrong`,t)}enter(){if(this.at>=0){this.complete();return}let e=this.field.value.trim();e&&this.run(e)&&(this.field.value=``,this.suggest())}complete(){this.take(Math.max(0,this.at))}take(e){let{field:t,hint:{from:n,options:r}}=this;r[e]&&(t.value=`${t.value.slice(0,n)}${R(r[e].id)} `,this.suggest())}move(e){let{field:t}=this,{recent:n}=B.get();if(!t.value||this.past>=0){this.past=Math.max(-1,Math.min(n.length-1,this.past-e)),t.value=n[this.past]??``,this.suggest();return}let r=Math.min(dd,this.hint.options.length);this.at=Math.max(-1,Math.min(r-1,this.at+e)),this.drawOptions()}suggest(){let{value:e}=this.field;this.hint=this.runner.hint(e),this.at=-1,this.drawOptions(),this.filter(e)}drawOptions(){let{at:e,field:t,hint:n,options:r}=this,i=!!t.value.trim();r.replaceChildren(...i?n.options.slice(0,dd).map((t,n)=>{let r=$(``,()=>{});return r.dataset.i=String(n),r.append(Q(`b`,``,t.id),...t.name===t.id?[]:[Q(`span`,``,t.name)]),r.classList.toggle(`on`,n===e),r}):[],...i&&n.usage?[Q(`code`,``,n.usage)]:[])}build(){let{shut:e}=B.get();for(let t of X){let n=Q(`details`);n.open=!e.includes(t.name);let r=Q(`summary`,``,t.name);if(n.append(r),n.addEventListener(`toggle`,()=>{if(this.field.value.trim())return;let e=B.get().shut.filter(e=>e!==t.name);B.set({shut:n.open?e:[...e,t.name]})}),t.name===tf&&n.append(this.sceneBox=Q(`div`,`cheat-scenes`)),t.name!==tf){let e=Q(`div`,`flips`);n.append(e);for(let r of t.cheats)(r.args.on?.field.type===`flip`?e:n).append(this.row(r))}this.list.append(n)}}row(e){let t=Q(`form`);t.title=`${z(e)}
${e.help}`;let n=Q(`small`),r=Q(`span`,`name`,e.name),i={cheat:e,el:t,state:n,lists:[]};this.rows.push(i);let a=Object.entries(e.args),[o]=a;if(o?.[1].field.type===`flip`)return t.append($(``,()=>this.run(`${e.id} ${this.runner.holds.has(e.id)?`off`:`on`}`)),r),t;t.append(r,n);let s=o?.[1].field.type===`number`?o[1].field.quick:[],c=a.map(([e,t])=>[e,this.cell(t,i)]),l=()=>this.run([e.id,...function(e){let t=!1;return e.flatMap(([e,n])=>{let r=n.trim();return r?[t?`${e}=${R(r)}`:R(r)]:(t=!0,[])})}(c.map(([e,t])=>[e,t.value]))].join(` `));if(s.length){let e=Q(`div`,`quick`);for(let t of s)e.append($(t,()=>{c[0][1].value=t,l()}));t.append(e)}let u=Q(`div`,a.length>1?`cells wide`:`cells`),d=$(e.holds?`적용`:`실행`,()=>{});return d.type=`submit`,u.append(...c.map(([,e])=>e),d),t.append(u),t.addEventListener(`submit`,e=>{e.preventDefault(),l()}),t}cell(e,t){if(e.field.type===`pick`){let n=Q(`select`);return n.title=e.label,t.lists.push({kind:e,into:n}),n}let n=Q(`input`),{field:r}=e;if(n.placeholder=e.blank===null?e.label:`${e.label}: ${e.blank}`,n.title=`${e.label} (${e.range})`,r.type===`number`)return n.classList.add(`number`),n.inputMode=`decimal`,n;let i=`cheat-${t.cheat.id}-${t.lists.length}`,a=Q(`datalist`);return a.id=i,n.setAttribute(`list`,i),this.root.append(a),t.lists.push({kind:e,into:a}),n}fill(){for(let{kind:e,into:t}of this.rows.flatMap(e=>e.lists)){let n=[];try{n=e.options(this.runner.ctx)}catch(e){if(!(e instanceof x))throw e}let r=t instanceof HTMLSelectElement?t.value:``,i=t instanceof HTMLSelectElement&&e.blank!==null?[new Option(`${e.label}: ${n.find(t=>t.id===e.blank)?.name??e.blank}`,``)]:[];t.replaceChildren(...i,...n.map(({id:e,name:n})=>new Option(n===e||t instanceof HTMLSelectElement?n:`${n}`,e))),r&&t instanceof HTMLSelectElement&&(t.value=r)}}refresh(){this.shown&&(this.states(),this.recent.replaceChildren(...B.get().recent.map(e=>$(e,()=>this.run(e),e))),this.drawScenes())}states(){let{ctx:e,holds:t}=this.runner,[n,r]=[`.cheat-strip`,`.corner`].map(e=>document.querySelector(e)?.getBoundingClientRect());this.root.style.top=n?`${Math.round(n.bottom+10)}px`:``,this.aim.style.visibility=this.runner.host.game?``:`hidden`,this.root.style.bottom=r?`${Math.round(innerHeight-r.top+10)}px`:``;for(let{cheat:n,el:r,state:i}of this.rows){r.classList.toggle(`on`,t.has(n.id));let a=null;try{a=n.state?.(e)??null}catch(e){if(!(e instanceof x))throw e}let o=a?.replace(n.name,``).trim()??``;i.textContent!==o&&(i.textContent=o)}}drawScenes(){let e=Q(`form`,`tools`),t=Q(`input`);t.placeholder=`지금 상황의 이름`;let n=()=>{t.value.trim()?this.run(`save ${R(t.value.trim())}`):t.focus()};e.addEventListener(`submit`,e=>{e.preventDefault(),n()});let r=e=>()=>{this.run(`copy ${e}`)&&this.clip(this.answer.textContent)};e.append(t,$(`저장`,n,`지금 상황을 이 이름으로 저장`),$(`명령 복사`,r(`line`),`지금 상황을 만드는 명령을 복사`),$(`주소 복사`,r(`url`),`지금 상황으로 바로 열리는 주소를 복사`)),this.sceneBox.replaceChildren(...da().map(e=>this.scene(e)),e)}scene(e){let t=Q(`div`,`scene`);return t.classList.toggle(`own`,e.own),t.append($(e.name,()=>this.run(`do ${R(e.name)}`),e.line)),e.own&&t.append($(`줄 복사`,()=>{this.clip(sa(e)),this.say(`scenes.txt에 붙일 줄을 복사했어요.
${sa(e)}`)},`src/cheats/scenes.txt에 붙이면 모두가 쓰는 상황이 된다`),$(`×`,()=>this.run(`forget ${R(e.name)}`),`지우기`)),t}clip(e){let t=()=>getSelection()?.selectAllChildren(this.answer);navigator.clipboard?navigator.clipboard.writeText(e).catch(t):t()}filter(e){let t=e.split(`;`).at(-1).trim(),[n]=t.split(/\s/),r=new Set(Z.has(n)?[n]:oa([...Z.values()],t.replace(/\s/g,``),e=>Z.get(e.id).help).map(e=>e.id));for(let{cheat:e,el:n}of this.rows)n.hidden=!!t&&!r.has(e.id);let{shut:i}=B.get();[...this.list.children].forEach((e,n)=>{let r=[...e.querySelectorAll(`form:not(.tools)`)].some(e=>!e.hidden);e.hidden=!!t&&!r,e.open=t?r:!i.includes(X[n].name)}),this.sceneBox.hidden=!!t}},rf=class{holds;el=document.createElement(`div`);constructor(e){this.holds=e,this.el.className=`cheat-strip`,e.onChange=()=>this.draw(),this.el.addEventListener(`click`,t=>{let{id:n}=t.target.dataset;n&&e.drop(n)})}draw(){let{el:e,holds:t}=this;e.innerHTML=``;for(let{id:n,text:r}of t.all){let t=document.createElement(`button`);t.dataset.id=n,t.textContent=r,t.title=`눌러서 끄기`,e.append(t)}t.all.length?document.body.append(e):e.remove()}},af=`Backquote`;function of(e){let t=new ia({data:e.data,get game(){return e.run()?.game??null},get yaw(){return e.run()?.rig.yaw??0},aim:()=>e.run()?.rig.aim()??null,open:(t,n,r)=>e.open(t,n,r),advance:t=>e.run()?.advance(t)??0,stain:()=>{let t=e.run();t&&(t.counted=!1)},screen:{input:e.input,renderer:e.renderer,get session(){let t=e.run();if(!t)throw new x(`열린 판이 없어요.`);return t},frame:t=>e.frame(t),loop:t=>e.loop(t),stay:t=>e.stay(t),forgetTips:()=>e.forgetTips()}});new rf(t.holds);let n=null,r=()=>n??=new nf(t,e);(function(e,t){let n=n=>{n.code!==e||n.ctrlKey||n.altKey||n.metaKey||(n.preventDefault(),n.stopPropagation(),n.repeat||t(n.shiftKey))};return addEventListener(`keydown`,n,{capture:!0}),()=>removeEventListener(`keydown`,n,{capture:!0})})(af,e=>{e?r().again():r().toggle()});let i=e=>{t.moved(!!e),n?.moved()};Object.assign(window,{cheat:e=>{try{return t.ask(e)}finally{n?.refresh()}}});let a=new URLSearchParams(location.search).get(`cheats`);return a&&queueMicrotask(()=>{try{t.run(a)}catch(e){if(!(e instanceof x))throw e;r().open(),r().say(e.message,!0)}}),i}export{of as install};