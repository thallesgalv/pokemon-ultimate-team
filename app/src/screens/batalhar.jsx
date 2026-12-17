// Gerado a partir de Batalhar.dc.html (protótipo). Lógica original preservada.
/* eslint-disable */
import { holdWallet, releaseWallet } from '../walletHold.js';
import React from 'react';
import { DCLogic, S } from '../dc.js';

const CSS = "\n.card-shine{position:absolute;inset:0;border-radius:4px;pointer-events:none;z-index:5;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.3) 47%,rgba(255,229,138,.25) 52%,transparent 64%);background-size:250% 100%;background-repeat:no-repeat;mix-blend-mode:screen;animation:card-shine 2.8s ease-in-out infinite}@keyframes card-shine{from{background-position:130% 0}to{background-position:-130% 0}}@media (prefers-reduced-motion: reduce){.card-shine{animation:none;background-position:50% 0;opacity:.5}}\nbody{margin:0;background:#0B0D12}\na{color:#A4A9B6}a:hover{color:#F2F3F5}\nbutton{font-family:inherit}\n.spr{background-image:url(assets/sprites.png);background-size:1040px 4800px;background-repeat:no-repeat;image-rendering:pixelated}\n.spr-sm{background-image:url(assets/sprites.png);background-size:624px 2880px;background-repeat:no-repeat;image-rendering:pixelated}\n.scroll::-webkit-scrollbar{display:none}\n/* batalha: o atacante avança, o atingido treme, o dano sobe. Pares a/b para a animação recomeçar a cada evento */\n.lunge-r-a,.lunge-r-b{animation:lunge-r calc(.37s / var(--bs,1)) ease-out}.lunge-l-a,.lunge-l-b{animation:lunge-l calc(.37s / var(--bs,1)) ease-out}\n.lunge-r-b{animation-name:lunge-r2}.lunge-l-b{animation-name:lunge-l2}\n@keyframes lunge-r{40%{transform:translateX(14px) scale(1.04)}}@keyframes lunge-r2{40%{transform:translateX(14px) scale(1.04)}}\n@keyframes lunge-l{40%{transform:translateX(-14px) scale(1.04)}}@keyframes lunge-l2{40%{transform:translateX(-14px) scale(1.04)}}\n.shake-a{animation:shake calc(.39s / var(--bs,1)) ease-out calc(.1s / var(--bs,1))}.shake-b{animation:shake2 calc(.39s / var(--bs,1)) ease-out calc(.1s / var(--bs,1))}\n@keyframes shake{20%,60%{transform:translateX(-5px);filter:brightness(1.8)}40%,80%{transform:translateX(5px)}}\n@keyframes shake2{20%,60%{transform:translateX(-5px);filter:brightness(1.8)}40%,80%{transform:translateX(5px)}}\n.float-a{animation:floatup calc(.7s / var(--bs,1)) ease-out calc(.1s / var(--bs,1)) both}.float-b{animation:floatup2 calc(.7s / var(--bs,1)) ease-out calc(.1s / var(--bs,1)) both}\n@keyframes floatup{from{transform:translateY(8px);opacity:0}25%{opacity:1}to{transform:translateY(-14px);opacity:1}}\n@keyframes floatup2{from{transform:translateY(8px);opacity:0}25%{opacity:1}to{transform:translateY(-14px);opacity:1}}\n/* cartas empilhadas: fade embaixo e, ao rolar, cada carta cresce ao entrar */\n.deck{-webkit-mask-image:linear-gradient(to bottom,transparent 0%,rgba(0,0,0,.18) 3%,#000 8%,#000 45%,rgba(0,0,0,.18) 64%,transparent 82%);mask-image:linear-gradient(to bottom,transparent 0%,rgba(0,0,0,.18) 3%,#000 8%,#000 45%,rgba(0,0,0,.18) 64%,transparent 82%)}\n/* debug: batalha 50x, todas as animações quase instantâneas */\n.fast-battle *{animation-duration:.02s!important;animation-delay:0s!important;transition-duration:.02s!important;transition-delay:0s!important}\n/* rolagem animada até a carta ativa: espera o nocaute aparecer e desliza */\n.deck-track{transition:transform calc(.78s / var(--bs,1)) cubic-bezier(.45,0,.2,1) calc(.61s / var(--bs,1))}\n.call-a{animation:callpop calc(.39s / var(--bs,1)) cubic-bezier(.2,.9,.3,1.3) both}.call-b{animation:callpop2 calc(.39s / var(--bs,1)) cubic-bezier(.2,.9,.3,1.3) both}\n@keyframes callpop{from{transform:scale(.6);opacity:0}}@keyframes callpop2{from{transform:scale(.6);opacity:0}}\n.frame-rare,.frame-leg{position:absolute;box-sizing:border-box;border-radius:7px;pointer-events:none;overflow:hidden;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}\n.frame-rare::before,.frame-leg::before{content:'';position:absolute;left:50%;top:50%;width:440px;height:440px;margin:-220px 0 0 -220px;animation:frame-spin linear infinite}\n/* rara: contorno prateado com dois feixes brancos largos dando a volta */\n.frame-rare{inset:-3px;padding:4px}\n.frame-rare::before{background:conic-gradient(#8C96AA 0deg,#8C96AA 95deg,#fff 150deg,#DDE6FF 175deg,#8C96AA 215deg,#8C96AA 275deg,#fff 330deg,#DDE6FF 355deg,#8C96AA 360deg);animation-duration:1.4s}\n/* lendária: arco-íris dourado girando + glow pulsando por fora */\n.frame-leg{inset:-4px;padding:4px}\n.frame-leg::before{background:conic-gradient(#FFD45C,#FF8A3D,#FFF3B0,#B57EDC,#7EE2FF,#FFF3B0,#FFD45C);animation-duration:1.8s}\n.aura-bad{position:absolute;inset:-2px;border-radius:8px;border:2px solid #FF2E2E;pointer-events:none;z-index:6;box-shadow:0 0 14px 4px rgba(255,20,20,.75),0 0 30px 10px rgba(230,0,0,.35),inset 0 0 20px 4px rgba(255,20,20,.4);animation:aura-bad 2.4s ease-in-out infinite}@keyframes aura-bad{0%,100%{opacity:.45}50%{opacity:1}}@media (prefers-reduced-motion: reduce){.aura-bad{animation:none;opacity:.8}}\n.glow-leg{position:absolute;inset:-4px;border-radius:8px;pointer-events:none;animation:leg-glow 1.2s ease-in-out infinite alternate}\n@keyframes frame-spin{to{transform:rotate(360deg)}}\n@keyframes leg-glow{from{box-shadow:0 0 8px 2px rgba(255,212,92,.45)}to{box-shadow:0 0 26px 8px rgba(255,212,92,.9)}}\n.ach-toast{animation:ach-in .35s ease-out both}@keyframes ach-in{from{transform:translateY(-16px);opacity:0}}@media (prefers-reduced-motion: reduce){.ach-toast{animation:none}}\n";


