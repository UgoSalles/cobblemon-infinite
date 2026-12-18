# Élevage, expéditions et fossiles

## Élevage

<div class="flow">
<Tile i="cobblemon:pasture" s="72"><b>Le pâturage</b> Placez-y vos Pokémon</Tile>
<Tile img="ItmVb4zY/images/1b0d8f428d60b6c77ab44546f88da28f74f65303_350.webp"><b>Un œuf</b> Il apparaît dans le pâturage</Tile>
<Tile i="/ic/golden_boots.png" s="72"><b>Marchez</b> L'œuf éclot dans votre équipe</Tile>
</div>

<div class="climb">
<div><b>1</b><span>Première éclosion</span></div>
<div><b>10</b><span>Éleveur</span></div>
<div class="top"><b>50</b><span>Maître éleveur</span></div>
</div>

<Feature icon="cobblemon:pasture" title="Fabriquer un pâturage">

Vos Pokémon y sont protégés et rapportent du **butin selon leur type**.

<Recipe id="cobblemon:pasture" />

</Feature>

## Les expéditions

<div class="flow">
<Tile img="HtRy1shF/images/bea23f7e67bb385ce6966fabd5f6525ec97a636a_350.webp"><b>Un tableau</b> Posez-le, puis clic droit</Tile>
<Tile img="HtRy1shF/images/1638d53e05f679b9cf364c8fbb45911f625a75f1_350.webp"><b>Une équipe</b> Des types adaptés réduisent les dangers</Tile>
<Tile i="/ic/clock_00.png" s="72"><b>L'attente</b> Quelques minutes ou quelques heures</Tile>
<Tile i="minecraft:chest" s="72"><b>Le butin</b> Balls, bonbons, soins, baies, minerais</Tile>
</div>

<div class="tiles">
<Tile i="/ic/experience_bottle.png"><b>Montez en rang</b> Plus d'emplacements aux rangs 8 et 18</Tile>
<Tile i="/ic/potion.png"><b>Fatigue</b> Un Pokémon épuisé ne repart pas</Tile>
<Tile i="cobblemon:beast_ball"><b>Au sommet</b> Les observations légendaires</Tile>
</div>

### Les cinq tableaux

<RecipeTabs :groups="{ Cuivre: ['cobblemon_expeditions:copper_expedition_board'], Fer: ['cobblemon_expeditions:iron_expedition_board'], Or: ['cobblemon_expeditions:gold_expedition_board'], Diamant: ['cobblemon_expeditions:diamond_expedition_board'], Nétherite: ['cobblemon_expeditions:netherite_expedition_board'] }" />

## Fossiles

<div class="flow">
<Tile img="tbBs6vYE/images/816a2725eb010f5ea8bc07c036fa912ce0323b49_350.webp"><b>Paléontologue</b> Il aide à trouver des fossiles rares</Tile>
<Tile i="cobblemon_paleontologist:lab_table" s="72"><b>Fouiller</b> Pinceaux et burins, en mini-jeu</Tile>
<Tile i="/ic/dome_fossil.png" s="72"><b>Le fossile</b> À placer dans l'analyseur</Tile>
<Tile img="MdwFAVRL/images/cf697ecf20efc8aa3c3a5c535ff21b686db39cce_350.webp"><b>La machine</b> Le Pokémon revient à la vie</Tile>
</div>

### La table et les outils

<Recipe id="cobblemon_paleontologist:lab_table" />

<RecipeTabs :groups="{ Pinceaux: ['cobblemon_paleontologist:iron_brush', 'cobblemon_paleontologist:diamond_brush', 'cobblemon_paleontologist:netherite_brush'], Burins: ['cobblemon_paleontologist:iron_chisel', 'cobblemon_paleontologist:diamond_chisel', 'cobblemon_paleontologist:netherite_chisel'] }" />

### La machine, en trois blocs

<RecipeTabs :groups="{ 'Analyseur de fossiles': ['cobblemon:fossil_analyzer'], 'Moniteur de données': ['cobblemon:monitor'], 'Réservoir de restauration': ['cobblemon:restoration_tank'] }" />
