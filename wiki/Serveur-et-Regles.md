# Serveur et règles

## Ce qui est protégé

- **Monuments de légendaires** (Legendary Monuments et ses extensions) : on n'y **casse**, n'y **pose** et n'y **fait exploser** aucun bloc en survie ou en aventure. Le dojo, les deux villages entiers, le portail de la Distorsion, les lieux Thalic et le Hall des Origines sont compris. Détails : [Légendaires](Legendaires.md#protection-des-monuments).
- Trois lieux de **récolte** de monuments restent cassables : `distortion_nexus`, `dyna_tree`, `frost_carrot`.
- Les **coffres** des monuments restent ouvrables ; avec **Lootr**, chacun a son contenu.
- **Villes de Kanto** et structures de Cobblemon Cities & Structures : se comportent comme des structures normales (à confirmer en jeu ; demandez à un administrateur si un lieu précis est protégé).

## Vos constructions : les claims

Le mod **Open Parties and Claims** permet de **réserver des zones** (claims) et de former des **groupes** (parties) : les blocs et coffres de votre zone sont protégés des autres joueurs, sauf ceux que vous invitez. L'interface s'ouvre depuis le jeu (touche réglable dans Options > Contrôles) et se couple à la carte Xaero.

Pour une grande construction (une cité, une base), **réservez la zone avant de bâtir**.

## Pour les administrateurs

- **Sauvegardes planifiées** (*Simple Backups*) et **pré-génération du monde** (*Chunky*) avant l'ouverture du serveur.
- **Carte web** (*BlueMap*) du monde.
- Densité de Pokémon réglée à **0,6** et distance de simulation réduite (8) pour la charge serveur ; `/spark health` pour surveiller.
- Après une mise à jour d'un mod de monuments (Legendary Monuments, Hoen Prism, Legendary Structures), le datapack de protection est **régénéré** pour ne pas remettre d'anciennes versions des structures.

Commandes utiles :

```text
/locate structure legendarymonuments:spear_pillar
/give @s legendarymonuments:sanctuary_block
```

La première retrouve la structure (ici le Pilier de la Lance) ; la seconde donne à un administrateur le bloc de protection pour une structure déjà générée (clic droit pour le régler).

## À savoir en jeu commun

- Les quêtes, la Tour de combat et les récompenses sont **par joueur**.
- Chaque joueur doit pouvoir vivre au moins une invocation de chaque légendaire : ne détruisez pas les piédestaux des monuments (ils sont de toute façon protégés).
- Les coffres de structures sont **personnels** grâce à Lootr.

## Problèmes connus

- Quatre tables de butin des tours du dojo ne se chargent pas (objet `cobblemon:black_apricorn_sprout` inconnu). Concerne le contenu d'Urshifu.
- Textures des yeux du Magicarpe Alpha.
- Caninos de Hisui : affichage à surveiller ([Aide et FAQ](Aide-et-FAQ.md)).
