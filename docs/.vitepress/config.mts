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
    socialLinks: [{ icon: 'github', link: 'https://github.com/UgoSalles/cobblemon-infinite' }],
    nav: [
      { text: 'Accueil', link: '/' },
      { text: 'Premiers pas', link: '/Premiers-pas' },
      { text: 'Où trouver chaque Pokémon', link: '/Pokemon' },
      { text: 'Légendaires', link: '/Legendaires' }
    ],
    sidebar: [
  {
    "text": "Accueil",
    "link": "/"
  },
  {
    "text": "Aventure",
    "items": [
      {
        "text": "Premiers pas",
        "link": "/Premiers-pas"
      },
      {
        "text": "Kanto et arènes",
        "link": "/Kanto-et-Arenes"
      },
      {
        "text": "Combat, formes et raids",
        "link": "/Combat-Formes-Raids"
      },
      {
        "text": "Légendaires",
        "link": "/Legendaires"
      }
    ]
  },
  {
    "text": "Monde et équipement",
    "items": [
      {
        "text": "Donjons et difficulté",
        "link": "/Donjons-et-Difficulte"
      },
      {
        "text": "Minerais et armures",
        "link": "/Minerais-et-Armures"
      }
    ]
  },
  {
    "text": "Pokémon",
    "items": [
      {
        "text": "Capture, appâts et shiny",
        "link": "/Capture-Appats-Shiny"
      },
      {
        "text": "Élevage, expéditions, fossiles",
        "link": "/Elevage-Expeditions-Fossiles"
      },
      {
        "text": "Où trouver chaque Pokémon",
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
        "text": "Objets, CT et boutiques",
        "link": "/Objets-CT-Boutiques"
      },
      {
        "text": "Cartes, arcade et cuisine",
        "link": "/Cartes-Arcade-Cuisine"
      },
      {
        "text": "Téléphone, PokéNav, guides",
        "link": "/Telephone-PokeNav-Guides"
      },
      {
        "text": "Confort et voyage",
        "link": "/Confort-et-Voyage"
      }
    ]
  },
  {
    "text": "Serveur",
    "items": [
      {
        "text": "Serveur et règles",
        "link": "/Serveur-et-Regles"
      },
      {
        "text": "Les mods du pack",
        "link": "/Les-mods"
      },
      {
        "text": "Aide et FAQ",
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
