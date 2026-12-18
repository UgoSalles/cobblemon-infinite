# Minerais et armures

Le mod **Immersive Ores** ajoute trois minerais, **un par dimension**, et toute une gamme d'armes, d'outils et d'armures plus puissants que la nétherite. Au début, ce sera difficile. Mais il suffit de miner un peu : on ne joue pas qu'aux Pokémon, on fait aussi du Minecraft !

::: info Édition « Infinite »
Cette gamme n'existe que dans l'édition longue du pack.
:::

## Les trois minerais

| Minerai | Dimension | Hauteur | Pour le casser |
|---|---|---|---|
| <Item id="immersiveores:vibranium_ore" label="Vibranium" /> | Monde normal | **sous Y = 0** (de -60 à 0), dans la roche profonde uniquement | pioche en **nétherite** ou mieux |
| <Item id="immersiveores:vulpus_ore" label="Vulpus" /> | Nether | de Y = 0 à 125 | pioche en **Vibranium** ou mieux |
| <Item id="immersiveores:enderium_ore" label="Enderium" /> | End | de Y = 0 à 125 | pioche en **Vulpus** |

Des **géodes** rares existent aussi pour chacun des trois minerais. Pour miner plus vite, voyez la [récolte rapide](Confort-et-Voyage.md#recolte-rapide).

## De la roche au lingot

Le minerai donne du **minerai brut** (le bloc de minerai avec Toucher de soie). Fondez-le au four ou au haut fourneau pour obtenir un lingot. Neuf pépites font un lingot, neuf lingots un bloc, et inversement.

<RecipeTabs :groups="{ Vibranium: ['minecraft:vibranium_ingot_from_smelting_raw_vibranium', 'minecraft:vibranium_ingot_from_blasting_raw_vibranium', 'minecraft:vibranium_ingot_from_smelting_vibranium_ore', 'immersiveores:vibranium_block', 'immersiveores:vibranium_ingot', 'immersiveores:vibranium_ingot_craft', 'immersiveores:vibranium_nugget'], Vulpus: ['minecraft:vulpus_ingot_from_smelting_raw_vulpus', 'minecraft:vulpus_ingot_from_blasting_raw_vulpus', 'minecraft:vulpus_ingot_from_smelting_vulpus_ore', 'immersiveores:vulpus_block', 'immersiveores:vulpus_ingot', 'immersiveores:vulpus_ingot_craft', 'immersiveores:vulpus_nugget'], Enderium: ['minecraft:enderium_ingot_from_smelting_raw_enderium', 'minecraft:enderium_ingot_from_blasting_raw_enderium', 'minecraft:enderium_ingot_from_smelting_enderium_ore', 'immersiveores:enderium_block', 'immersiveores:enderium_ingot', 'immersiveores:enderium_ingot_craft', 'immersiveores:enderium_nugget'] }" />

## Forger l'armure

Chaque armure se fabrique **à l'établi** à partir de la **pièce correspondante du palier précédent**, entourée de lingots du nouveau minerai :

**Nétherite › Vibranium › Vulpus › Enderium**

<RecipeTabs :groups="{ Vibranium: ['immersiveores:vibranium_helmet', 'immersiveores:vibranium_chestplate', 'immersiveores:vibranium_leggings', 'immersiveores:vibranium_boots'], Vulpus: ['immersiveores:vulpus_helmet', 'immersiveores:vulpus_chestplate', 'immersiveores:vulpus_leggings', 'immersiveores:vulpus_boots'], Enderium: ['immersiveores:enderium_helmet', 'immersiveores:enderium_chestplate', 'immersiveores:enderium_leggings', 'immersiveores:enderium_boots'] }" />

| Armure | Pièce à fournir | Points d'armure (ensemble complet) |
|---|---|---|
| <Item id="immersiveores:vibranium_chestplate" label="Vibranium" /> | pièce en nétherite | **33** |
| <Item id="immersiveores:vulpus_chestplate" label="Vulpus" /> | pièce en Vibranium | **46** |
| <Item id="immersiveores:enderium_chestplate" label="Enderium" /> | pièce en Vulpus | **60** |
| <Item id="minecraft:netherite_chestplate" label="Nétherite (pour comparer)" /> | | 20 |

### Effets des armures

Maintenez **Maj** sur l'infobulle d'une pièce pour voir ses effets en jeu.

| Effet | Vibranium | Vulpus | Enderium |
|---|---|---|---|
| Vitesse | I | II | III |
| Saut | I | II | III |
| Vision nocturne | ✔ | ✔ | ✔ |
| Marche sur la neige poudreuse | ✔ | ✔ | ✔ |
| Immunité au feu pour le joueur | | ✔ | ✔ |
| Immunité aux dégâts de chute | | ✔ | ✔ |
| Les piglins ne sont pas hostiles | | ✔ | ✔ |
| Ne jamais perdre la faim | | ✔ | ✔ |
| Les Endermen ne sont pas hostiles | | | ✔ |
| **Voler** | | | ✔ |

Armes, outils et armures du mod sont **incassables** et **insensibles au feu**.

## Armes et outils

Pour chaque minerai : épée, pioche, hache, pelle, houe, arc, bâton, armure de cheval, et **trois outils spéciaux** :

| Outil | Rôle |
|---|---|
| <Item id="immersiveores:vibranium_hammer" label="Marteau" /> | casse une **grande zone** d'un coup (de 3×3 à 7×7 selon le métal) |
| <Item id="immersiveores:vibranium_excavator" label="Excavatrice" /> | casse une zone, idéale pour déblayer |
| <Item id="immersiveores:vibranium_paxel" label="Paxel" /> | pioche, pelle et hache en un seul outil |

Les **épées** de Vulpus et d'Enderium enflamment les monstres touchés. Les **arcs** tirent plusieurs flèches à la fois (2, puis des flèches enflammées aux paliers supérieurs).

<RecipeTabs :groups="{ Vibranium: ['immersiveores:vibranium_sword', 'immersiveores:vibranium_pickaxe', 'immersiveores:vibranium_axe', 'immersiveores:vibranium_shovel', 'immersiveores:vibranium_hoe', 'immersiveores:vibranium_bow', 'immersiveores:vibranium_hammer', 'immersiveores:vibranium_excavator', 'immersiveores:vibranium_paxel', 'immersiveores:vibranium_stick', 'immersiveores:vibranium_horse_armor'], Vulpus: ['immersiveores:vulpus_sword', 'immersiveores:vulpus_pickaxe', 'immersiveores:vulpus_axe', 'immersiveores:vulpus_shovel', 'immersiveores:vulpus_hoe', 'immersiveores:vulpus_bow', 'immersiveores:vulpus_hammer', 'immersiveores:vulpus_excavator', 'immersiveores:vulpus_paxel', 'immersiveores:vulpus_stick', 'immersiveores:vulpus_horse_armor'], Enderium: ['immersiveores:enderium_sword', 'immersiveores:enderium_pickaxe', 'immersiveores:enderium_axe', 'immersiveores:enderium_shovel', 'immersiveores:enderium_hoe', 'immersiveores:enderium_bow', 'immersiveores:enderium_hammer', 'immersiveores:enderium_excavator', 'immersiveores:enderium_paxel', 'immersiveores:enderium_stick', 'immersiveores:enderium_horse_armor'] }" />

## Déroulé conseillé

1. **Monde normal** : descendez sous Y = 0 (mines, grottes profondes) et minez le <Item id="immersiveores:vibranium_ore" label="Vibranium" /> avec une pioche en nétherite.
2. Forgez l'armure en **Vibranium** à partir de votre nétherite.
3. **Nether** : le <Item id="immersiveores:vulpus_ore" label="Vulpus" /> (pioche Vibranium), puis l'armure en **Vulpus**.
4. **End** : l'<Item id="immersiveores:enderium_ore" label="Enderium" /> (pioche Vulpus), puis l'armure en **Enderium**.

Voir aussi : [Donjons et difficulté](Donjons-et-Difficulte.md).