const DATA = [[1,"Bulbasaur","grass/poison",2,[[28,26,31,25,27,1,1],[38,36,41,35,37,2,0],[48,46,51,45,47,3,0]],0],[2,"Ivysaur","grass/poison",3,[[42,37,52,39,42,3,0],[52,47,62,49,52,4,1],[62,57,72,59,62,5,0]],1],[3,"Venusaur","grass/poison",6,[[66,61,74,57,64,5,1],[76,71,84,67,74,6,0],[86,81,94,77,84,7,0]],2],[4,"Charmander","fire",1,[[20,18,22,44,26,1,1],[30,28,32,54,36,2,1],[40,38,42,64,46,3,0]],0],[5,"Charmeleon","fire",3,[[41,26,38,57,40,3,1],[51,36,48,67,50,4,1],[61,46,58,77,60,5,0]],4],[6,"Charizard","fire/flying",6,[[65,46,65,74,62,5,0],[75,56,75,84,72,6,1],[85,66,85,94,82,7,0]],5],[7,"Squirtle","water",1,[[27,16,32,24,24,1,1],[37,26,42,34,34,2,0],[47,36,52,44,44,3,0]],0],[8,"Wartortle","water",3,[[42,26,53,39,39,2,1],[52,36,63,49,49,3,0],[62,46,73,59,59,4,1]],7],[9,"Blastoise","water",5,[[66,46,74,57,60,5,0],[76,56,84,67,70,6,0],[86,66,94,77,80,7,1]],8],[10,"Caterpie","bug",1,[[28,12,11,25,18,1,1],[38,22,21,35,28,1,0],[48,32,31,45,38,2,0]],0],[11,"Metapod","bug",1,[[32,11,16,13,17,1,1],[42,21,26,23,27,1,0],[52,31,36,33,37,2,0]],10],[12,"Butterfree","bug/flying",3,[[42,37,42,48,42,3,0],[52,47,52,58,52,4,1],[62,57,62,68,62,5,0]],11],[13,"Weedle","bug/poison",1,[[20,12,11,30,18,1,1],[30,22,21,40,28,1,1],[40,32,31,50,38,2,0]],0],[14,"Kakuna","bug/poison",1,[[28,11,14,16,16,1,1],[38,21,24,26,26,1,0],[48,31,34,36,36,2,0]],13],[15,"Beedrill","bug/poison",3,[[51,37,19,54,40,3,0],[61,47,29,64,50,4,0],[71,57,39,74,60,5,0]],14],[16,"Pidgey","normal/flying",1,[[20,13,14,38,21,1,0],[30,23,24,48,31,2,0],[40,33,34,58,41,3,0]],0],[17,"Pidgeotto","normal/flying",3,[[51,22,25,53,36,2,0],[61,32,35,63,46,3,1],[71,42,45,73,56,4,0]],16],[18,"Pidgeot","normal/flying",4,[[72,37,53,70,56,4,0],[82,47,63,80,66,5,1],[92,57,73,90,76,6,0]],17],[19,"Rattata","normal",1,[[12,21,12,54,25,1,1],[22,31,22,64,35,2,0],[32,41,32,74,45,3,0]],0],[20,"Raticate","normal",4,[[37,44,28,74,46,3,0],[47,54,38,84,56,4,1],[57,64,48,94,66,5,0]],19],[21,"Spearow","normal/flying",1,[[20,22,12,48,26,1,1],[30,32,22,58,36,2,1],[40,42,32,68,46,3,0]],0],[22,"Fearow","normal/flying",4,[[51,51,41,74,54,4,1],[61,61,51,84,64,5,0],[71,71,61,94,74,6,0]],21],[23,"Ekans","poison",1,[[16,22,19,33,23,1,0],[26,32,29,43,33,2,1],[36,42,39,53,43,3,0]],0],[24,"Arbok","poison",4,[[42,46,45,57,48,3,1],[52,56,55,67,58,4,0],[62,66,65,77,68,5,0]],23],[25,"Pikachu","electric",2,[[16,19,16,65,29,1,1],[26,29,26,75,39,2,0],[36,39,36,85,49,3,0]],0],[26,"Raichu","electric",4,[[42,51,53,74,55,4,0],[52,61,63,84,65,5,0],[62,71,73,94,75,6,0]],25],[27,"Sandshrew","ground",2,[[32,35,32,20,30,2,0],[42,45,42,30,40,3,0],[52,55,52,40,50,4,0]],0],[28,"Sandslash","ground",5,[[63,61,65,44,58,4,1],[73,71,75,54,68,5,1],[83,81,85,64,78,6,0]],27],[29,"Nidoran♀","poison",1,[[37,15,22,23,23,1,0],[47,25,32,33,33,2,0],[57,35,42,43,43,3,0]],0],[30,"Nidorina","poison",3,[[60,25,38,38,39,2,1],[70,35,48,48,49,3,0],[80,45,58,58,59,4,0]],29],[31,"Nidoqueen","poison/ground",5,[[73,45,64,56,58,4,1],[83,55,74,66,68,5,0],[93,65,84,76,78,6,0]],30],[32,"Nidoran♂","poison",1,[[31,21,16,30,24,1,0],[41,31,26,40,34,2,0],[51,41,36,50,44,3,0]],0],[33,"Nidorino","poison",3,[[50,35,30,44,39,2,0],[60,45,40,54,49,3,0],[70,55,50,64,59,4,0]],32],[34,"Nidoking","poison/ground",5,[[71,55,59,61,61,5,1],[81,65,69,71,71,6,0],[91,75,79,81,81,7,0]],33],[35,"Clefairy","normal",2,[[60,22,28,16,30,2,1],[70,32,38,26,40,3,0],[80,42,48,36,50,4,0]],0],[36,"Clefable","normal",4,[[78,46,61,39,54,4,1],[88,56,71,49,64,5,0],[98,66,81,59,74,6,1]],35],[37,"Vulpix","fire",2,[[19,26,25,44,29,1,0],[29,36,35,54,39,2,1],[39,46,45,64,49,3,0]],0],[38,"Ninetales","fire",6,[[63,61,71,74,67,5,1],[73,71,81,84,77,6,0],[83,81,91,94,87,7,0]],37],[39,"Jigglypuff","normal",1,[[83,13,10,11,26,1,1],[93,23,20,21,36,2,1],[99,33,30,31,45,3,0]],0],[40,"Wigglytuff","normal",3,[[84,31,23,25,38,2,1],[94,41,33,35,48,3,1],[99,51,43,45,57,4,0]],39],[41,"Zubat","poison/flying",1,[[20,13,14,33,20,1,1],[30,23,24,43,30,2,0],[40,33,34,53,40,3,1]],0],[42,"Golbat","poison/flying",4,[[63,37,53,65,53,4,1],[73,47,63,75,63,5,0],[83,57,73,85,73,6,0]],41],[43,"Oddish","grass/poison",2,[[28,35,42,13,30,2,1],[38,45,52,23,40,3,0],[48,55,62,33,50,4,0]],0],[44,"Gloom","grass/poison",3,[[42,46,59,20,42,3,1],[52,56,69,30,52,4,0],[62,66,79,40,62,5,0]],43],[45,"Vileplume","grass/poison",5,[[63,61,74,30,57,4,0],[73,71,84,40,67,5,0],[83,81,94,50,77,6,0]],44],[46,"Paras","bug/grass",1,[[16,31,28,12,23,1,0],[26,41,38,22,33,2,0],[36,51,48,32,43,3,0]],0],[47,"Parasect","bug/grass",3,[[42,56,62,13,44,3,1],[52,66,72,23,54,4,1],[62,76,82,33,64,5,0]],46],[48,"Venonat","bug/poison",1,[[42,19,21,25,26,1,0],[52,29,31,35,36,2,0],[62,39,41,45,46,3,0]],0],[49,"Venomoth","bug/poison",5,[[60,51,57,65,58,4,0],[70,61,67,75,68,5,0],[80,71,77,85,78,6,0]],48],[50,"Diglett","ground",2,[[10,19,13,71,29,1,1],[20,29,23,81,39,2,0],[30,39,33,91,49,3,0]],0],[51,"Dugtrio","ground",3,[[16,37,35,83,44,3,1],[26,47,45,93,54,4,0],[36,57,55,99,63,5,0]],50],[52,"Meowth","normal",2,[[20,13,14,65,28,1,0],[30,23,24,75,38,2,0],[40,33,34,85,48,3,0]],0],[53,"Persian","normal",4,[[51,31,39,82,50,4,1],[61,41,49,92,60,5,1],[71,51,59,99,69,5,0]],52],[54,"Psyduck","water",1,[[32,18,25,33,26,1,0],[42,28,35,43,36,2,0],[52,38,45,53,46,3,0]],0],[55,"Golduck","water",5,[[66,45,61,61,57,4,1],[76,55,71,71,67,5,0],[86,65,81,81,77,6,0]],54],[56,"Mankey","fighting",2,[[20,37,13,48,30,2,1],[30,47,23,58,40,3,1],[40,57,33,68,50,4,0]],0],[57,"Primeape","fighting",5,[[51,67,35,71,57,4,1],[61,77,45,81,67,5,0],[71,87,55,91,77,6,0]],56],[58,"Growlithe","fire",2,[[37,31,23,39,32,2,0],[47,41,33,49,42,3,0],[57,51,43,59,52,4,0]],0],[59,"Arcanine","fire",7,[[73,71,62,71,69,5,1],[83,81,72,81,79,6,0],[93,91,82,91,89,7,0]],58],[60,"Poliwag","water",2,[[20,16,16,65,29,1,1],[30,26,26,75,39,2,0],[40,36,36,85,49,3,0]],0],[61,"Poliwhirl","water",3,[[51,26,32,65,42,3,0],[61,36,42,75,52,4,1],[71,46,52,85,62,5,0]],60],[62,"Poliwrath","water/fighting",5,[[73,46,65,48,57,4,0],[83,56,75,58,67,5,0],[93,66,85,68,77,6,0]],61],[63,"Abra","psychic",4,[[11,67,35,65,47,3,1],[21,77,45,75,57,4,1],[31,87,55,85,67,5,0]],0],[64,"Kadabra","psychic",5,[[20,77,57,79,61,5,1],[30,87,67,89,71,6,0],[40,97,77,99,81,7,0]],63],[65,"Alakazam","psychic",7,[[37,85,73,83,72,6,0],[47,95,83,93,82,7,0],[57,99,93,99,89,7,0]],64],[66,"Machop","fighting",2,[[60,37,19,16,32,2,0],[70,47,29,26,42,3,0],[80,57,39,36,52,4,0]],0],[67,"Machoke","fighting",4,[[66,61,35,25,47,3,0],[76,71,45,35,57,4,0],[86,81,55,45,67,5,0]],66],[68,"Machamp","fighting",5,[[73,82,53,33,61,5,0],[83,92,63,43,71,6,0],[93,99,73,53,80,7,0]],67],[69,"Bellsprout","grass/poison",2,[[32,35,25,20,28,1,0],[42,45,35,30,38,2,0],[52,55,45,40,48,3,0]],0],[70,"Weepinbell","grass/poison",4,[[51,51,46,33,45,3,1],[61,61,56,43,55,4,0],[71,71,66,53,65,5,0]],69],[71,"Victreebel","grass/poison",6,[[66,67,65,48,62,5,0],[76,77,75,58,72,6,0],[86,87,85,68,82,7,0]],70],[72,"Tentacool","water/poison",4,[[20,61,46,48,46,3,1],[30,71,56,58,56,4,1],[40,81,66,68,66,5,0]],0],[73,"Tentacruel","water/poison",7,[[66,77,74,74,73,6,0],[76,87,84,84,83,7,0],[86,97,94,94,93,8,0]],72],[74,"Geodude","rock/ground",2,[[20,37,42,11,28,1,1],[30,47,52,21,38,2,0],[40,57,62,31,48,3,0]],0],[75,"Graveler","rock/ground",3,[[37,56,62,16,44,3,1],[47,66,72,26,54,4,0],[57,76,82,36,64,5,0]],74],[76,"Golem","rock/ground",5,[[66,71,74,25,59,4,1],[76,81,84,35,69,5,0],[86,91,94,45,79,6,1]],75],[77,"Ponyta","fire",4,[[32,46,35,65,45,3,1],[42,56,45,75,55,4,1],[52,66,55,85,65,5,0]],0],[78,"Rapidash","fire",6,[[51,61,57,79,63,5,0],[61,71,67,89,73,6,0],[71,81,77,99,83,7,0]],77],[79,"Slowpoke","water/psychic",2,[[73,26,25,10,31,2,1],[83,36,35,20,41,3,1],[93,46,45,30,51,4,0]],0],[80,"Slowbro","water/psychic",4,[[78,37,77,13,49,3,1],[88,47,87,23,59,4,1],[98,57,97,33,69,5,1]],79],[81,"Magnemite","electric",3,[[11,56,65,25,42,3,0],[21,66,75,35,52,4,0],[31,76,85,45,62,5,0]],0],[82,"Magneton","electric",6,[[32,77,82,48,62,5,0],[42,87,92,58,72,6,0],[52,97,99,68,81,7,0]],81],[83,"Farfetch’d","normal/flying",2,[[37,26,31,39,33,2,1],[47,36,41,49,43,3,0],[57,46,51,59,53,4,0]],0],[84,"Doduo","normal/flying",3,[[16,46,16,54,35,2,0],[26,56,26,64,45,3,0],[36,66,36,74,55,4,0]],0],[85,"Dodrio","normal/flying",5,[[42,71,42,74,59,4,0],[52,81,52,84,69,5,0],[62,91,62,94,79,6,0]],84],[86,"Seel","water",3,[[51,31,39,25,36,2,1],[61,41,49,35,46,3,0],[71,51,59,45,56,4,0]],0],[87,"Dewgong","water/ice",5,[[73,56,71,48,61,5,0],[83,66,81,58,71,6,0],[93,76,91,68,81,7,0]],86],[88,"Grimer","poison",2,[[66,37,21,12,33,2,0],[76,47,31,22,43,3,0],[86,57,41,32,53,4,0]],0],[89,"Muk","poison",4,[[81,67,50,30,56,4,1],[91,77,60,40,66,5,0],[99,87,70,50,76,6,0]],88],[90,"Shellder","water",2,[[12,26,53,20,28,1,1],[22,36,63,30,38,2,1],[32,46,73,40,48,3,0]],0],[91,"Cloyster","water/ice",5,[[32,56,85,48,56,4,0],[42,66,95,58,66,5,0],[52,76,99,68,75,6,0]],90],[92,"Gastly","ghost/poison",4,[[12,61,42,57,45,3,1],[22,71,52,67,55,4,0],[32,81,62,77,65,5,0]],0],[93,"Haunter","ghost/poison",5,[[28,75,62,71,61,5,0],[38,85,72,81,71,6,0],[48,95,82,91,81,7,0]],92],[94,"Gengar","ghost/poison",7,[[42,82,77,81,73,6,1],[52,92,87,91,83,7,1],[62,99,97,99,91,8,0]],93],[95,"Onix","rock/ground",3,[[16,13,77,48,38,2,1],[26,23,87,58,48,3,1],[36,33,97,68,58,4,0]],0],[96,"Drowzee","psychic",3,[[42,51,46,24,41,3,0],[52,61,56,34,51,4,1],[62,71,66,44,61,5,0]],0],[97,"Hypno","psychic",6,[[72,75,74,47,67,5,1],[82,85,84,57,77,6,1],[92,95,94,67,87,7,1]],96],[98,"Krabby","water",3,[[12,67,32,30,38,2,1],[22,77,42,40,48,3,0],[32,87,52,50,58,4,0]],0],[99,"Kingler","water",6,[[37,82,65,54,62,5,0],[47,92,75,64,72,6,1],[57,99,85,74,81,7,0]],98],[100,"Voltorb","electric",2,[[20,19,25,74,34,2,1],[30,29,35,84,44,3,0],[40,39,45,94,54,4,0]],0],[101,"Electrode","electric",4,[[42,37,57,85,55,4,0],[52,47,67,95,65,5,1],[62,57,77,99,74,6,0]],100],[102,"Exeggcute","grass/psychic",2,[[42,22,50,20,33,2,0],[52,32,60,30,43,3,1],[62,42,70,40,53,4,0]],0],[103,"Exeggutor","grass/psychic",7,[[78,79,81,33,68,5,0],[88,89,91,43,78,6,0],[98,99,99,53,87,7,0]],102],[104,"Cubone","ground",2,[[32,16,46,16,27,1,1],[42,26,56,26,37,2,0],[52,36,66,36,47,3,0]],0],[105,"Marowak","ground",3,[[42,37,62,25,41,3,1],[52,47,72,35,51,4,1],[62,57,82,45,61,5,0]],104],[106,"Hitmonlee","fighting",4,[[32,77,20,64,51,4,1],[42,87,30,74,61,5,0],[52,97,40,84,71,6,0]],0],[107,"Hitmonchan","fighting",4,[[32,67,31,56,48,3,1],[42,77,41,66,58,4,0],[52,87,51,76,68,5,0]],0],[108,"Lickitung","normal",3,[[73,22,46,13,36,2,1],[83,32,56,23,46,3,1],[93,42,66,33,56,4,0]],0],[109,"Koffing","poison",2,[[20,26,59,16,31,2,0],[30,36,69,26,41,3,1],[40,46,79,36,51,4,0]],0],[110,"Weezing","poison",5,[[51,51,81,39,56,4,0],[61,61,91,49,66,5,1],[71,71,99,59,75,6,0]],109],[111,"Rhyhorn","ground/rock",3,[[66,46,39,12,40,3,0],[76,56,49,22,50,4,0],[86,66,59,32,60,5,0]],0],[112,"Rhydon","ground/rock",6,[[81,82,65,20,62,5,0],[91,92,75,30,72,6,0],[99,99,85,40,81,7,0]],111],[113,"Chansey","normal",4,[[85,67,28,30,52,4,1],[95,77,38,40,62,5,1],[99,87,48,50,70,6,0]],0],[114,"Tangela","grass",5,[[51,61,82,39,59,4,0],[61,71,92,49,69,5,0],[71,81,99,59,78,6,0]],0],[115,"Kangaskhan","normal",5,[[81,56,35,65,58,4,0],[91,66,45,75,68,5,0],[99,76,55,85,78,6,0]],0],[116,"Horsea","water",2,[[12,31,50,39,34,2,0],[22,41,60,49,44,3,0],[32,51,70,59,54,4,0]],0],[117,"Seadra","water",5,[[37,56,77,61,59,4,1],[47,66,87,71,69,5,0],[57,76,97,81,79,6,0]],116],[118,"Goldeen","water",2,[[28,31,28,43,33,2,1],[38,41,38,53,43,3,1],[48,51,48,63,53,4,0]],0],[119,"Seaking","water",4,[[66,55,53,47,55,4,0],[76,65,63,57,65,5,0],[86,75,73,67,75,6,0]],118],[120,"Staryu","water",3,[[12,31,39,61,37,2,0],[22,41,49,71,47,3,1],[32,51,59,81,57,4,0]],0],[121,"Starmie","water/psychic",6,[[42,61,74,82,66,5,1],[52,71,84,92,76,6,0],[62,81,94,99,85,7,0]],120],[122,"Mr. Mime","psychic",4,[[20,61,65,65,55,4,1],[30,71,75,75,65,5,1],[40,81,85,85,75,6,0]],0],[123,"Scyther","bug/flying",6,[[60,71,46,79,65,5,1],[70,81,56,89,75,6,1],[80,91,66,99,85,7,0]],0],[124,"Jynx","ice/psychic",4,[[51,56,42,71,55,4,1],[61,66,52,81,65,5,0],[71,76,62,91,75,6,0]],0],[125,"Electabuzz","electric",5,[[51,46,51,79,57,4,1],[61,56,61,89,67,5,0],[71,66,71,99,77,6,0]],0],[126,"Magmar","fire",5,[[51,56,51,71,58,4,0],[61,66,61,81,68,5,1],[71,76,71,91,78,6,0]],0],[127,"Pinsir","bug",6,[[51,79,59,61,64,5,1],[61,89,69,71,74,6,0],[71,99,79,81,84,7,0]],0],[128,"Tauros","normal",7,[[63,61,65,81,67,5,0],[73,71,75,91,77,6,0],[83,81,85,99,87,7,0]],0],[129,"Magikarp","water",1,[[11,10,14,57,23,1,1],[21,20,24,67,33,2,1],[31,30,34,77,43,3,0]],0],[130,"Gyarados","water/flying",7,[[78,79,73,61,73,6,1],[88,89,83,71,83,7,1],[98,99,93,81,93,8,0]],129],[131,"Lapras","water/ice",6,[[83,56,71,39,61,5,0],[93,66,81,49,71,6,1],[99,76,91,59,80,7,0]],0],[132,"Ditto","normal",1,[[31,16,24,29,24,1,1],[41,26,34,39,34,2,0],[51,36,44,49,44,3,1]],0],[133,"Eevee","normal",2,[[37,26,32,33,31,2,1],[47,36,42,43,41,3,0],[57,46,52,53,51,4,0]],0],[134,"Vaporeon","water",6,[[83,71,69,44,66,5,1],[93,81,79,54,76,6,1],[99,91,89,64,85,7,0]],133],[135,"Jolteon","electric",7,[[51,71,69,84,70,6,1],[61,81,79,94,80,7,0],[71,91,89,99,89,7,0]],133],[136,"Flareon","fire",6,[[51,82,69,44,63,5,0],[61,92,79,54,73,6,1],[71,99,89,64,82,7,0]],133],[137,"Porygon","normal",3,[[51,35,53,20,39,2,0],[61,45,63,30,49,3,0],[71,55,73,40,59,4,0]],0],[138,"Omanyte","rock/water",3,[[16,51,77,16,42,3,1],[26,61,87,26,52,4,0],[36,71,97,36,62,5,0]],0],[139,"Omastar","rock/water",6,[[60,75,84,33,64,5,0],[70,85,94,43,74,6,1],[80,95,99,53,83,7,0]],138],[140,"Kabuto","rock/water",2,[[12,37,46,33,33,2,1],[22,47,56,43,43,3,1],[32,57,66,53,53,4,0]],0],[141,"Kabutops","rock/water",6,[[42,75,71,57,63,5,1],[52,85,81,67,73,6,1],[62,95,91,77,83,7,0]],140],[142,"Aerodactyl","rock/flying",6,[[66,67,39,84,64,5,0],[76,77,49,94,74,6,1],[86,87,59,99,83,7,0]],0],[143,"Snorlax","normal",4,[[85,71,42,13,52,4,1],[95,81,52,23,62,5,0],[99,91,62,33,71,6,0]],0],[144,"Articuno","ice/flying",8,[[73,79,84,61,75,6,1],[83,89,94,71,85,7,0],[93,99,99,81,93,8,0]],0],[145,"Zapdos","electric/flying",8,[[73,79,81,74,77,6,1],[83,89,91,84,87,7,0],[93,99,99,94,97,8,0]],0],[146,"Moltres","fire/flying",8,[[73,79,82,65,75,6,0],[83,89,92,75,85,7,0],[93,99,99,85,94,8,0]],0],[147,"Dratini","dragon",1,[[27,25,23,30,26,1,1],[37,35,33,40,36,2,0],[47,45,43,50,46,3,0]],0],[148,"Dragonair","dragon",4,[[50,46,46,48,47,3,1],[60,56,56,58,57,4,1],[70,66,66,68,67,5,0]],147],[149,"Dragonite","dragon/flying",8,[[78,84,80,57,75,6,1],[88,94,90,67,85,7,0],[98,99,99,77,93,8,0]],148],[150,"Mewtwo","psychic",8,[[82,85,85,84,84,7,1],[92,95,95,94,94,8,1],[99,99,99,99,99,8,0]],0],[151,"Mew","psychic",7,[[80,61,80,74,73,6,1],[90,71,90,84,83,7,0],[99,81,99,94,92,8,0]],0]];
// Progresso salvo neste navegador (localStorage), o mesmo para todas as telas:
// gold, time, cartas tiradas dos pacotes e torneios. Uma tela avisa as outras pelo evento 'storage'.
const SAVE_KEY = 'put-prototipo-v1';
const START_GOLD = 20;
function loadSave() {
  try { return JSON.parse(window.localStorage.getItem(SAVE_KEY) || '{}') || {}; } catch (e) { return {}; }
}
function writeSave(patch) {
  const cur = loadSave();
  const next = Object.assign({}, cur, patch);
  // maior saldo de gold já alcançado (conquistas "acumule X moedas")
  if (typeof next.gold === 'number') next.stats = Object.assign({}, next.stats, { peakGold: Math.max((next.stats || {}).peakGold || 0, next.gold) });
  try { window.localStorage.setItem(SAVE_KEY, JSON.stringify(next)); } catch (e) { /* sem localStorage: segue só na memória */ }
}
function clearSave() {
  try { window.localStorage.removeItem(SAVE_KEY); } catch (e) { /* idem */ }
}
function savedGold() {
  const g = loadSave().gold;
  return typeof g === 'number' ? g : START_GOLD;
}
// Cartas tiradas dos pacotes entram na coleção (posição 6 de cada raridade = tem a carta).
// Jogador novo começa sem nenhuma carta: a coleção é só o que sai dos pacotes.
const BASE_OWNED = DATA.map((d) => d[4].map(() => 0));
function ownedNow(s, i, r) {
  const d = DATA[i];
  const k = d[0] + ':' + r;
  const own = s.own || {};
  if (k in own) return own[k] ? 1 : 0;
  const cards = s.cards || {};
  const scrapped = s.scrapped || {};
  return (BASE_OWNED[i][r] ? 1 : 0) + (cards[k] || 0) - (scrapped[k] || 0) > 0 ? 1 : 0;
}
// Só existe 1 carta por espécie e raridade: c[6] = 1 se você tem, 0 se não.
function applySavedCards() {
  const s = loadSave();
  DATA.forEach((d, i) => d[4].forEach((c, r) => { c[6] = ownedNow(s, i, r); }));
}
function setOwned(changes) { // changes: [[id, r, 1|0], ...]
  const own = Object.assign({}, loadSave().own);
  changes.forEach(([id, r, v]) => { own[id + ':' + r] = v; });
  writeSave({ own });
  applySavedCards();
}
applySavedCards();
// Carta tirada no pacote: entra na coleção só se você ainda não tem essa espécie nessa raridade.
function hasCard(id, r) { const d = DATA.find((x) => x[0] === id); return !!(d && d[4][r][6]); }
function addCards(list) {
  setOwned(list.filter((c) => !hasCard(c.id, c.rarity)).map((c) => [c.id, c.rarity, 1]));
}
// Estatísticas para a aba Conquistas: cada tela soma o que acontece nela.
function savedStats() {
  return Object.assign({ packs: [0, 0, 0, 0], goldSpent: 0, goldWon: 0, pulled: [0, 0, 0], battles: 0, wins: 0, losses: 0,
    titles: 0, streak: 0, bestStreak: 0, kos: 0, fainted: 0, crits: 0, supers: 0, flawless: 0, bestHit: 0, peakGold: 0, monoWins: {} }, loadSave().stats);
}
function bumpStats(fn) {
  const s = savedStats();
  s.packs = s.packs.slice(); s.pulled = s.pulled.slice(); s.monoWins = Object.assign({}, s.monoWins);
  fn(s);
  writeSave({ stats: s });
}
// Essência (4.6): desfazer uma carta rende base da raridade × nº do nível que vem do OVR (bronze 1 … diamante 8).
const ESSENCE_BASE = [5, 25, 120];
function essenceFor(d, r) { return ESSENCE_BASE[r] * d[4][r][5]; }
function savedEssence() { return loadSave().essence || 0; }
// Prêmio de consolação (1x por dia): quando uma batalha leva a energia a 0.
// Dinheiro para 3 pacotes + essência, pela copa mais forte já vencida (índice em CUPS; -1 = nenhuma).
const CONSOLATION = [
  { upTo: 1, pack: 'Novato', price: 5, essence: 300 },        // nenhuma, Bronze ou Prata
  { upTo: 4, pack: 'Desafiante', price: 500, essence: 500 },  // Ouro, Esmeralda ou Safira
  { upTo: 6, pack: 'Líder', price: 50000, essence: 700 },     // Rubi ou Ametista
  { upTo: 7, pack: 'Mestre', price: 5000000, essence: 1000 }, // Liga Diamante
];
function localDay() { return new Date().toLocaleDateString('sv-SE'); } // AAAA-MM-DD no fuso do aparelho
function consolationFor(won) {
  const best = won.lastIndexOf(true);
  const c = CONSOLATION.find((x) => best <= x.upTo);
  return { pack: c.pack, packs: 3, gold: c.price * 3, essence: c.essence };
}
function scrapCard(d, r) {
  const gain = essenceFor(d, r);
  writeSave({ essence: savedEssence() + gain });
  setOwned([[d[0], r, 0]]);
  return gain;
}
// Aprimorar (4.3, só a parte de essência por enquanto): a carta sobe uma raridade.
// Custo = 150 (comum → rara) ou 450 (rara → lendária) × classe da espécie (bronze 1 … diamante 8).
const UPGRADE_BASE = [150, 450];
function upgradeCost(d, r) { return r >= 2 ? 0 : UPGRADE_BASE[r] * d[4][0][5]; }
function upgradeCard(d, r) {
  const cost = upgradeCost(d, r);
  if (r >= 2 || !d[4][r][6] || d[4][r + 1][6] || savedEssence() < cost) return false;
  const s = loadSave();
  // se a carta estava no time, a posição passa a usar a versão aprimorada
  const team = Array.isArray(s.team) ? s.team.map((k) => (k && k.id === d[0] && k.rarity === r ? { id: k.id, rarity: r + 1 } : k)) : s.team;
  writeSave({ essence: savedEssence() - cost, team });
  setOwned([[d[0], r, 0], [d[0], r + 1, 1]]);
  return true;
}
// Energia: cada batalha gasta 1; volta 1 a cada 6 min de tempo real, até 120 (0 a 120 em 12 h).
const ENERGY_MAX = 120;
const ENERGY_MS = 6 * 60 * 1000;
function energyNow() {
  const e = loadSave().energy;
  const now = Date.now();
  if (!e || e.v >= ENERGY_MAX) return { v: e ? e.v : ENERGY_MAX, t: now, next: 0 }; // acima de 120 só pelo botão de debug
  const gained = Math.floor((now - e.t) / ENERGY_MS);
  const v = Math.min(ENERGY_MAX, e.v + gained);
  const t = e.t + gained * ENERGY_MS;
  return { v, t, next: v >= ENERGY_MAX ? 0 : ENERGY_MS - (now - t) };
}
// Debug: +120 de energia na hora (pode passar do máximo)
function addEnergy(n) {
  const e = energyNow();
  writeSave({ energy: { v: e.v + n, t: e.t } });
}
function spendEnergy() {
  const e = energyNow();
  if (e.v < 1) return false;
  writeSave({ energy: { v: e.v - 1, t: e.v >= ENERGY_MAX ? Date.now() : e.t } });
  return true;
}
function onSaveChange(fn) {
  const handler = (e) => { if (e.key === SAVE_KEY || e.key === null) { applySavedCards(); fn(); } };
  window.addEventListener('storage', handler);
  // O evento 'storage' só chega de OUTRAS abas. Dentro do app as telas trocam sem
  // recarregar, e este módulo guarda a coleção lida quando carregou: ao abrir a tela,
  // relê o save para pegar o que outra tela gravou (ex.: cartas tiradas na Loja).
  applySavedCards(); fn();
  return () => window.removeEventListener('storage', handler);
}
const RARITIES = [{ name: 'Comum' }, { name: 'Rara' }, { name: 'Lendária' }];
const TIERS = [null,
  { name: 'Bronze', color: '#C98A4B' }, { name: 'Prata', color: '#C0C0C0' }, { name: 'Ouro', color: '#FFD700' },
  { name: 'Esmeralda', color: '#2ECC71' }, { name: 'Safira', color: '#4C9BEA' }, { name: 'Rubi', color: '#F0457F' },
  { name: 'Ametista', color: '#B57EDC' }, { name: 'Diamante', color: '#B9F2FF' }];
