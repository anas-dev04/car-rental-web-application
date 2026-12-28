import { useParams, useNavigate } from "react-router";
import { carsData } from "../data/carsData";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Fuel, Users, Settings, Calendar, Gauge, Tag, ArrowLeft,
  CalendarCheck, Shield, Cpu, Zap, Star, Briefcase,
} from "lucide-react";

interface ArticleSection {
  icon: React.ReactNode;
  title: string;
  content: string;
}

function getCarArticle(brand: string, model: string, year: number, fuel: string, transmission: string, seats: number): ArticleSection[] {
  const key = `${brand} ${model}`;

  const articles: { [key: string]: ArticleSection[] } = {
    "Dacia Logan": [
      {
        icon: <Star className="w-5 h-5 text-blue-600" />,
        title: "Le best-seller du Maroc",
        content: `La Dacia Logan s'est imposée depuis son lancement comme la voiture de référence du marché marocain. Robuste, économique et spacieuse, elle répond parfaitement aux exigences des routes marocaines, qu'elles soient urbaines ou rurales. La version ${year} représente l'aboutissement de plusieurs générations d'améliorations continues, offrant un niveau de fiabilité et de rapport qualité-prix imbattable.`,
      },
      {
        icon: <Zap className="w-5 h-5 text-blue-600" />,
        title: "Économie et efficience",
        content: `Le moteur ${fuel} de la Dacia Logan ${year} est optimisé pour une consommation minimale sur les longues routes marocaines. Avec la boîte ${transmission}, la conduite reste simple et accessible à tous. Sa faible consommation de carburant en fait le choix idéal pour les longs trajets comme Casablanca-Marrakech ou Agadir-Fès, sans se ruiner à la pompe.`,
      },
      {
        icon: <Users className="w-5 h-5 text-blue-600" />,
        title: "Espace et confort familial",
        content: `Pour ${seats} passagers, la Logan offre un des meilleurs espaces habitables de sa catégorie. Son grand coffre est parfait pour les bagages familiaux lors des vacances ou des voyages d'affaires. La position de conduite haute procure une excellente visibilité, et les sièges bien conçus garantissent un confort acceptable même sur de longs trajets.`,
      },
      {
        icon: <Shield className="w-5 h-5 text-blue-600" />,
        title: "Fiabilité et sécurité",
        content: `La Dacia Logan ${year} est équipée des systèmes de sécurité essentiels : ABS, répartition électronique de freinag et airbags frontaux. Sa réputation de fiabilité est légendaire, avec un entretien minimal et des pièces de rechange facilement disponibles dans tout le Maroc. Vous pouvez voyager sereinement même dans les régions les plus reculées du Royaume.`,
      },
      {
        icon: <Cpu className="w-5 h-5 text-blue-600" />,
        title: "Équipements essentiels",
        content: `La Logan ${year} vient de série avec la climatisation — indispensable pour les étés marocains —, la direction assistée, les vitres électriques et le verrouillage centralisé. La radio avec entrée AUX et la connectivité Bluetooth permettent de rester connecté pendant les trajets. Un équipement solide et pratique pour un usage quotidien.`,
      },
    ],
    "Dacia Sandero": [
      {
        icon: <Star className="w-5 h-5 text-blue-600" />,
        title: "La citadine marocaine par excellence",
        content: `La Dacia Sandero est la citadine idéale pour s'aventurer dans les médinas, les ruelles étroites des villes impériales et les embouteillages des grandes agglomérations marocaines. Compacte et maniable, elle répond parfaitement aux besoins urbains quotidiens tout en offrant un confort acceptable pour les escapades du week-end.`,
      },
      {
        icon: <Zap className="w-5 h-5 text-blue-600" />,
        title: "Légèreté et agilité",
        content: `Le moteur ${fuel} de la Sandero ${year} avec boîte ${transmission} offre des performances dynamiques adaptées à la conduite urbaine. Légère et agile, elle se faufile facilement dans la circulation dense. Sa consommation réduite est un atout majeur pour les conducteurs qui parcourent de nombreux kilomètres quotidiennement en ville.`,
      },
      {
        icon: <Users className="w-5 h-5 text-blue-600" />,
        title: "Praticité au quotidien",
        content: `Pour ${seats} occupants, la Sandero propose un espace intérieur bien optimisé. Son coffre, bien que compact, suffit amplement pour les courses ou les bagages d'un week-end. L'accès aux places arrière est facilité par la configuration à 5 portes, rendant la voiture pratique pour toute la famille au quotidien.`,
      },
      {
        icon: <Shield className="w-5 h-5 text-blue-600" />,
        title: "Sécurité et sérénité",
        content: `La Sandero ${year} est dotée des équipements de sécurité modernes : ABS, ESP, airbags et aide au freinage d'urgence. Sa robustesse légendaire Dacia et la disponibilité des pièces dans tout le Maroc garantissent une sérénité totale en cas d'incident. Une voiture qu'on peut louer et utiliser l'esprit tranquille.`,
      },
      {
        icon: <Cpu className="w-5 h-5 text-blue-600" />,
        title: "Connectivité moderne",
        content: `La Sandero ${year} intègre la connectivité Bluetooth pour la gestion des appels et la diffusion musicale depuis votre smartphone. La climatisation de série est indispensable pour affronter la chaleur estivale marocaine. Un équipement simple mais complet pour une utilisation quotidienne confortable.`,
      },
    ],
    "Renault Clio 5": [
      {
        icon: <Star className="w-5 h-5 text-blue-600" />,
        title: "La citadine française moderne",
        content: `La Renault Clio 5 représente un saut technologique majeur dans le segment des citadines. Son design extérieur séduisant et son habitacle technologique en font l'une des voitures les plus désirées du marché marocain. La version ${year} incarne le meilleur de la créativité française en matière d'automobile accessible.`,
      },
      {
        icon: <Zap className="w-5 h-5 text-blue-600" />,
        title: "Dynamisme et efficience",
        content: `Le moteur ${fuel} de la Clio 5 ${year} avec transmission ${transmission} conjugue plaisir de conduite et efficience énergétique. Vive en ville et à l'aise sur autoroute, elle s'adapte à tous les types de routes marocaines. Sa modularité de conduite entre les modes Eco et Sport permet d'optimiser la consommation selon le contexte.`,
      },
      {
        icon: <Users className="w-5 h-5 text-blue-600" />,
        title: "Confort et technologie",
        content: `L'habitacle de la Clio 5 ${year} surprend par sa qualité de finition et ses équipements technologiques. Le grand écran tactile central, le combiné d'instruments numérique et les matériaux soignés créent une atmosphère premium pour ${seats} passagers. Les sièges confortables et bien profilés assurent un agrément de conduite supérieur à sa catégorie.`,
      },
      {
        icon: <Shield className="w-5 h-5 text-blue-600" />,
        title: "Sécurité active avancée",
        content: `La Clio 5 ${year} bénéficie d'une panoplie d'aides à la conduite remarquable pour une citadine. Le freinage d'urgence automatique, la détection des piétons, l'alerte de franchissement de ligne et le régulateur de vitesse adaptatif élèvent le niveau de sécurité active bien au-dessus de la moyenne de sa catégorie.`,
      },
      {
        icon: <Cpu className="w-5 h-5 text-blue-600" />,
        title: "Connectivité complète",
        content: `L'écran tactile de 9,3 pouces de la Clio 5 ${year} intègre nativement Android Auto et Apple CarPlay pour une connectivité smartphone parfaite. Le système de navigation en temps réel, le compteur digital personnalisable et la recharge par induction pour smartphones compatibles font de cette Clio une voiture résolument tournée vers le futur.`,
      },
    ],
    "Peugeot 208": [
      {
        icon: <Star className="w-5 h-5 text-blue-600" />,
        title: "L'élégance française à la marocaine",
        content: `La Peugeot 208 ${year} s'est rapidement imposée comme l'une des citadines les plus plébiscitées du marché marocain, séduite par son design avant-gardiste et son i-Cockpit innovant. Sa silhouette sportive et son caractère affirmé en font une voiture qui attire les regards dans les rues de Casablanca, Marrakech ou Rabat.`,
      },
      {
        icon: <Zap className="w-5 h-5 text-blue-600" />,
        title: "Performance et sobriété",
        content: `Le moteur ${fuel} de la 208 ${year} avec boîte ${transmission} offre un compromis idéal entre performances et économie de carburant. Sa légèreté contribue à des accélérations vives et une réactivité appréciable en conduite urbaine. Sur les routes nationales et autoroutes marocaines, elle se montre à l'aise et rassurante.`,
      },
      {
        icon: <Users className="w-5 h-5 text-blue-600" />,
        title: "L'i-Cockpit révolutionnaire",
        content: `Le fameux i-Cockpit de Peugeot transforme l'expérience de conduite pour les ${seats} occupants. Le volant compact positionné bas libère la vue sur les instruments surélevés, créant une ergonomie sportive et reposante. L'écran tactile central intuitive rend l'accès à toutes les fonctions simple et rapide pendant la conduite.`,
      },
      {
        icon: <Shield className="w-5 h-5 text-blue-600" />,
        title: "Sécurité moderne",
        content: `La Peugeot 208 ${year} intègre les systèmes de sécurité modernes : freinage d'urgence actif, alerte de franchissement de ligne, aide au stationnement et ABS + ESP de série. Sa structure solide et ses nombreux airbags garantissent une protection passive efficace pour tous les occupants.`,
      },
      {
        icon: <Cpu className="w-5 h-5 text-blue-600" />,
        title: "Technologies connectées",
        content: `L'écran tactile 7 pouces de la 208 ${year} est compatible Apple CarPlay pour une intégration parfaite de votre iPhone. Le Bluetooth mains-libres, la recharge USB et l'accès aux applications musicales transforment chaque trajet en moment agréable. Des mises à jour régulières garantissent que votre 208 reste technologiquement à jour.`,
      },
    ],
    "Peugeot 301": [
      {
        icon: <Star className="w-5 h-5 text-blue-600" />,
        title: "La berline familiale taillée pour le Maroc",
        content: `La Peugeot 301 a été conçue spécifiquement pour les marchés en développement comme le Maroc, ce qui se ressent dans sa robustesse, sa garde au sol et sa praticité. La berline familiale par excellence, elle offre un grand habitacle, un coffre généreux et une fiabilité éprouvée sur les routes marocaines de toutes natures.`,
      },
      {
        icon: <Zap className="w-5 h-5 text-blue-600" />,
        title: "Économie diesel pour longs trajets",
        content: `Équipée du moteur ${fuel} avec boîte ${transmission}, la 301 ${year} est optimisée pour les longs trajets interurbains. Sa consommation diesel réduite est particulièrement appréciée pour relier Agadir à Casablanca, Fès à Tanger ou traverser le pays d'est en ouest. Un plein suffit pour des centaines de kilomètres.`,
      },
      {
        icon: <Users className="w-5 h-5 text-blue-600" />,
        title: "Espace et confort pour toute la famille",
        content: `La 301 ${year} offre l'un des meilleurs espaces habitables de sa catégorie pour ${seats} passagers. Le coffre de 506 litres accepte les valises de toute une famille pour un séjour prolongé. Les sièges confortables et bien rembourrés réduisent la fatigue lors des longs trajets, et la position de conduite surélevée procure une excellente visibilité.`,
      },
      {
        icon: <Shield className="w-5 h-5 text-blue-600" />,
        title: "Robustesse et sécurité",
        content: `La 301 ${year} a été pensée pour résister aux conditions des routes marocaines : sa garde au sol importante, sa suspension solide et sa caisse robuste en font un véhicule particulièrement fiable dans le temps. Les équipements de sécurité incluent ABS, airbags frontaux, et régulateur de vitesse pour les longs trajets autoroutiers.`,
      },
      {
        icon: <Cpu className="w-5 h-5 text-blue-600" />,
        title: "Équipements pratiques",
        content: `La Peugeot 301 ${year} dispose de la climatisation automatique, du Bluetooth mains-libres, du régulateur de vitesse et d'une radio intégrée. Simples mais efficaces, ces équipements couvrent tous les besoins essentiels d'un voyage au Maroc. L'ordinateur de bord surveille la consommation et l'autonomie restante en temps réel.`,
      },
    ],
    "Dacia Duster": [
      {
        icon: <Star className="w-5 h-5 text-blue-600" />,
        title: "Le SUV des aventuriers marocains",
        content: `Le Dacia Duster est une légende du SUV accessible sur le marché marocain. Depuis son lancement, il s'est imposé comme le compagnon idéal pour explorer les splendeurs du Maroc : les dunes de Merzouga, les gorges du Dadès, les sommets du Haut Atlas ou les plages sauvages de la côte atlantique. La version ${year} atteint un niveau de maturité remarquable.`,
      },
      {
        icon: <Zap className="w-5 h-5 text-blue-600" />,
        title: "Capacités tout-terrain",
        content: `Le moteur ${fuel} du Duster ${year} avec boîte ${transmission} offre un couple généreux adapté aux montées escarpées et aux pistes non revêtues. Sa garde au sol importante et ses angles d'attaque généreux lui permettent de franchir des obstacles impraticables pour une citadine ordinaire. Un vrai 4x4 accessible à tous.`,
      },
      {
        icon: <Users className="w-5 h-5 text-blue-600" />,
        title: "Espace et modularité",
        content: `Le Duster ${year} offre un espace intérieur généreux pour ${seats} passagers avec des sièges arrière reclinables et escamotables pour agrandir le coffre. Sa position surélevée procure une visibilité panoramique sur les paysages marocains. Le coffre de 445 litres (jusqu'à 1623 litres sièges rabattus) répond à tous les besoins de voyage.`,
      },
      {
        icon: <Shield className="w-5 h-5 text-blue-600" />,
        title: "Robustesse légendaire",
        content: `La fiabilité du Duster ${year} sur les routes marocaines est légendaire. Sa carrosserie surélevée résiste aux dommages des routes en mauvais état, et ses pièces de rechange sont facilement disponibles partout au Maroc. Les systèmes ABS, ESP et l'aide au freinage d'urgence assurent une sécurité optimale en toutes conditions.`,
      },
      {
        icon: <Cpu className="w-5 h-5 text-blue-600" />,
        title: "Équipements confort",
        content: `Le Duster ${year} est équipé de la climatisation indispensable dans le désert marocain, du Bluetooth et de la radio. Le régulateur de vitesse facilite les longs trajets autoroutiers. La caméra de recul et les capteurs de stationnement aident à manœuvrer malgré le gabarit imposant du véhicule.`,
      },
    ],
    "Citroën C3": [
      {
        icon: <Star className="w-5 h-5 text-blue-600" />,
        title: "La bulle de confort citadine",
        content: `La Citroën C3 incarne la philosophie de confort que la marque au double chevron cultive depuis des décennies. Reconnaissable à sa silhouette ronde et accueillante, elle apporte une fraîcheur esthétique bienvenue dans les rues marocaines. La version ${year} affiche un caractère accentué avec ses Airbumps latéraux distinctifs.`,
      },
      {
        icon: <Zap className="w-5 h-5 text-blue-600" />,
        title: "Douceur de conduite",
        content: `Le moteur ${fuel} de la C3 ${year} avec boîte ${transmission} privilégie la douceur à la sportivité. Sa suspension confort amortit remarquablement bien les imperfections des routes marocaines, procurant une sérénité de conduite appréciable en ville comme sur routes secondaires. La direction légère la rend particulièrement facile à manœuvrer.`,
      },
      {
        icon: <Users className="w-5 h-5 text-blue-600" />,
        title: "Espace et personnalité",
        content: `Pour ${seats} passagers, la C3 ${year} offre un habitacle lumineux et bien configuré. La grande surface vitrée, dont un éventuel toit panoramique, crée une atmosphère aérée agréable. Les nombreuses options de personnalisation extérieure permettent de choisir une C3 à son image parmi une palette de couleurs et d'options de carrosserie variées.`,
      },
      {
        icon: <Shield className="w-5 h-5 text-blue-600" />,
        title: "Sécurité et protection",
        content: `La C3 ${year} dispose des équipements de sécurité standards : ABS, aide au freinage d'urgence, alerte de franchissement de ligne et avertisseur d'angles morts. Les Airbumps en caoutchouc sur les flancs protègent efficacement la carrosserie des rayures et chocs légers quotidiens en ville, préservant l'apparence du véhicule.`,
      },
      {
        icon: <Cpu className="w-5 h-5 text-blue-600" />,
        title: "Connectivité et confort",
        content: `La C3 ${year} intègre le système MirrorLink compatible Android Auto et Apple CarPlay via l'écran central. La climatisation manuelle, le Bluetooth et les multiples ports USB assurent un confort connecté au quotidien. La console centrale avec nombreux rangements pratiques facilite l'organisation à bord pour tous les occupants.`,
      },
    ],
    "Renault Express": [
      {
        icon: <Star className="w-5 h-5 text-blue-600" />,
        title: "L'utilitaire polyvalent du Maroc",
        content: `Le Renault Express est la solution logistique par excellence pour le marché marocain. Que ce soit pour transporter des marchandises, des bagages volumineux ou pour accueillir confortablement 5 passagers avec leurs effets personnels, cet utilitaire polyvalent répond à tous les besoins pratiques avec une efficacité remarquable.`,
      },
      {
        icon: <Zap className="w-5 h-5 text-blue-600" />,
        title: "Puissance de charge",
        content: `Le moteur ${fuel} du Renault Express ${year} avec boîte ${transmission} développe un couple généreux particulièrement adapté aux charges lourdes. Sa capacité de chargement exceptionnelle et sa robustesse en font le choix privilégié pour les voyages avec beaucoup de bagages, les déménagements ou les transports professionnels.`,
      },
      {
        icon: <Users className="w-5 h-5 text-blue-600" />,
        title: "Volume et modularité",
        content: `Pour ${seats} occupants avec des bagages volumineux, le Renault Express ${year} est imbattable. Son espace de chargement généreux peut accueillir valises, matériel sportif ou équipements professionnels. Les sièges modulables permettent d'adapter l'habitacle selon les besoins : transporter des personnes ou maximiser l'espace de cargo.`,
      },
      {
        icon: <Shield className="w-5 h-5 text-blue-600" />,
        title: "Solidité et fiabilité",
        content: `Le Renault Express ${year} est conçu pour durer et résister à un usage intensif. Sa robustesse est adaptée aux conditions marocaines variées : routes urbaines, autoroutes et routes secondaires. Les équipements de sécurité incluent ABS, airbags et ESP pour une conduite sécurisée même en charge maximale.`,
      },
      {
        icon: <Cpu className="w-5 h-5 text-blue-600" />,
        title: "Praticité au quotidien",
        content: `Le Renault Express ${year} est équipé de la climatisation, du Bluetooth et de la radio pour le confort des occupants lors des longues traversées. Les nombreux rangements pratiques et les points d'arrimage facilitent le transport sécurisé des marchandises. Un utilitaire moderne et fonctionnel pour tous vos besoins.`,
      },
    ],
    "Hyundai Tucson": [
      {
        icon: <Star className="w-5 h-5 text-blue-600" />,
        title: "Le SUV premium accessible",
        content: `Le Hyundai Tucson ${year} a redéfini les standards du SUV premium accessible sur le marché marocain. Son design paramétrique avant-gardiste, inspiré des sculptures contemporaines, créé une présence visuelle exceptionnelle. À la fois élégant et technologique, le Tucson offre une expérience automobile premium à un tarif compétitif.`,
      },
      {
        icon: <Zap className="w-5 h-5 text-blue-600" />,
        title: "Performance et confort",
        content: `Le moteur ${fuel} du Tucson ${year} avec transmission ${transmission} offre des performances dynamiques remarquables tout en maintenant une consommation maîtrisée. Le mode de conduite sélectionnable — Normal, Sport, Eco — permet d'adapter le comportement du véhicule selon les conditions et les préférences du conducteur.`,
      },
      {
        icon: <Users className="w-5 h-5 text-blue-600" />,
        title: "Habitacle technologique",
        content: `L'intérieur du Tucson ${year} impressionne par son niveau de finition et ses équipements technologiques pour ${seats} passagers. Le double écran 10,25 pouces s'étend sur toute la largeur du tableau de bord, créant un cockpit digne des SUV allemands. La ventilation des sièges et la caméra 360° ajoutent une touche de luxe supplémentaire.`,
      },
      {
        icon: <Shield className="w-5 h-5 text-blue-600" />,
        title: "Hyundai SmartSense",
        content: `Le Tucson ${year} bénéficie du pack de sécurité Hyundai SmartSense le plus complet : freinage d'urgence, détection des piétons et cyclistes, maintien de voie actif, régulateur adaptatif et aide à l'évitement des collisions. Ce niveau d'assistance à la conduite était autrefois réservé aux véhicules premium européens de haut de gamme.`,
      },
      {
        icon: <Cpu className="w-5 h-5 text-blue-600" />,
        title: "Connectivité avancée",
        content: `Le système d'infodivertissement du Tucson ${year} intègre Android Auto et Apple CarPlay sans fil. Le service Bluelink de Hyundai permet de contrôler à distance le verrouillage, le démarrage à distance et la climatisation via smartphone. Le chargeur sans fil intégré et les multiples ports USB assurent la recharge de tous les appareils à bord.`,
      },
    ],
    "Kia Sportage": [
      {
        icon: <Star className="w-5 h-5 text-blue-600" />,
        title: "L'avenir du SUV au Maroc",
        content: `Le Kia Sportage ${year} représente une rupture esthétique spectaculaire dans l'univers du SUV. Son design "Opposites United" aux lignes futuristes et antagonistes crée un véhicule visuellement unique qui ne ressemble à aucun autre. Sur les routes marocaines, le Sportage attire inévitablement les regards et les compliments.`,
      },
      {
        icon: <Zap className="w-5 h-5 text-blue-600" />,
        title: "Motorisation puissante",
        content: `Le moteur ${fuel} du Sportage ${year} avec transmission ${transmission} développe une puissance généreuse qui garantit des reprises franches et des dépassements sûrs sur les routes marocaines. Les modes de conduite incluent Smart, Eco, Sport et Terrain pour adapter le comportement du véhicule à chaque situation de conduite.`,
      },
      {
        icon: <Users className="w-5 h-5 text-blue-600" />,
        title: "Intérieur futuriste",
        content: `L'habitacle du Sportage ${year} impressionne avec son arc de tableau de bord courbé qui englobe les deux écrans 12,3 pouces : combiné d'instruments digital et système d'infodivertissement. Pour ${seats} occupants, l'espace est généreux et les matériaux premium. Le toit panoramique ouvrant illumine l'ensemble de l'habitacle.`,
      },
      {
        icon: <Shield className="w-5 h-5 text-blue-600" />,
        title: "Sécurité de haut niveau",
        content: `Le Kia Sportage ${year} est doté du pack de sécurité DriveWise complet : freinage d'urgence multi-collision, maintien de voie actif, détection des angles morts, avertisseur d'attention du conducteur et assistance au stationnement automatique. Ces technologies offrent une protection active complète sur tous types de routes.`,
      },
      {
        icon: <Cpu className="w-5 h-5 text-blue-600" />,
        title: "Technologie de pointe",
        content: `Le double écran panoramique courbe du Sportage ${year} intègre la navigation connectée en temps réel, les mises à jour Over-The-Air et la compatibilité Android Auto / Apple CarPlay sans fil. Le service UVO Connect de Kia offre télématique avancée, localisation du véhicule et contrôle à distance via l'application mobile dédiée.`,
      },
    ],
    "Volkswagen Golf": [
      {
        icon: <Star className="w-5 h-5 text-blue-600" />,
        title: "37 millions d'exemplaires vendus",
        content: `La Volkswagen Golf est l'une des voitures les plus vendues de l'histoire de l'automobile avec plus de 37 millions d'exemplaires dans le monde. Cette 8ème génération ${year} incarne 50 ans de perfectionnement continu, offrant une qualité de fabrication, une fiabilité et un plaisir de conduite qui ont traversé les décennies sans jamais décevoir.`,
      },
      {
        icon: <Zap className="w-5 h-5 text-blue-600" />,
        title: "Motorisation exemplaire",
        content: `Le moteur ${fuel} de la Golf ${year} avec boîte ${transmission} est le résultat de décennies de perfectionnement Volkswagen. Sa consommation optimisée et ses performances équilibrées en font la compacte idéale pour tous les types de trajets marocains. La direction précise et le comportement routier exemplaire contribuent au plaisir de conduite légendaire de la Golf.`,
      },
      {
        icon: <Users className="w-5 h-5 text-blue-600" />,
        title: "Qualité premium",
        content: `L'intérieur de la Golf ${year} est une démonstration de la qualité de fabrication Volkswagen. Pour ${seats} occupants, tout respire la solidité et le soin des finitions. Le tableau de bord numérique, les matériaux soignés et l'ergonomie irréprochable créent un environnement qui dépasse largement les standards de la catégorie des compactes.`,
      },
      {
        icon: <Shield className="w-5 h-5 text-blue-600" />,
        title: "Sécurité démocratisée",
        content: `La Golf ${year} intègre des systèmes de sécurité autrefois réservés aux segments supérieurs : freinage d'urgence Front Assist, maintien de voie Lane Assist, détection des angles morts Side Assist et surveillance de l'arrière Rear Traffic Alert. Une protection active complète dans une compacte accessible.`,
      },
      {
        icon: <Cpu className="w-5 h-5 text-blue-600" />,
        title: "Digital Cockpit et connectivité",
        content: `Le Digital Cockpit Pro de la Golf ${year} affiche un combiné d'instruments entièrement numérique de 10,25 pouces personnalisable. L'écran tactile central avec App-Connect sans fil supporte Apple CarPlay et Android Auto. Le système We Connect+ permet la géolocalisation, la télématique et le contrôle à distance via smartphone depuis n'importe où au Maroc.`,
      },
    ],
    "Toyota Corolla": [
      {
        icon: <Star className="w-5 h-5 text-blue-600" />,
        title: "La voiture la plus vendue de l'histoire",
        content: `La Toyota Corolla détient le record mondial de la voiture la plus vendue de l'histoire automobile avec plus de 50 millions d'exemplaires depuis 1966. Sa réputation de fiabilité absolue n'est plus à prouver : une Corolla peut parcourir des centaines de milliers de kilomètres sans défaillance majeure. La version hybride ${year} représente son évolution la plus aboutie.`,
      },
      {
        icon: <Zap className="w-5 h-5 text-blue-600" />,
        title: "Hybride Toyota — Zéro compromis",
        content: `Le groupe propulseur hybride ${fuel} de la Corolla ${year} avec boîte ${transmission} atteint une efficience énergétique exceptionnelle sur les routes marocaines. En ville, le moteur électrique prend le relais automatiquement, réduisant la consommation et les émissions. Sur autoroute, le moteur thermique reprend le dessus pour une autonomie illimitée.`,
      },
      {
        icon: <Users className="w-5 h-5 text-blue-600" />,
        title: "Confort berline premium",
        content: `La Corolla ${year} offre à ses ${seats} occupants un confort de berline raffinée. Les sièges avant et arrière sont généreux et bien profilés pour les longs trajets. La climatisation bi-zone gère indépendamment la température de chaque côté. L'insonorisation soignée préserve une atmosphère calme même à grande vitesse sur autoroute.`,
      },
      {
        icon: <Shield className="w-5 h-5 text-blue-600" />,
        title: "Toyota Safety Sense",
        content: `La Corolla ${year} est équipée du pack Toyota Safety Sense de série : freinage d'urgence pré-collision avec détection des piétons et cyclistes, régulateur de vitesse adaptatif, maintien de voie actif et reconnaissance automatique des panneaux de limitation de vitesse. Un niveau de sécurité active qui rivaux les berlines premium européennes.`,
      },
      {
        icon: <Cpu className="w-5 h-5 text-blue-600" />,
        title: "Technologies avancées",
        content: `L'écran tactile 9 pouces de la Corolla ${year} est compatible Apple CarPlay sans fil et Android Auto. Le chargeur par induction pour smartphones, l'affichage tête haute couleur et la connexion Wi-Fi embarquée complètent un équipement technologique remarquable. Les mises à jour logicielles régulières de Toyota maintiennent le système toujours à jour.`,
      },
    ],
  };

  return articles[key] || [
    {
      icon: <Star className="w-5 h-5 text-blue-600" />,
      title: "Un Véhicule de Qualité",
      content: `Le ${brand} ${model} ${year} est un véhicule de qualité adapté aux routes marocaines. Fiable et confortable, il convient aussi bien aux trajets urbains qu'aux longues traversées du Royaume. Sa motorisation ${fuel.toLowerCase()} avec transmission ${transmission.toLowerCase()} pour ${seats} occupants offre le meilleur équilibre entre performance et économie.`,
    },
    {
      icon: <Zap className="w-5 h-5 text-blue-600" />,
      title: "Performance et Efficience",
      content: `La motorisation ${fuel} du ${brand} ${model} ${year} assure des performances adaptées à tous les types de routes du Maroc, de l'autoroute A1 aux routes de montagne de l'Atlas. La boîte ${transmission} optimise la transmission de la puissance pour le confort optimal des passagers.`,
    },
    {
      icon: <Users className="w-5 h-5 text-blue-600" />,
      title: "Confort et Habitabilité",
      content: `Conçu pour ${seats} occupants, le ${brand} ${model} ${year} offre un espace intérieur bien pensé avec des matériaux de qualité. Les sièges anatomiques et la climatisation assurent le confort de tous les passagers, même lors des longs trajets sous le soleil marocain.`,
    },
    {
      icon: <Shield className="w-5 h-5 text-blue-600" />,
      title: "Sécurité Intégrée",
      content: `Le ${brand} ${model} ${year} intègre les équipements de sécurité essentiels pour une conduite sereine sur les routes marocaines : ABS, airbags, ESP et aide au freinage d'urgence. Sa robustesse et la disponibilité des pièces détachées partout au Maroc garantissent une sérénité totale.`,
    },
  ];
}

