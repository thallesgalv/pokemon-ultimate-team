// Gerado a partir de Time.dc.html (protótipo). Lógica original preservada.
/* eslint-disable */
import React from 'react';
import { DCLogic, S } from '../dc.js';

const CSS = "\n.card-shine{position:absolute;inset:0;border-radius:4px;pointer-events:none;z-index:5;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.3) 47%,rgba(255,229,138,.25) 52%,transparent 64%);background-size:250% 100%;background-repeat:no-repeat;mix-blend-mode:screen;animation:card-shine 2.8s ease-in-out infinite}@keyframes card-shine{from{background-position:130% 0}to{background-position:-130% 0}}@media (prefers-reduced-motion: reduce){.card-shine{animation:none;background-position:50% 0;opacity:.5}}\nbody{margin:0;background:#0B0D12}\na{color:#A4A9B6}a:hover{color:#F2F3F5}\nbutton{font-family:inherit}\n.spr{background-image:url(assets/sprites.png);background-size:1040px 4800px;background-repeat:no-repeat;image-rendering:pixelated}\n.spr-sm{background-image:url(assets/sprites.png);background-size:624px 2880px;background-repeat:no-repeat;image-rendering:pixelated}\n.scroll::-webkit-scrollbar{display:none}\n.frame-rare,.frame-leg{position:absolute;box-sizing:border-box;border-radius:7px;pointer-events:none;overflow:hidden;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}\n.frame-rare::before,.frame-leg::before{content:'';position:absolute;left:50%;top:50%;width:440px;height:440px;margin:-220px 0 0 -220px;animation:frame-spin linear infinite}\n/* rara: contorno prateado com dois feixes brancos largos dando a volta */\n.frame-rare{inset:-3px;padding:4px}\n.frame-rare::before{background:conic-gradient(#8C96AA 0deg,#8C96AA 95deg,#fff 150deg,#DDE6FF 175deg,#8C96AA 215deg,#8C96AA 275deg,#fff 330deg,#DDE6FF 355deg,#8C96AA 360deg);animation-duration:1.4s}\n/* lendária: arco-íris dourado girando + glow pulsando por fora */\n.frame-leg{inset:-4px;padding:4px}\n.frame-leg::before{background:conic-gradient(#FFD45C,#FF8A3D,#FFF3B0,#B57EDC,#7EE2FF,#FFF3B0,#FFD45C);animation-duration:1.8s}\n.glow-leg{position:absolute;inset:-4px;border-radius:8px;pointer-events:none;animation:leg-glow 1.2s ease-in-out infinite alternate}\n@keyframes frame-spin{to{transform:rotate(360deg)}}\n@keyframes leg-glow{from{box-shadow:0 0 8px 2px rgba(255,212,92,.45)}to{box-shadow:0 0 26px 8px rgba(255,212,92,.9)}}\n.ach-toast{animation:ach-in .35s ease-out both}@keyframes ach-in{from{transform:translateY(-16px);opacity:0}}@media (prefers-reduced-motion: reduce){.ach-toast{animation:none}}\n";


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
  if (!e || e.v >= ENERGY_MAX) return { v: e ? Math.min(e.v, ENERGY_MAX) : ENERGY_MAX, t: now, next: 0 };
  const gained = Math.floor((now - e.t) / ENERGY_MS);
  const v = Math.min(ENERGY_MAX, e.v + gained);
  const t = e.t + gained * ENERGY_MS;
  return { v, t, next: v >= ENERGY_MAX ? 0 : ENERGY_MS - (now - t) };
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
function savePickFilter(patch) {
  const f = Object.assign(loadPickFilter(), patch);
  try { window.localStorage.setItem(PICK_FILTER_KEY, JSON.stringify(f)); } catch (e) { /* sem localStorage: vale só nesta visita */ }
}
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { team: savedTeam(), picking: null, drag: null, gold: savedGold() };
    this.onMove = this.onMove.bind(this);
    this.onUp = this.onUp.bind(this);
    this.justDragged = false;
  }

  componentDidMount() {
    // outra tela mudou o save (gold gasto na Loja, cartas novas): recarrega
    this.stopSync = onSaveChange(() => {
      COLLECTION = buildCollection();
      this.setState({ team: savedTeam(), gold: savedGold() });
    });
  }

  // muda o time e/ou o gold e grava no save
  commit(patch) {
    this.setState(patch);
    const keep = {};
    if (patch.team) keep.team = patch.team;
    if (typeof patch.gold === 'number') keep.gold = patch.gold;
    writeSave(keep);
  }

  componentWillUnmount() {
    if (this.stopSync) this.stopSync();
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('pointerup', this.onUp);
    window.removeEventListener('pointercancel', this.onUp);
  }

  // Arrastar: a carta segue o ponteiro; ao soltar em cima de outra posição, as duas trocam.
  startDrag(p, e) {
    if (e.button !== undefined && e.button !== 0) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    // o canvas pode estar com zoom: converte px da tela em px do artboard
    this.scale = el.offsetWidth ? rect.width / el.offsetWidth : 1;
    this.origin = { p, x: e.clientX, y: e.clientY, moved: false };
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.onUp);
    window.addEventListener('pointercancel', this.onUp);
  }

  onMove(e) {
    const o = this.origin;
    if (!o) return;
    const dx = (e.clientX - o.x) / this.scale;
    const dy = (e.clientY - o.y) / this.scale;
    if (!o.moved && Math.hypot(dx, dy) < 8) return;
    o.moved = true;
    const hit = document.elementFromPoint(e.clientX, e.clientY);
    const slot = hit && hit.closest ? hit.closest('[data-slot]') : null;
    const over = slot ? Number(slot.getAttribute('data-slot')) : null;
    this.setState({ drag: { from: o.p, dx, dy, over: over === o.p ? null : over } });
  }

  onUp() {
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('pointerup', this.onUp);
    window.removeEventListener('pointercancel', this.onUp);
    const o = this.origin;
    this.origin = null;
    if (!o || !o.moved) return; // foi um toque: o onClick abre a coleção
    this.justDragged = true;
    setTimeout(() => { this.justDragged = false; }, 0);
    const drag = this.state.drag;
    if (drag && drag.over !== null && drag.over !== undefined) {
      const team = this.state.team.slice();
      const x = team[drag.from]; team[drag.from] = team[drag.over]; team[drag.over] = x;
      this.commit({ team, drag: null });
    } else {
      this.setState({ drag: null });
    }
  }

  renderVals() {
    const { team, picking, drag, gold } = this.state;
    const pickTier = this.state.pickTier || 0;
    // Filtro por tipo: os tipos da carta atual desta posição vêm primeiro
    const curCard = picking !== null ? team[picking] : null;
    const curTypes = curCard ? BY_ID[curCard.id][2].split('/') : [];
    const pickType = this.state.pickType || '';
    const typesOf = (k) => BY_ID[k.id][2].split('/');
    const POOL = pickType ? COLLECTION.filter((k) => typesOf(k).includes(pickType)) : COLLECTION;
    const tierOf = (k) => BY_ID[k.id][4][k.rarity][5];
    const members = team.filter(Boolean);
    const slots = team.map((k, p) => {
      const dragging = drag && drag.from === p;
      const target = drag && drag.over === p;
      const base = {
        idx: p, pos: p + 1,
        open: () => { if (!this.justDragged) { const f = loadPickFilter(); this.setState({ picking: p, pickTier: f.tier, pickType: f.type }); } },
        pointerDown: (e) => this.startDrag(p, e),
        z: dragging ? 10 : 1,
        transform: dragging ? 'translate(' + drag.dx + 'px, ' + drag.dy + 'px) scale(1.05)' : target ? 'scale(0.95)' : 'none',
        shadow: dragging ? '0 12px 28px rgba(0,0,0,0.55)' : target ? '0 0 0 2px #F2F3F5' : 'none',
        pe: dragging ? 'none' : 'auto',
        transition: dragging ? 'none' : 'transform 120ms ease-out',
        bg: '#1C1F27', borderStyle: 'solid'
      };
      if (!k) return Object.assign(base, { filled: false, empty: true, label: (p + 1) + 'º', tierColor: '#3A3F4C', borderStyle: 'dashed', bg: 'transparent', aria: (p + 1) + 'º: posição vazia, escolher carta' });
      const d = BY_ID[k.id];
      const c = d[4][k.rarity];
      return Object.assign(base, cardVals(d, k.rarity, { label: (p + 1) + 'º' }), {
        filled: true, empty: false,
        aria: (p + 1) + 'º: ' + d[1] + ' ' + RARITIES[k.rarity].name + ', OVR ' + c[4] + '. Toque para trocar, arraste para mudar a ordem'
      });
    });

    // OVR do time = média dos 6 (posição vazia conta como 0 até completar)
    const teamOvr = members.length ? Math.round(members.reduce((n, k) => n + ovrOf(k), 0) / 6) : 0;
    const teamTier = Math.max(1, Math.min(8, Math.floor(teamOvr / 10) - 1));
    const teamShape = SHAPES[teamTier];

    // Cobertura: o Pokémon ataca com o melhor dos seus tipos (8.2)
    const memberTypes = members.map((k) => BY_ID[k.id][2].split('/'));
    const coverage = TYPE_KEYS.map((def) => {
      const hit = memberTypes.some((ts) => ts.some((a) => eff(a, [def]) >= 2));
      const [name, color] = TYPE_INFO[def];
      return { name, icon: TYPE_ICONS[def], iconFilter: hit ? 'none' : 'grayscale(1) opacity(0.5)', bg: hit ? '#262A35' : 'transparent', fg: hit ? '#F2F3F5' : '#6B7180', border: hit ? color : '#2E3340', hit };
    });
    const weak = TYPE_KEYS.map((atk) => ({ atk, count: memberTypes.filter((ts) => eff(atk, ts) >= 2).length }))
      .filter((w) => w.count >= 2).sort((a, b) => b.count - a.count)
      .map((w) => ({ name: TYPE_INFO[w.atk][0], count: w.count, icon: TYPE_ICONS[w.atk] }));

    // Seletor de carta
    let collection = [];
    let pickerTitle = '';
    let pickerHint = '';
    let canRemove = false;
    if (picking !== null) {
      const current = team[picking];
      canRemove = !!current;
      pickerTitle = (picking + 1) + 'º do time';
      const shown = pickTier === 0 ? POOL.length : POOL.filter((k) => tierOf(k) === pickTier).length;
      pickerHint = shown + (shown === 1 ? ' carta' : ' cartas') + (pickTier ? ' ' + TIERS[pickTier].name.toLowerCase() : pickType ? '' : ' na coleção') + (pickType ? ' do tipo ' + TYPE_INFO[pickType][0] : '') + ' · ordenadas por OVR';
      collection = POOL.filter((k) => pickTier === 0 || tierOf(k) === pickTier).map((k) => {
        const d = BY_ID[k.id];
        const c = d[4][k.rarity];
        const otherSlot = team.findIndex((x, p) => x && p !== picking && x.id === k.id);
        const isCurrent = current && current.id === k.id && current.rarity === k.rarity;
        const blocked = otherSlot >= 0;
        return Object.assign(cardVals(d, k.rarity, { label: isCurrent ? 'Atual' : blocked ? 'No time' : '' }), {
          opacity: blocked || isCurrent ? 0.4 : 1,
          aria: d[1] + ' ' + RARITIES[k.rarity].name + ', OVR ' + c[4] + (isCurrent ? ', já nesta posição' : blocked ? ', espécie já no time (' + (otherSlot + 1) + 'º)' : ''),
          pick: () => {
            if (blocked || isCurrent) return;
            const next = team.slice(); next[picking] = k;
            this.commit({ team: next, picking: null });
          }
        });
      });
    }

    const covered = coverage.filter((t) => t.hit).length;
    return {
      filledLabel: members.length + '/6 Pokémon',
      teamOvr, teamColor: members.length ? TIERS[teamTier].color : '#3A3F4C', teamClip: teamShape.clip, teamPad: teamShape.pad * 1.7,
      slots,
      coverage, coverageLabel: covered + '/15 tipos',
      weak, hasWeak: weak.length > 0, noWeak: weak.length === 0,
      picking: picking !== null, pickerTitle, pickerHint, canRemove, collection,
      closePicker: () => this.setState({ picking: null }),
      removeCard: () => {
        const next = team.slice(); next[picking] = null;
        this.commit({ team: next, picking: null });
      },
      // Filtro de classe (nível da carta, como na Pokédex); só aparecem classes que você tem
      tierChips: [0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ n, count: n === 0 ? POOL.length : POOL.filter((k) => tierOf(k) === n).length }))
        .filter((c) => c.n === 0 || c.n === pickTier || c.count > 0)
        .map((c) => {
          const active = c.n === pickTier;
          return {
            label: (c.n === 0 ? 'Todas' : TIERS[c.n].name) + ' ' + c.count,
            color: c.n === 0 ? '#A4A9B6' : TIERS[c.n].color, clip: c.n === 0 ? 'none' : SHAPES[c.n].clip,
            active: active ? 'true' : 'false', bg: active ? '#2E3340' : 'transparent', border: active ? (c.n === 0 ? '#A4A9B6' : TIERS[c.n].color) : '#2E3340',
            pick: () => { this.setState({ pickTier: c.n }); savePickFilter({ tier: c.n }); }
          };
        }),
      // tipos que você tem na coleção (contados dentro da classe escolhida); os da carta atual na frente
      typeChips: [''].concat(curTypes, TYPE_KEYS.filter((t) => !curTypes.includes(t)))
        .map((t) => ({ t, count: COLLECTION.filter((k) => (pickTier === 0 || tierOf(k) === pickTier) && (!t || typesOf(k).includes(t))).length, has: !t || COLLECTION.some((k) => typesOf(k).includes(t)) }))
        .filter((c) => c.has)
        .map((c) => {
          const active = c.t === pickType;
          const name = c.t ? TYPE_INFO[c.t][0] : 'Todos os tipos';
          return {
            name, label: c.t ? '' : 'Todos', hasIcon: !!c.t, icon: c.t ? TYPE_ICONS[c.t] : '',
            filter: c.count ? 'none' : 'grayscale(1) opacity(0.5)',
            aria: name + ', ' + c.count + (c.count === 1 ? ' carta' : ' cartas') + (curTypes.includes(c.t) ? ', tipo da carta atual' : ''),
            active: active ? 'true' : 'false', bg: active ? '#2E3340' : 'transparent',
            border: active ? (c.t ? TYPE_INFO[c.t][1] : '#A4A9B6') : curTypes.includes(c.t) ? '#3A3F4C' : '#2E3340',
            pick: () => { this.setState({ pickType: c.t }); savePickFilter({ type: c.t }); }
          };
        }),
      goldLabel: fmtGold(gold), goldAria: 'Moedas: ' + fmtGold(gold),
      currentName: picking !== null && team[picking] ? BY_ID[team[picking].id][1] : '',
      removeAria: 'Tirar do time',
      removeFg: '#FF8A9A', removeOpacity: 1
    };
  }
}
installAchToasts(Component);


