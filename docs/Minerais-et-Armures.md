# Minerais et armures

Trois minerais, un par dimension, bien plus forts que la nétherite.

## Où miner

<OreMap />

<p class="note">Des géodes rares existent aussi pour chaque minerai.</p>

## La progression

<div class="flow">
<Tile i="minecraft:netherite_chestplate" s="72"><b>Nétherite</b> Votre point de départ</Tile>
<Tile i="immersiveores:vibranium_chestplate" s="72" tag="Monde normal"><b>Vibranium</b> Pièce en nétherite + lingots</Tile>
<Tile i="immersiveores:vulpus_chestplate" s="72" tag="Nether"><b>Vulpus</b> Pièce en Vibranium + lingots</Tile>
<Tile i="immersiveores:enderium_chestplate" s="72" tag="End"><b>Enderium</b> Pièce en Vulpus + lingots</Tile>
</div>

<p class="note">Les débris antiques (pour la nétherite) sont plus fréquents que dans Minecraft normal. Cherchez-les surtout autour de Y 15 dans le Nether.</p>

<ArmorBars />

## Ce que l'armure vous donne

Chaque armure garde les pouvoirs de la précédente.

<div class="powers">
<section class="pw pw-vib"><header><Icon id="immersiveores:vibranium_helmet" :size="40" /><b>Vibranium</b></header>
<ul>
<li><Icon id="minecraft:sugar" :size="26" />Vitesse I</li>
<li><Icon id="minecraft:rabbit_foot" :size="26" />Saut I</li>
<li><Icon id="minecraft:ender_eye" :size="26" />Vision nocturne</li>
<li><Icon id="/bio/snow.png" :size="26" />Marche sur la neige poudreuse</li>
</ul></section>
<section class="pw pw-vul"><header><Icon id="immersiveores:vulpus_helmet" :size="40" /><b>Vulpus</b></header>
<ul>
<li><Icon id="minecraft:sugar" :size="26" />Vitesse et saut II</li>
<li><Icon id="/bio/magma.png" :size="26" />Immunité au feu</li>
<li><Icon id="minecraft:feather" :size="26" />Aucun dégât de chute</li>
<li><Icon id="minecraft:gold_ingot" :size="26" />Piglins pacifiques</li>
<li><Icon id="minecraft:cooked_beef" :size="26" />Jamais faim</li>
</ul></section>
<section class="pw pw-end"><header><Icon id="immersiveores:enderium_helmet" :size="40" /><b>Enderium</b></header>
<ul>
<li><Icon id="minecraft:sugar" :size="26" />Vitesse et saut III</li>
<li><Icon id="minecraft:ender_pearl" :size="26" />Endermen pacifiques</li>
<li class="big"><Icon id="/ic/elytra.png" :size="40" />Voler</li>
</ul></section>
</div>

::: tip Incassables
Armes, outils et armures ne s'usent pas et ne brûlent pas.
:::

## Les outils spéciaux

<div class="tiles">
<Tile i="immersiveores:vibranium_hammer" s="64"><b>Marteau</b> Casse de 3×3 à 7×7 blocs</Tile>
<Tile i="immersiveores:vibranium_excavator" s="64"><b>Excavatrice</b> Déblaie une zone</Tile>
<Tile i="immersiveores:vibranium_paxel" s="64"><b>Paxel</b> Pioche, pelle et hache en un</Tile>
<Tile i="immersiveores:vulpus_sword" s="64"><b>Épées</b> Vulpus et Enderium enflamment</Tile>
<Tile i="immersiveores:enderium_bow" s="64"><b>Arcs</b> Plusieurs flèches à la fois</Tile>
</div>

## Recettes

### Lingots

<RecipeTabs :groups="{ Vibranium: ['minecraft:vibranium_ingot_from_smelting_raw_vibranium', 'minecraft:vibranium_ingot_from_blasting_raw_vibranium', 'minecraft:vibranium_ingot_from_smelting_vibranium_ore', 'immersiveores:vibranium_block', 'immersiveores:vibranium_ingot', 'immersiveores:vibranium_ingot_craft', 'immersiveores:vibranium_nugget'], Vulpus: ['minecraft:vulpus_ingot_from_smelting_raw_vulpus', 'minecraft:vulpus_ingot_from_blasting_raw_vulpus', 'minecraft:vulpus_ingot_from_smelting_vulpus_ore', 'immersiveores:vulpus_block', 'immersiveores:vulpus_ingot', 'immersiveores:vulpus_ingot_craft', 'immersiveores:vulpus_nugget'], Enderium: ['minecraft:enderium_ingot_from_smelting_raw_enderium', 'minecraft:enderium_ingot_from_blasting_raw_enderium', 'minecraft:enderium_ingot_from_smelting_enderium_ore', 'immersiveores:enderium_block', 'immersiveores:enderium_ingot', 'immersiveores:enderium_ingot_craft', 'immersiveores:enderium_nugget'] }" />

### Armures

<RecipeTabs :groups="{ Vibranium: ['immersiveores:vibranium_helmet', 'immersiveores:vibranium_chestplate', 'immersiveores:vibranium_leggings', 'immersiveores:vibranium_boots'], Vulpus: ['immersiveores:vulpus_helmet', 'immersiveores:vulpus_chestplate', 'immersiveores:vulpus_leggings', 'immersiveores:vulpus_boots'], Enderium: ['immersiveores:enderium_helmet', 'immersiveores:enderium_chestplate', 'immersiveores:enderium_leggings', 'immersiveores:enderium_boots'] }" />

### Armes et outils

<RecipeTabs :groups="{ Vibranium: ['immersiveores:vibranium_sword', 'immersiveores:vibranium_pickaxe', 'immersiveores:vibranium_axe', 'immersiveores:vibranium_shovel', 'immersiveores:vibranium_hoe', 'immersiveores:vibranium_bow', 'immersiveores:vibranium_hammer', 'immersiveores:vibranium_excavator', 'immersiveores:vibranium_paxel', 'immersiveores:vibranium_stick', 'immersiveores:vibranium_horse_armor'], Vulpus: ['immersiveores:vulpus_sword', 'immersiveores:vulpus_pickaxe', 'immersiveores:vulpus_axe', 'immersiveores:vulpus_shovel', 'immersiveores:vulpus_hoe', 'immersiveores:vulpus_bow', 'immersiveores:vulpus_hammer', 'immersiveores:vulpus_excavator', 'immersiveores:vulpus_paxel', 'immersiveores:vulpus_stick', 'immersiveores:vulpus_horse_armor'], Enderium: ['immersiveores:enderium_sword', 'immersiveores:enderium_pickaxe', 'immersiveores:enderium_axe', 'immersiveores:enderium_shovel', 'immersiveores:enderium_hoe', 'immersiveores:enderium_bow', 'immersiveores:enderium_hammer', 'immersiveores:enderium_excavator', 'immersiveores:enderium_paxel', 'immersiveores:enderium_stick', 'immersiveores:enderium_horse_armor'] }" />