export default function CarDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const car = carsData.find((c) => c.id === Number(id));

  if (!car) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Véhicule introuvable</h2>
        <button
          onClick={() => navigate("/cars")}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
        >
          Retour aux voitures
        </button>
      </div>
    );
  }

  const articleSections = getCarArticle(car.brand, car.model, car.year, car.fuel, car.transmission, car.seats);

  const handleReserve = () => {
    navigate("/");
    setTimeout(() => {
      const formElement = document.getElementById("reservation-form");
      if (formElement) {
        formElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  const infoCards = [
    { label: "Marque", value: car.brand, icon: <Tag className="w-5 h-5 text-blue-500" /> },
    { label: "Modèle", value: car.model, icon: <Star className="w-5 h-5 text-blue-500" /> },
    { label: "Année", value: String(car.year), icon: <Calendar className="w-5 h-5 text-blue-500" /> },
    { label: "Carburant", value: car.fuel, icon: <Fuel className="w-5 h-5 text-blue-500" /> },
    { label: "Transmission", value: car.transmission, icon: <Settings className="w-5 h-5 text-blue-500" /> },
    { label: "Places", value: `${car.seats} places`, icon: <Users className="w-5 h-5 text-blue-500" /> },
    { label: "Bagages", value: `${car.luggage} bagages`, icon: <Briefcase className="w-5 h-5 text-blue-500" /> },
    ...(car.mileage ? [{ label: "Kilométrage", value: car.mileage, icon: <Gauge className="w-5 h-5 text-blue-500" /> }] : []),
    { label: "Prix / jour", value: `${car.price} DH`, icon: <Tag className="w-5 h-5 text-blue-500" /> },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* ── HERO ─────────────────────────────────────────── */}
      <div className="relative h-[480px] md:h-[580px] overflow-hidden">
        <ImageWithFallback
          src={car.images[0]}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

        <button
          onClick={() => navigate("/cars")}
          className="absolute top-6 left-6 flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white border border-white/30 px-4 py-2 rounded-full text-sm font-medium hover:bg-white/30 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour aux voitures
        </button>

        <div className="absolute bottom-0 left-0 right-0 px-6 pb-10 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="inline-block bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wider">
              {car.category}
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg mb-3">
              {car.brand} {car.model}
            </h1>
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-white/80 text-lg">{car.year}</span>
              <span className="w-1.5 h-1.5 bg-white/50 rounded-full"></span>
              <span className="text-white/80 text-lg">{car.fuel}</span>
              <span className="w-1.5 h-1.5 bg-white/50 rounded-full"></span>
              <span className="text-white/80 text-lg">{car.transmission}</span>
              <div className="ml-auto text-right">
                <p className="text-white/70 text-sm">À partir de</p>
                <p className="text-5xl font-black text-white">
                  {car.price}
                  <span className="text-lg font-normal text-white/80"> DH/jour</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* ── LEFT COLUMN ──────────────────────────────── */}
          <div className="lg:col-span-2 space-y-10">
            {/* ── INFO GRID ── */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="w-1 h-7 bg-blue-600 rounded-full inline-block"></span>
                Caractéristiques techniques
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {infoCards.map((card) => (
                  <div
                    key={card.label}
                    className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col gap-2"
                  >
                    <div className="flex items-center gap-2 text-gray-400 text-xs font-medium uppercase tracking-wider">
                      {card.icon}
                      {card.label}
                    </div>
                    <p className="text-gray-900 font-bold text-base leading-snug">{card.value}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ── FEATURES ── */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="w-1 h-7 bg-blue-600 rounded-full inline-block"></span>
                Équipements inclus
              </h2>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {car.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-gray-700">
                      <span className="w-5 h-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">✓</span>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ── PHOTO GALLERY ── */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="w-1 h-7 bg-blue-600 rounded-full inline-block"></span>
                Galerie photos
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 rounded-2xl overflow-hidden h-52">
                  <ImageWithFallback src={car.images[1]} alt={`${car.brand} ${car.model} vue 2`} className="w-full h-full object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden h-36">
                  <ImageWithFallback src={car.images[2]} alt={`${car.brand} ${car.model} vue 3`} className="w-full h-full object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden h-36 relative">
                  <ImageWithFallback src={car.images[0]} alt={`${car.brand} ${car.model} vue 1`} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-blue-900/40 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">Vue principale</span>
                  </div>
                </div>
              </div>
            </section>

            {/* ── ARTICLE ── */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
                <span className="w-1 h-7 bg-blue-600 rounded-full inline-block"></span>
                Guide complet : {car.brand} {car.model}
              </h2>
              <div className="space-y-8">
                {articleSections.map((section, i) => (
                  <article key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                      {section.icon}
                      {section.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-[15px]">{section.content}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          {/* ── RIGHT COLUMN – STICKY CTA ────────────────── */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 text-white">
                  <p className="text-blue-100 text-sm font-medium mb-1">Prix de location</p>
                  <p className="text-5xl font-black">
                    {car.price}
                    <span className="text-xl font-normal text-blue-200"> DH/jour</span>
                  </p>
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <CalendarCheck className="w-4 h-4 text-green-500" />
                    Disponible immédiatement
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Shield className="w-4 h-4 text-green-500" />
                    Assurance tous risques incluse
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="w-4 h-4 text-green-500" />
                    {car.seats} places — {car.luggage} bagages
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Briefcase className="w-4 h-4 text-green-500" />
                    Kilométrage : {car.mileage || "Illimité"}
                  </div>
                </div>
              </div>

              <button
                onClick={handleReserve}
                className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all hover:scale-[1.02] shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
              >
                <CalendarCheck className="w-5 h-5" />
                Réserver ce véhicule
              </button>

              <button
                onClick={() => navigate("/cars")}
                className="w-full bg-white text-gray-700 border-2 border-gray-200 py-3 rounded-2xl font-semibold hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Voir tous les véhicules
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