Component.prototype.render = function () {
  const v = this.renderVals() || {};
  return (<><style>{CSS}</style><div style={S("width: 390px; height: 844px; position: relative; overflow: hidden; background: #12141A; color: #F2F3F5; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column")}>{v.achOn ? (<><div role="status" className="ach-toast" style={S("position: absolute; z-index: 200; top: 14px; left: 16px; right: 16px; display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 14px; background: #1C1F27; border: 1px solid #FACC15; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5); pointer-events: none")}><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={S("flex-shrink: 0")}><path d="M8 4h8v5a4 4 0 0 1-8 0z"></path><path d="M8 6H5a2 2 0 0 0 0 4h3"></path><path d="M16 6h3a2 2 0 0 1 0 4h-3"></path><path d="M12 13v4"></path><path d="M8 20h8"></path><path d="M9 17h6v3H9z"></path></svg><span style={S("flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px")}><span style={S("font-size: 11px; font-weight: 700; letter-spacing: 0.5px; color: #FACC15")}>{"CONQUISTA DESBLOQUEADA"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 700; color: #F2F3F5; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.achName}</span><span style={S("font-size: 12px; color: #A4A9B6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis")}>{v.achDesc}</span></span></div></>) : null}<header style={S("padding: 20px 20px 12px; display: flex; align-items: center; justify-content: space-between")}><div style={S("display: flex; flex-direction: column; gap: 2px")}><h1 style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 28px; font-weight: 700; letter-spacing: -0.5px")}>{"Meu Time"}</h1><span style={S("font-size: 13px; color: #A4A9B6")}>{v.filledLabel}</span></div><div style={S("display: flex; align-items: center; gap: 12px")}><span role="img" aria-label={"OVR do time " + String(v.teamOvr ?? "")} style={S("position: relative; width: 56px; height: 56px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(v.teamColor ?? "") + "; clip-path: " + String(v.teamClip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(v.teamPad ?? "") + "px; color: #12141A; font-family: 'Space Grotesk', sans-serif; font-size: 24px; font-weight: 700; line-height: 1; letter-spacing: -0.5px")}>{v.teamOvr}</span></span></div></header><main className="scroll" style={S("flex: 1; min-height: 0; overflow-y: auto; padding: 0 16px 16px; display: flex; flex-direction: column; gap: 16px")}><section aria-label="Time, em ordem de entrada na batalha" style={S("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px")}>{(v.slots || []).map((s, __i3) => (<React.Fragment key={__i3}><button type="button" data-slot={String(s.idx ?? "")} onPointerDown={s.pointerDown} onClick={s.open} aria-label={String(s.aria ?? "")} style={S("position: relative; height: 200px; box-sizing: border-box; border-radius: 6px; background: #1C1F27; padding: 0; color: #F2F3F5; z-index: " + String(s.z ?? "") + "; width: 100%; border: 2px " + String(s.borderStyle ?? "") + " " + String(s.tierColor ?? "") + "; background: " + String(s.bg ?? "") + "; cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none; transform: " + String(s.transform ?? "") + "; box-shadow: " + String(s.shadow ?? "") + "; pointer-events: " + String(s.pe ?? "") + "; transition: " + String(s.transition ?? ""))}>{s.filled ? (<><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(s.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(s.tintOpacity ?? "") + "; pointer-events: none")}></span><span className={String(s.shineCls ?? "")} aria-hidden="true"></span><span className={String(s.glowCls ?? "")} aria-hidden="true"></span><span className={String(s.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(s.tierColor ?? "") + "; clip-path: " + String(s.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(s.padB ?? "") + "px; color: " + String(s.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{s.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #A4A9B6")}>{s.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 16px 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className="spr" aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(s.bx ?? "") + "px " + String(s.by ?? "") + "px; filter: " + String(s.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{s.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(s.type1Icon ?? "")} width="14" height="14" alt={String(s.type1Name ?? "")} title={String(s.type1Name ?? "")} style={S("display: block; filter: " + String(s.iconFilter ?? ""))} />{s.hasType2 ? (<><img src={String(s.type2Icon ?? "")} width="14" height="14" alt={String(s.type2Name ?? "")} title={String(s.type2Name ?? "")} style={S("display: block; filter: " + String(s.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(s.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{s.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(s.tierColor ?? "") + "; clip-path: " + String(s.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{s.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{s.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{s.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{s.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{s.spe}</span></span></span></span></>) : null}{s.empty ? (<><span style={S("position: absolute; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #A4A9B6")}>{s.label}</span><span style={S("position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; color: #A4A9B6; pointer-events: none")}><span aria-hidden="true" style={S("font-size: 30px; line-height: 1")}>{"+"}</span><span style={S("font-size: 12px")}>{"Escolher carta"}</span></span></>) : null}</button></React.Fragment>))}</section><section aria-label="Cobertura de tipos" style={S("display: flex; flex-direction: column; gap: 8px")}><div style={S("display: flex; justify-content: space-between; align-items: baseline")}><span style={S("font-size: 14px; font-weight: 600")}>{"Cobertura"}</span><span style={S("font-size: 12px; color: #A4A9B6")}>{v.coverageLabel}</span></div><span style={S("font-size: 12px; color: #A4A9B6; line-height: 16px")}>{"Tipos que algum Pokémon do time acerta com ×2 ou mais"}</span><div style={S("display: flex; flex-wrap: wrap; gap: 6px")}>{(v.coverage || []).map((t, __i4) => (<React.Fragment key={__i4}><span style={S("height: 28px; padding: 0 10px 0 4px; border-radius: 14px; font-size: 12px; font-weight: 600; display: flex; align-items: center; gap: 6px; background: " + String(t.bg ?? "") + "; color: " + String(t.fg ?? "") + "; border: 1px solid " + String(t.border ?? ""))}><img src={String(t.icon ?? "")} width="20" height="20" alt="" style={S("filter: " + String(t.iconFilter ?? ""))} />{t.name}</span></React.Fragment>))}</div></section><section aria-label="Fraquezas" style={S("display: flex; flex-direction: column; gap: 8px")}><span style={S("font-size: 14px; font-weight: 600")}>{"Fraquezas"}</span><span style={S("font-size: 12px; color: #A4A9B6; line-height: 16px")}>{"Tipos que acertam 2 ou mais Pokémon do time com ×2 ou mais"}</span>{v.hasWeak ? (<><div style={S("display: flex; flex-wrap: wrap; gap: 6px")}>{(v.weak || []).map((t, __i5) => (<React.Fragment key={__i5}><span style={S("height: 28px; padding: 0 10px 0 4px; border-radius: 14px; font-size: 12px; font-weight: 600; display: flex; align-items: center; gap: 6px; background: #1C1F27; color: #F2F3F5; border: 1px solid #2E3340")}><img src={String(t.icon ?? "")} width="20" height="20" alt="" />{t.name}<span style={S("color: #A4A9B6")}>{"×"}{t.count}</span></span></React.Fragment>))}</div></>) : null}{v.noWeak ? (<><span style={S("font-size: 13px; color: #C3C8D4")}>{"Nenhum tipo acerta mais de 1 Pokémon do time."}</span></>) : null}</section></main><nav aria-label="Navegação principal" style={S("height: 72px; flex-shrink: 0; border-top: 1px solid #262A35; background: #15171E; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr))")}><a href="#time" aria-current="page" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #F2F3F5; font-weight: 600")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="7" height="7" rx="1.5"></rect><rect x="14" y="4" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect></svg>{"Meu Time"}</a><a href="#batalhar" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"></path><path d="M13 19l6-6"></path><path d="M16 16l4 4"></path><path d="M19 21l2-2"></path></svg>{"Batalhar"}</a><a href="#pacote" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="7" width="16" height="13" rx="2"></rect><path d="M9 7V5a3 3 0 0 1 6 0v2"></path></svg>{"Loja"}</a><a href="#pokedex" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h6"></path><path d="M15 12h6"></path><circle cx="12" cy="12" r="3"></circle></svg>{"Pokédex"}</a><a href="#conquistas" style={S("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; font-size: 11px; color: #A4A9B6")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 4h8v5a4 4 0 0 1-8 0z"></path><path d="M8 6H5a2 2 0 0 0 0 4h3"></path><path d="M16 6h3a2 2 0 0 1 0 4h-3"></path><path d="M12 13v4"></path><path d="M8 20h8"></path><path d="M9 17h6v3H9z"></path></svg>{"Conquistas"}</a></nav>{v.picking ? (<><div style={S("position: absolute; z-index: 20; inset: 0; background: rgba(5, 6, 9, 0.72); display: flex; flex-direction: column; justify-content: flex-end")}><button type="button" onClick={v.closePicker} aria-label="Fechar" style={S("flex: 1; min-height: 80px; border: 0; background: transparent; cursor: pointer")}></button><section aria-label="Escolher carta" style={S("height: 640px; background: #1C1F27; border-radius: 20px 20px 0 0; padding: 18px 16px 0; display: flex; flex-direction: column; gap: 12px")}><div style={S("display: flex; align-items: center; justify-content: space-between")}><h2 style={S("margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700")}>{v.pickerTitle}</h2><button type="button" onClick={v.closePicker} aria-label="Fechar" style={S("width: 36px; height: 36px; border-radius: 18px; border: 1px solid #2E3340; background: transparent; color: #F2F3F5; cursor: pointer; font-size: 18px")}>{"×"}</button></div><span style={S("font-size: 12px; color: #A4A9B6")}>{v.pickerHint}</span>{v.canRemove ? (<><div style={S("display: flex; justify-content: flex-end")}><button type="button" onClick={v.removeCard} aria-label={String(v.removeAria ?? "")} style={S("height: 32px; flex-shrink: 0; padding: 0 12px; border-radius: 16px; border: 1px solid #5A2A33; background: transparent; color: " + String(v.removeFg ?? "") + "; font-size: 12px; font-weight: 600; cursor: pointer; opacity: " + String(v.removeOpacity ?? ""))}>{"Tirar do time"}</button></div></>) : null}<div role="group" aria-label="Filtrar por classe" style={S("display: flex; flex-wrap: wrap; gap: 6px; flex-shrink: 0")}>{(v.tierChips || []).map((chip, __i5) => (<React.Fragment key={__i5}><button type="button" onClick={chip.pick} aria-pressed={String(chip.active ?? "")} style={S("flex-shrink: 0; height: 32px; padding: 0 12px; border-radius: 16px; border: 1px solid " + String(chip.border ?? "") + "; background: " + String(chip.bg ?? "") + "; color: #F2F3F5; font-size: 12px; font-weight: 600; display: flex; align-items: center; gap: 6px; cursor: pointer")}><span aria-hidden="true" style={S("width: 11px; height: 11px; flex-shrink: 0; background: " + String(chip.color ?? "") + "; clip-path: " + String(chip.clip ?? ""))}></span>{chip.label}{" "}</button></React.Fragment>))}</div><div role="group" aria-label="Filtrar por tipo" style={S("display: flex; flex-wrap: wrap; gap: 6px; flex-shrink: 0")}>{(v.typeChips || []).map((tc, __i5) => (<React.Fragment key={__i5}><button type="button" onClick={tc.pick} aria-pressed={String(tc.active ?? "")} aria-label={String(tc.aria ?? "")} title={String(tc.name ?? "")} style={S("flex-shrink: 0; height: 32px; min-width: 36px; padding: 0 8px; box-sizing: border-box; border-radius: 16px; border: 1px solid " + String(tc.border ?? "") + "; background: " + String(tc.bg ?? "") + "; color: #F2F3F5; font-size: 12px; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer")}>{tc.hasIcon ? (<><img src={String(tc.icon ?? "")} width="18" height="18" alt="" style={S("display: block; filter: " + String(tc.filter ?? ""))} /></>) : null}{tc.label}</button></React.Fragment>))}</div><div className="scroll" style={S("flex: 1; min-height: 0; overflow-y: auto; padding-bottom: 16px")}><div style={S("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px")}>{(v.collection || []).map((c, __i6) => (<React.Fragment key={__i6}><button type="button" onClick={c.pick} aria-label={String(c.aria ?? "")} style={S("position: relative; height: 200px; box-sizing: border-box; border-radius: 6px; background: #1C1F27; padding: 0; color: #F2F3F5; width: 100%; border: 2px solid " + String(c.tierColor ?? "") + "; cursor: pointer; opacity: " + String(c.opacity ?? ""))}><span aria-hidden="true" style={S("position: absolute; inset: 0; border-radius: 4px; background: linear-gradient(165deg, " + String(c.tierColor ?? "") + " 0%, transparent 80%); opacity: " + String(c.tintOpacity ?? "") + "; pointer-events: none")}></span><span className={String(c.shineCls ?? "")} aria-hidden="true"></span><span className={String(c.glowCls ?? "")} aria-hidden="true"></span><span className={String(c.frame ?? "")} aria-hidden="true" style={S("z-index: 4")}></span><span style={S("position: absolute; z-index: 3; top: 3px; left: 3px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center")}><span aria-hidden="true" style={S("position: absolute; inset: 0; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("position: relative; padding-top: " + String(c.padB ?? "") + "px; color: " + String(c.badgeFg ?? "") + "; font-size: 17px; font-weight: 700; font-family: 'Space Grotesk', sans-serif; line-height: 1; letter-spacing: -0.5px")}>{c.ovr}</span></span><span style={S("position: absolute; z-index: 3; top: 4px; right: 5px; font-family: 'Space Grotesk', sans-serif; font-size: 11px; font-weight: 700; color: #A4A9B6")}>{c.label}</span><span style={S("position: absolute; inset: 0; box-sizing: border-box; padding: 16px 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none")}><span className="spr" aria-hidden="true" style={S("width: 80px; height: 80px; flex-shrink: 0; border-radius: 6px; background-position: " + String(c.bx ?? "") + "px " + String(c.by ?? "") + "px; filter: " + String(c.filter ?? ""))}></span><span style={S("font-size: 12px; font-weight: 600; line-height: 16px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap")}>{c.name}</span><span style={S("display: flex; gap: 4px; height: 14px")}><img src={String(c.type1Icon ?? "")} width="14" height="14" alt={String(c.type1Name ?? "")} title={String(c.type1Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} />{c.hasType2 ? (<><img src={String(c.type2Icon ?? "")} width="14" height="14" alt={String(c.type2Name ?? "")} title={String(c.type2Name ?? "")} style={S("display: block; filter: " + String(c.iconFilter ?? ""))} /></>) : null}</span><span style={S("max-width: 100%; box-sizing: border-box; padding: 0 3px; font-size: 10px; letter-spacing: -0.2px; color: #C3C8D4; font-weight: 600; display: flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden")}><img src={String(c.ball ?? "")} width="10" height="10" alt="" style={S("flex-shrink: 0")} />{c.rarityName}<span aria-hidden="true" style={S("width: 8px; height: 8px; flex-shrink: 0; margin-left: 3px; background: " + String(c.tierColor ?? "") + "; clip-path: " + String(c.clip ?? ""))}></span><span style={S("color: #A4A9B6; font-weight: 500; overflow: hidden; text-overflow: ellipsis")}>{c.tierName}</span></span><span style={S("width: 100%; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #2E3340; padding: 5px 2px 0; margin-top: 2px")}><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"HP"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.hp}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"ATK"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.atk}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"DEF"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.def}</span></span><span style={S("display: flex; flex-direction: column; align-items: center")}><span style={S("font-size: 8px; color: #A4A9B6; letter-spacing: 0.3px")}>{"VEL"}</span><span style={S("font-family: 'Space Grotesk', sans-serif; font-size: 12px; font-weight: 700; color: #F2F3F5")}>{c.spe}</span></span></span></span></button></React.Fragment>))}</div></div></section></div></>) : null}</div></>);
};

export default Component;