// Forma do selo de OVR por nível: o nº de lados sobe com o nível (bronze = círculo, prata = 3 … diamante = 9).
const SHAPES = [null, {"clip": "circle(45.4% at 50% 50%)", "pad": 0, "name": "Círculo"}, {"clip": "polygon(50.0% 0.0%, 100.0% 100.0%, 0.0% 100.0%)", "pad": 9, "name": "Triângulo"}, {"clip": "polygon(90.3% 9.7%, 90.3% 90.3%, 9.7% 90.3%, 9.7% 9.7%)", "pad": 0, "name": "Quadrado"}, {"clip": "polygon(50.0% 1.5%, 98.5% 38.6%, 80.0% 98.5%, 20.0% 98.5%, 1.5% 38.6%)", "pad": 2, "name": "Pentágono"}, {"clip": "polygon(73.3% 3.4%, 96.6% 50.0%, 73.3% 96.6%, 26.7% 96.6%, 3.4% 50.0%, 26.7% 3.4%)", "pad": 0, "name": "Hexágono"}, {"clip": "polygon(50.0% 3.1%, 87.6% 21.7%, 96.8% 63.4%, 70.9% 96.8%, 29.1% 96.8%, 3.1% 63.4%, 12.4% 21.7%)", "pad": 0, "name": "Heptágono"}, {"clip": "polygon(68.3% 5.8%, 94.2% 31.7%, 94.2% 68.3%, 68.3% 94.2%, 31.7% 94.2%, 5.8% 68.3%, 5.8% 31.7%, 31.7% 5.8%)", "pad": 0, "name": "Octógono"}, {"clip": "polygon(50.0% 3.8%, 80.2% 14.9%, 96.2% 43.2%, 90.7% 75.3%, 66.1% 96.2%, 33.9% 96.2%, 9.3% 75.3%, 3.8% 43.2%, 19.8% 14.9%)", "pad": 0, "name": "Eneágono"}]; // formas encolhidas para ter o mesmo peso visual (o triângulo usa a caixa inteira)
// Ícone de cada raridade: Poké Ball, Ultra Ball, Master Ball.
function ballSvg(top, extra) {
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'>" +
    "<circle cx='10' cy='10' r='9' fill='#fff'/><path d='M1 10a9 9 0 0 1 18 0z' fill='" + top + "'/>" + extra +
    "<circle cx='10' cy='10' r='9' fill='none' stroke='#111' stroke-width='1.4'/>" +
    "<path d='M1 10h6M13 10h6' stroke='#111' stroke-width='1.6'/>" +
    "<circle cx='10' cy='10' r='2.6' fill='#fff' stroke='#111' stroke-width='1.4'/></svg>";
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}
const BALLS = [
  ballSvg('#E3350D', ''),
  ballSvg('#26272B', "<path d='M5.6 3.6v4.6M14.4 3.6v4.6' stroke='#F5C518' stroke-width='2.4' stroke-linecap='round'/>"),
  ballSvg('#7B3FA0', "<circle cx='5.4' cy='6.4' r='1.6' fill='#E86AA6'/><circle cx='14.6' cy='6.4' r='1.6' fill='#E86AA6'/><path d='M7.6 7.8V4.6l2.4 2 2.4-2v3.2' stroke='#fff' stroke-width='1.1' fill='none' stroke-linejoin='round'/>")
];
// Seção 8.6: tabela de tipos corrigida (Gen 2+), só com os 15 tipos da Gen 1. Imunidade vira ×0,25 (8.4).
const TYPE_KEYS = ['normal', 'fire', 'water', 'grass', 'electric', 'ice', 'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon'];
const TYPE_INFO = {
  normal: ['Normal', '#A8A77A'], fire: ['Fogo', '#EE8130'], water: ['Água', '#6390F0'], grass: ['Grama', '#7AC74C'],
  electric: ['Elétrico', '#F7D02C'], ice: ['Gelo', '#96D9D6'], fighting: ['Lutador', '#C22E28'], poison: ['Venenoso', '#A33EA1'],
  ground: ['Terra', '#E2BF65'], flying: ['Voador', '#A98FF3'], psychic: ['Psíquico', '#F95587'], bug: ['Inseto', '#A6B91A'],
  rock: ['Pedra', '#B6A136'], ghost: ['Fantasma', '#735797'], dragon: ['Dragão', '#6F35FC']
};
const CHART = {
  normal: { rock: 0.5, ghost: 0 },
  fire: { fire: 0.5, water: 0.5, grass: 2, ice: 2, bug: 2, rock: 0.5, dragon: 0.5 },
  water: { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  grass: { fire: 0.5, water: 2, grass: 0.5, poison: 0.5, ground: 2, flying: 0.5, bug: 0.5, rock: 2, dragon: 0.5 },
  electric: { water: 2, grass: 0.5, electric: 0.5, ground: 0, flying: 2, dragon: 0.5 },
  ice: { fire: 0.5, water: 0.5, grass: 2, ice: 0.5, ground: 2, flying: 2, dragon: 2 },
  fighting: { normal: 2, ice: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0 },
  poison: { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5 },
  ground: { fire: 2, grass: 0.5, electric: 2, poison: 2, flying: 0, bug: 0.5, rock: 2 },
  flying: { grass: 2, electric: 0.5, fighting: 2, bug: 2, rock: 0.5 },
  psychic: { fighting: 2, poison: 2, psychic: 0.5 },
  bug: { fire: 0.5, grass: 2, fighting: 0.5, poison: 0.5, flying: 0.5, psychic: 2, ghost: 0.5 },
  rock: { fire: 2, ice: 2, fighting: 0.5, ground: 0.5, flying: 2, bug: 2 },
  ghost: { normal: 0, psychic: 2, ghost: 2 },
  dragon: { dragon: 2 }
};
function eff(atk, defTypes) {
  return defTypes.reduce((m, d) => { const v = CHART[atk][d]; return m * (v === undefined ? 1 : v === 0 ? 0.25 : v); }, 1);
}
const COLS = 13;
const BY_ID = {};
DATA.forEach((d) => { BY_ID[d[0]] = d; });
// Coleção simulada: as cartas que o jogador tem (uma por espécie e raridade obtida).
const ovrOf = (k) => BY_ID[k.id][4][k.rarity][4];
let COLLECTION = buildCollection();
function buildCollection() {
  const list = [];
  DATA.forEach((d) => d[4].forEach((c, r) => { if (c[6]) list.push({ id: d[0], rarity: r }); }));
  return list.sort((a, b) => ovrOf(b) - ovrOf(a) || a.id - b.id);
}
// Time inicial: vazio. Só o jogador monta e muda o time (nada entra sozinho).
function defaultTeam() {
  return [null, null, null, null, null, null];
}
// Time salvo (só cartas que ainda estão na coleção); sem save, o time inicial.
function savedTeam() {
  const t = loadSave().team;
  if (!Array.isArray(t) || t.length !== 6) return defaultTeam();
  return t.map((k) => (k && BY_ID[k.id] && BY_ID[k.id][4][k.rarity][6] ? { id: k.id, rarity: k.rarity } : null));
}
// Gold em notação curta: k = mil, kk = milhão, b = bilhão (6.2)
function fmtGold(n) {
  const short = (v, suf) => (Math.round(v * 10) / 10).toString().replace('.', ',') + suf;
  if (n >= 1e9) return short(n / 1e9, 'b');
  if (n >= 1e6) return short(n / 1e6, 'kk');
  if (n >= 1e3) return short(n / 1e3, 'k');
  return String(n);
}
// Ícones de tipo (desenho próprio) e dados comuns da carta, gerados por build.py.
const TYPE_DEFS = {"normal": ["Normal", "#A8A77A", "<circle cx='12' cy='12' r='4.5' fill='none' stroke='#fff' stroke-width='2.4'/>"], "fire": ["Fogo", "#EE8130", "<path d='M12 4.5c.8 2.6 4.3 4.1 4.3 7.9a4.3 4.3 0 0 1-8.6 0c0-1.9 1-3.1 2-4 .1 1.6.9 2.6 2 2.9-.7-2.2-.4-4.6.3-6.8z' fill='#fff'/>"], "water": ["Água", "#6390F0", "<path d='M12 4.5c2.9 3.6 4.9 6.3 4.9 8.6a4.9 4.9 0 0 1-9.8 0c0-2.3 2-5 4.9-8.6z' fill='#fff'/>"], "grass": ["Grama", "#7AC74C", "<path d='M6 18C6 10.5 10.5 6 18 6c0 7.5-4.5 12-12 12z' fill='#fff'/><path d='M7.5 16.5L15 9' stroke='#7AC74C' stroke-width='1.4' stroke-linecap='round'/>"], "electric": ["Elétrico", "#F7D02C", "<path d='M13.2 3.8L6.8 13h4.6l-1 7.2 6.8-9.6h-4.7z' fill='#fff' stroke='#C9A400' stroke-width='0.6' stroke-linejoin='round'/>"], "ice": ["Gelo", "#96D9D6", "<path d='M12 5v14M6 8.5l12 7M6 15.5l12-7' stroke='#fff' stroke-width='2.2' stroke-linecap='round'/>"], "fighting": ["Lutador", "#C22E28", "<rect x='7' y='8' width='10' height='10' rx='3' fill='#fff'/><path d='M9.5 8v4M12 8v4M14.5 8v4' stroke='#C22E28' stroke-width='1.2'/>"], "poison": ["Venenoso", "#A33EA1", "<circle cx='10' cy='13.5' r='3.6' fill='#fff'/><circle cx='15.3' cy='8.6' r='2.3' fill='#fff'/><circle cx='15.6' cy='15.4' r='1.5' fill='#fff'/>"], "ground": ["Terra", "#E2BF65", "<path d='M5 17.5h14M7 13.5h10M9.5 9.5h5' stroke='#fff' stroke-width='2.4' stroke-linecap='round'/>"], "flying": ["Voador", "#A98FF3", "<path d='M4.5 13.5c4 0 6.3-2.2 8-6.2 1 3.2 3.3 5.2 7 5.2-1.8 3.3-5.6 5-9.3 5-2.8 0-4.7-1.2-5.7-4z' fill='#fff'/>"], "psychic": ["Psíquico", "#F95587", "<circle cx='12' cy='12' r='6' fill='none' stroke='#fff' stroke-width='2.2'/><circle cx='12' cy='12' r='2.4' fill='#fff'/>"], "bug": ["Inseto", "#A6B91A", "<ellipse cx='12' cy='13.5' rx='3.8' ry='4.8' fill='#fff'/><path d='M10.3 8.6L8.3 5.8M13.7 8.6l2-2.8M8 12.5H5.5M16 12.5h2.5M8.4 16l-2 1.6M15.6 16l2 1.6' stroke='#fff' stroke-width='1.4' stroke-linecap='round'/>"], "rock": ["Pedra", "#B6A136", "<path d='M6 16.5l2.2-7.3 5-3.2 5 4.1-1.1 6.3-6 2z' fill='#fff'/>"], "ghost": ["Fantasma", "#735797", "<path d='M7 18.8V11a5 5 0 0 1 10 0v7.8l-1.7-1.3-1.6 1.3-1.7-1.3-1.7 1.3-1.6-1.3z' fill='#fff'/><circle cx='10.3' cy='11.3' r='1.1' fill='#735797'/><circle cx='13.7' cy='11.3' r='1.1' fill='#735797'/>"], "dragon": ["Dragão", "#6F35FC", "<path d='M8 5c6 1 9.2 6 8.2 13.4-1.8-4.2-4.9-6.2-9-6.2 2-2 2.2-4.3.8-7.2z' fill='#fff'/>"]};
const TYPE_NAMES = {};
const TYPE_COLORS = {};
const TYPE_ICONS = {};
Object.keys(TYPE_DEFS).forEach((k) => {
  const [name, color, glyph] = TYPE_DEFS[k];
  TYPE_NAMES[k] = name;
  TYPE_COLORS[k] = color;
  TYPE_ICONS[k] = 'data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><circle cx='12' cy='12' r='11.5' fill='" + color + "'/>" + glyph + "</svg>");
});
// Ícones de tipo: os enviados pelo usuário (conjunto de símbolos de tipo)
Object.assign(TYPE_ICONS, { normal: 'assets/type-normal.png', fire: 'assets/type-fire.png', water: 'assets/type-water.png', grass: 'assets/type-grass.png', electric: 'assets/type-electric.png', ice: 'assets/type-ice.png', fighting: 'assets/type-fighting.png', poison: 'assets/type-poison.png', ground: 'assets/type-ground.png', flying: 'assets/type-flying.png', psychic: 'assets/type-psychic.png', bug: 'assets/type-bug.png', rock: 'assets/type-rock.png', ghost: 'assets/type-ghost.png', dragon: 'assets/type-dragon.png' });
// Campos que a carta compartilhada lê. d = linha de DATA, r = raridade (0–2).
function cardVals(d, r, opts) {
  const o = opts || {};
  const c = d[4][r];
  const t = TIERS[c[5]];
  const s = SHAPES[c[5]];
  const i = d[0] - 1;
  const owned = o.owned !== false;
  const types = d[2].split('/');
  return {
    name: d[1], ovr: c[4], hp: c[0], atk: c[1], def: c[2], spe: c[3],
    tierName: t.name, tierColor: owned ? t.color : '#3A3F4C', badgeFg: owned ? '#12141A' : '#C3C8D4',
    clip: s.clip, padB: Math.round(s.pad * 1.2),
    rarityName: RARITIES[r].name, ball: BALLS[r],
    type1Icon: TYPE_ICONS[types[0]], type1Name: TYPE_NAMES[types[0]],
    hasType2: types.length > 1,
    type2Icon: types[1] ? TYPE_ICONS[types[1]] : '', type2Name: types[1] ? TYPE_NAMES[types[1]] : '',
    iconFilter: owned ? 'none' : 'grayscale(1) brightness(0.6)',
    bx: -(i % COLS) * 80, by: -Math.floor(i / COLS) * 80,
    filter: owned ? 'none' : 'grayscale(1) brightness(0.45)',
    label: o.label || '',
    frame: r === 2 && owned ? 'frame-leg' : '', // lendária: borda animada; rara e comum: borda simples
    tintOpacity: r === 2 ? 0.8 : r === 1 ? 0.6 : 0.38, // rara: fundo da classe bem visível; lendária: ainda mais cor
    shineCls: r >= 1 && owned ? 'card-shine' : '', // brilho passando, sempre ativo nas raras e lendárias
    glowCls: ''
  };
}

// Seção 9.3: torneios. cap = nível máximo das cartas (99 = livre); target = OVR médio dos adversários.
const CUPS = [
  // maxOvr = OVR do time (média das 6 cartas) permitido: 1 abaixo do topo da classe da copa. cap = nível máximo das cartas dos adversários.
  // entry = inscrição (paga ao entrar, a partir da Prata). Campanha perfeita: 8 vitórias + título = 18× a vitória, inscrição = 2×.
  { name: 'Copa Bronze', tier: 1, maxOvr: 28, cap: 2, target: 25, entry: 0, win: 1, title: 10 },
  { name: 'Copa Prata', tier: 2, maxOvr: 38, cap: 3, target: 35, entry: 10, win: 5, title: 50 },
  { name: 'Copa Ouro', tier: 3, maxOvr: 48, cap: 4, target: 45, entry: 100, win: 50, title: 500 },
  { name: 'Copa Esmeralda', tier: 4, maxOvr: 58, cap: 5, target: 55, entry: 1000, win: 500, title: 5000 },
  { name: 'Copa Safira', tier: 5, maxOvr: 68, cap: 6, target: 63, entry: 10000, win: 5000, title: 50000 },
  { name: 'Copa Rubi', tier: 6, maxOvr: 78, cap: 7, target: 70, entry: 100000, win: 50000, title: 500000 },
  { name: 'Copa Ametista', tier: 7, maxOvr: 88, cap: 99, target: 78, entry: 1000000, win: 500000, title: 5000000 },
  { name: 'Liga Diamante', tier: 8, maxOvr: 99, cap: 99, target: 88, entry: 10000000, win: 5000000, title: 50000000 }
];
// visual dos botões de debug de velocidade (ligado = amarelo)
function dbgBtn(on) {
  return { pressed: on ? 'true' : 'false', bg: on ? '#FACC15' : '#1C1F27', fg: on ? '#12141A' : '#C3C8D4', border: on ? '#FACC15' : '#2E3340' };
}
// Velocidade do replay da batalha (1 = ~1,6 s por ataque, 2,4 s depois de nocaute; 2 = o dobro da velocidade). Só por código.
// 1,15 = 15% mais rápido; as animações CSS da batalha (avanço, tremor, dano, rolagem) já estão encurtadas na mesma proporção.
const BATTLE_SPEED = 1.15;
// multiplicador padrão (o antigo modo 4x virou o normal); o botão de debug alterna para 50x
const BASE_MULT = 4;

const PHASES = ['Rodada 1', 'Rodada 2', 'Rodada 3', '16 avos', 'Oitavas', 'Quartas', 'Semifinal', 'Final'];
const LAST = PHASES.length - 1;
// a força dos adversários sobe a cada etapa: os primeiros ficam bem abaixo do limite da copa, a final e o chefe perto dele
const PHASE_OFFSET = [-10, -8, -6, -4, -2, 0, 2, 4];

// Bônus de vitória, no máximo 50% das moedas por vitória da copa, somando três partes:
// - OVR do time alto (times fortes farmam mais): até 20%, cheio quando o time está no limite da copa,
//   zero 10 pontos abaixo (copa sem limite ou já vencida: compara com o OVR médio dos adversários);
// - sequência de vitórias: +5% por vitória seguida, até 15%;
// - pouco dinheiro: até 15% com saldo até 1× o prêmio por vitória, caindo até zero com 10× ou mais.
function winBonus(cup, cupWon, teamOvr, streak, gold) {
  const ref = cup.maxOvr >= 99 || cupWon ? cup.target : cup.maxOvr;
  const strong = 20 * Math.max(0, Math.min(1, (teamOvr - (ref - 10)) / 10));
  const seq = Math.min(15, 5 * Math.max(0, streak));
  const ratio = cup.win > 0 ? Math.max(1, (gold || 0) / cup.win) : 10;
  const poor = 15 * Math.max(0, Math.min(1, 1 - Math.log10(ratio)));
  const pct = Math.min(50, Math.round(strong + seq + poor));
  const coins = Math.floor(cup.win * pct / 100);
  const why = [];
  if (strong >= 1) why.push('time forte');
  if (seq) why.push('sequência ×' + streak);
  if (poor >= 1) why.push('poucas moedas');
  return { pct, coins, why: why.join(', ') };
}

// Classes de treinador: cada uma com a lista de Pokémon que pode usar (números da Pokédex).
// sprite: reservado para o sprite de treinador da 4ª geração (ainda sem imagem).
const TRAINER_CLASSES = [
  { id: "bug_catcher", name: "Caçador de Insetos", sprite: null, pokemon: [10, 11, 12, 13, 14, 15, 46, 47, 48, 49, 123, 127] },
  { id: "fisherman", name: "Pescador", sprite: null, pokemon: [7, 8, 9, 72, 73, 90, 91, 98, 99, 116, 117, 118, 119, 120, 121, 129, 130] },
  { id: "sailor", name: "Marinheiro", sprite: null, pokemon: [7, 8, 9, 16, 17, 18, 54, 55, 60, 61, 62, 66, 67, 68, 79, 80, 86, 87, 90, 91, 102, 103, 134] },
  { id: "bird_keeper", name: "Observador de Pássaros", sprite: null, pokemon: [16, 17, 18, 21, 22, 83, 84, 85] },
  { id: "hiker", name: "Montanhista", sprite: null, pokemon: [27, 28, 31, 34, 41, 42, 50, 51, 56, 57, 66, 67, 68, 74, 75, 76, 95, 104, 105, 111, 112, 138, 139, 140, 141, 142] },
  { id: "ruin_maniac", name: "Maníaco por Ruínas", sprite: null, pokemon: [41, 42, 74, 75, 76, 95, 111, 112, 138, 139, 140, 141, 142] },
  { id: "black_belt", name: "Faixa Preta", sprite: null, pokemon: [56, 57, 62, 66, 67, 68, 106, 107] },
  { id: "swimmer", name: "Nadador", sprite: null, pokemon: [7, 8, 9, 60, 61, 62, 72, 73, 79, 80, 86, 87, 90, 91, 98, 99, 116, 117, 118, 119, 120, 121, 129, 130, 131, 134] },
  { id: "breeder", name: "Criadora", sprite: null, pokemon: [1, 2, 3, 10, 11, 12, 37, 38, 39, 40, 43, 44, 45, 69, 70, 71, 77, 78, 108, 133, 134, 135, 136] },
  { id: "scientist", name: "Cientista", sprite: null, pokemon: [81, 82, 88, 89, 100, 101, 109, 110, 125, 132, 135, 137, 138, 139, 140, 141] },
  { id: "beauty", name: "Donzela", sprite: null, pokemon: [25, 26, 29, 30, 31, 35, 36, 37, 38, 39, 40, 43, 44, 45, 77, 78, 113, 124, 131, 133, 134, 135, 136] },
  { id: "rocket", name: "Recruta Rocket", sprite: null, pokemon: [13, 14, 15, 19, 20, 21, 22, 23, 24, 32, 33, 34, 46, 47, 48, 49, 52, 53, 56, 57, 69, 70, 71, 72, 73, 84, 85, 88, 89, 90, 91, 92, 93, 94, 96, 97, 100, 101, 109, 110, 111, 112, 125, 127] },
  { id: "youngster", name: "Pivete", sprite: null, pokemon: [1, 2, 3, 10, 11, 12, 16, 17, 18, 19, 20, 25, 26, 27, 28, 32, 33, 34, 52, 53, 66, 67, 68, 83, 104, 105, 133, 134, 135, 136] },
  { id: "psychic", name: "Vidente", sprite: null, pokemon: [63, 64, 65, 79, 80, 92, 93, 94, 96, 97, 102, 103, 104, 105, 121, 122, 124] },
  { id: "guitarist", name: "Guitarrista", sprite: null, pokemon: [21, 22, 25, 26, 27, 28, 90, 91, 100, 101, 125, 135] },
  { id: "fire_breather", name: "Malabarista do Fogo", sprite: null, pokemon: [4, 5, 6, 37, 38, 58, 59, 77, 78, 126] },
  { id: "skier", name: "Esquiadora", sprite: null, pokemon: [86, 87, 90, 91, 124, 131] },
  { id: "channeler", name: "Médium", sprite: null, pokemon: [92, 93, 94, 96, 97, 104, 105] },
  { id: "gardener", name: "Jardineira", sprite: null, pokemon: [1, 2, 3, 43, 44, 45, 46, 47, 69, 70, 71, 102, 103, 114] },
  { id: "brock", name: "Brock", title: "Líder", sprite: null, pokemon: [37, 38, 41, 42, 74, 75, 76, 95, 111, 112] },
  { id: "misty", name: "Misty", title: "Líder", sprite: null, pokemon: [54, 55, 60, 61, 62, 116, 117, 118, 119, 120, 121, 131, 134] },
  { id: "lt_surge", name: "Lt. Surge", title: "Líder", sprite: null, pokemon: [22, 26, 81, 82, 100, 101, 125, 135] },
  { id: "erika", name: "Erika", title: "Líder", sprite: null, pokemon: [1, 2, 43, 44, 45, 46, 47, 69, 70, 71, 102, 103, 114] },
  { id: "koga", name: "Koga", title: "Líder", sprite: null, pokemon: [29, 30, 31, 32, 33, 34, 41, 42, 48, 49, 88, 89, 109, 110] },
  { id: "sabrina", name: "Sabrina", title: "Líder", sprite: null, pokemon: [49, 63, 64, 65, 80, 93, 96, 97, 122, 124] },
  { id: "blaine", name: "Blaine", title: "Líder", sprite: null, pokemon: [37, 38, 58, 59, 77, 78, 111, 112, 126, 136] },
  { id: "giovanni", name: "Giovanni", title: "Líder", sprite: null, pokemon: [31, 33, 34, 53, 68, 76, 91, 99, 111, 112, 115, 128, 150] },
  { id: "lorelei", name: "Lorelei", title: "Elite 4", sprite: null, pokemon: [80, 87, 91, 124, 131, 134] },
  { id: "bruno", name: "Bruno", title: "Elite 4", sprite: null, pokemon: [57, 67, 68, 76, 95, 106, 107, 112] },
  { id: "agatha", name: "Agatha", title: "Elite 4", sprite: null, pokemon: [24, 42, 45, 65, 93, 94, 105, 110] },
  { id: "lance", name: "Lance", title: "Elite 4", sprite: null, pokemon: [6, 117, 130, 142, 148, 149] },
  { id: "ash", name: "Ash Ketchum", title: "", sprite: null, pokemon: [1, 4, 5, 6, 7, 10, 11, 12, 17, 18, 25, 56, 57, 89, 99, 128, 131, 143] },
  { id: "gary", name: "Gary Carvalho", title: "", sprite: null, pokemon: [9, 22, 31, 34, 59, 65, 76, 85, 126] },
  { id: "corey", name: "Corey", title: "", sprite: null, pokemon: [3, 18, 28, 106, 111, 123] },
  { id: "neesha", name: "Neesha", title: "", sprite: null, pokemon: [9, 38, 40, 45, 78, 87] },
  { id: "fergus", name: "Fergus", title: "", sprite: null, pokemon: [31, 55, 73, 117, 130, 134] },
  { id: "jake", name: "Jake", title: "", sprite: null, pokemon: [65, 68, 94, 97, 103, 110] },
  { id: "potro", name: "Potro", title: "", sprite: null, pokemon: [6, 9, 59, 62, 68, 76] },
  { id: "garra", name: "Garra", title: "", sprite: null, pokemon: [6, 55, 95, 123, 126, 135] },
  { id: "careca", name: "Careca", title: "", sprite: null, pokemon: [38, 59, 94, 106, 123, 125, 130, 141, 144] },
  { id: "mureta", name: "Mureta", title: "", sprite: null, pokemon: [34, 59, 94, 130, 141, 149] },
  { id: "borracha", name: "Borracha", title: "", sprite: null, pokemon: [18, 57, 65, 105, 115, 126] },
  { id: "caioshow", name: "Caioshow", title: "", sprite: null, fixed: true, pokemon: [6, 149, 130, 18, 94, 65] } // fixed: sempre estes 6, sem repetir
];
const NAMES = ['Léo', 'Bia', 'Davi', 'Tito', 'Flora', 'Beto', 'Lia', 'Vera', 'Sônia', 'Caio', 'Nina', 'Gael', 'Hugo', 'Rui', 'Igor', 'Ana', 'Téo', 'Iara', 'Juca', 'Malu', 'Otto', 'Rita', 'Saulo', 'Yara', 'Zeca', 'Dora', 'Enzo', 'Lara', 'Ivo', 'Mel', 'Noel', 'Clara'];

// Cartas que a classe pode usar dentro do nível máximo (cap) da copa.
function classPool(cls, cap) {
  const pool = [];
  cls.pokemon.forEach((id) => { const d = BY_ID[id]; if (d) d[4].forEach((c, r) => { if (c[5] <= cap) pool.push({ id, rarity: r, ovr: c[4] }); }); });
  return pool;
}
const avgOvr = (team) => team.reduce((n, k) => n + k.ovr, 0) / team.length;

// makeTrainer(classe, OVR alvo do time, { cap, seed, name }):
// 1) 6 espécies diferentes da lista da classe, cada uma na raridade que deixa a média mais perto do alvo;
// 2) só se não der para chegar no alvo (ou faltar espécie), repete Pokémon.
function makeTrainer(cls, target, opts) {
  const o = opts || {};
  const cap = o.cap == null ? 99 : o.cap;
  const rnd = seeded(o.seed || 1);
  const pool = classPool(cls, cap);
  // melhor raridade de cada espécie para o alvo (um pouco de sorteio para variar entre treinadores da mesma classe)
  const best = {};
  pool.forEach((k) => {
    const sc = Math.abs(k.ovr - target);
    if (!best[k.id] || sc < best[k.id].sc) best[k.id] = Object.assign({ sc }, k);
  });
  const picks = Object.values(best).map((k) => Object.assign({}, k, { sc: k.sc + rnd() * 4 })).sort((x, y) => x.sc - y.sc);
  const team = picks.slice(0, 6);
  // faltou espécie: completa repetindo as cartas mais perto do alvo
  const byFit = pool.slice().sort((x, y) => Math.abs(x.ovr - target) - Math.abs(y.ovr - target) || x.id - y.id);
  while (team.length < 6 && byFit.length) team.push(byFit[(team.length) % byFit.length]);
  // não chegou no alvo: troca a carta mais fraca por uma repetida mais forte, enquanto a média melhorar
  for (let guard = 0; !cls.fixed && guard < 12 && avgOvr(team) < target - 2; guard++) {
    let wi = 0;
    team.forEach((k, i) => { if (k.ovr < team[wi].ovr) wi = i; });
    let bestSwap = null;
    pool.forEach((k) => {
      if (team.filter((t, i) => i !== wi && t.id === k.id).length >= 2) return; // no máximo 2 cópias da mesma espécie
      const t2 = team.slice(); t2[wi] = k;
      const gain = Math.abs(avgOvr(team) - target) - Math.abs(avgOvr(t2) - target);
      if (gain > 0.01 && (!bestSwap || gain > bestSwap.gain)) bestSwap = { k, gain };
    });
    if (!bestSwap) break;
    team[wi] = bestSwap.k;
  }
  team.sort((x, y) => x.ovr - y.ovr); // o mais forte entra por último
  // tipo mais comum no time (ícone do adversário)
  const count = {};
  team.forEach((k) => BY_ID[k.id][2].split('/').forEach((t) => { count[t] = (count[t] || 0) + 1; }));
  const type = Object.keys(count).sort((x, y) => count[y] - count[x])[0] || 'normal';
  return {
    // sempre só o nome: da classe (Pescador) ou do personagem (Misty, Lorelei), sem título na frente
    name: cls.name,
    cls: cls.id, sprite: cls.sprite, type,
    team: team.map((k) => ({ id: k.id, rarity: k.rarity })),
    ovr: Math.round(avgOvr(team))
  };
}

// Um treinador por copa e rodada, sempre o mesmo (seed fixa). Sorteia entre as classes que alcançam o alvo
// sem repetir classe na mesma copa enquanto houver opção.
function buildCupTrainers(cup, ci, runSeed) {
  const rs = (runSeed || 0) * 2654435761;
  const used = [];
  return PHASES.map((p, phase) => {
    const target = cup.target + PHASE_OFFSET[phase];
    const rnd = seeded(rs + ci * 7919 + phase * 104729 + 17);
    // por espécie: a carta mais fraca e a mais forte permitidas na copa
    const span = (c) => {
      const lo = {}, hi = {};
      classPool(c, cup.cap).forEach((k) => { lo[k.id] = Math.min(lo[k.id] ?? 999, k.ovr); hi[k.id] = Math.max(hi[k.id] ?? 0, k.ovr); });
      const top = Object.values(hi).sort((x, y) => y - x).slice(0, 6);
      const bottom = Object.values(lo).sort((x, y) => x - y).slice(0, 6);
      return { species: top.length, max: top.length ? avgOvr(top.map((ovr) => ({ ovr }))) : 0, min: bottom.length ? avgOvr(bottom.map((ovr) => ({ ovr }))) : 99 };
    };
    // distância da classe até o alvo (0 = monta 6 espécies diferentes perto do alvo, sem repetir Pokémon: até 3 abaixo ou 1 acima)
    const gap = (c) => { const v = span(c); return v.species < 6 ? 999 : Math.max(0, target - 3 - v.max, v.min - (target + 1)); };
    const ranked = TRAINER_CLASSES.slice().sort((x, y) => gap(x) - gap(y));
    const unused = ranked.filter((c) => !used.includes(c.id));
    const exact = unused.filter((c) => gap(c) === 0);
    // nenhuma chega: sorteia entre as que ficam mais perto (até 2 pontos da melhor); aí pode repetir Pokémon para chegar no alvo
    const near = unused.length ? unused : ranked;
    const list = exact.length ? exact : near.filter((c) => gap(c) <= gap(near[0]) + 2);
    const cls = list[Math.floor(rnd() * list.length)];
    used.push(cls.id);
    return makeTrainer(cls, target, { cap: cup.cap, seed: rs + ci * 1000 + phase * 31 + 7, name: NAMES[(ci * 8 + phase * 3 + (runSeed || 0)) % NAMES.length] });
  });
}
// Cada campanha tem a sua seed: ao começar um torneio novo, os 8 adversários são outros.
// cups.next[ci] = seed da próxima campanha daquela copa (a lista mostrada antes de entrar é a que você vai enfrentar).
const TRAINER_CACHE = {};
function trainersFor(ci, runSeed) {
  const key = ci + ':' + (runSeed || 0);
  return TRAINER_CACHE[key] || (TRAINER_CACHE[key] = buildCupTrainers(CUPS[ci], ci, runSeed || 0));
}
function foeTypeList(foe) {
  const count = {}, order = [];
  foe.team.forEach((k) => BY_ID[k.id][2].split('/').forEach((t) => { if (!count[t]) { count[t] = 0; order.push(t); } count[t]++; }));
  return order.slice().sort((x, y) => count[y] - count[x] || order.indexOf(x) - order.indexOf(y))
    .map((t) => ({ key: t, icon: TYPE_ICONS[t], title: TYPE_INFO[t][0] + ' ×' + count[t], countLabel: '×' + count[t] }));
}
// Vantagem de tipo de uma carta contra o time do adversário: para cada Pokémon dele, o melhor
// golpe seu (×2 = +1, ×0,5 = −1) menos o melhor golpe dele em você. Média por adversário.
function matchupOf(k, foe) {
  const mine = BY_ID[k.id][2].split('/');
  const lg = (m) => Math.log2(m);
  const total = foe.team.reduce((n, f) => {
    const theirs = BY_ID[f.id][2].split('/');
    const off = Math.max(...mine.map((t) => eff(t, theirs)));
    const def = Math.max(...theirs.map((t) => eff(t, mine)));
    return n + lg(off) - lg(def);
  }, 0);
  return foe.team.length ? total / foe.team.length : 0;
}
const BAD_MATCHUP = -0.67; // abaixo disso: muita desvantagem (aura vermelha na antessala)
function newRunSeed() { return 1 + Math.floor(Math.random() * 999983); }

// Time do jogador: o mesmo salvo em Meu Time.
function playerTeam() { return savedTeam().filter(Boolean); }

const START_CUPS = { won: [false, false, false, false, false, false, false, false], active: [] }; // jogador novo: nenhuma copa
function savedCups() {
  const c = loadSave().cups;
  const ok = c && Array.isArray(c.won) && Array.isArray(c.active) ? c : START_CUPS;
  return { won: ok.won, active: ok.active, next: Array.isArray(ok.next) ? ok.next : [] };
}

// Motor de batalha (8.3 e 8.4): 1v1 em sequência, quem sobra continua com o HP que restou.
function fighter(k) {
  const d = BY_ID[k.id];
  const c = d[4][k.rarity];
  return { name: d[1], types: d[2].split('/'), hp: c[0], maxHp: c[0], atk: c[1], def: c[2], spe: c[3] };
}
// Registra cada ataque como um evento; a tela de batalha reproduz a lista (8.7).
function simulate(mine, theirs, rand) {
  const A = mine.map(fighter);
  const B = theirs.map(fighter);
  const teams = [A, B];
  const at = [0, 0];
  let turn = 0;
  const events = [];
  const log = [];
  const hits = [0, 0];
  while (at[0] < A.length && at[1] < B.length && turn < 300) {
    turn++;
    const x = A[at[0]], y = B[at[1]];
    const order = x.spe > y.spe || (x.spe === y.spe && rand() < 0.5) ? [0, 1] : [1, 0];
    for (const side of order) {
      const foeSide = 1 - side;
      const atk = teams[side][at[side]];
      const def = teams[foeSide][at[foeSide]];
      hits[side]++;
      // o melhor tipo do atacante contra este defensor (8.2)
      let type = atk.types[0];
      let mult = eff(type, def.types);
      atk.types.forEach((tp) => { const m = eff(tp, def.types); if (m > mult) { mult = m; type = tp; } });
      const ev = { side, ai: at[side], di: at[foeSide], turn, type, mult, dmg: 0, crit: false, miss: false, ko: false };
      if (rand() < 0.05) {
        ev.miss = true;
      } else {
        ev.crit = rand() < atk.spe / 240;
        ev.dmg = Math.max(1, Math.round(atk.atk * 50 / (50 + def.def) * mult * (ev.crit ? 1.5 : 1) * (0.85 + rand() * 0.15)));
      }
      ev.before = def.hp;
      def.hp = Math.max(0, def.hp - ev.dmg);
      ev.hp = def.hp;
      if (def.hp <= 0) {
        ev.ko = true;
        log.push({ side, text: atk.name + ' derrubou ' + def.name + ' (' + hits[side] + (hits[side] === 1 ? ' ataque' : ' ataques') + ')' });
        hits[0] = 0; hits[1] = 0;
        at[foeSide]++;
      }
      events.push(ev);
      if (ev.ko) break; // quem entra não ataca neste turno
    }
  }
  let won = at[1] >= B.length;
  if (at[0] < A.length && at[1] < B.length) { // limite de turnos: maior soma de % de HP
    const pct = (team, from) => team.slice(from).reduce((n, f) => n + f.hp / f.maxHp, 0);
    won = pct(A, at[0]) > pct(B, at[1]);
  }
  return { won, left: A.length - at[0], foeLeft: B.length - at[1], log, events, turns: turn };
}
function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

function tierOfTeam(ovr) { return Math.max(1, Math.min(8, Math.floor(ovr / 10) - 1)); }

// Toast de conquista: todas as telas olham o save e avisam quando uma conquista nova fecha.
// Mesma lista da tela Conquistas (só nome, descrição, valor e meta). As já vistas ficam em save.achSeen.
const ACH_CUPS = ['Copa Bronze', 'Copa Prata', 'Copa Ouro', 'Copa Esmeralda', 'Copa Safira', 'Copa Rubi', 'Copa Ametista', 'Liga Diamante'];
function achDefs() {
  const s = loadSave();
  const st = savedStats();
  const won = (s.cups && Array.isArray(s.cups.won)) ? s.cups.won : [];
  const col = { species: 0, rare: 0, legend: 0 };
  DATA.forEach((d, i) => {
    const o = d[4].map((c, r) => ownedNow(s, i, r));
    if (o.some(Boolean)) col.species++;
    if (o[1]) col.rare++;
    if (o[2]) col.legend++;
  });
  const packsAll = st.packs.reduce((n, x) => n + x, 0);
  const peak = Math.max(st.peakGold || 0, savedGold());
  const L = [
    ['Primeiros passos', 'Tenha 25 espécies na coleção', col.species, 25],
    ['Meio caminho', 'Tenha 76 espécies na coleção', col.species, 76],
    ['Mestre Pokémon', 'Complete a Pokédex: 151 espécies', col.species, 151]
  ];
  [[10, 'Brilho prateado'], [50, 'Prata de lei'], [100, 'Cofre prateado'], [151, 'Pokédex rara completa']].forEach(([n, name]) => L.push([name, 'Tenha ' + n + ' cartas raras', col.rare, n]));
  [[1, 'Lenda viva'], [10, 'Hall da fama'], [50, 'Panteão'], [100, 'Mito'], [151, 'Pokédex lendária completa']].forEach(([n, name]) => L.push([name, n === 1 ? 'Tenha uma carta lendária' : 'Tenha ' + n + ' cartas lendárias', col.legend, n]));
  L.push(['Primeira vitória', 'Vença uma batalha de torneio', st.wins, 1]);
  L.push(['Veterano', 'Vença 50 batalhas', st.wins, 50]);
  [[8, 'Imparável'], [20, 'Em chamas'], [50, 'Invicto']].forEach(([n, name]) => L.push([name, 'Vença ' + n + ' batalhas seguidas', st.bestStreak, n]));
  L.push(['Sem um arranhão', 'Vença com os 6 Pokémon de pé', st.flawless, 1]);
  Object.keys(TYPE_NAMES).filter((ty) => DATA.filter((d) => d[2].split('/').includes(ty)).length >= 6).forEach((ty) =>
    L.push(['Especialista ' + TYPE_NAMES[ty], 'Vença com os 6 Pokémon do tipo ' + TYPE_NAMES[ty], (st.monoWins || {})[ty] || 0, 1]));
  ACH_CUPS.forEach((c, i) => L.push(['Campeão ' + c.replace(/^(Copa|Liga) /, ''), 'Vença a ' + c, won[i] ? 1 : 0, 1]));
  [[10, 'Abridor de pacotes'], [50, 'Freguês'], [100, 'Colecionador compulsivo'], [500, 'Cliente fiel'], [1000, 'Mil pacotes'], [5000, 'Fábrica de cartas'], [10000, 'Dono da loja']].forEach(([n, name]) =>
    L.push([name, 'Abra ' + fmtGold(n) + ' pacotes', packsAll, n]));
  L.push(['Cliente Mestre', 'Abra um pacote Mestre', st.packs[3], 1]);
  [500, 1000, 50000, 100000, 500000, 1e6, 1e7, 1e8, 5e8, 1e9].forEach((n) => L.push(['Acumule ' + fmtGold(n), 'Tenha ' + fmtGold(n) + ' moedas ao mesmo tempo', peak, n]));
  return L;
}
// Conquistas que fecharam desde a última olhada. Na primeira vez (ou depois de zerar) só registra, sem avisar.
function newAchievements() {
  const done = achDefs().filter((a) => a[2] >= a[3]);
  const seen = loadSave().achSeen;
  if (!Array.isArray(seen)) { writeSave({ achSeen: done.map((a) => a[0]) }); return []; }
  const fresh = done.filter((a) => !seen.includes(a[0]));
  if (fresh.length) writeSave({ achSeen: seen.concat(fresh.map((a) => a[0])) });
  return fresh.map((a) => ({ name: a[0], desc: a[1] }));
}
function installAchToasts(C) {
  const p = C.prototype;
  const dm = p.componentDidMount, wu = p.componentWillUnmount, rv = p.renderVals;
  p.componentDidMount = function () {
    if (dm) dm.call(this);
    this.achQueue = [];
    this.achPoll = setInterval(() => this.pollAch(), 800);
  };
  p.componentWillUnmount = function () {
    if (wu) wu.call(this);
    clearInterval(this.achPoll); clearTimeout(this.achHide);
  };
  p.pollAch = function () {
    if (this.achShown || (this.achHold && this.achHold())) return; // um toast por vez; a tela pode segurar (ex.: batalha em andamento)
    if (!this.achQueue.length) this.achQueue = newAchievements();
    if (!this.achQueue.length) return;
    this.achShown = this.achQueue.shift();
    this.setState({ achRev: (this.state.achRev || 0) + 1 });
    this.achHide = setTimeout(() => { this.achShown = null; this.setState({ achRev: (this.state.achRev || 0) + 1 }); }, 3200);
  };
  p.renderVals = function () {
    const v = rv.call(this) || {};
    const a = this.achShown;
    return Object.assign(v, { achOn: !!a, achName: a ? a.name : '', achDesc: a ? a.desc : '' });
  };
}

// Filtro do seletor de troca (classe e tipo): fica salvo neste navegador e vale em Meu Time e na antessala
const PICK_FILTER_KEY = 'put-filtro-troca';
function loadPickFilter() {
  try { const f = JSON.parse(window.localStorage.getItem(PICK_FILTER_KEY) || '{}') || {}; return { tier: Number(f.tier) || 0, type: typeof f.type === 'string' ? f.type : '' }; } catch (e) { return { tier: 0, type: '' }; }
}
// Filtro de vantagem da antessala (Vantagem / Desvantagem / Qualquer): também fica salvo; o padrão é Vantagem
const MATCH_FILTER_KEY = 'put-filtro-vantagem';
function loadMatchFilter() {
  try { const m = window.localStorage.getItem(MATCH_FILTER_KEY); return m === 'dis' || m === 'all' ? m : 'adv'; } catch (e) { return 'adv'; }
}
function saveMatchFilter(m) {
  try { window.localStorage.setItem(MATCH_FILTER_KEY, m); } catch (e) { /* vale só nesta visita */ }
}
function savePickFilter(patch) {
  const f = Object.assign(loadPickFilter(), patch);
  try { window.localStorage.setItem(PICK_FILTER_KEY, JSON.stringify(f)); } catch (e) { /* sem localStorage: vale só nesta visita */ }
}
class Component extends DCLogic {
  constructor(props) {
    super(props);
    const cups = savedCups();
    this.state = { gold: savedGold(), won: cups.won, active: cups.active, next: cups.next, team: playerTeam(), sheet: null, result: null, battles: 0, battle: null, lobby: null, swapPos: null };
  }

  componentDidMount() {
    // relógio: a energia volta com o tempo real, então a tela se atualiza a cada segundo
    this.clock = setInterval(() => this.setState({ tick: Date.now() }), 1000);
    // ao voltar para a aba no meio da batalha, o navegador solta a trava: pede de novo
    this.onVis = () => { if (document.visibilityState === 'visible' && this.wantAwake) { this.wake = null; this.keepAwake(true); } };
    document.addEventListener('visibilitychange', this.onVis);
    this.stopSync = onSaveChange(() => {
      COLLECTION = buildCollection();
      const cups = savedCups();
      this.setState({ gold: savedGold(), won: cups.won, active: cups.active, next: cups.next, team: playerTeam() });
    });
  }

  // toast de conquista espera a batalha acabar (o resultado já fica salvo no início)
  achHold() { return !!this.state.battle; }

  componentWillUnmount() { releaseWallet(); if (this.stopSync) this.stopSync(); clearTimeout(this.timer); clearInterval(this.clock); document.removeEventListener('visibilitychange', this.onVis); this.keepAwake(false); if (this.raf) cancelAnimationFrame(this.raf); }

  // muda gold e torneios e grava no save
  commit(patch) {
    this.setState(patch);
    const s = Object.assign({}, this.state, patch);
    writeSave({ gold: s.gold, cups: { won: s.won, active: s.active, next: s.next || [] } });
  }

  fight(cupIndex) {
    const run = this.state.active.find((r) => r.cup === cupIndex);
    if (!run) return;
    if (this.state.team.length < 6) return; // validação: só batalha com 6 Pokémon (o aviso no topo explica)
    if (this.problemsFor(CUPS[cupIndex]).length) return; // time passou do OVR da copa
    if (!spendEnergy()) return; // cada batalha gasta 1 de energia
    const zeroed = energyNow().v <= 0;
    const cup = CUPS[cupIndex];
    const foe = trainersFor(cupIndex, run.seed)[run.phase];
    const battles = this.state.battles + 1;
    const out = simulate(this.state.team, foe.team, seeded(battles * 7919 + cupIndex * 104729 + run.phase));
    let prize = 0;
    let champion = false;
    let firstTitle = false;
    let active = this.state.active.slice();
    const won = this.state.won.slice();
    let bonus = null;
    if (out.won) {
      bonus = winBonus(cup, this.state.won[cupIndex], this.teamOvrOf(this.state.team), savedStats().streak, this.state.gold);
      prize = cup.win + bonus.coins;
      if (run.phase === LAST) {
        champion = true;
        firstTitle = !won[cupIndex];
        prize += cup.title * (firstTitle ? 2 : 1); // primeira vitória: título em dobro (9.3)
        won[cupIndex] = true;
        active = active.filter((r) => r.cup !== cupIndex);
      } else {
        active = active.map((r) => (r.cup === cupIndex ? Object.assign({}, r, { phase: r.phase + 1 }) : r));
      }
    } else {
      active = active.filter((r) => r.cup !== cupIndex); // perder encerra a campanha
    }
    // O resultado já fica salvo (fechar no meio não desfaz a batalha); a tela só reproduz.
    const result = { cupIndex, phase: run.phase, foe: foe.name, out, prize, bonus, champion, firstTitle, mine: this.state.team.slice(), theirs: foe.team };
    const prev = loadSave().consolation;
    const consol = zeroed && !(prev && prev.day === localDay()) ? consolationFor(won) : null;
    holdWallet({ gold: this.state.gold, essence: savedEssence() }); // o cabeçalho só mostra os prêmios quando o resultado aparecer
    this.commit({ gold: this.state.gold + prize + (consol ? consol.gold : 0), won, active, battles });
    if (consol) writeSave({ essence: savedEssence() + consol.essence, consolation: Object.assign({ day: localDay(), seen: false }, consol) });
    bumpStats((s) => {
      s.battles++;
      if (out.won) { s.wins++; s.streak++; s.bestStreak = Math.max(s.bestStreak, s.streak); } else { s.losses++; s.streak = 0; }
      if (champion) s.titles++;
      if (out.won && out.left === 6) s.flawless++;
      if (out.won) {
        // vitória só com um tipo: tipos que os 6 Pokémon do time têm em comum
        const sets = result.mine.map((k) => BY_ID[k.id][2].split('/'));
        sets[0].filter((ty) => sets.every((st) => st.includes(ty))).forEach((ty) => { s.monoWins[ty] = (s.monoWins[ty] || 0) + 1; });
      }
      s.goldWon += prize;
      out.events.forEach((e) => {
        if (e.miss) return;
        if (e.side === 0) {
          if (e.ko) s.kos++;
          if (e.crit) s.crits++;
          if (e.mult >= 2) s.supers++;
          s.bestHit = Math.max(s.bestHit, e.dmg);
        } else if (e.ko) s.fainted++;
      });
    });
    // O replay guarda o próprio andamento (this.bt): não depende de o setState já ter sido aplicado.
    this.bt = { result, mine: this.state.team.slice(), theirs: foe.team, step: 0 };
    const full = [this.bt.mine, this.bt.theirs].map((team) => team.map((k) => BY_ID[k.id][4][k.rarity][0]));
    this.hpShown = full.map((r) => r.slice());
    this.hpTrail = full.map((r) => r.slice());
    this.keepAwake(true);
    this.show();
    this.play();
  }

  // Tela sempre ligada durante a batalha (Screen Wake Lock). Onde o navegador não deixar, segue sem.
  keepAwake(on) {
    this.wantAwake = on;
    try {
      if (on && !this.wake && navigator.wakeLock) {
        navigator.wakeLock.request('screen').then((w) => {
          if (!this.wantAwake) { w.release(); return; }
          this.wake = w;
          w.addEventListener('release', () => { this.wake = null; });
        }).catch(() => {});
      }
      if (!on && this.wake) { this.wake.release(); this.wake = null; }
    } catch (e) { /* sem suporte */ }
  }

  show() {
    this.setState({ battle: Object.assign({}, this.bt) });
  }

  // Debug: o botão 50x acelera a batalha (vale até desligar; tocar no ativo volta ao normal).
  speed() { return BATTLE_SPEED * (this.mult || BASE_MULT); }
  setMult(m) {
    this.mult = this.mult === m ? BASE_MULT : m;
    if (this.bt) { this.setState({ battle: Object.assign({}, this.bt) }); this.play(); }
  }
  toggleFast() { this.setMult(50); }

  // Replay: um evento por vez, sempre turno a turno. O resultado só abre depois do último evento.
  play() {
    clearTimeout(this.timer);
    const b = this.bt;
    if (!b) return;
    if (b.step >= b.result.out.events.length) {
      this.timer = setTimeout(() => this.finish(), 1800 / this.speed());
      return;
    }
    const last = b.step > 0 ? b.result.out.events[b.step - 1] : null;
    const wait = (b.step === 0 ? 1600 : last && last.ko ? 2400 : 1600) / this.speed();
    this.timer = setTimeout(() => { this.next(); this.play(); }, wait);
  }

  next() {
    const b = this.bt;
    if (!b) return;
    if (b.step >= b.result.out.events.length) { this.finish(); return; }
    b.step++;
    this.startHpTween();
    this.show();
  }

  // HP como barra de progresso: o valor mostrado desce quadro a quadro até o real;
  // o rastro claro segue logo depois.
  startHpTween() {
    const b = this.bt;
    const target = [b.mine, b.theirs].map((team) => team.map((k) => BY_ID[k.id][4][k.rarity][0]));
    for (let i = 0; i < b.step; i++) { const e = b.result.out.events[i]; target[1 - e.side][e.di] = e.hp; }
    this.tw = { from: this.hpShown.map((r) => r.slice()), trailFrom: this.hpTrail.map((r) => r.slice()), to: target, t0: Date.now() };
    if (!this.raf) this.raf = requestAnimationFrame(() => this.hpFrame());
  }

  hpFrame() {
    this.raf = null;
    const tw = this.tw;
    if (!tw || !this.bt) return;
    const el = (Date.now() - tw.t0) * this.speed();
    const ease = (x) => { const v = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - v, 3); };
    const p = ease((el - 120) / 700);
    const q = ease((el - 650) / 550);
    this.hpShown = tw.to.map((r, s) => r.map((v, i) => tw.from[s][i] + (v - tw.from[s][i]) * p));
    this.hpTrail = tw.to.map((r, s) => r.map((v, i) => tw.trailFrom[s][i] + (v - tw.trailFrom[s][i]) * q));
    this.setState({ hpTick: el });
    if (el < 1250) this.raf = requestAnimationFrame(() => this.hpFrame());
  }

  finish() {
    clearTimeout(this.timer);
    this.keepAwake(false);
    const b = this.bt;
    this.bt = null;
    releaseWallet();
    if (b) this.setState({ battle: null, result: b.result });
  }

  battleVals() {
    const b = this.state.battle;
    if (!b) return {};
    const { result, step } = b;
    const events = result.out.events;
    const cup = CUPS[result.cupIndex];
    // estado depois dos eventos já mostrados
    const teams = [b.mine, b.theirs].map((team) => team.map((k) => { const c = BY_ID[k.id][4][k.rarity]; return { hp: c[0], max: c[0] }; }));
    const down = [0, 0];
    for (let i = 0; i < step; i++) {
      const e = events[i];
      teams[1 - e.side][e.di].hp = e.hp;
      if (e.ko) down[1 - e.side]++;
    }
    const cur = step > 0 ? events[step - 1] : null;
    const done = step >= events.length;
    const flip = step % 2 === 0 ? 'a' : 'b'; // alterna o nome da animação para ela recomeçar a cada evento
    const column = (team, side) => {
      const cards = team.map((k, i) => {
        const d = BY_ID[k.id];
        const c = d[4][k.rarity];
        const t = TIERS[c[5]];
        const s = teams[side][i];
        const fainted = s.hp <= 0;
        const isActive = i === down[side] && !fainted;
        const attacking = cur && cur.side === side && cur.ai === i;
        const hit = cur && cur.side !== side && cur.di === i;
        const shown = this.hpShown ? this.hpShown[side][i] : s.hp;
        const trailHp = this.hpTrail ? this.hpTrail[side][i] : s.hp;
        const pct = (shown / s.max) * 100;
        const before = (trailHp / s.max) * 100;
        let pop = '';
        let popColor = '#F2F3F5';
        if (hit) {
          pop = cur.miss ? 'Errou' : '−' + cur.dmg;
          popColor = cur.miss ? '#A4A9B6' : cur.mult >= 2 ? '#FFD45C' : cur.mult < 1 ? '#A4A9B6' : '#FF8A9A';
        }
        // expressão do retrato (blocos do atlas): 1 ataque, 2 golpe, 3 nocaute, 4 vitória, 0 normal
        // só a carta em campo muda de expressão; as da fila ficam normais (exceto nocauteadas, que ficam tontas)
        const won = done && isActive && !fainted && (side === 0) === result.out.won;
        const face = fainted ? 3 : !isActive ? 0 : attacking ? 1 : hit && !cur.miss ? 2 : 0; // sem a cara de feliz (4)
        const base = cardVals(d, k.rarity, { label: (i + 1) + 'º' });
        return Object.assign(base, {
          by: base.by - face * 960,
          i, isActive, fainted,
          hpLabel: Math.round(shown) + '/' + s.max, hpPct: pct.toFixed(2), hpFrom: before.toFixed(2),
          hpAnim: '', trail: '',
          hpColor: pct > 50 ? '#4ADE80' : pct > 20 ? '#FACC15' : '#F87171',
          border: isActive ? t.color : '#2E3340',
          glow: isActive ? '0 0 0 1px ' + t.color + ', 0 0 18px ' + t.color + '55' : 'none',
          dim: fainted ? 'grayscale(1)' : 'none',
          anim: attacking ? (side === 0 ? 'lunge-r-' : 'lunge-l-') + flip : hit && !cur.miss ? 'shake-' + flip : '',
          showPop: !!hit && !cur.miss, pop, popColor, popAnim: 'float-' + flip, popSize: cur && hit && cur.crit ? 24 : 18,
          aria: d[1] + ', HP ' + s.hp + ' de ' + s.max + (fainted ? ', desmaiado' : isActive ? ', em campo' : ', na fila')
        });
      });
      // ordem de entrada; a coluna rola até a ativa
      return cards.map((c) => Object.assign(c, { opacity: c.isActive ? 1 : 0.35 }));
    };
    const teamHp = (side) => {
      const sum = (arr) => arr.reduce((n, v) => n + v, 0);
      const max = sum(teams[side].map((s) => s.max));
      const now = this.hpShown ? sum(this.hpShown[side]) : sum(teams[side].map((s) => s.hp));
      const tr = this.hpTrail ? sum(this.hpTrail[side]) : now;
      return { to: ((now / max) * 100).toFixed(2), from: ((tr / max) * 100).toFixed(2), anim: '', trail: '', color: side === 0 ? '#4ADE80' : '#F87171' };
    };
    // Pokébolas no topo: acesa = Pokémon de pé, apagada = nocauteado
    const teamBalls = (side) => {
      const left = teams[side].filter((s) => s.hp > 0).length;
      return {
        aria: left + ' de ' + teams[side].length + ' Pokémon restantes',
        list: (side === 1 ? teams[side].slice().reverse() : teams[side]) // espelhado: as apagadas ficam na borda de fora
          .map((s) => ({ src: BALLS[0], filter: s.hp > 0 ? 'none' : 'grayscale(1) brightness(0.6)', opacity: s.hp > 0 ? 1 : 0.3 }))
      };
    };
    // avisos grandes do lance
    const tags = [];
    if (cur) {
      const firstOfMatch = step === 1 || events[step - 2].ko;
      if (firstOfMatch) tags.push({ text: 'ATACOU PRIMEIRO', bg: '#4C9BEA', fg: '#12141A' });
      if (cur.miss) tags.push({ text: 'ERROU', bg: '#3A3F4C', fg: '#F2F3F5' });
      if (cur.crit) tags.push({ text: 'GOLPE CRÍTICO', bg: '#FFD45C', fg: '#12141A' });
      if (!cur.miss && cur.mult >= 2) tags.push({ text: 'SUPER EFETIVO', bg: '#F97316', fg: '#12141A' });
      if (!cur.miss && cur.mult < 1) tags.push({ text: 'POUCO EFETIVO', bg: '#3A3F4C', fg: '#C3C8D4' });
      if (cur.ko) tags.push({ text: 'NOCAUTE!', bg: '#F87171', fg: '#12141A' });
    } else {
      tags.push({ text: 'QUE COMECE A BATALHA', bg: '#F2F3F5', fg: '#12141A' });
    }
    if (tags.length > 2) tags.splice(0, tags.length - 2); // no máximo 2 avisos, os mais importantes
    return {
      title: cup.name + ' · ' + PHASES[result.phase], foe: result.foe,
      turn: done ? 'Fim' : 'Turno ' + (cur ? cur.turn : 1),
      mine: column(b.mine, 0), theirs: column(b.theirs, 1),
      // deslocamento para centralizar a carta ativa (226 px de carta + 14 px de espaço)
      mineOffset: Math.min(down[0], 5) * 240 + 113, theirsOffset: Math.min(down[1], 5) * 240 + 113,
      mineHp: teamHp(0), theirsHp: teamHp(1), mineBalls: teamBalls(0), theirsBalls: teamBalls(1),
      tags, callAnim: 'call-' + flip,
      // o aviso fica do lado de quem fez a jogada (esquerda = você, direita = oponente)
      callAlign: cur ? (cur.side === 0 ? 'flex-start' : 'flex-end') : 'center',
      callOrigin: cur ? (cur.side === 0 ? 'left center' : 'right center') : 'center',
      cupColor: TIERS[cup.tier].color,
      bs: this.mult || BASE_MULT, fastCls: this.mult === 50 ? 'fast-battle' : '',
      f4: dbgBtn(this.mult === 4), f50: dbgBtn(this.mult === 50)
    };
  }

  // Limite da copa: OVR médio do time (não o nível de cada carta).
  teamOvrOf(team) { return team.length ? Math.round(team.reduce((n, k) => n + ovrOf(k), 0) / 6) : 0; }
  // Copa já vencida: o limite de OVR deixa de valer.
  limitOf(cup) { return this.state.won[CUPS.indexOf(cup)] ? 99 : cup.maxOvr; }
  problemsFor(cup) {
    const ovr = this.teamOvrOf(this.state.team);
    return ovr > this.limitOf(cup) ? ['OVR do time ' + ovr] : [];
  }

  // Arrastar para reordenar o time na antessala (o mesmo gesto de Meu Time)
  lobbyStartDrag(p, e) {
    if (e.button !== undefined && e.button !== 0) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    this.lobbyScale = el.offsetWidth ? rect.width / el.offsetWidth : 1; // o canvas pode estar com zoom
    this.lobbyOrigin = { p, x: e.clientX, y: e.clientY, moved: false };
    if (!this.onLobbyMove) {
      this.onLobbyMove = this.lobbyMove.bind(this);
      this.onLobbyUp = this.lobbyUp.bind(this);
    }
    window.addEventListener('pointermove', this.onLobbyMove);
    window.addEventListener('pointerup', this.onLobbyUp);
    window.addEventListener('pointercancel', this.onLobbyUp);
  }

  lobbyMove(e) {
    const o = this.lobbyOrigin;
    if (!o) return;
    const dx = (e.clientX - o.x) / this.lobbyScale;
    const dy = (e.clientY - o.y) / this.lobbyScale;
    if (!o.moved && Math.hypot(dx, dy) < 8) return;
    o.moved = true;
    const hit = document.elementFromPoint(e.clientX, e.clientY);
    const slot = hit && hit.closest ? hit.closest('[data-lslot]') : null;
    const over = slot ? Number(slot.getAttribute('data-lslot')) : null;
    this.setState({ lobbyDrag: { from: o.p, dx, dy, over: over === o.p ? null : over } });
  }

  lobbyUp() {
    window.removeEventListener('pointermove', this.onLobbyMove);
    window.removeEventListener('pointerup', this.onLobbyUp);
    window.removeEventListener('pointercancel', this.onLobbyUp);
    const o = this.lobbyOrigin;
    this.lobbyOrigin = null;
    if (!o || !o.moved) return; // foi um toque: o onClick abre o seletor
    this.lobbyJustDragged = true;
    setTimeout(() => { this.lobbyJustDragged = false; }, 0);
    const drag = this.state.lobbyDrag;
    if (drag && drag.over !== null && drag.over !== undefined) {
      const team = this.state.team.slice();
      const x = team[drag.from]; team[drag.from] = team[drag.over]; team[drag.over] = x;
      this.setState({ team, lobbyDrag: null });
      writeSave({ team }); // a ordem vale para Meu Time também
    } else {
      this.setState({ lobbyDrag: null });
    }
  }

  renderVals() {
    const { gold, won, active, sheet, result } = this.state;
    const team = this.state.team;
    const full = team.length === 6;
    const energy = energyNow();
    const mmss = (ms) => { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
    const teamOvr = team.length ? Math.round(team.reduce((n, k) => n + ovrOf(k), 0) / 6) : 0;
    const teamTier = tierOfTeam(teamOvr);
    const unlocked = (i) => i === 0 || won[i - 1];

    const activeVals = active.map((run) => {
      const cup = CUPS[run.cup];
      const foe = trainersFor(run.cup, run.seed)[run.phase];
      const over = this.problemsFor(cup).length > 0;
      const ok = full && energy.v > 0 && !over;
      return {
        name: cup.name, color: TIERS[cup.tier].color, clip: SHAPES[cup.tier].clip,
        phaseLabel: PHASES[run.phase] + ' · batalha ' + (run.phase + 1) + ' de ' + PHASES.length,
        ladderAria: 'Progresso: ' + run.phase + ' de ' + PHASES.length + ' batalhas vencidas',
        steps: PHASES.map((p, i) => ({
          label: String(i + 1),
          bar: i < run.phase ? TIERS[cup.tier].color : i === run.phase ? '#F2F3F5' : '#2E3340',
          fg: i === run.phase ? '#F2F3F5' : '#A4A9B6', weight: i === run.phase ? 700 : 400
        })),
        foeName: foe.name, foeOvr: foe.ovr, foeIcon: TYPE_ICONS[foe.type],
        // tipos do time adversário, do mais presente ao menos presente
        foeTypes: foeTypeList(foe), foeTypesAria: 'Tipos do time: ' + foeTypeList(foe).map((t) => t.title).join(', '),
        winPrize: fmtGold(cup.win),
        fight: () => { if (ok) this.setState({ lobby: run.cup }); }, // abre a antessala antes da batalha
        quit: () => this.commit({ active: active.filter((r) => r.cup !== run.cup) }),
        fightBg: ok ? TIERS[cup.tier].color : '#262A35', fightFg: ok ? '#12141A' : '#6B7180',
        fightDisabled: ok ? 'false' : 'true',
        fightLabel: over ? 'OVR do time acima de ' + cup.maxOvr : energy.v > 0 ? 'Batalhar' : 'Sem energia'
      };
    });

    // Antessala: adversário (OVR e tipos) e o seu time, antes de confirmar a batalha
    let lobbyVals = null;
    const lobbyRun = this.state.lobby == null ? null : active.find((r) => r.cup === this.state.lobby);
    if (lobbyRun) {
      const cup = CUPS[lobbyRun.cup];
      const foe = trainersFor(lobbyRun.cup, lobbyRun.seed)[lobbyRun.phase];
      const ok = full && energy.v > 0 && !this.problemsFor(cup).length;
      const types = foeTypeList(foe);
      const lb = winBonus(cup, won[lobbyRun.cup], teamOvr, savedStats().streak, gold);
      const lobbyLimit = this.limitOf(cup);
      lobbyVals = {
        overLimit: teamOvr > lobbyLimit,
        limitLabel: 'máx. ' + lobbyLimit,
        teamOvrColor: teamOvr > lobbyLimit ? '#FF8A9A' : '#F2F3F5',
        winLabel: fmtGold(cup.win),
        bonusLabel: lb.coins ? ' +' + fmtGold(lb.coins) + ' bônus' : '',
        rewardAria: 'Se vencer: ' + fmtGold(cup.win) + ' moedas' + (lb.coins ? ' mais ' + fmtGold(lb.coins) + ' de bônus (' + lb.pct + '%: ' + lb.why + ')' : ''),
        color: TIERS[cup.tier].color, clip: SHAPES[cup.tier].clip,
        phase: cup.name + ' · ' + PHASES[lobbyRun.phase],
        foeName: foe.name, foeOvr: foe.ovr, foeIcon: TYPE_ICONS[types.length ? types[0].key : foe.type],
        foeTypes: types, foeTypesAria: 'Tipos do time adversário: ' + types.map((t) => t.title).join(', '),
        teamOvr,
        mine: team.map((k, p) => {
          const d = BY_ID[k.id];
          const ld = this.state.lobbyDrag;
          const dragging = ld && ld.from === p;
          const target = ld && ld.over === p;
          const bad = matchupOf(k, foe) <= BAD_MATCHUP;
          return Object.assign(cardVals(d, k.rarity, { label: (p + 1) + 'º' }), {
            idx: p,
            glowCls: bad ? 'aura-bad' : '',
            aria: (p + 1) + 'º: ' + d[1] + ' ' + RARITIES[k.rarity].name + ', OVR ' + d[4][k.rarity][4] + (bad ? ', muita desvantagem contra ' + foe.name : '') + '. Toque para trocar, arraste para mudar a ordem',
            open: () => { if (!this.lobbyJustDragged) { const f = loadPickFilter(); this.setState({ swapPos: p, swapTier: f.tier, swapType: f.type, swapMatch: loadMatchFilter() }); } },
            pointerDown: (e) => this.lobbyStartDrag(p, e),
            z: dragging ? 10 : bad ? 2 : 1, // aura por cima das cartas vizinhas
            transform: dragging ? 'translate(' + ld.dx + 'px, ' + ld.dy + 'px) scale(1.05)' : target ? 'scale(0.95)' : 'none',
            shadow: dragging ? '0 12px 28px rgba(0,0,0,0.55)' : target ? '0 0 0 2px #F2F3F5' : 'none',
            pe: dragging ? 'none' : 'auto',
            transition: dragging ? 'none' : 'transform 120ms ease-out'
          });
        }),
        bg: ok ? TIERS[cup.tier].color : '#262A35', fg: ok ? '#12141A' : '#6B7180', disabled: ok ? 'false' : 'true',
        label: ok ? 'Confirmar time e batalhar' : energy.v > 0 ? 'Time inválido para esta copa' : 'Sem energia',
        confirm: () => { if (!ok) return; this.setState({ lobby: null }); this.fight(lobbyRun.cup); }
      };
    }

    // Trocar carta pela antessala: o mesmo seletor de Meu Time (filtro por classe e por tipo)
    let swapVals = null;
    const swapPos = lobbyVals ? this.state.swapPos : null;
    if (swapPos != null && team[swapPos]) {
      const current = team[swapPos];
      const curTypes = BY_ID[current.id][2].split('/');
      const pickTier = this.state.swapTier || 0;
      const pickType = this.state.swapType || '';
      const tierOf = (k) => BY_ID[k.id][4][k.rarity][5];
      const typesOf = (k) => BY_ID[k.id][2].split('/');
      // filtro de vantagem contra o próximo adversário (o último escolhido; na primeira vez, Vantagem)
      const lrun = active.find((r) => r.cup === this.state.lobby);
      const foe = trainersFor(lrun.cup, lrun.seed)[lrun.phase];
      const pickMatch = this.state.swapMatch || 'adv';
      const score = {};
      COLLECTION.forEach((k) => { score[k.id + ':' + k.rarity] = matchupOf(k, foe); });
      const scoreOf = (k) => score[k.id + ':' + k.rarity];
      const matchOk = (m, k) => m === 'all' || (m === 'adv' ? scoreOf(k) > 0 : scoreOf(k) < 0);
      const MPOOL = COLLECTION.filter((k) => matchOk(pickMatch, k));
      const POOL = pickType ? MPOOL.filter((k) => typesOf(k).includes(pickType)) : MPOOL;
      const shown = POOL.filter((k) => pickTier === 0 || tierOf(k) === pickTier)
        .sort((a, b) => (pickMatch === 'adv' ? scoreOf(b) - scoreOf(a) : pickMatch === 'dis' ? scoreOf(a) - scoreOf(b) : 0) || ovrOf(b) - ovrOf(a) || a.id - b.id);
      swapVals = {
        picking: true,
        pickerTitle: (swapPos + 1) + 'º do time',
        pickerHint: shown.length + (shown.length === 1 ? ' carta' : ' cartas') + (pickMatch === 'adv' ? ' com vantagem' : pickMatch === 'dis' ? ' em desvantagem' : '') + ' contra ' + foe.name + (pickTier ? ' · ' + TIERS[pickTier].name : '') + (pickType ? ' do tipo ' + TYPE_INFO[pickType][0] : ''),
        closePicker: () => this.setState({ swapPos: null }),
        matchChips: [['adv', 'Vantagem', '#7EE2A8'], ['dis', 'Desvantagem', '#FF6B6B'], ['all', 'Qualquer', '#A4A9B6']].map(([m, name, color]) => {
          const on = m === pickMatch;
          const count = COLLECTION.filter((k) => matchOk(m, k) && (!pickType || typesOf(k).includes(pickType)) && (pickTier === 0 || tierOf(k) === pickTier)).length;
          return {
            label: name + ' ' + count, color, clip: m === 'all' ? 'none' : m === 'adv' ? 'polygon(50% 0, 100% 100%, 0 100%)' : 'polygon(0 0, 100% 0, 50% 100%)',
            active: on ? 'true' : 'false', bg: on ? '#2E3340' : 'transparent', border: on ? color : '#2E3340',
            pick: () => { this.setState({ swapMatch: m }); saveMatchFilter(m); }
          };
        }),
        tierChips: [0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ n, count: n === 0 ? POOL.length : POOL.filter((k) => tierOf(k) === n).length }))
          .filter((c) => c.n === 0 || c.n === pickTier || c.count > 0)
          .map((c) => {
            const on = c.n === pickTier;
            return {
              label: (c.n === 0 ? 'Todas' : TIERS[c.n].name) + ' ' + c.count,
              color: c.n === 0 ? '#A4A9B6' : TIERS[c.n].color, clip: c.n === 0 ? 'none' : SHAPES[c.n].clip,
              active: on ? 'true' : 'false', bg: on ? '#2E3340' : 'transparent', border: on ? (c.n === 0 ? '#A4A9B6' : TIERS[c.n].color) : '#2E3340',
              pick: () => { this.setState({ swapTier: c.n }); savePickFilter({ tier: c.n }); }
            };
          }),
        typeChips: [''].concat(curTypes, TYPE_KEYS.filter((t) => !curTypes.includes(t)))
          .map((t) => ({ t, count: MPOOL.filter((k) => (pickTier === 0 || tierOf(k) === pickTier) && (!t || typesOf(k).includes(t))).length, has: !t || COLLECTION.some((k) => typesOf(k).includes(t)) }))
          .filter((c) => c.has)
          .map((c) => {
            const on = c.t === pickType;
            const name = c.t ? TYPE_INFO[c.t][0] : 'Todos os tipos';
            return {
              name, label: c.t ? '' : 'Todos', hasIcon: !!c.t, icon: c.t ? TYPE_ICONS[c.t] : '',
              filter: c.count ? 'none' : 'grayscale(1) opacity(0.5)',
              aria: name + ', ' + c.count + (c.count === 1 ? ' carta' : ' cartas') + (curTypes.includes(c.t) ? ', tipo da carta atual' : ''),
              active: on ? 'true' : 'false', bg: on ? '#2E3340' : 'transparent',
              border: on ? (c.t ? TYPE_INFO[c.t][1] : '#A4A9B6') : curTypes.includes(c.t) ? '#3A3F4C' : '#2E3340',
              pick: () => { this.setState({ swapType: c.t }); savePickFilter({ type: c.t }); }
            };
          }),
        collection: shown.map((k) => {
          const d = BY_ID[k.id];
          const otherSlot = team.findIndex((x, p) => x && p !== swapPos && x.id === k.id);
          const isCurrent = current.id === k.id && current.rarity === k.rarity;
          const blocked = otherSlot >= 0;
          const bad = scoreOf(k) <= BAD_MATCHUP;
          return Object.assign(cardVals(d, k.rarity, { label: isCurrent ? 'Atual' : blocked ? 'No time' : '' }), {
            glowCls: bad ? 'aura-bad' : '',
            opacity: blocked || isCurrent ? 0.4 : 1,
            aria: d[1] + ' ' + RARITIES[k.rarity].name + ', OVR ' + d[4][k.rarity][4] + (isCurrent ? ', já nesta posição' : blocked ? ', espécie já no time (' + (otherSlot + 1) + 'º)' : ''),
            pick: () => {
              if (blocked || isCurrent) return;
              const next = team.slice(); next[swapPos] = { id: k.id, rarity: k.rarity };
              this.setState({ team: next, swapPos: null });
              writeSave({ team: next }); // salva para Meu Time também
            }
          });
        })
      };
    }

    const cups = CUPS.map((cup, i) => {
      const open = unlocked(i);
      const running = active.some((r) => r.cup === i);
      const problems = this.problemsFor(cup);
      let status, statusFg;
      if (!open) { status = 'Vença a ' + CUPS[i - 1].name; statusFg = '#6B7180'; }
      else if (running) { status = 'Em andamento'; statusFg = '#F2F3F5'; }
      else if (problems.length) { status = 'Time acima do limite'; statusFg = '#FF8A9A'; }
      else if (won[i]) { status = 'Campeão ✓'; statusFg = '#7EE2A8'; }
      else { status = 'Disponível'; statusFg = '#7EE2A8'; }

      return {
        name: cup.name, color: TIERS[cup.tier].color, clip: SHAPES[cup.tier].clip,
        rule: (cup.maxOvr >= 99 ? 'Sem limite de OVR' : won[i] ? 'Sem limite de OVR (já vencida)' : 'OVR do time até ' + cup.maxOvr),
        hasEntry: !!(cup.entry && !won[i]), freeEntry: !(cup.entry && !won[i]), entryAmt: fmtGold(cup.entry || 0),
        titlePrize: fmtGold(cup.title), status, statusFg,
        opacity: open ? 1 : 0.5,
        aria: cup.name + ', título paga ' + fmtGold(cup.title) + ', ' + status,
        open: () => this.setState({ sheet: i })
      };
    });

    let sheetVals = {};
    if (sheet !== null) {
      const cup = CUPS[sheet];
      const open = unlocked(sheet);
      const running = active.some((r) => r.cup === sheet);
      const problems = this.problemsFor(cup);
      const entryCost = won[sheet] ? 0 : cup.entry; // copa já vencida: inscrição grátis
      const broke = gold < entryCost;
      const canStart = open && !running && problems.length === 0 && full && !broke;
      sheetVals = {
        name: cup.name, color: TIERS[cup.tier].color, clip: SHAPES[cup.tier].clip,
        capName: cup.maxOvr >= 99 ? 'Sem limite' : 'até ' + cup.maxOvr,
        capColor: TIERS[cup.tier].color,
        capClip: SHAPES[cup.tier].clip,
        winPrize: fmtGold(cup.win),
        titleLabel: won[sheet] ? 'Título' : '1º título (×2)',
        titlePrize: fmtGold(cup.title * (won[sheet] ? 1 : 2)),
        foeCount: PHASES.length,
        foes: trainersFor(sheet, (this.state.next || [])[sheet]).map((f, p) => ({ phase: PHASES[p], name: f.name, ovr: f.ovr, icon: TYPE_ICONS[f.type] })),
        hasProblems: open && problems.length > 0,
        problems: 'O OVR do seu time é ' + this.teamOvrOf(team) + ' e esta copa aceita até ' + cup.maxOvr + '. Troque cartas em Meu Time para baixar a média.',
        cta: !full ? 'Complete o time em Meu Time' : !open ? 'Vença a ' + CUPS[sheet - 1].name + ' para liberar' : running ? 'Já em andamento' : problems.length ? 'Time inválido para esta copa' : broke ? 'Moedas insuficientes para a inscrição' : entryCost ? 'Pagar ' + fmtGold(entryCost) + ' e entrar' : 'Começar torneio',
        ctaBg: canStart ? TIERS[cup.tier].color : '#262A35', ctaFg: canStart ? '#12141A' : '#6B7180',
        entry: entryCost ? fmtGold(entryCost) : 'Grátis',
        start: () => {
          if (!canStart) return;
          // a campanha usa a seed que gerou a lista mostrada; a próxima campanha desta copa já ganha outra
          const next = (this.state.next || []).slice();
          const seed = next[sheet] || 0;
          next[sheet] = newRunSeed();
          this.commit({ gold: gold - entryCost, active: active.concat([{ cup: sheet, phase: 0, seed }]), next, sheet: null });
        }
      };
    }

    let resultVals = {};
    if (result) {
      const cup = CUPS[result.cupIndex];
      const o = result.out;
      // HP final de cada carta, refazendo os eventos
      const left = [result.mine, result.theirs].map((team) => team.map((k) => BY_ID[k.id][4][k.rarity][0]));
      o.events.forEach((e) => { left[1 - e.side][e.di] = e.hp; });
      // Destaques do seu time: MVP (mais nocautes), atacante (mais dano causado) e defensor (mais dano aguentado) — um selo por Pokémon
      const withBadges = (vals, events) => {
        const st = vals.map(() => ({ kos: 0, dmg: 0, took: 0 }));
        (events || []).forEach((e) => {
          if (e.miss) return;
          const real = Math.min(e.dmg, e.before == null ? e.dmg : e.before);
          if (e.side === 0 && st[e.ai]) {
            st[e.ai].dmg += real;
            if (e.ko) st[e.ai].kos++;
          } else if (e.side === 1 && st[e.di]) {
            st[e.di].took += real;
          }
        });
        const pick = (score) => { let b = -1; st.forEach((x, i) => { if (score(x) > 0 && (b < 0 || score(x) > score(st[b]))) b = i; }); return b; };
        const mvp = pick((x) => x.kos * 10000 + x.dmg);
        const dano = pick((x) => x.dmg);
        const tank = pick((x) => x.took);
        const tags = {};
        if (mvp >= 0 && st[mvp].kos > 0) tags[mvp] = ['MVP', '#FFD45C', '#12141A', st[mvp].kos + (st[mvp].kos === 1 ? ' nocaute' : ' nocautes')];
        if (dano >= 0 && !tags[dano]) tags[dano] = ['ATACANTE', '#7EE2A8', '#12141A', 'Mais dano causado: ' + st[dano].dmg];
        if (tank >= 0 && !tags[tank]) tags[tank] = ['DEFENSOR', '#8AB4FF', '#12141A', 'Mais dano aguentado: ' + st[tank].took];
        return vals.map((v, i) => {
          const t = tags[i];
          return Object.assign(v, t
            ? { hasBadge: true, badge: t[0], badgeBg: t[1], badgeFg: t[2], badgeTip: t[3], aria: v.aria + '. ' + (t[0] === 'MVP' ? 'MVP, ' : '') + t[3] }
            : { hasBadge: false, badge: '', badgeBg: 'transparent', badgeFg: '#12141A', badgeTip: '' });
        });
      };
      const finalTeam = (team, side) => team.map((k, i) => {
        const d = BY_ID[k.id];
        const c = d[4][k.rarity];
        const ko = left[side][i] <= 0;
        const winner = (side === 0) === o.won;
        const face = ko ? 3 : 0; // sem a cara de feliz (4)
        const ix = k.id - 1;
        const pct = Math.round((left[side][i] / c[0]) * 100);
        return {
          ko, pct, color: pct > 50 ? '#4ADE80' : pct > 20 ? '#FACC15' : '#F87171',
          border: ko ? '#3A3F4C' : TIERS[c[5]].color, filter: ko ? 'grayscale(1)' : 'none',
          bx: -(ix % COLS) * 48, by: -Math.floor(ix / COLS) * 48 - face * 576,
          aria: d[1] + (ko ? ', nocauteado' : ', de pé com ' + left[side][i] + ' de HP')
        };
      });
      resultVals = {
        phase: cup.name + ' · ' + PHASES[result.phase], foe: result.foe,
        title: o.won ? (result.champion ? 'Campeão!' : 'Vitória!') : 'Derrota',
        color: o.won ? '#7EE2A8' : '#FF8A9A',
        score: o.won ? '' : 'A campanha acabou; tente de novo quando quiser.',
        prize: fmtGold(result.prize),
        hasBonus: !!(result.bonus && result.bonus.coins),
        bonusLabel: result.bonus && result.bonus.coins ? 'Bônus +' + fmtGold(result.bonus.coins) : '',
        champion: result.champion, cupColor: TIERS[cup.tier].color,
        championLabel: result.firstTitle ? 'Primeiro título: prêmio em dobro' : 'Título da ' + cup.name,
        mine: withBadges(finalTeam(result.mine, 0), o.events),
        theirs: finalTeam(result.theirs, 1),
        mineLeft: o.left + '/6 de pé', theirsLeft: o.foeLeft + '/6 de pé'
      };
    }

    return {
      goldLabel: fmtGold(gold), goldAria: 'Moedas: ' + fmtGold(gold),
      energyLabel: String(energy.v), energyAria: 'Energia: ' + energy.v + ' de ' + ENERGY_MAX,
      energySub: energy.v >= ENERGY_MAX ? '' : '+1 de energia em ' + mmss(energy.next),
      teamOvr, teamColor: TIERS[teamTier].color, teamClip: SHAPES[teamTier].clip, teamPad: SHAPES[teamTier].pad,
      teamMini: savedTeam().map((k) => {
        if (!k) return { cls: '', name: 'Posição vazia', tierColor: 'transparent', border: '1px dashed #3A3F4C', bx: 0, by: 0 };
        const i = k.id - 1;
        return { cls: 'spr-sm', name: BY_ID[k.id][1], tierColor: TIERS[BY_ID[k.id][4][k.rarity][5]].color, border: '0', bx: -(i % COLS) * 40, by: -Math.floor(i / COLS) * 40 };
      }),
      incomplete: !full, teamCount: team.length,
      active: activeVals, noActive: activeVals.length === 0,
      cups,
      lobbyOpen: !!lobbyVals, lobby: lobbyVals || {}, closeLobby: () => this.setState({ lobby: null, swapPos: null }),
      swapOpen: !!swapVals, swap: swapVals || {},
      sheetOpen: sheet !== null, sheet: sheetVals,
      closeSheet: () => this.setState({ sheet: null }),
      resultOpen: !!result, result: resultVals,
      closeResult: () => this.setState({ result: null }),
      ...(() => {
        const cs = loadSave().consolation;
        const open = !!(cs && cs.seen === false) && !this.state.battle && !this.state.result;
        if (!open) return { consolationOpen: false, consolation: {} };
        const hms = (ms) => { const t = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(t / 3600) + 'h ' + String(Math.floor(t / 60) % 60).padStart(2, '0') + 'min ' + String(t % 60).padStart(2, '0') + 's'; };
        const full = energy.v >= ENERGY_MAX;
        return {
          consolationOpen: true,
          consolation: {
            gold: fmtGold(cs.gold), essence: fmtGold(cs.essence),
            packNote: 'dá para ' + cs.packs + ' pacotes ' + cs.pack,
            nextLabel: full ? 'Cheia' : mmss(energy.next),
            fullLabel: full ? 'Cheia' : hms(energy.next + (ENERGY_MAX - energy.v - 1) * ENERGY_MS),
            energyNow: String(energy.v),
          },
          closeConsolation: () => { writeSave({ consolation: Object.assign({}, cs, { seen: true }) }); this.setState({ tick: Date.now() }); },
        };
      })(),
      battleOpen: !!this.state.battle, battle: this.battleVals(), toggleFast4: () => this.setMult(4)
    };
  }
}
installAchToasts(Component);


