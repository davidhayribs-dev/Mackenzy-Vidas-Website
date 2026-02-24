
export type Language = 'en' | 'fr';

export const translations = {
  en: {
    nav: {
      artist: "The Artist",
      artworks: "Art Works",
      exhibitions: "Exhibitions",
      artifacts: "Shop",
      oracle: "The Oracle",
      contact: "Contact",
      home: "Mackenzy",
      printing: "Printmaking",
      media: "Media",
      expo: "Expo d'Art"
    },
    hero: {
      subtitle: "Visual Artist & Spatialist",
      description: "Curating the tension between physical matter and digital absence. Exploring texture through monochromatic discipline.",
      cta: "Enter the Archive",
      discovery: "Discovery",
      visualArtist: "Visual Artist",
      mackOfManyTrades: "Welcome to My World"
    },
    about: {
      manifesto: "About",
      bio1: "With a focus on illustration, painting, and printmaking, art therapy in early childhood ignited her passion for creativity. Mackenzy Vida is a visual artist from Treaty 4 Regina, SK. Her love for accessible art shines in workshops, leading community art projects, and transforming spaces with whimsical murals.",
      quote: "Through expressive linework, Vida is exploring her practice as an emerging francophone artist on the prairies.",
      bio2: "Graduate of the University of Regina in Visual Arts, Vida is a member of SK Printmakers and Sask Queer Entrepreneurs + Professionals, and Fierté d'entreprendre. To share your art is an act of vulnerability.",
      memberships: {
        printmakers: "SK Printmakers Member",
        queer: "Sask Queer Entrepreneurs"
      },
      location: "Location",
      recognition: "Recent Recognition",
      residency: "Barcelona Engraving Studio Residency",
      certificate: "Certificate from Comité FrancoQueer de l'Ouest, Oser avec Fierté",
      support: "Support: Creative Saskatchewan (2025), Conseil culturel (2025, 2024), SK Arts (2025, 2024)"
    },
    gallery: {
      index: "Gallery",
      title: "Art Works",
      illustration: {
        name: "Illustration",
        desc: "Leaning into expressive linework, her style is recognized through shaky sketches and playful drawings."
      },
      painting: {
        name: "Painting",
        desc: "Exploration of colour through mediums like acrylic and spray paint"
      },
      mural: {
        name: "Murals",
        desc: "Transforming spaces from inside and out with large-scale whimsical compositions."
      },
      printmaking: {
        name: "Printmaking",
        desc: "Working primarily in screen printing, previous studies include intaglio engraving, photo etchings, and letterpress printmaking. Attended the Barcelona Engraving Studio (2024)."
      },
      viewCollection: "View Collection",
      inquire: "Inquire for Acquisition",
      collected: "Collected"
    },
    exhibitions: {
      history: "Engagement History",
      title: "Selected Exhibitions",
      desc: "Group + solo exhibitions",
      internal: "Photo Credit",
      archive: "Photos by Rammy Sohal, 2022",
      cv: "Request Full Artist CV",
      status: {
        upcoming: "upcoming",
        current: "current",
        past: "past"
      },
      items: [
        {
          id: '1',
          title: "Remember to try again // N'oubliez pas d'essayer à nouveau",
          location: 'QEII Gallery, Regina, SK',
          date: '2026',
          status: 'upcoming'
        },
        {
          id: '2',
          title: 'Overlap (with SK Printmakers)',
          location: 'Station Arts Centre, Rosthern, SK',
          date: '2025',
          status: 'upcoming'
        },
        {
          id: '3',
          title: "Soirée d’Art: Exposition d'art émergent fransaskois",
          location: 'La Cité, Regina, SK',
          date: '2025',
          status: 'upcoming'
        },
        {
          id: '4',
          title: 'Echoes from the Land',
          location: 'Dunlop Art Gallery, Regina, SK',
          date: '2024',
          status: 'current'
        },
        {
          id: '5',
          title: 'STUFF of Printmaking',
          location: 'Art Gallery of Regina, SK',
          date: '2024',
          status: 'past'
        },
        {
          id: '6',
          title: 'FROST Festival: Artist Talk & Exhibition',
          location: 'Regina, SK',
          date: '2023',
          status: 'past'
        },
        {
          id: '7',
          title: 'Flatgrafika: 2nd Printmaking Symposium',
          location: 'Saskatoon, SK',
          date: '2022',
          status: 'past'
        }
      ]
    },
    store: {
      title: "Shop",
      subtitle: "",
      access: "Artist Access",
      close: "Close System",
      inquire: "Inquire Within",
      commissions: "Bespoke Commissions",
      commissions_desc: "Direct collaborative sessions for unique physical or sonic manifestations. Limited availability for Q3 2024.",
      acquire: "Acquire Artifact",
      indexing: "Indexing Void...",
      verified: "Neural Link: Verified",
      restricted: "Neural Link: Restricted",
      negotiating: "Negotiating Link...",
      archival: "Archival Mode",
      comingSoon: "Coming Soon"
    },
    oracle: {
      version: "Digital Consciousness v3.1",
      title: "The Oracle",
      desc: "A collaborative interface synthesized from Mackenzy's archival journals and sonic frequencies.",
      init: "Frequency established. I am The Oracle—the digital residue of Mackenzy's creative process. Offer a concept, and I shall refract it through the void.",
      placeholder: "Inquire with the shadow...",
      synthesizing: "Synthesizing...",
      input: "Input Source",
      refraction: "Refraction",
      power: "Powered by Gemini | Mackenzy Synthesis Engine 2.5"
    },
    contact: {
      join: "Join the Collective",
      email: "YOUR EMAIL",
      subscribe: "Sub",
      welcome: "Welcome to the void.",
      rights: "All rights reserved in the void."
    },
    contactForm: {
      title: "Contact",
      subtitle: "Please allow 1-2 business days for a response",
      name: "Name",
      email: "Email",
      message: "Message",
      submit: "send",
      sending: "Transmitting...",
      success: "Transmission Received.",
      error: "Transmission Failed. The void is silent."
    },
    printing: {
      back: "Back to Gallery",
      title: "The STUFF of Printmaking",
      subtitle: "Featured at the Art Gallery of Regina as part of an exhibition with SK Printmakers",
      learnMore: "Learn More",
      exhibitionTitle: "Collaborative Printmaking Exhibition",
      exhibitionDesc: "Echoes from This Land: Visioning and Revisiting the Truth & Reconciliation 94 Recommendations fostered a collaborative experience that provided artists and creators from Indigenous and non-Indigenous communities of different backgrounds, ages, genders, ethnicities, abilities, incomes, nationhood, and nationality with a forum to openly discuss and better understand the findings of the Truth and Reconciliation Commission and the 94 Calls to Action.",
      process: "Process",
      processTitle: "Behind the scenes & process"
    },
    media: {
      title: "Press & Media",
      section: "The Archive",
      item1: {
        title: "Visual Art Zines (French and English)",
        desc: "Join Mackenzy as she explores the vibrant world of zines — handmade mini-magazines that blend art, words, and personal voice. Through her journey, you’ll discover how visual art, collage, illustration, and typography can be powerful tools for storytelling, self-expression, and truth-telling."
      },
      item2: {
        title: "Mackenzy Vida embraces her imperfections to create works that resemble her",
        desc: "Fransaskois artist Mackenzy Vida discusses how her artistic practice, specifically drawing with a pen, serves as a vital tool for managing her anxiety. She explains that the permanent nature of the ink and the repetitive motion of creating detailed lines help her ground herself in the present moment and transform her internal stress into tangible, intricate illustrations.",
        credit: "Special thanks to Frédérique Cyr Michaud.",
        cta: "Read Article"
      },
      item3: {
        title: "Fransaskois Artist Resolutions 2026: Mackenzy Vida",
        desc: "Mackenzy reflects on her 2026 resolutions as a Fransaskois artist, emphasizing professional growth, mastering creative imperfections, and community engagement in Saskatchewan. In the second link, she discusses her artistic process as an anxiety management tool, explaining how pen drawing allows her to ground herself and transform stress into detailed illustrations.",
        cta: "Watch Video"
      },
      item4: {
        title: "Colors of Fransaskoisie Zenon Park",
        desc: "To mark the 50th anniversary of the Conseil culturel fransaskois (CCF), a collection of four murals was created in Fransaskois communities. Each work aims to promote Fransaskois culture and arts across the province."
      }
    },
    expo: {
      title: "Exposition d'art émergent fransaskois",
      subtitle: "Supported by Conseil culturel fransaskois , La Cité universitaire francophone , & Association communautaire fransaskoise de Regina.",
      galleryLabel: "Gallery",
      installationView: "Installation View",
      theArtists: "The Artists",
      readBio: "Read Bio",
      wordHeader: "A word from the artists:",
      wordText1: "This exhibition is a look inside our world through preliminary sketches and material samples–to the final product, highlighting how the creation process drives the work. As emerging artists, this event marks our first time showcasing our artworks in an exhibition in a francophone setting. Thank you all for being here! As students at the University of Regina, we crossed paths among the art community, particularly in the print and sculpture studios. With a shared language of French and art we found support in one another throughout our studies.",
      wordText2: "For us, the fransaskois community fostered a sense of community, comradery and belonging. Stepping into the academic and professional world, we can look back and understand the importance and the work that organizations and schools made to ensure that we recognised the value of this language and of our culture. We are greatly appreciative of the Conseil Culturel Fransaskois for continuing to support us through our creative endeavors.",
      artists: [
        {
          name: "Mackenzy Vida",
          bio: "Mackenzy Vida is a multidisciplinary artist from Treaty 4 Regina, SK, focusing on illustration, painting, and printmaking. Art therapy in early childhood ignited her passion for creativity. Through expressive lines, she highlights moments of connection and vulnerability, exploring her practice as an emerging Francophone artist on the prairies. Mackenzy holds a Bachelor of Fine Arts from the University of Regina with a minor in Creative Technologies and is a member of SK Printmakers and SaskQueer."
        },
        {
          name: "Julien Hamon-Fafard",
          bio: "Julien Vincent Hamon-Fafard is a Francophone artist living in Regina. He is currently completing his Bachelor of Visual Arts at the University of Regina. Julien works primarily with clay to create figurative and abstract sculptures. He also has a pottery practice creating utilitarian objects. Recently, he completed a mural for the village of Gravelbourg in partnership with the CCF to celebrate its 50th anniversary. He is currently a pottery teacher at the Last Mountain Lake Cultural Center at Regina Beach. Julien is also passionate about woodworking, having completed two wooden canoes. He also works with bronze to create sculptures and does printmaking."
        },
        {
          name: "Émily Beaupré-Walsh",
          bio: "Émily Beaupré-Walsh is a Fransaskoise born in Regina (Treaty 4 lands), of Acadian and German descent, who grew up within the Saskatchewan Francophone community. She obtained a Bachelor of Fine Arts from the University of Regina in 2022 and is currently pursuing further studies in fine arts and creative technologies. Her artistic practice includes sculpture, installation, photography, and intaglio printmaking. She has participated in several group exhibitions and has been involved with local arts organizations. In her role at the MacKenzie Art Gallery, she organizes exhibition tours and facilitates studio activities in both English and French."
        }
      ]
    }
  },
  fr: {
    nav: {
      artist: "L'Artiste",
      artworks: "Œuvres",
      exhibitions: "Expositions",
      artifacts: "Boutique",
      oracle: "L'Oracle",
      contact: "Contact",
      home: "Mackenzy",
      printing: "Gravure",
      media: "Médias",
      expo: "Expo d'Art"
    },
    hero: {
      subtitle: "Artiste Visuelle et Spatialiste",
      description: "Commissaire de la tension entre la matière physique et l'absence numérique. Exploration de la texture par une discipline monochrome.",
      cta: "Entrer dans l'Archive",
      discovery: "Découverte",
      visualArtist: "Artiste Visuelle",
      mackOfManyTrades: "Bienvenue dans mon monde"
    },
    about: {
      manifesto: "À propos",
      bio1: "Mettant l'accent sur l'illustration, la peinture et la gravure, l'art-thérapie dans la petite enfance a allumé sa passion pour la créativité. Mackenzy Vida est une artiste visuelle du Traité 4, Regina, SK. Son amour pour l'art accessible brille à travers des ateliers, la direction de projets artistiques communautaires et la transformation d'espaces avec des murales fantaisistes.",
      quote: "À travers des lignes expressives, Vida explore sa pratique en tant qu'artiste francophone émergente dans les Prairies.",
      bio2: "Diplômée de l'Université de Regina en arts visuels, Vida est membre de SK Printmakers et de Sask Queer Entrepreneurs + Professionals, ainsi que de Fierté d'entreprendre. Partager son art est un acte de vulnérabilité.",
      memberships: {
        printmakers: "Membre de SK Printmakers",
        queer: "Sask Queer Entrepreneurs"
      },
      location: "Emplacement",
      recognition: "Reconnaissance Récente",
      residency: "Résidence au Barcelona Engraving Studio",
      certificate: "Certificat du Comité FrancoQueer de l'Ouest, Oser avec Fierté",
      support: "Soutien : Creative Saskatchewan (2025), Conseil culturel (2025, 2024), SK Arts (2025, 2024)"
    },
    gallery: {
      index: "Galerie",
      title: "Œuvres d'Art",
      illustration: {
        name: "Illustration",
        desc: "S'appuyant sur un trait expressif, son style se reconnaît à ses croquis tremblants et ses dessins ludiques."
      },
      painting: {
        name: "Peinture",
        desc: "Exploration de la couleur à travers des médiums comme l'acrylique et la peinture en aérosol."
      },
      mural: {
        name: "Murales",
        desc: "Transformer les espaces, de l'intérieur comme de l'extérieur, avec des compositions fantaisistes à grande échelle."
      },
      printmaking: {
        name: "Gravure",
        desc: "Travaillant principalement en sérigraphie, ses études antérieures incluent la gravure à l'eau-forte, la photogravure et l'imprimerie typographique. Résidence à Barcelone (2024)."
      },
      viewCollection: "Voir la Collection",
      inquire: "S'enquérir pour Acquisition",
      collected: "Collectionné"
    },
    exhibitions: {
      history: "Historique d'Engagement",
      title: "Expositions Sélectionnées",
      desc: "Expositions de groupe + solo",
      internal: "Crédit Photo",
      archive: "Photos de Rammy Sohal, 2022",
      cv: "Demander le CV complet",
      status: {
        upcoming: "à venir",
        current: "actuel",
        past: "passé"
      },
      items: [
        {
          id: '1',
          title: "Remember to try again // N'oubliez pas d'essayer à nouveau",
          location: 'QEII Gallery, Regina, SK',
          date: '2026',
          status: 'upcoming'
        },
        {
          id: '2',
          title: 'Chevauchement (avec SK Printmakers)',
          location: 'Station Arts Centre, Rosthern, SK',
          date: '2025',
          status: 'upcoming'
        },
        {
          id: '3',
          title: "Soirée d’Art: Exposition d'art émergent fransaskois",
          location: 'La Cité, Regina, SK',
          date: '2025',
          status: 'upcoming'
        },
        {
          id: '4',
          title: 'Échos de la Terre',
          location: 'Dunlop Art Gallery, Regina, SK',
          date: '2024',
          status: 'current'
        },
        {
          id: '5',
          title: 'STUFF of Printmaking',
          location: 'Galerie d\'art de Regina, SK',
          date: '2024',
          status: 'past'
        },
        {
          id: '6',
          title: 'Festival FROST : Causerie d\'artiste & Exposition',
          location: 'Regina, SK',
          date: '2023',
          status: 'past'
        },
        {
          id: '7',
          title: 'Flatgrafika : 2e Symposium de gravure',
          location: 'Saskatoon, SK',
          date: '2022',
          status: 'past'
        }
      ]
    },
    store: {
      title: "Boutique",
      subtitle: "",
      access: "Accès Artiste",
      close: "Fermer le Système",
      inquire: "S'enquérir",
      commissions: "Commandes sur mesure",
      commissions_desc: "Sessions collaboratives directes pour des manifestations physiques ou sonores uniques. Disponibilité limitée pour le T3 2024.",
      acquire: "Acquérir l'Artéfact",
      indexing: "Indexation du Vide...",
      verified: "Lien Neural : Vérifié",
      restricted: "Lien Neural : Restreint",
      negotiating: "Négociation du Lien...",
      archival: "Mode Archivage",
      comingSoon: "Bientôt Disponible"
    },
    oracle: {
      version: "Conscience Numérique v3.1",
      title: "L'Oracle",
      desc: "Une interface collaborative synthétisée à partir des journaux d'archives de Mackenzy et de fréquences sonores.",
      init: "Fréquence établie. Je suis l'Oracle — le résidu numérique du processus créatif de Mackenzy. Offrez un concept, et je le réfracterai à travers le vide.",
      placeholder: "Interroger l'ombre...",
      synthesizing: "Synthèse en cours...",
      input: "Source d'Entrée",
      refraction: "Réfraction",
      power: "Propulsé par Gemini | Moteur de Synthèse Mackenzy 2.5"
    },
    contact: {
      join: "Rejoindre le Collectif",
      email: "VOTRE COURRIEL",
      subscribe: "S'abonner",
      welcome: "Bienvenue dans le vide.",
      rights: "Tous droits réservés dans le vide."
    },
    contactForm: {
      title: "Contact",
      subtitle: "Veuillez prévoir 1 à 2 jours ouvrables pour une réponse.",
      name: "Nom",
      email: "Courriel",
      message: "Message",
      submit: "envoyer",
      sending: "Transmission...",
      success: "Transmission Reçue.",
      error: "Échec de la Transmission. Le vide est silencieux."
    },
    printing: {
      back: "Retour à la Galerie",
      title: "L'ESSENCE de la Gravure",
      subtitle: "Présenté à la Galerie d'art de Regina dans le cadre d'une exposition avec SK Printmakers",
      learnMore: "En savoir plus",
      exhibitionTitle: "Exposition Collaborative de Gravure",
      exhibitionDesc: "Échos de cette terre : Visionner et revisiter les 94 recommandations de Vérité et Réconciliation a favorisé une expérience collaborative qui a offert aux artistes et créateurs des communautés autochtones et non autochtones de différents horizons, âges, genres, ethnies, capacités, revenus, nations et nationalités un forum pour discuter ouvertement et mieux comprendre les conclusions de la Commission de vérité et réconciliation et les 94 appels à l'action.",
      process: "Processus",
      processTitle: "Coulisses & processus"
    },
    media: {
      title: "Presse & Médias",
      section: "L'Archive",
      item1: {
        title: "Zines d'Arts Visuels (Français et Anglais)",
        desc: "Rejoignez Mackenzy alors qu'elle explore le monde vibrant des zines — des mini-magazines faits à la main qui mélangent art, mots et voix personnelle. À travers son parcours, vous découvrirez comment les arts visuels, le collage, l'illustration et la typographie peuvent être des outils puissants pour raconter des histoires, s'exprimer et dire la vérité."
      },
      item2: {
        title: "Mackenzy Vida apprivoise ses imperfections pour créer des œuvres qui lui ressemblent",
        desc: "L'artiste fransaskoise Mackenzy Vida explique comment sa pratique artistique, plus précisément le dessin au stylo, lui sert d'outil vital pour gérer son anxiété. Elle explique que la nature permanente de l'encre et le mouvement répétitif de la création de lignes détaillées l'aident à s'ancrer dans le moment présent et à transformer son stress interne en illustrations tangibles et complexes.",
        credit: "Un grand merci à Frédérique Cyr Michaud.",
        cta: "Lire l'Article"
      },
      item3: {
        title: "Les résolutions d'artistes fransaskois en 2026: Mackenzy Vida",
        desc: "Mackenzy réfléchit à ses résolutions pour 2026 en tant qu'artiste fransaskoise, en mettant l'accent sur sa croissance professionnelle, la maîtrise de ses imperfections créatives et son engagement communautaire en Saskatchewan. Dans le deuxième lien, elle discute de son processus artistique comme moyen de gérer l'anxiété, expliquant comment le dessin au stylo lui permet de s'ancrer et de transformer son stress en illustrations détaillées.",
        cta: "Regarder la Vidéo"
      },
      item4: {
        title: "Couleurs de la fransaskoisie Zénon Park",
        desc: "Pour souligner le 50e anniversaire du Conseil culturel fransaskois (CCF), une collection de quatre murales a été réalisée dans des communautés fransaskoises. Chaque œuvre vise à promouvoir la culture fransaskoise et les arts à travers la province."
      }
    },
    expo: {
      title: "Exposition d'art émergent fransaskois",
      subtitle: "Soutenu par le Conseil culturel fransaskois, La Cité universitaire francophone et l'Association communautaire fransaskoise de Regina.",
      galleryLabel: "Galerie",
      installationView: "Vue d'Installation",
      theArtists: "Les Artistes",
      readBio: "Lire la Bio",
      wordHeader: "Un mot des artistes:",
      wordText1: "Cette exposition offre un regard sur notre monde à travers des croquis préliminaires et des échantillons de matériaux — jusqu'au produit final, soulignant comment le processus de création guide l'œuvre. En tant qu'artistes émergents, cet événement marque notre première présentation d'œuvres dans une exposition en milieu francophone. Merci à tous d'être ici ! En tant qu'étudiants à l'Université de Regina, nous nous sommes croisés au sein de la communauté artistique, particulièrement dans les ateliers d'estampe et de sculpture. Avec une langue et un art partagés, nous avons trouvé du soutien l'un envers l'autre tout au long de nos études.",
      wordText2: "Pour nous, la communauté fransaskoise a favorisé un sentiment de communauté, de camaraderie et d'appartenance. En entrant dans le monde académique et professionnel, nous pouvons regarder en arrière et comprendre l'importance et le travail que les organisations et les écoles ont fait pour s'assurer que nous reconnaissions la valeur de cette langue et de notre culture. Nous sommes très reconnaissants envers le Conseil Culturel Fransaskois de continuer à nous soutenir dans nos démarches créatives.",
      artists: [
        {
          name: "Mackenzy Vida",
          bio: "Mackenzy Vida est une artiste multidisciplinaire du Traité 4 Regina, SK, qui se concentre sur l’illustration, la peinture et la gravure. La thérapie par l’art dans la petite enfance a déclenché sa passion pour la créativité. Par des lignes expressives, elle met en évidence les moments de connexion et de vulnérabilité, explorant sa pratique d’artiste francophone émergente dans les prairies. Mackenzy est diplômé de l’Université de Regina en arts visuels avec une mineure en technologies créatives et membre de SK Printmakers et SaskQueer."
        },
        {
          name: "Julien Hamon-Fafard",
          bio: "Julien Vincent Hamon-Fafard est un artiste Francophone qui habite Régina. Il est courament en train de terminer son Bac en Arts Visuels à l’Université de Régina. Julien travaille surtout l’argile pour créer des sculptures figuratives et abstraites. Il a aussi une pratique de poterie où il crée des objets utilitaires. Récemment, il a complété un mural pour le village de Gravelbourg en partenariat avec le CCF pour célébrer son 50 anniversaires. En ce moment, il est enseignant de poterie au Last Mountain Lake Cultural Center à Regina Beach. Julien est aussi passionné par la menuiserie, ayant complété deux canoës en bois. Il travaille également avec le bronze pour créer des sculptures et fait des gravures."
        },
        {
          name: "Émily Beaupré-Walsh",
          bio: "Émily Beaupré-Walsh est une fransaskoise née à Regina (Treaty-4 lands), d’ascendance acadienne et allemande, qui a grandi au sein de la communauté francophone de la Saskatchewan. Elle obtient un baccalauréat en Beaux-arts à l’Université de Regina en 2022 et poursuit présentement d’autres études dans le domaine des beaux-arts et les technologies créatives. Sa pratique artistique comprend la sculpture, l’installation, la photographie et l’impression de gravure en creux/intaille – Intaglio. Elle a participé à plusieurs expositions collectives et s’est impliquée dans des organisations artistiques locales. Dans le cadre de son emploi au Musée d’art MacKenzie, elle organise des visites d’expositions et anime des activités en studio, en anglais et en français."
        }
      ]
    }
  }
};
