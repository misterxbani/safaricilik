'use strict';
// The water collection uses unique IDs, independent from the original land collection.
const waterSetMeta=[
 {label:'Hewan Air Tawar',short:'Air tawar',icon:'🐟'},
 {label:'Ikan Laut',short:'Ikan laut',icon:'🐠'},
 {label:'Hewan Invertebrata Laut',short:'Invertebrata',icon:'🐙'},
 {label:'Hewan Laut dan Pesisir',short:'Laut & pesisir',icon:'🐬'}
];
const waterRows=[
 [
 ['catfish','Ikan Lele','Catfish','a'],
 ['carp','Ikan Mas','Common Carp','a'],
 ['arowana','Ikan Arwana','Arowana','an'],
 ['betta','Ikan Cupang','Betta Fish','a'],
 ['gourami','Ikan Gurami','Gourami','a'],
 ['snakehead','Ikan Gabus','Snakehead','a'],
 ['pangasius','Ikan Patin','Pangasius','a'],
 ['piranha','Ikan Piranha','Piranha','a'],
 ['eel','Belut','Eel','an'],
 ['prawn','Udang Galah','Giant River Prawn','a'],
 ['pond-snail','Siput Air Tawar','Freshwater Snail','a']
 ],
 [
 ['shark','Ikan Hiu','Shark','a'],
 ['stingray','Ikan Pari','Stingray','a'],
 ['clownfish','Ikan Badut','Clownfish','a'],
 ['blue-tang','Ikan Tang Biru','Blue Tang','a'],
 ['pufferfish','Ikan Buntal','Pufferfish','a'],
 ['tuna','Ikan Tuna','Tuna','a'],
 ['lionfish','Ikan Singa','Lionfish','a'],
 ['swordfish','Ikan Pedang','Swordfish','a'],
 ['flying-fish','Ikan Terbang','Flying Fish','a'],
 ['barracuda','Ikan Barakuda','Barracuda','a'],
 ['seahorse','Kuda Laut','Seahorse','a']
 ],
 [
 ['octopus','Gurita','Octopus','an'],
 ['squid','Cumi-cumi','Squid','a'],
 ['jellyfish','Ubur-ubur','Jellyfish','a'],
 ['sea-star','Bintang Laut','Sea Star','a'],
 ['crab','Kepiting','Crab','a'],
 ['lobster','Lobster','Lobster','a'],
 ['clam','Kerang','Clam','a'],
 ['sea-urchin','Bulu Babi','Sea Urchin','a'],
 ['sea-cucumber','Teripang','Sea Cucumber','a'],
 ['nautilus','Nautilus','Nautilus','a'],
 ['sea-slug','Siput Laut','Sea Slug','a']
 ],
 [
 ['blue-whale','Paus Biru','Blue Whale','a'],
 ['dolphin','Lumba-lumba','Dolphin','a'],
 ['orca','Orca','Orca','an'],
 ['dugong','Dugong','Dugong','a'],
 ['narwhal','Narwhal','Narwhal','a'],
 ['seal','Anjing Laut','Seal','a'],
 ['walrus','Walrus','Walrus','a'],
 ['penguin','Penguin','Penguin','a'],
 ['sea-turtle','Penyu','Sea Turtle','a'],
 ['sea-otter','Berang-berang Laut','Sea Otter','a'],
 ['whale-shark','Hiu Paus','Whale Shark','a']
 ]
];
const waterSets=waterRows.map((rows,i)=>rows.map(([id,idName,en,article],pos)=>({id:'water-'+id,idName,en,article,pos,water:true,sprite:i+1})));