Component.prototype.render = function () {
  const v = this.renderVals() || {};
  return (<><style>{CSS}</style><div style={S("width: 390px; height: 844px; position: relative; overflow: hidden; background: #12141A; color: #F2F3F5; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column")}>{v.achOn ? (<><div role="status" className="ach-toast" style={S("position: absolute; z-index: 200; top: 14px; left: 16px; right: 16px; display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 14px; background: #1C1F27; border: 1px solid #FACC15; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5); pointer-events: none")}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={S("flex-shrink: 0")}><path d="M8 4h8v5a4 4 0 0 1-8 0z"></path><path d="M8 6H5a2 2 0 0 0 0 4h3"></path><path d="M16 6h3a2 2 0 0 1 0 4h-3"></path><path d="M12 13v4"></path><path d="M8 20h8"></path><path d="M9 17h6v3H9z"></path></svg><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px")}><span style={S("font-size: 11px; font-weight: 700; letter-spacing: 0.5px; color: #FACC15")}>{"CONQUISTA DESBLOQUEADA"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 700; color: #F2F3F5; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.achName}</span><span style={S("font-size: 12px; color: #A4A9B6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.achDesc}</span></span></div></>) : null}<header style={S("padding: 20px 20px 12px; display: flex; align-items: center; justify-content: space-between")}><div style={S("display: flex; flex-direction: column; gap: 2px")}><h1 style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 28px; font-weight: 700; letter-spacing: -0.5px")}>{"Batalhar"}</h1>{v.energySub ? (<><span style={S("font-size: 13px; color: #A4A9B6")}>{v.energySub}</span></>) : null}</div></header><main className="scroll" style={S("flex: 1; min-height: 0; overflow-y: auto; padding: 0 16px 16px; display: flex; flex-direction: column; gap: 18px")}><a href="#time" aria-label={"Seu time, OVR " + String(v.teamOvr ?? "") + ". Editar em Meu Time"} style={S("border-radius: 14px; background: #1C1F27; padding: 10px 12px; display: flex; align-items: center; gap: 10px; text-decoration: none; color: #F2F3F5")}><span style={S("position: relative; width: 38px; height: 38px; flex-shrink: 0; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(v.teamColor ?? "") + "; clip-path: " + String(v.teamClip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(v.teamPad ?? "") + "px; color: #12141A; font-family: 'Space Grotesk', sans-serif; font-size: 17px; font-weight: 700; line-height: 1")}>{v.teamOvr}</span></span><span style={S("flex: 1; min-width: 0; display: flex; gap: 2px")}>{(v.teamMini || []).map((m, __i4) => (<React.Fragment key={__i4}><span className={String(m.cls ?? "")} title={String(m.name ?? "")} style={S("width: 40px; height: 40px; flex-shrink: 0; box-sizing: border-box; border-radius: 6px; border: " + String(m.border ?? "") + "; background-position: " + String(m.bx ?? "") + "px " + String(m.by ?? "") + "px; background-size: 520px 2400px; box-shadow: inset 0 -3px 0 " + String(m.tierColor ?? ""))}></span></React.Fragment>))}</span><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A4A9B6" strokeWidth="2" strokeLinecap="round"><path d="M9 6l6 6-6 6"></path></svg></a>{v.incomplete ? (<><div role="alert" style={S("border-radius: 12px; border: 1px solid #5A2A33; background: #241A1E; padding: 10px 12px; display: flex; align-items: center; gap: 10px")}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF8A9A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={S("flex-shrink: 0")}><path d="M12 3l10 18H2z"></path><path d="M12 10v5M12 18v.5"></path></svg><span style={S("flex: 1; font-size: 13px; line-height: 18px; color: #F2F3F5")}>{"Seu time tem "}<strong>{v.teamCount}{"/6"}</strong>{" Pokémon. Para batalhar, complete as 6 posições."}</span><a href="#time" style={S("flex-shrink: 0; font-size: 13px; font-weight: 600; color: #FF8A9A")}>{"Meu Time"}</a></div></>) : null}<section aria-label="Em andamento" style={S("display: flex; flex-direction: column; gap: 8px")}><span style={S("font-size: 14px; font-weight: 600")}>{"Em andamento"}</span>{v.noActive ? (<><span style={S("border-radius: 14px; border: 1px dashed #2E3340; padding: 16px; font-size: 13px; color: #A4A9B6; text-align: center")}>{"Nenhum torneio em andamento. Escolha um abaixo."}</span></>) : null}{(v.active || []).map((a, __i3) => (<React.Fragment key={__i3}><div style={S("border-radius: 14px; background: #1C1F27; border: 1px solid " + String(a.color ?? "") + "; padding: 12px; display: flex; flex-direction: column; gap: 12px")}><div style={S("display: flex; align-items: center; gap: 10px")}><span aria-hidden="true" style={S("width: 22px; height: 22px; flex-shrink: 0; background: " + String(a.color ?? "") + "; clip-path: " + String(a.clip ?? ""))}></span><span style={S("flex: 1; display: flex; flex-direction: column")}><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 17px; font-weight: 700")}>{a.name}</span><span style={S("font-size: 12px; color: #A4A9B6")}>{a.phaseLabel}</span></span><button type="button" onClick={a.quit} style={S("height: 28px; padding: 0 10px; border-radius: 14px; border: 1px solid #2E3340; background: transparent; color: #A4A9B6; font-size: 12px; cursor: pointer")}>{"Desistir"}</button></div><div role="img" aria-label={String(a.ladderAria ?? "")} style={S("display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 4px")}>{(a.steps || []).map((s, __i6) => (<React.Fragment key={__i6}><span style={S("display: flex; flex-direction: column; gap: 4px")}><span style={S("height: 4px; border-radius: 2px; background: " + String(s.bar ?? ""))}></span><span style={S("font-size: 11px; text-align: center; color: " + String(s.fg ?? "") + "; font-weight: " + String(s.weight ?? ""))}>{s.label}</span></span></React.Fragment>))}</div><div style={S("display: flex; align-items: center; gap: 10px; border-radius: 10px; background: #262A35; padding: 8px 10px")}><span style={S("width: 36px; height: 36px; flex-shrink: 0; border-radius: 18px; background: #12141A; display: flex; align-items: center; justify-content: center")}><img src={String(a.foeIcon ?? "")} width="26" height="26" alt="" /></span><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column")}><span style={S("font-size: 11px; color: #A4A9B6")}>{"Próximo adversário"}</span><span style={S("display: flex; align-items: center; gap: 6px; min-width: 0")}><span style={S("min-width: 0; font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{a.foeName}</span><span role="img" aria-label={String(a.foeTypesAria ?? "")} style={S("display: flex; align-items: center; gap: 2px; flex-shrink: 0")}>{(a.foeTypes || []).map((ft, __i9) => (<React.Fragment key={__i9}><img src={String(ft.icon ?? "")} width="14" height="14" alt="" title={String(ft.title ?? "")} style={S("display: block")} /></React.Fragment>))}</span></span></span><span style={S("display: flex; flex-direction: column; align-items: flex-end")}><span style={S("font-size: 11px; color: #A4A9B6")}>{"OVR"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 17px; font-weight: 700")}>{a.foeOvr}</span></span></div><button type="button" onClick={a.fight} aria-disabled={String(a.fightDisabled ?? "")} style={S("height: 48px; border-radius: 12px; border: 0; background: " + String(a.fightBg ?? "") + "; color: " + String(a.fightFg ?? "") + "; font-size: 15px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px")}>{a.fightLabel}<span style={S("display: flex; align-items: center; gap: 2px; font-size: 13px")}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><path d="M13.5 2L4.5 13.5h6.2L9.8 22l9.2-12h-6.3z" fill="#4ADE80" stroke="#1F7A44" strokeWidth="1.2" strokeLinejoin="round"></path></svg>{"1"}</span></button></div></React.Fragment>))}</section><section aria-label="Novo torneio" style={S("display: flex; flex-direction: column; gap: 8px")}><span style={S("font-size: 14px; font-weight: 600")}>{"Novo torneio"}</span>{(v.cups || []).map((c, __i3) => (<React.Fragment key={__i3}><button type="button" onClick={c.open} aria-label={String(c.aria ?? "")} style={S("border-radius: 14px; border: 1px solid #2E3340; background: #1C1F27; padding: 10px 12px; display: flex; align-items: center; gap: 12px; color: #F2F3F5; text-align: left; cursor: pointer; opacity: " + String(c.opacity ?? ""))}><span aria-hidden="true" style={S("width: 26px; height: 26px; flex-shrink: 0; background: " + String(c.color ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px")}><span style={S("font-size: 15px; font-weight: 600")}>{c.name}</span><span style={S("font-size: 12px; color: #A4A9B6; display: flex; align-items: center; flex-wrap: wrap; gap: 4px")}>{c.rule}{" · inscrição"}{c.hasEntry ? (<><span style={S("display: inline-flex; align-items: center; gap: 3px")}><svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{c.entryAmt}</span></>) : null}{c.freeEntry ? (<><span>{"grátis"}</span></>) : null}</span></span><span style={S("display: flex; flex-direction: column; align-items: flex-end; gap: 3px")}><span style={S("display: flex; align-items: center; gap: 4px; font-family: 'Space Grotesk', sans-serif; font-size: 14px; font-weight: 700")}><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{c.titlePrize}</span><span style={S("font-size: 11px; font-weight: 600; color: " + String(c.statusFg ?? ""))}>{c.status}</span></span></button></React.Fragment>))}</section></main><nav aria-label="Navegação principal" style={S("height: 72px; flex-shrink: 0; border-top: 1px solid #262A35; background: #15171E; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr))")}><a href="#time" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="7" height="7" rx="1.5"></rect><rect x="14" y="4" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect></svg>{"Meu Time"}</a><a href="#batalhar" aria-current="page" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #F2F3F5; font-weight: 600")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"></path><path d="M13 19l6-6"></path><path d="M16 16l4 4"></path><path d="M19 21l2-2"></path></svg>{"Batalhar"}</a><a href="#pacote" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="7" width="16" height="13" rx="2"></rect><path d="M9 7V5a3 3 0 0 1 6 0v2"></path></svg>{"Loja"}</a><a href="#pokedex" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h6"></path><path d="M15 12h6"></path><circle cx="12" cy="12" r="3"></circle></svg>{"Pokédex"}</a><a href="#conquistas" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 4h8v5a4 4 0 0 1-8 0z"></path><path d="M8 6H5a2 2 0 0 0 0 4h3"></path><path d="M16 6h3a2 2 0 0 1 0 4h-3"></path><path d="M12 13v4"></path><path d="M8 20h8"></path><path d="M9 17h6v3H9z"></path></svg>{"Conquistas"}</a></nav>{v.lobbyOpen ? (<><div style={S("position: absolute; z-index: 20; inset: 0; background: rgba(5, 6, 9, 0.72); display: flex; flex-direction: column; justify-content: flex-end")}><button type="button" onClick={v.closeLobby} aria-label="Fechar" style={S("flex: 1; min-height: 40px; border: 0; background: transparent; cursor: pointer")}></button><section aria-label="Antes da batalha" style={S("background: #1C1F27; border-radius: 20px 20px 0 0; padding: 18px 16px 16px; display: flex; flex-direction: column; gap: 12px")}><div style={S("display: flex; align-items: center; gap: 10px")}><span aria-hidden="true" style={S("width: 26px; height: 26px; flex-shrink: 0; background: " + String(v.lobby.color ?? "") + "; clip-path: " + String(v.lobby.clip ?? ""))}></span><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column")}><h2 style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700")}>{"Antes da batalha"}</h2><span style={S("font-size: 12px; color: #A4A9B6")}>{v.lobby.phase}</span></span><button type="button" onClick={v.closeLobby} aria-label="Fechar" style={S("width: 36px; height: 36px; flex-shrink: 0; border-radius: 18px; border: 1px solid #2E3340; background: transparent; color: #F2F3F5; cursor: pointer; font-size: 18px")}>{"×"}</button></div><div style={S("display: flex; align-items: center; gap: 10px; border-radius: 12px; background: #262A35; padding: 10px 12px")}><span style={S("width: 40px; height: 40px; flex-shrink: 0; border-radius: 20px; background: #12141A; display: flex; align-items: center; justify-content: center")}><img src={String(v.lobby.foeIcon ?? "")} width="28" height="28" alt="" /></span><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px")}><span style={S("font-size: 11px; color: #A4A9B6")}>{"Você vai enfrentar"}</span><span style={S("font-size: 15px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.lobby.foeName}</span><span role="img" aria-label={String(v.lobby.foeTypesAria ?? "")} style={S("display: flex; flex-wrap: wrap; align-items: center; gap: 4px")}>{(v.lobby.foeTypes || []).map((ft, __i7) => (<React.Fragment key={__i7}><span style={S("display: flex; align-items: center; gap: 2px; font-size: 11px; color: #C3C8D4")}><img src={String(ft.icon ?? "")} width="16" height="16" alt="" style={S("display: block")} />{ft.countLabel}</span></React.Fragment>))}</span></span><span style={S("display: flex; flex-direction: column; align-items: flex-end")}><span style={S("font-size: 11px; color: #A4A9B6")}>{"OVR"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700")}>{v.lobby.foeOvr}</span></span></div><div style={S("display: flex; align-items: center; gap: 8px")}><span style={S("flex: 1; font-size: 13px; font-weight: 600; display: flex; align-items: center; gap: 6px; flex-wrap: wrap")}><span>{"Seu time · OVR "}<span style={S("color: " + String(v.lobby.teamOvrColor ?? ""))}>{v.lobby.teamOvr}</span></span>{v.lobby.overLimit ? (<><span style={S("height: 20px; padding: 0 8px; border-radius: 10px; background: rgba(255, 138, 154, 0.14); color: #FF8A9A; font-size: 11px; font-weight: 700; display: flex; align-items: center")}>{v.lobby.limitLabel}</span></>) : null}</span><span aria-label={String(v.lobby.rewardAria ?? "")} style={S("flex-shrink: 0; display: flex; align-items: center; gap: 4px; font-size: 12px; color: #C3C8D4")}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{"+"}{v.lobby.winLabel}<span style={S("color: #7EE2A8; font-weight: 600")}>{v.lobby.bonusLabel}</span></span></div><div role="list" aria-label="Seu time" style={S("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px")}>{(v.lobby.mine || []).map((m, __i5) => (<React.Fragment key={__i5}><button type="button" role="listitem" data-lslot={String(m.idx ?? "")} onPointerDown={m.pointerDown} onClick={m.open} aria-label={String(m.aria ?? "")} style={S("position: relative; height: 200px; box-sizing: border-box; border-radius: 6px; background: #1C1F27; padding: 0; color: #F2F3F5; border: 2px solid " + String(m.tierColor ?? "") + "; cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none; z-index: " + String(m.z ?? "") + "; transform: " + String(m.transform ?? "") + "; box-shadow: " + String(m.shadow ?? "") + "; pointer-events: " + String(m.pe ?? "") + "; transition: " + String(m.transition ?? ""))}><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(m.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(m.tintOpacity ?? "") + "; pointer-events: none")}></span><span className={String(m.shineCls ?? "")} aria-hidden="true"></span><span className={String(m.glowCls ?? "")} aria-hidden="true"></span><span className={String(m.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(m.tierColor ?? "") + "; clip-path: " + String(m.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(m.padB ?? "") + "px; color: " + String(m.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{m.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #A4A9B6")}>{m.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 16px 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className="spr" aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(m.bx ?? "") + "px " + String(m.by ?? "") + "px; filter: " + String(m.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{m.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(m.type1Icon ?? "")} width="14" height="14" alt={String(m.type1Name ?? "")} title={String(m.type1Name ?? "")} style={S("display: block; filter: " + String(m.iconFilter ?? ""))} />{m.hasType2 ? (<><img src={String(m.type2Icon ?? "")} width="14" height="14" alt={String(m.type2Name ?? "")} title={String(m.type2Name ?? "")} style={S("display: block; filter: " + String(m.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(m.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{m.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(m.tierColor ?? "") + "; clip-path: " + String(m.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{m.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{m.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{m.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{m.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{m.spe}</span></span></span></span></button></React.Fragment>))}</div><button type="button" onClick={v.lobby.confirm} aria-disabled={String(v.lobby.disabled ?? "")} style={S("height: 48px; flex-shrink: 0; border-radius: 12px; border: 0; background: " + String(v.lobby.bg ?? "") + "; color: " + String(v.lobby.fg ?? "") + "; font-size: 15px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px")}>{v.lobby.label}<span style={S("display: flex; align-items: center; gap: 2px; font-size: 13px")}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><path d="M13.5 2L4.5 13.5h6.2L9.8 22l9.2-12h-6.3z" fill="#4ADE80" stroke="#1F7A44" strokeWidth="1.2" strokeLinejoin="round"></path></svg>{"1"}</span></button></section></div></>) : null}{v.swapOpen ? (<><div style={S("position: absolute; z-index: 30; inset: 0; background: rgba(5, 6, 9, 0.72); display: flex; flex-direction: column; justify-content: flex-end")}><button type="button" onClick={v.swap.closePicker} aria-label="Fechar" style={S("flex: 1; min-height: 80px; border: 0; background: transparent; cursor: pointer")}></button><section aria-label="Escolher carta" style={S("height: 640px; background: #1C1F27; border-radius: 20px 20px 0 0; padding: 18px 16px 0; display: flex; flex-direction: column; gap: 12px")}><div style={S("display: flex; align-items: center; justify-content: space-between")}><h2 style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700")}>{v.swap.pickerTitle}</h2><button type="button" onClick={v.swap.closePicker} aria-label="Fechar" style={S("width: 36px; height: 36px; border-radius: 18px; border: 1px solid #2E3340; background: transparent; color: #F2F3F5; cursor: pointer; font-size: 18px")}>{"×"}</button></div><span style={S("font-size: 12px; color: #A4A9B6")}>{v.swap.pickerHint}</span><div role="group" aria-label="Filtrar por vantagem contra o adversário" style={S("display: flex; flex-wrap: wrap; gap: 6px; flex-shrink: 0")}>{(v.swap.matchChips || []).map((chip, __i5) => (<React.Fragment key={__i5}><button type="button" onClick={chip.pick} aria-pressed={String(chip.active ?? "")} style={S("flex-shrink: 0; height: 32px; padding: 0 12px; border-radius: 16px; border: 1px solid " + String(chip.border ?? "") + "; background: " + String(chip.bg ?? "") + "; color: #F2F3F5; font-size: 12px; font-weight: 600; display: flex; align-items: center; gap: 6px; cursor: pointer")}><span aria-hidden="true" style={S("width: 10px; height: 10px; flex-shrink: 0; border-radius: " + (chip.clip === "none" ? "5px" : "0") + "; background: " + String(chip.color ?? "") + "; clip-path: " + String(chip.clip ?? ""))}></span>{chip.label}</button></React.Fragment>))}</div><div role="group" aria-label="Filtrar por classe" style={S("display: flex; flex-wrap: wrap; gap: 6px; flex-shrink: 0")}>{(v.swap.tierChips || []).map((chip, __i5) => (<React.Fragment key={__i5}><button type="button" onClick={chip.pick} aria-pressed={String(chip.active ?? "")} style={S("flex-shrink: 0; height: 32px; padding: 0 12px; border-radius: 16px; border: 1px solid " + String(chip.border ?? "") + "; background: " + String(chip.bg ?? "") + "; color: #F2F3F5; font-size: 12px; font-weight: 600; display: flex; align-items: center; gap: 6px; cursor: pointer")}><span aria-hidden="true" style={S("width: 11px; height: 11px; flex-shrink: 0; background: " + String(chip.color ?? "") + "; clip-path: " + String(chip.clip ?? ""))}></span>{chip.label}{" "}</button></React.Fragment>))}</div><div role="group" aria-label="Filtrar por tipo" style={S("display: flex; flex-wrap: wrap; gap: 6px; flex-shrink: 0")}>{(v.swap.typeChips || []).map((tc, __i5) => (<React.Fragment key={__i5}><button type="button" onClick={tc.pick} aria-pressed={String(tc.active ?? "")} aria-label={String(tc.aria ?? "")} title={String(tc.name ?? "")} style={S("flex-shrink: 0; height: 32px; min-width: 36px; padding: 0 8px; box-sizing: border-box; border-radius: 16px; border: 1px solid " + String(tc.border ?? "") + "; background: " + String(tc.bg ?? "") + "; color: #F2F3F5; font-size: 12px; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer")}>{tc.hasIcon ? (<><img src={String(tc.icon ?? "")} width="18" height="18" alt="" style={S("display: block; filter: " + String(tc.filter ?? ""))} /></>) : null}{tc.label}</button></React.Fragment>))}</div><div className="scroll" style={S("flex: 1; min-height: 0; overflow-y: auto; padding-bottom: 16px")}><div style={S("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px")}>{(v.swap.collection || []).map((c, __i6) => (<React.Fragment key={__i6}><button type="button" onClick={c.pick} aria-label={String(c.aria ?? "")} style={S("position: relative; height: 200px; box-sizing: border-box; border-radius: 6px; background: #1C1F27; padding: 0; color: #F2F3F5; width: 100%; border: 2px solid " + String(c.tierColor ?? "") + "; cursor: pointer; opacity: " + String(c.opacity ?? ""))}><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(c.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(c.tintOpacity ?? "") + "; pointer-events: none")}></span><span className={String(c.shineCls ?? "")} aria-hidden="true"></span><span className={String(c.glowCls ?? "")} aria-hidden="true"></span><span className={String(c.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(c.padB ?? "") + "px; color: " + String(c.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{c.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 2px; right: 4px; font-family: 'Space Grotesk', sans-serif; font-size: 9px; line-height: 1; font-weight: 700; color: #A4A9B6")}>{c.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 16px 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className="spr" aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(c.bx ?? "") + "px " + String(c.by ?? "") + "px; filter: " + String(c.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{c.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(c.type1Icon ?? "")} width="14" height="14" alt={String(c.type1Name ?? "")} title={String(c.type1Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} />{c.hasType2 ? (<><img src={String(c.type2Icon ?? "")} width="14" height="14" alt={String(c.type2Name ?? "")} title={String(c.type2Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(c.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{c.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{c.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.spe}</span></span></span></span></button></React.Fragment>))}</div></div></section></div></>) : null}{v.sheetOpen ? (<><div style={S("position: absolute; z-index: 20; inset: 0; background: rgba(5, 6, 9, 0.72); display: flex; flex-direction: column; justify-content: flex-end")}><button type="button" onClick={v.closeSheet} aria-label="Fechar" style={S("flex: 1; min-height: 60px; border: 0; background: transparent; cursor: pointer")}></button><section aria-label={String(v.sheet.name ?? "")} style={S("max-height: 720px; background: #1C1F27; border-radius: 20px 20px 0 0; padding: 18px 16px 16px; display: flex; flex-direction: column; gap: 14px")}><div style={S("display: flex; align-items: center; gap: 10px")}><span aria-hidden="true" style={S("width: 26px; height: 26px; flex-shrink: 0; background: " + String(v.sheet.color ?? "") + "; clip-path: " + String(v.sheet.clip ?? ""))}></span><h2 style={S("flex: 1; margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700")}>{v.sheet.name}</h2><button type="button" onClick={v.closeSheet} aria-label="Fechar" style={S("width: 36px; height: 36px; border-radius: 18px; border: 1px solid #2E3340; background: transparent; color: #F2F3F5; cursor: pointer; font-size: 18px")}>{"×"}</button></div><div style={S("display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px")}><span style={S("border-radius: 10px; background: #262A35; padding: 8px; display: flex; flex-direction: column; gap: 2px")}><span style={S("font-size: 11px; color: #A4A9B6")}>{"Inscrição"}</span><span style={S("display: flex; align-items: center; gap: 4px; font-size: 13px; font-weight: 600")}><svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{v.sheet.entry}</span></span><span style={S("border-radius: 10px; background: #262A35; padding: 8px; display: flex; flex-direction: column; gap: 2px")}><span style={S("font-size: 11px; color: #A4A9B6")}>{"OVR do time"}</span><span style={S("display: flex; align-items: center; gap: 5px; font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; min-width: 0")}><span aria-hidden="true" style={S("width: 10px; height: 10px; flex-shrink: 0; background: " + String(v.sheet.capColor ?? "") + "; clip-path: " + String(v.sheet.capClip ?? ""))}></span>{v.sheet.capName}</span></span><span style={S("border-radius: 10px; background: #262A35; padding: 8px; display: flex; flex-direction: column; gap: 2px")}><span style={S("font-size: 11px; color: #A4A9B6")}>{"Por vitória"}</span><span style={S("display: flex; align-items: center; gap: 4px; font-size: 13px; font-weight: 600")}><svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{v.sheet.winPrize}</span></span><span style={S("border-radius: 10px; background: #262A35; padding: 8px; display: flex; flex-direction: column; gap: 2px")}><span style={S("font-size: 11px; color: #A4A9B6")}>{v.sheet.titleLabel}</span><span style={S("display: flex; align-items: center; gap: 4px; font-size: 13px; font-weight: 600")}><svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{v.sheet.titlePrize}</span></span></div><span style={S("font-size: 13px; font-weight: 600")}>{"Adversários · "}{v.sheet.foeCount}{" batalhas"}</span><div className="scroll" style={S("flex: 1; min-height: 0; max-height: 300px; overflow-y: auto; display: flex; flex-direction: column; gap: 6px")}>{(v.sheet.foes || []).map((f, __i5) => (<React.Fragment key={__i5}><div style={S("display: flex; align-items: center; gap: 10px; border-radius: 10px; background: #262A35; padding: 6px 10px")}><span style={S("width: 32px; height: 32px; flex-shrink: 0; border-radius: 16px; background: #12141A; display: flex; align-items: center; justify-content: center")}><img src={String(f.icon ?? "")} width="22" height="22" alt="" /></span><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column")}><span style={S("font-size: 11px; color: #A4A9B6")}>{f.phase}</span><span style={S("font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{f.name}</span></span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 700")}>{f.ovr}</span></div></React.Fragment>))}</div>{v.sheet.hasProblems ? (<><div style={S("border-radius: 10px; border: 1px solid #5A2A33; padding: 10px 12px; display: flex; flex-direction: column; gap: 4px")}><span style={S("font-size: 13px; font-weight: 600; color: #FF8A9A")}>{"Seu time passa do limite"}</span><span style={S("font-size: 12px; line-height: 17px; color: #C3C8D4")}>{v.sheet.problems}</span></div></>) : null}<button type="button" onClick={v.sheet.start} style={S("height: 52px; border-radius: 14px; border: 0; background: " + String(v.sheet.ctaBg ?? "") + "; color: " + String(v.sheet.ctaFg ?? "") + "; font-size: 16px; font-weight: 700; cursor: pointer")}>{v.sheet.cta}</button></section></div></>) : null}{v.battleOpen ? (<><section aria-label="Batalha" className={String(v.battle.fastCls ?? "")} style={S("--bs: " + String(v.battle.bs ?? "") + "; position: absolute; z-index: 30; inset: 0; background: #12141A; display: flex; flex-direction: column; padding: 16px 12px 14px; gap: 10px")}><div style={S("display: flex; align-items: center; gap: 10px")}><div style={S("flex: 1; min-width: 0; display: flex; flex-direction: column")}><span style={S("font-size: 12px; color: #A4A9B6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.battle.title}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 18px; font-weight: 700")}>{v.battle.turn}</span></div></div><div style={S("display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px")}><span style={S("display: flex; flex-direction: column; gap: 5px; min-width: 0")}><span style={S("font-size: 13px; font-weight: 700")}>{"Você"}</span><span role="img" aria-label={String(v.battle.mineBalls.aria ?? "")} style={S("display: flex; gap: 4px; justify-content: flex-start")}>{(v.battle.mineBalls.list || []).map((pb, __i6) => (<React.Fragment key={__i6}><img src={String(pb.src ?? "")} width="18" height="18" alt="" style={S("display: block; filter: " + String(pb.filter ?? "") + "; opacity: " + String(pb.opacity ?? "") + "; transition: opacity .3s, filter .3s")} /></React.Fragment>))}</span></span><span style={S("display: flex; flex-direction: column; align-items: flex-end; gap: 5px; min-width: 0")}><span style={S("max-width: 100%; font-size: 13px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.battle.foe}</span><span role="img" aria-label={String(v.battle.theirsBalls.aria ?? "")} style={S("display: flex; gap: 4px; justify-content: flex-end")}>{(v.battle.theirsBalls.list || []).map((pb, __i6) => (<React.Fragment key={__i6}><img src={String(pb.src ?? "")} width="18" height="18" alt="" style={S("display: block; filter: " + String(pb.filter ?? "") + "; opacity: " + String(pb.opacity ?? "") + "; transition: opacity .3s, filter .3s")} /></React.Fragment>))}</span></span></div><div aria-live="polite" style={S("height: 34px; flex-shrink: 0; display: flex; align-items: center; justify-content: " + String(v.battle.callAlign ?? ""))}><div className={String(v.battle.callAnim ?? "")} style={S("display: flex; flex-direction: column; align-items: " + String(v.battle.callAlign ?? "") + "; gap: 3px; transform-origin: " + String(v.battle.callOrigin ?? ""))}><span style={S("display: flex; gap: 6px")}>{(v.battle.tags || []).map((g, __i6) => (<React.Fragment key={__i6}><span style={S("padding: 3px 10px; border-radius: 6px; background: " + String(g.bg ?? "") + "; color: " + String(g.fg ?? "") + "; font-family: 'Space Grotesk', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 1px")}>{g.text}</span></React.Fragment>))}</span></div></div><div style={S("flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px")}><div className="deck" aria-label="Seu time" style={S("position: relative; min-height: 0; overflow: hidden")}><div className="deck-track" style={S("position: absolute; left: 2px; right: 2px; top: 26%; display: flex; flex-direction: column; gap: 14px; transform: translateY(-" + String(v.battle.mineOffset ?? "") + "px)")}>{(v.battle.mine || []).map((f, __i6) => (<React.Fragment key={__i6}><div style={S("position: relative; flex-shrink: 0")}><div className={String(f.anim ?? "")} role="img" aria-label={String(f.aria ?? "")} style={S("position: relative; height: 200px; box-sizing: border-box; border-radius: 6px; background: #1C1F27; padding: 0; color: #F2F3F5; height: 226px; border: 2px solid " + String(f.border ?? "") + "; box-shadow: " + String(f.glow ?? "") + "; opacity: " + String(f.opacity ?? "") + "; filter: " + String(f.dim ?? "") + "; transition: opacity .6s, box-shadow .6s, filter .6s")}><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(f.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(f.tintOpacity ?? "") + "; pointer-events: none")}></span><span className={String(f.shineCls ?? "")} aria-hidden="true"></span><span className={String(f.glowCls ?? "")} aria-hidden="true"></span><span className={String(f.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(f.tierColor ?? "") + "; clip-path: " + String(f.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(f.padB ?? "") + "px; color: " + String(f.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{f.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #A4A9B6")}>{f.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 16px 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className="spr" aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(f.bx ?? "") + "px " + String(f.by ?? "") + "px; filter: " + String(f.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{f.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(f.type1Icon ?? "")} width="14" height="14" alt={String(f.type1Name ?? "")} title={String(f.type1Name ?? "")} style={S("display: block; filter: " + String(f.iconFilter ?? ""))} />{f.hasType2 ? (<><img src={String(f.type2Icon ?? "")} width="14" height="14" alt={String(f.type2Name ?? "")} title={String(f.type2Name ?? "")} style={S("display: block; filter: " + String(f.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(f.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{f.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(f.tierColor ?? "") + "; clip-path: " + String(f.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{f.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{f.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{f.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{f.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{f.spe}</span></span></span></span><span style={S("position: absolute; z-index: 3; left: 8px; right: 8px; bottom: 7px; display: flex; flex-direction: column; gap: 3px")}><span style={S("height: 6px; border-radius: 3px; background: #2E3340; overflow: hidden; position: relative; display: block")}><span className={String(f.trail ?? "")} style={S("position: absolute; left: 0; top: 0; bottom: 0; width: " + String(f.hpFrom ?? "") + "%; background: #F2F3F5; opacity: 0.55; border-radius: 3px")}></span><span className={String(f.hpAnim ?? "")} style={S("position: absolute; left: 0; top: 0; bottom: 0; width: " + String(f.hpPct ?? "") + "%; background: " + String(f.hpColor ?? "") + "; border-radius: 3px")}></span></span><span style={S("display: flex; justify-content: space-between; font-size: 10px; color: #A4A9B6; font-variant-numeric: tabular-nums")}><span>{"HP"}</span><span>{f.hpLabel}</span></span></span>{f.showPop ? (<><span className={String(f.popAnim ?? "")} aria-hidden="true" style={S("position: absolute; z-index: 5; top: 44px; right: 8px; font-family: 'Space Grotesk', sans-serif; font-size: " + String(f.popSize ?? "") + "px; font-weight: 700; color: " + String(f.popColor ?? "") + "; text-shadow: 0 2px 4px #000")}>{f.pop}</span></>) : null}{f.fainted ? (<><span style={S("position: absolute; z-index: 5; inset: 0; display: flex; align-items: center; justify-content: center")}><span style={S("padding: 4px 10px; border-radius: 6px; background: #F87171; color: #12141A; font-family: 'Space Grotesk', sans-serif; font-size: 14px; font-weight: 700; letter-spacing: 1px; transform: rotate(-8deg)")}>{"KO"}</span></span></>) : null}</div></div></React.Fragment>))}</div></div><div className="deck" aria-label="Time do oponente" style={S("position: relative; min-height: 0; overflow: hidden")}><div className="deck-track" style={S("position: absolute; left: 2px; right: 2px; top: 26%; display: flex; flex-direction: column; gap: 14px; transform: translateY(-" + String(v.battle.theirsOffset ?? "") + "px)")}>{(v.battle.theirs || []).map((f, __i6) => (<React.Fragment key={__i6}><div style={S("position: relative; flex-shrink: 0")}><div className={String(f.anim ?? "")} role="img" aria-label={String(f.aria ?? "")} style={S("position: relative; height: 200px; box-sizing: border-box; border-radius: 6px; background: #1C1F27; padding: 0; color: #F2F3F5; height: 226px; border: 2px solid " + String(f.border ?? "") + "; box-shadow: " + String(f.glow ?? "") + "; opacity: " + String(f.opacity ?? "") + "; filter: " + String(f.dim ?? "") + "; transition: opacity .6s, box-shadow .6s, filter .6s")}><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(f.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(f.tintOpacity ?? "") + "; pointer-events: none")}></span><span className={String(f.shineCls ?? "")} aria-hidden="true"></span><span className={String(f.glowCls ?? "")} aria-hidden="true"></span><span className={String(f.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(f.tierColor ?? "") + "; clip-path: " + String(f.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(f.padB ?? "") + "px; color: " + String(f.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{f.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #A4A9B6")}>{f.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 16px 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className="spr" aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(f.bx ?? "") + "px " + String(f.by ?? "") + "px; filter: " + String(f.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{f.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(f.type1Icon ?? "")} width="14" height="14" alt={String(f.type1Name ?? "")} title={String(f.type1Name ?? "")} style={S("display: block; filter: " + String(f.iconFilter ?? ""))} />{f.hasType2 ? (<><img src={String(f.type2Icon ?? "")} width="14" height="14" alt={String(f.type2Name ?? "")} title={String(f.type2Name ?? "")} style={S("display: block; filter: " + String(f.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(f.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{f.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(f.tierColor ?? "") + "; clip-path: " + String(f.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{f.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{f.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{f.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{f.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{f.spe}</span></span></span></span><span style={S("position: absolute; z-index: 3; left: 8px; right: 8px; bottom: 7px; display: flex; flex-direction: column; gap: 3px")}><span style={S("height: 6px; border-radius: 3px; background: #2E3340; overflow: hidden; position: relative; display: block")}><span className={String(f.trail ?? "")} style={S("position: absolute; left: 0; top: 0; bottom: 0; width: " + String(f.hpFrom ?? "") + "%; background: #F2F3F5; opacity: 0.55; border-radius: 3px")}></span><span className={String(f.hpAnim ?? "")} style={S("position: absolute; left: 0; top: 0; bottom: 0; width: " + String(f.hpPct ?? "") + "%; background: " + String(f.hpColor ?? "") + "; border-radius: 3px")}></span></span><span style={S("display: flex; justify-content: space-between; font-size: 10px; color: #A4A9B6; font-variant-numeric: tabular-nums")}><span>{"HP"}</span><span>{f.hpLabel}</span></span></span>{f.showPop ? (<><span className={String(f.popAnim ?? "")} aria-hidden="true" style={S("position: absolute; z-index: 5; top: 44px; right: 8px; font-family: 'Space Grotesk', sans-serif; font-size: " + String(f.popSize ?? "") + "px; font-weight: 700; color: " + String(f.popColor ?? "") + "; text-shadow: 0 2px 4px #000")}>{f.pop}</span></>) : null}{f.fainted ? (<><span style={S("position: absolute; z-index: 5; inset: 0; display: flex; align-items: center; justify-content: center")}><span style={S("padding: 4px 10px; border-radius: 6px; background: #F87171; color: #12141A; font-family: 'Space Grotesk', sans-serif; font-size: 14px; font-weight: 700; letter-spacing: 1px; transform: rotate(-8deg)")}>{"KO"}</span></span></>) : null}</div></div></React.Fragment>))}</div></div></div></section></>) : null}{v.resultOpen ? (<><div style={S("position: absolute; z-index: 20; inset: 0; background: rgba(5, 6, 9, 0.8); display: flex; flex-direction: column; justify-content: flex-end")}><section aria-label="Resultado da batalha" style={S("max-height: 760px; background: #1C1F27; border-radius: 20px 20px 0 0; padding: 20px 16px 16px; display: flex; flex-direction: column; gap: 14px")}><div style={S("display: flex; flex-direction: column; align-items: center; gap: 4px; text-align: center")}><span style={S("font-size: 12px; color: #A4A9B6")}>{v.result.phase}{" · contra "}{v.result.foe}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 30px; font-weight: 700; color: " + String(v.result.color ?? ""))}>{v.result.title}</span><span style={S("font-size: 13px; color: #C3C8D4")}>{v.result.score}</span></div><div style={S("display: flex; justify-content: center; gap: 10px; flex-wrap: wrap")}><span style={S("height: 34px; padding: 0 14px 0 8px; border-radius: 17px; background: #262A35; display: flex; align-items: center; gap: 6px; font-family: 'Space Grotesk', sans-serif; font-size: 16px; font-weight: 700")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{"+"}{v.result.prize}</span>{v.result.hasBonus ? (<><span style={S("height: 34px; padding: 0 14px; border-radius: 17px; border: 1px solid #2E4A3A; color: #7EE2A8; display: flex; align-items: center; font-size: 13px; font-weight: 600")}>{v.result.bonusLabel}</span></>) : null}{v.result.champion ? (<><span style={S("height: 34px; padding: 0 14px; border-radius: 17px; background: " + String(v.result.cupColor ?? "") + "; color: #12141A; display: flex; align-items: center; font-size: 13px; font-weight: 700")}>{v.result.championLabel}</span></>) : null}</div><div style={S("border-radius: 12px; background: #262A35; padding: 12px; display: flex; flex-direction: column; gap: 14px")}><div style={S("display: flex; flex-direction: column; gap: 6px")}><span style={S("display: flex; justify-content: space-between; font-size: 12px")}><span style={S("font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{"Você"}</span><span style={S("color: #A4A9B6; flex-shrink: 0")}>{v.result.mineLeft}</span></span><div style={S("display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px")}>{(v.result.mine || []).map((m, __i7) => (<React.Fragment key={__i7}><span role="img" aria-label={String(m.aria ?? "")} style={S("display: flex; flex-direction: column; align-items: center; gap: 4px")}><span style={S("position: relative; width: 48px; height: 48px; box-sizing: border-box; border-radius: 8px; border: 2px solid " + String(m.border ?? "") + "; overflow: hidden")}><span className="spr-sm" aria-hidden="true" style={S("position: absolute; inset: 0; background-position: " + String(m.bx ?? "") + "px " + String(m.by ?? "") + "px; filter: " + String(m.filter ?? ""))}></span>{m.ko ? (<><span style={S("position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: rgba(18,20,26,0.45)")}><span style={S("padding: 1px 5px; border-radius: 4px; background: #F87171; color: #12141A; font-size: 10px; font-weight: 700; transform: rotate(-8deg)")}>{"KO"}</span></span></>) : null}</span><span style={S("width: 44px; height: 4px; border-radius: 2px; background: #2E3340; overflow: hidden")}><span style={S("display: block; height: 4px; width: " + String(m.pct ?? "") + "%; background: " + String(m.color ?? ""))}></span></span><span style={S("height: 16px; display: flex; align-items: center")}>{m.hasBadge ? (<><span title={String(m.badgeTip ?? "")} style={S("height: 16px; padding: 0 4px; border-radius: 8px; background: " + String(m.badgeBg ?? "") + "; color: " + String(m.badgeFg ?? "") + "; font-size: 8px; font-weight: 800; letter-spacing: 0; line-height: 16px; white-space: nowrap")}>{m.badge}</span></>) : null}</span></span></React.Fragment>))}</div></div><div style={S("display: flex; flex-direction: column; gap: 6px")}><span style={S("display: flex; justify-content: space-between; font-size: 12px")}><span style={S("font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.result.foe}</span><span style={S("color: #A4A9B6; flex-shrink: 0")}>{v.result.theirsLeft}</span></span><div style={S("display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px")}>{(v.result.theirs || []).map((m, __i7) => (<React.Fragment key={__i7}><span role="img" aria-label={String(m.aria ?? "")} style={S("display: flex; flex-direction: column; align-items: center; gap: 4px")}><span style={S("position: relative; width: 48px; height: 48px; box-sizing: border-box; border-radius: 8px; border: 2px solid " + String(m.border ?? "") + "; overflow: hidden")}><span className="spr-sm" aria-hidden="true" style={S("position: absolute; inset: 0; background-position: " + String(m.bx ?? "") + "px " + String(m.by ?? "") + "px; filter: " + String(m.filter ?? ""))}></span>{m.ko ? (<><span style={S("position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: rgba(18,20,26,0.45)")}><span style={S("padding: 1px 5px; border-radius: 4px; background: #F87171; color: #12141A; font-size: 10px; font-weight: 700; transform: rotate(-8deg)")}>{"KO"}</span></span></>) : null}</span><span style={S("width: 44px; height: 4px; border-radius: 2px; background: #2E3340; overflow: hidden")}><span style={S("display: block; height: 4px; width: " + String(m.pct ?? "") + "%; background: " + String(m.color ?? ""))}></span></span></span></React.Fragment>))}</div></div></div><button type="button" onClick={v.closeResult} style={S("height: 52px; border-radius: 14px; border: 0; background: #F2F3F5; color: #12141A; font-size: 16px; font-weight: 700; cursor: pointer")}>{"Continuar"}</button></section></div></>) : null}{v.consolationOpen ? (<><div style={S("position: absolute; z-index: 30; inset: 0; background: rgba(5, 6, 9, 0.8); display: flex; flex-direction: column; justify-content: flex-end")}><section role="dialog" aria-modal="true" aria-label="Energia esgotada" style={S("background: #1C1F27; border-radius: 20px 20px 0 0; padding: 20px 16px 16px; display: flex; flex-direction: column; gap: 14px")}><div style={S("display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center")}><span aria-hidden="true" style={S("width: 52px; height: 52px; border-radius: 26px; background: rgba(74, 222, 128, 0.12); display: flex; align-items: center; justify-content: center")}><svg width="28" height="28" viewBox="0 0 24 24"><path d="M13.5 2L4.5 13.5h6.2L9.8 22l9.2-12h-6.3z" fill="none" stroke="#4ADE80" strokeWidth="1.6" strokeLinejoin="round"></path></svg></span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 24px; font-weight: 700")}>{"Sua energia acabou"}</span><span style={S("font-size: 13px; line-height: 19px; color: #C3C8D4; max-width: 300px")}>{"Infelizmente sua energia chegou a zero. Mas tem um prêmio de consolação para você:"}</span></div><div style={S("display: flex; justify-content: center; gap: 10px; flex-wrap: wrap")}><span aria-label={"Gold: " + String(v.consolation.gold ?? "")} style={S("height: 40px; padding: 0 16px 0 10px; border-radius: 20px; background: #262A35; display: flex; align-items: center; gap: 8px; font-family: 'Space Grotesk', sans-serif; font-size: 18px; font-weight: 700")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"></circle><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{"+"}{v.consolation.gold}</span><span aria-label={"Essência: " + String(v.consolation.essence ?? "")} style={S("height: 40px; padding: 0 16px 0 10px; border-radius: 20px; background: #262A35; display: flex; align-items: center; gap: 8px; font-family: 'Space Grotesk', sans-serif; font-size: 18px; font-weight: 700")}><span aria-hidden="true" style={S("width: 14px; height: 14px; flex-shrink: 0; background: #B57EDC; clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)")}></span>{"+"}{v.consolation.essence}</span></div><span style={S("margin-top: -6px; font-size: 12px; color: #A4A9B6; text-align: center")}>{"O gold "}{v.consolation.packNote}{" · 1 vez por dia"}</span><div style={S("display: flex; flex-direction: column; gap: 8px")}><div style={S("display: flex; align-items: center; gap: 10px; padding: 12px; border-radius: 12px; background: #262A35")}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><path d="M13.5 2L4.5 13.5h6.2L9.8 22l9.2-12h-6.3z" fill="#4ADE80" stroke="#1F7A44" strokeWidth="1.2" strokeLinejoin="round"></path></svg><span style={S("flex: 1; font-size: 13px; color: #C3C8D4")}>{"+1 de energia em"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums")}>{v.consolation.nextLabel}</span></div><div style={S("display: flex; align-items: center; gap: 10px; padding: 12px; border-radius: 12px; background: #262A35")}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" style={S("flex-shrink: 0")}><path d="M13.5 2L4.5 13.5h6.2L9.8 22l9.2-12h-6.3z" fill="#4ADE80" stroke="#1F7A44" strokeWidth="1.2" strokeLinejoin="round"></path></svg><span style={S("flex: 1; font-size: 13px; color: #C3C8D4")}>{"Energia cheia (120) em"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums")}>{v.consolation.fullLabel}</span></div></div><button type="button" onClick={v.closeConsolation} style={S("height: 52px; border-radius: 14px; border: 0; background: #F2F3F5; color: #12141A; font-size: 16px; font-weight: 700; cursor: pointer")}>{"Pegar prêmio"}</button></section></div></>) : null}</div></>);
};

export default Component;
