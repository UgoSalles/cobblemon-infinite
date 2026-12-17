# Minerais et armures

Le mod **Immersive Ores** (1.2.1) ajoute trois minerais, **un par dimension**, et toute une gamme d'armes, d'outils et d'armures plus puissants que la nétherite. Au début, ce sera difficile. Mais il suffit de miner un peu : on ne joue pas qu'aux Pokémon, on fait aussi du Minecraft !

> Tout ce qui suit est **lu dans les fichiers du mod et dans le pack** (recettes, génération, textes). Les points marqués « à confirmer » n'ont pas été testés en jeu. Cette gamme n'existe que dans l'édition « Infinite ».

## Les trois minerais

| Minerai | Dimension | Hauteur | Pour le casser | Génération |
|---|---|---|---|---|
| **Vibranium** | Monde normal | **sous Y = 0** (de -60 à 0), dans la roche profonde (deepslate) uniquement | pioche en **nétherite** ou mieux | 7 veines de 5 blocs par tronçon de monde |
| **Vulpus** | Nether | de Y = 0 à 125 (toutes hauteurs utiles) | pioche en **Vibranium** ou mieux | 6 veines par tronçon |
| **Enderium** | End | de Y = 0 à 125 | pioche en **Vulpus** | 5 veines par tronçon |

Des **géodes** rares existent aussi pour chacun des trois minerais.

**Obtenir des lingots :** le minerai donne du **minerai brut** (avec Toucher de soie, le bloc de minerai). On le fond (four) en lingot ; neuf pépites donnent un lingot, neuf lingots un bloc, et inversement.

> **Astuce :** une fois les minerais repérés, la [récolte rapide](Confort-et-Voyage.md#récolte-rapide) (Ultimine) fait gagner beaucoup de temps sur les veines.

## La chaîne d'armures

Chaque armure se fabrique **à l'établi** avec la **même pièce du palier précédent au centre**, entourée de lingots du nouveau minerai :

```
Casque : lingot lingot lingot        Plastron : lingot [pièce] lingot
         lingot [pièce] lingot                   lingot lingot lingot
                                                 lingot lingot lingot
Jambières : lingot lingot lingot     Bottes :   (vide)
            lingot [pièce] lingot               lingot (vide) lingot
            lingot (vide) lingot                lingot [pièce] lingot
```

**Nétherite › Vibranium › Vulpus › Enderium**

| Armure | Pièce au centre | Lingots | Points d'armure (ensemble complet) |
|---|---|---|---|
| Vibranium | pièce en nétherite | Vibranium | **33** |
| Vulpus | pièce en Vibranium | Vulpus | **46** |
| Enderium | pièce en Vulpus | Enderium | **60** |
| *(nétherite, pour comparer)* | | | *20* |

### Enchantements conservés (à confirmer)

Le code du mod **copie les enchantements, le nom et l'ornement** de la pièce du palier précédent sur la nouvelle pièce (lu dans le code, **non testé en jeu**). Vous n'avez donc normalement pas besoin de réenchanter l'armure à chaque palier : chaque palier vous rend plus fort pour le suivant. **Les armes et outils ne suivent pas cette règle** : ils se fabriquent avec des lingots et des bâtons, sans pièce précédente, et sont à réenchanter.

### Effets des armures

D'après les infobulles et le code du mod (appuyer sur **Maj** dans l'infobulle pour le détail) :

| Effet | Vibranium | Vulpus | Enderium |
|---|---|---|---|
| Vitesse | I | II | III |
| Saut | I | II | III |
| Vision nocturne | oui | oui | oui |
| Marche sur la neige poudreuse | oui | oui | oui |
| Immunité au feu pour le joueur | | oui | oui |
| Immunité aux dégâts de chute | | oui | oui |
| Les piglins ne sont pas hostiles | | oui | oui |
| Ne jamais perdre la faim | | oui | oui |
| Les Endermen ne sont pas hostiles | | | oui |
| **Voler** | | | oui |

Les armures, armes et outils du mod sont aussi annoncés **incassables** et **insensibles au feu** (infobulle du mod).

> **À savoir :** l'armure d'Enderium permet de **voler** (option du mod activée dans ce pack). Si cet effet est modifié sur le serveur, cette page sera mise à jour.

## Armes et outils

Pour chaque minerai : épée, pioche, hache, pelle, houe, arc, ainsi que **trois outils spéciaux** :

| Outil | Recette (ingots, blocs et bâtons du même métal) | Rôle |
|---|---|---|
| **Marteau** | 2 blocs + 1 lingot en haut, 2 bâtons | casse une zone (3×3, 5×5 ou 7×7 selon les infobulles) |
| **Excavatrice** | 1 lingot, 2 blocs + 1 bâton, 1 bâton | casse une zone (surtout pour déblayer) |
| **Paxel** | pioche + pelle + hache, 2 bâtons | un outil à tout faire |

- Les **bâtons** du métal se fabriquent avec deux lingots.
- **Épées** de Vulpus et d'Enderium : elles **mettent le feu** aux monstres touchés.
- **Arcs** : tir de plusieurs flèches à la fois (2, puis des flèches enflammées aux paliers supérieurs).
- Les **armures de cheval** existent pour les trois métaux (4 lingots, de la laine, etc., voir JEI).
- Les recettes complètes sont dans **JEI** : survolez le lingot et appuyez sur **U**.

> Le pack ne contient plus de **Simplest Hammers** : Immersive Ores a ses propres marteaux et excavatrices.
> Les marteaux et excavatrices ne cassent pas les blocs **protégés** des monuments ni des villages ; à confirmer en jeu avec les protections du serveur ([Serveur et règles](Serveur-et-Regles.md)).

## Déroulé conseillé

1. **Monde normal** : descendez sous Y = 0 (mines, grottes profondes), minez le Vibranium avec une pioche en nétherite.
2. Forgez l'armure en **Vibranium** à partir de votre nétherite.
3. **Nether** : le Vulpus (pioche Vibranium), puis l'armure en **Vulpus**.
4. **End** : l'Enderium (pioche Vulpus), puis l'armure en **Enderium**.

Voir aussi : [Donjons et difficulté](Donjons-et-Difficulte.md).
