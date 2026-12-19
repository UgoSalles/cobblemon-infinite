# Objets, CT et boutiques

## Les boutiques

<div class="flow small">
<Tile i="/ic/diamond_sword.png"><b>Battez</b> Dresseurs et Pokémon sauvages</Tile>
<Tile i="cobblemon:relic_coin"><b>Gagnez</b> Des PokéDollars</Tile>
<Tile i="cobblemon:poke_ball"><b>Dépensez</b> Pokémarts, marchands et villageois</Tile>
</div>

<div class="shots">
<figure><img src="https://cdn.modrinth.com/data/IqCPvv9e/images/28d553fdd62b54ab920fdd53e030ebb4b2f178af_350.webp" alt="Pokémart de Kanto" loading="lazy" /><figcaption>Pokémart de Kanto</figcaption></figure>
<figure><img src="https://cdn.modrinth.com/data/s7N7AsqL/images/aad21d9e40ec54c6f0e239bf838ed9862c858923.png" alt="Le menu d'une boutique" loading="lazy" /><figcaption>Le menu d'une boutique</figcaption></figure>
<figure><img src="https://cdn.modrinth.com/data/ifw9j2BM/images/b0d77b84362265bd5dbbde20f7c05e73c9ef25f1_350.webp" alt="Un marchand" loading="lazy" /><figcaption>Un marchand</figcaption></figure>
</div>

### Les rayons

<div class="slots">
<Item id="cobblemon:poke_ball" label="Poké Balls" :size="40" />
<Item id="cobblemon:exp_candy_l" label="Expérience" :size="40" />
<Item id="/ic/potion.png" label="Soins et PP" :size="40" />
<Item id="cobblemon:oran_berry" label="Appâts et baies" :size="40" />
<Item id="/ic/warp_scroll.png" label="Déplacement" :size="40" />
<Item id="/ic/beef_stew.png" label="Nourriture" :size="40" />
<Item id="cobblemon-cards:leather_binder" label="Cartes" :size="40" />
</div>

### Ce qui ne se vend pas

<div class="slots no">
<Item id="cobblemon:master_ball" label="Master Ball" :size="40" />
<Item id="/ic/shinycard.png" label="Shiny Card" :size="40" />
<Item id="/ic/red_orb.png" label="Objets de légendaires" :size="40" />
</div>

## Où trouver quoi

<div class="tiles">
<Tile i="cobblemon:master_ball" h="Combat-Formes-Raids#la-tour-de-combat"><b>Master Ball</b> Tour de combat, quêtes de fin</Tile>
<Tile i="cobblemon:relic_coin"><b>Villageois</b> Échanges payés en PokéDollars ; une émeraude se revend 300 à un marchand</Tile>
<Tile i="/ic/shinycard.png" h="Combat-Formes-Raids#la-tour-de-combat"><b>Shiny Card</b> Fin de 5 chapitres, Tour</Tile>
<Tile i="/ic/mega_bracelet.png" h="Combat-Formes-Raids"><b>Méga</b> Quêtes, coffres, Tour</Tile>
<Tile i="/ic/red_orb.png" h="Legendaires"><b>Objets de légendaires</b> Monuments, Tour</Tile>
<Tile i="/ic/rare_candy.png"><b>Bonbons rares</b> Quêtes, récompenses</Tile>
<Tile i="immersiveores:enderium_chestplate" h="Minerais-et-Armures"><b>Armures fortes</b> À forger</Tile>
</div>

## Le butin dans le monde

<div class="tiles">
<Tile i="minecraft:chest"><b>Coffres</b> Chaque joueur a son propre contenu</Tile>
<Tile i="/ic/loot_ball.png"><b>Loot Balls</b> Des Balls au sol, à ramasser</Tile>
<Tile i="cobblemon:black_belt"><b>Pokémon vaincus</b> Ils laissent des objets</Tile>
</div>

## Les CT

<div class="flow small">
<Tile i="minecraft:chest"><b>Trouver</b> Coffres, Pokécentres, Pokémon</Tile>
<Tile i="simpletms:tm_blank"><b>Fabriquer</b> Une CT vierge</Tile>
<Tile i="simpletms:machine_tm"><b>Graver</b> Avec la TM Machine</Tile>
<Tile i="simpletms:case_tm"><b>Ranger</b> Dans un étui</Tile>
</div>

<div class="shots">
<figure><img src="https://cdn.modrinth.com/data/yFqR0DNc/images/53951c53dedc5b95074bb16d8f5dcb6cd0548ac6.png" alt="La TM Machine" loading="lazy" /><figcaption>La TM Machine</figcaption></figure>
<figure><img src="https://cdn.modrinth.com/data/yFqR0DNc/images/fed220fd3d49bd1c56feda3bff06b7e54c4134a7_350.webp" alt="Apprendre une CT" loading="lazy" /><figcaption>Apprendre une CT</figcaption></figure>
</div>

<RecipeTabs :groups="{ 'CT vierge': ['simpletms:tm_blank_echo_shard', 'simpletms:tm_blank_netherite_block'], 'DT vierge': ['simpletms:tr_blank'], 'TM Machine': ['simpletms:machine_tm'], 'Étuis': ['simpletms:case_tm', 'simpletms:case_tr'] }" />

## Le tuteur de capacités

<Feature img="https://cdn.modrinth.com/data/1AYwVfn9/images/3060c3b0aa575148d4559482f70ce177df197083_350.webp" title="Près des villages">

Il apprend les capacités que le niveau ne donne pas. Il se paie en **Bonbons rares**.

<div class="price"><Icon id="/ic/rare_candy.png" :size="34" /><b>16</b><span>par capacité</span></div>
<div class="price"><Icon id="/ic/rare_candy.png" :size="34" /><b>32</b><span>par ancienne capacité (CS)</span></div>

</Feature>
