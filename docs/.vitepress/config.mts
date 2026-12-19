import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'fr-FR',
  title: 'Cobblemon Infinite',
  description: 'Le guide complet du modpack Cobblemon Infinite : donjons, armures, Kanto, légendaires, et où trouver chaque Pokémon.',
  base: '/cobblemon-infinite/',
  cleanUrls: true,
  head: [['link', { rel: 'icon', href: '/cobblemon-infinite/favicon.png' }]],
  markdown: { image: { lazyLoading: true } },
  themeConfig: {
    logo: '/favicon.png',
    footer: { message: 'Guide non officiel du modpack Cobblemon Infinite. Pokémon est une marque de Nintendo / Creatures Inc. / GAME FREAK inc.' },
    nav: [
  {
    "text": "Accueil",
    "link": "/"
  },
  {
    "text": "Installation",
    "link": "/Installation"
  },
  {
    "text": "Aventure",
    "items": [
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/poke_balls/poke_ball.png\" alt=\"\" />Premiers pas",
        "link": "/Premiers-pas"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemonpokemonbadges/item/boulder_badge.png\" alt=\"\" />Kanto et arènes",
        "link": "/Kanto-et-Arenes"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/held_items/ability_shield.png\" alt=\"\" />Combat, formes et raids",
        "link": "/Combat-Formes-Raids"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/poke_balls/beast_ball.png\" alt=\"\" />Légendaires",
        "link": "/Legendaires"
      }
    ]
  },
  {
    "text": "Monde et équipement",
    "items": [
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/minecraft/item/iron_sword.png\" alt=\"\" />Donjons et difficulté",
        "link": "/Donjons-et-Difficulte"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/immersiveores/item/vibranium_ingot.png\" alt=\"\" />Minerais et armures",
        "link": "/Minerais-et-Armures"
      }
    ]
  },
  {
    "text": "Pokémon",
    "items": [
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/poke_balls/great_ball.png\" alt=\"\" />Capture, appâts et shiny",
        "link": "/Capture-Appats-Shiny"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/berries/eggant_berry.png\" alt=\"\" />Élevage, expéditions, fossiles",
        "link": "/Elevage-Expeditions-Fossiles"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/poke_balls/ultra_ball.png\" alt=\"\" />Où trouver chaque Pokémon",
        "link": "/Pokemon"
      },
      {
        "text": "Génération 1",
        "link": "/Pokemon-Generation-1"
      },
      {
        "text": "Génération 2",
        "link": "/Pokemon-Generation-2"
      },
      {
        "text": "Génération 3",
        "link": "/Pokemon-Generation-3"
      },
      {
        "text": "Génération 4",
        "link": "/Pokemon-Generation-4"
      },
      {
        "text": "Génération 5",
        "link": "/Pokemon-Generation-5"
      },
      {
        "text": "Génération 6",
        "link": "/Pokemon-Generation-6"
      },
      {
        "text": "Génération 7",
        "link": "/Pokemon-Generation-7"
      },
      {
        "text": "Génération 8",
        "link": "/Pokemon-Generation-8"
      },
      {
        "text": "Génération 9",
        "link": "/Pokemon-Generation-9"
      }
    ]
  },
  {
    "text": "Objets et confort",
    "items": [
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/poke_balls/master_ball.png\" alt=\"\" />Objets, CT et boutiques",
        "link": "/Objets-CT-Boutiques"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/poke_balls/luxury_ball.png\" alt=\"\" />Cartes et cuisine",
        "link": "/Cartes-et-Cuisine"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon_smartphone/item/black_smartphone.png\" alt=\"\" />Téléphone, PokéNav, guides",
        "link": "/Telephone-PokeNav-Guides"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/minecraft/item/iron_pickaxe.png\" alt=\"\" />Confort et voyage",
        "link": "/Confort-et-Voyage"
      }
    ]
  },
  {
    "text": "Le pack",
    "items": [
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/poke_balls/premier_ball.png\" alt=\"\" />Règles du serveur",
        "link": "/Regles"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/black_apricorn.png\" alt=\"\" />Les mods du pack",
        "link": "/Les-mods"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/poke_balls/heal_ball.png\" alt=\"\" />Aide et FAQ",
        "link": "/Aide-et-FAQ"
      }
    ]
  }
],
    sidebar: [
  {
    "text": "Accueil",
    "link": "/"
  },
  {
    "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon_smartphone/item/red_smartphone.png\" alt=\"\" />Installation",
    "link": "/Installation"
  },
  {
    "text": "Aventure",
    "items": [
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/poke_balls/poke_ball.png\" alt=\"\" />Premiers pas",
        "link": "/Premiers-pas"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemonpokemonbadges/item/boulder_badge.png\" alt=\"\" />Kanto et arènes",
        "link": "/Kanto-et-Arenes"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/held_items/ability_shield.png\" alt=\"\" />Combat, formes et raids",
        "link": "/Combat-Formes-Raids"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/poke_balls/beast_ball.png\" alt=\"\" />Légendaires",
        "link": "/Legendaires"
      }
    ]
  },
  {
    "text": "Monde et équipement",
    "items": [
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/minecraft/item/iron_sword.png\" alt=\"\" />Donjons et difficulté",
        "link": "/Donjons-et-Difficulte"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/immersiveores/item/vibranium_ingot.png\" alt=\"\" />Minerais et armures",
        "link": "/Minerais-et-Armures"
      }
    ]
  },
  {
    "text": "Pokémon",
    "items": [
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/poke_balls/great_ball.png\" alt=\"\" />Capture, appâts et shiny",
        "link": "/Capture-Appats-Shiny"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/berries/eggant_berry.png\" alt=\"\" />Élevage, expéditions, fossiles",
        "link": "/Elevage-Expeditions-Fossiles"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/poke_balls/ultra_ball.png\" alt=\"\" />Où trouver chaque Pokémon",
        "link": "/Pokemon"
      },
      {
        "text": "Génération 1",
        "link": "/Pokemon-Generation-1"
      },
      {
        "text": "Génération 2",
        "link": "/Pokemon-Generation-2"
      },
      {
        "text": "Génération 3",
        "link": "/Pokemon-Generation-3"
      },
      {
        "text": "Génération 4",
        "link": "/Pokemon-Generation-4"
      },
      {
        "text": "Génération 5",
        "link": "/Pokemon-Generation-5"
      },
      {
        "text": "Génération 6",
        "link": "/Pokemon-Generation-6"
      },
      {
        "text": "Génération 7",
        "link": "/Pokemon-Generation-7"
      },
      {
        "text": "Génération 8",
        "link": "/Pokemon-Generation-8"
      },
      {
        "text": "Génération 9",
        "link": "/Pokemon-Generation-9"
      }
    ]
  },
  {
    "text": "Objets et confort",
    "items": [
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/poke_balls/master_ball.png\" alt=\"\" />Objets, CT et boutiques",
        "link": "/Objets-CT-Boutiques"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/poke_balls/luxury_ball.png\" alt=\"\" />Cartes et cuisine",
        "link": "/Cartes-et-Cuisine"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon_smartphone/item/black_smartphone.png\" alt=\"\" />Téléphone, PokéNav, guides",
        "link": "/Telephone-PokeNav-Guides"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/minecraft/item/iron_pickaxe.png\" alt=\"\" />Confort et voyage",
        "link": "/Confort-et-Voyage"
      }
    ]
  },
  {
    "text": "Le pack",
    "items": [
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/poke_balls/premier_ball.png\" alt=\"\" />Règles du serveur",
        "link": "/Regles"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/black_apricorn.png\" alt=\"\" />Les mods du pack",
        "link": "/Les-mods"
      },
      {
        "text": "<img class=\"sb-ic\" src=\"/cobblemon-infinite/img/tex/cobblemon/item/poke_balls/heal_ball.png\" alt=\"\" />Aide et FAQ",
        "link": "/Aide-et-FAQ"
      }
    ]
  }
],
    outline: { level: [2, 3], label: 'Sur cette page' },
    docFooter: { prev: 'Page précédente', next: 'Page suivante' },
    darkModeSwitchLabel: 'Thème',
    lightModeSwitchTitle: 'Passer au thème clair',
    darkModeSwitchTitle: 'Passer au thème sombre',
    sidebarMenuLabel: 'Menu',
    returnToTopLabel: 'Retour en haut',
    skipToContentLabel: 'Aller au contenu',
    notFound: { title: 'Page introuvable', quote: 'Cette page n\'existe pas.', linkText: 'Retour à l\'accueil' },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Rechercher', buttonAriaLabel: 'Rechercher' },
          modal: {
            displayDetails: 'Afficher les détails',
            resetButtonTitle: 'Effacer',
            backButtonTitle: 'Fermer',
            noResultsText: 'Aucun résultat pour',
            footer: { selectText: 'choisir', navigateText: 'naviguer', closeText: 'fermer' }
          }
        }
      }
    }
  }
})
