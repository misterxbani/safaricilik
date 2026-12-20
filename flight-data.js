'use strict';
// The flying-animal collection is independent of the land and water collections.
const flightSetMeta=[
 {label:'Serangga Terbang',short:'Serangga',icon:'🦋'},
 {label:'Burung yang Dikenal',short:'Burung',icon:'🦜'},
 {label:'Burung Liar',short:'Burung liar',icon:'🦅'},
 {label:'Burung Perairan dan Kelelawar',short:'Burung & kelelawar',icon:'🦇'}
];
const flightRows=[
 [
 ['mosquito','Nyamuk','Mosquito','a'],
 ['fly','Lalat','Housefly','a'],
 ['bee','Lebah','Honeybee','a'],
 ['butterfly','Kupu-kupu','Butterfly','a'],
 ['dragonfly','Capung','Dragonfly','a'],
 ['moth','Ngengat','Moth','a'],
 ['wasp','Tawon','Wasp','a'],
 ['ladybug','Kumbang Koksi','Ladybug','a'],
 ['grasshopper','Belalang','Grasshopper','a'],
 ['firefly','Kunang-kunang','Firefly','a'],
 ['rhinoceros-beetle','Kumbang Tanduk','Rhinoceros Beetle','a']
 ],
 [
 ['pigeon','Burung Merpati','Pigeon','a'],
 ['sparrow','Burung Gereja','Sparrow','a'],
 ['canary','Burung Kenari','Canary','a'],
 ['budgerigar','Burung Parkit','Budgerigar','a'],
 ['macaw','Burung Nuri','Macaw','a'],
 ['cockatoo','Burung Kakatua','Cockatoo','a'],
 ['hummingbird','Burung Kolibri','Hummingbird','a'],
 ['swift','Burung Walet','Swift','a'],
 ['woodpecker','Burung Pelatuk','Woodpecker','a'],
 ['myna','Burung Beo','Hill Myna','a'],
 ['peacock','Burung Merak','Peacock','a']
 ],
 [
 ['eagle','Burung Elang','Eagle','an'],
 ['falcon','Burung Alap-alap','Falcon','a'],
 ['vulture','Burung Nasar','Vulture','a'],
 ['crow','Burung Gagak','Crow','a'],
 ['hornbill','Burung Rangkong','Hornbill','a'],
 ['bird-of-paradise','Burung Cenderawasih','Bird of Paradise','a'],
 ['kingfisher','Burung Raja Udang','Kingfisher','a'],
 ['toucan','Burung Tukan','Toucan','a'],
 ['secretary-bird','Burung Sekretaris','Secretary Bird','a'],
 ['argus','Burung Kuau','Great Argus','a'],
 ['bulbul','Burung Kutilang','Bulbul','a']
 ],
 [
 ['bat','Kelelawar','Bat','a'],
 ['gull','Burung Camar','Seagull','a'],
 ['albatross','Burung Albatros','Albatross','an'],
 ['swan','Angsa','Swan','a'],
 ['flamingo','Flamingo','Flamingo','a'],
 ['stork','Burung Bangau','Stork','a'],
 ['pelican','Burung Pelikan','Pelican','a'],
 ['puffin','Burung Puffin','Puffin','a'],
 ['ibis','Burung Ibis','Ibis','an'],
 ['cormorant','Burung Pecuk','Cormorant','a'],
 ['egret','Burung Kuntul','Egret','an']
 ]
];
const flightSets=flightRows.map((rows,i)=>rows.map(([id,idName,en,article],pos)=>({id:'flight-'+id,idName,en,article,pos,flight:true,sprite:i+1})));
