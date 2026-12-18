# Élevage, expéditions et fossiles

## Élevage et œufs

<Feature img="https://cdn.modrinth.com/data/ItmVb4zY/images/1b0d8f428d60b6c77ab44546f88da28f74f65303_350.webp" caption="Un œuf dans un bloc de pâturage (mod Cobbreeding)" title="Des œufs à faire éclore">

Le mod **Cobbreeding** ajoute l'élevage de Pokémon : vous obtenez des **œufs**, qui éclosent **en marchant** avec eux dans votre équipe. Les quêtes du chapitre « Élevage » suivent le parcours : récupérer un œuf, première éclosion, **10** éclosions (Éleveur), **50** éclosions (Maître éleveur), échanger un Pokémon avec un autre joueur, cuisiner du Poké Bait.

</Feature>

<Feature icon="cobblemon:pasture" title="Le pâturage">

Posez un **bloc de pâturage** et placez-y vos Pokémon : avec **Pasture Loot**, ils rapportent du **butin selon leur type**, et **SafePastures** les protège pendant qu'ils broutent.

Pour le fabriquer : **5 planches** (de n'importe quel bois), **2 blés**, **1 entonnoir** et **1 PC**.

<Recipe id="cobblemon:pasture" />

</Feature>

Le groupe d'œuf et la nature peuvent être orientés par les **baies du Poké Bait** ([Capture, appâts et shiny](Capture-Appats-Shiny.md)). Les recettes se consultent en jeu avec **JEI** et dans la **Cobblepedia** ([guides en jeu](Telephone-PokeNav-Guides.md)).

## Les expéditions

<Feature img="https://cdn.modrinth.com/data/HtRy1shF/images/bea23f7e67bb385ce6966fabd5f6525ec97a636a_350.webp" caption="Les cinq tableaux d'expédition, du cuivre à la nétherite (mod Cobblemon Expeditions)" title="Le Tableau d'Expédition">

Avec **Cobblemon Expeditions**, vous **envoyez des Pokémon en mission** pendant quelques minutes (ou heures). Ils reviennent avec du **butin** : Poké Balls, bonbons d'expérience, soins, baies, minerais…

Fabriquez un tableau, posez-le, puis faites un **clic droit** dessus : choisissez une expédition (forêt, rivage, grottes, volcan, plongée, ruines gelées…), les Pokémon à envoyer, et lancez-la.

</Feature>

<Feature img="https://cdn.modrinth.com/data/HtRy1shF/images/1638d53e05f679b9cf364c8fbb45911f625a75f1_350.webp" caption="L'écran du tableau : expéditions, équipe envoyée, chances de succès" title="Préparer une expédition">

- **Réussir :** la chance dépend de la **puissance** de vos Pokémon et de leurs **types** : un type adapté réduit les dangers (le Feu ou l'Eau contre la chaleur, l'Acier contre les éboulements…).
- Un Pokémon en expédition ne peut pas servir en combat, et un Pokémon épuisé (fatigue) ne peut plus partir.
- **Progresser :** chaque expédition donne de l'**expérience de rang**. Le rang débloque de nouveaux emplacements (1 au départ, plus aux rangs 8 et 18) et des expéditions plus difficiles, jusqu'aux **observations légendaires**.

</Feature>

### Fabriquer un tableau

Le tableau s'améliore : cuivre, fer, or, diamant, puis nétherite. Chaque palier se fabrique avec le tableau précédent.

<RecipeTabs :groups="{ Cuivre: ['cobblemon_expeditions:copper_expedition_board'], Fer: ['cobblemon_expeditions:iron_expedition_board'], Or: ['cobblemon_expeditions:gold_expedition_board'], Diamant: ['cobblemon_expeditions:diamond_expedition_board'], Nétherite: ['cobblemon_expeditions:netherite_expedition_board'] }" />

## Fossiles et paléontologue

<Feature img="https://cdn.modrinth.com/data/tbBs6vYE/images/816a2725eb010f5ea8bc07c036fa912ce0323b49_350.webp" caption="Le Paléontologue à son poste de travail (mod Cobblemon: Paleontology)" title="Le Paléontologue">

*Cobblemon: Paleontology* ajoute un villageois, le **Paléontologue**, qui s'installe dans des laboratoires de recherche et vous aide à obtenir des fossiles rares.

</Feature>

### La table de laboratoire

<Feature icon="cobblemon_paleontologist:lab_table" title="Le poste de fouille">

C'est le poste de travail du Paléontologue, et le vôtre. Elle lance un petit **mini-jeu de fouille** sur une **concrétion** de fossile : on dégage le fossile avec des **pinceaux** et des **burins**.

<Recipe id="cobblemon_paleontologist:lab_table" />

</Feature>

Les outils existent en fer, en diamant et en nétherite : plus le matériau est avancé, plus la fouille est simple.

<RecipeTabs :groups="{ Pinceaux: ['cobblemon_paleontologist:iron_brush', 'cobblemon_paleontologist:diamond_brush', 'cobblemon_paleontologist:netherite_brush'], Burins: ['cobblemon_paleontologist:iron_chisel', 'cobblemon_paleontologist:diamond_chisel', 'cobblemon_paleontologist:netherite_chisel'] }" />

### Faire revivre un fossile

Il faut **trois blocs** de **Cobblemon**, qui forment ensemble la machine de résurrection : l'**analyseur de fossiles**, le **moniteur de données** et le **réservoir de restauration**. Les fossiles se placent dans l'analyseur ; la machine fait ensuite revenir le Pokémon.

<RecipeTabs :groups="{ 'Analyseur de fossiles': ['cobblemon:fossil_analyzer'], 'Moniteur de données': ['cobblemon:monitor'], 'Réservoir de restauration': ['cobblemon:restoration_tank'] }" />

Une quête liée se trouve dans le chapitre « Explorateur ».

## Le tuteur de capacités

Voir [Objets, CT et boutiques](Objets-CT-Boutiques.md#le-tuteur-de-capacites).
