import { 
  stories, 
  Story, 
  locations, 
  Location, 
  timelineEvents, 
  TimelineEvent, 
  memorials, 
  Memorial, 
  users, 
  User,
  InsertUser, 
  InsertMemorial
} from "@shared/schema";

export interface IStorage {
  // User methods (required by default)
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Story methods
  getAllStories(): Promise<Story[]>;
  getStory(id: number): Promise<Story | undefined>;
  
  // Location methods
  getAllLocations(): Promise<Location[]>;
  
  // Timeline methods
  getAllTimelineEvents(): Promise<TimelineEvent[]>;
  
  // Memorial methods
  getAllMemorials(): Promise<Memorial[]>;
  createMemorial(memorial: InsertMemorial & { date: Date }): Promise<Memorial>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private storiesMap: Map<number, Story>;
  private locationsMap: Map<number, Location>;
  private timelineEventsMap: Map<number, TimelineEvent>;
  private memorialsMap: Map<number, Memorial>;
  
  private userCurrentId: number;
  private storyCurrentId: number;
  private locationCurrentId: number;
  private timelineEventCurrentId: number;
  private memorialCurrentId: number;

  constructor() {
    // Initialize maps
    this.users = new Map();
    this.storiesMap = new Map();
    this.locationsMap = new Map();
    this.timelineEventsMap = new Map();
    this.memorialsMap = new Map();
    
    // Initialize IDs
    this.userCurrentId = 1;
    this.storyCurrentId = 1;
    this.locationCurrentId = 1;
    this.timelineEventCurrentId = 1;
    this.memorialCurrentId = 1;
    
    // Seed data
    this.seedData();
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.userCurrentId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
  
  // Story methods
  async getAllStories(): Promise<Story[]> {
    return Array.from(this.storiesMap.values());
  }
  
  async getStory(id: number): Promise<Story | undefined> {
    return this.storiesMap.get(id);
  }
  
  // Location methods
  async getAllLocations(): Promise<Location[]> {
    return Array.from(this.locationsMap.values());
  }
  
  // Timeline methods
  async getAllTimelineEvents(): Promise<TimelineEvent[]> {
    return Array.from(this.timelineEventsMap.values());
  }
  
  // Memorial methods
  async getAllMemorials(): Promise<Memorial[]> {
    return Array.from(this.memorialsMap.values());
  }
  
  async createMemorial(memorial: InsertMemorial & { date: Date }): Promise<Memorial> {
    const id = this.memorialCurrentId++;
    const newMemorial: Memorial = { ...memorial, id };
    this.memorialsMap.set(id, newMemorial);
    return newMemorial;
  }
  
  // Seed the storage with initial data
  private seedData() {
    // Seed stories
    this.addStory({
      title: "Anna de Vries: De koerier van Amsterdam",
      subtitle: "Als jonge vrouw vervoerde Anna geheime documenten door de bezette stad. Haar onopvallende verschijning maakte haar een essentieel onderdeel van het ondergrondse netwerk.",
      description: "Anna de Vries was een 23-jarige secretaresse toen de oorlog uitbrak. Haar schijnbaar onopvallende verschijning maakte haar een ideale koerier voor het verzet. Tussen 1942 en 1944 vervoerde ze honderden geheime documenten, vervalste persoonsbewijzen en berichten door Amsterdam. Ze verstopte deze documenten in dubbele bodems van boodschappentassen, in haar kapsel en soms in de voering van haar kleding. Anna's verhaal is er een van alledaagse moed: ze nam enorme risico's tijdens haar dagelijkse routine. In april 1944 werd ze bijna gepakt bij een controle, maar dankzij haar tegenwoordigheid van geest en de hulp van een omstander wist ze te ontsnappen. Na de oorlog trouwde Anna en sprak ze zelden over haar verzetsactiviteiten. Pas in de jaren '80 begon ze haar ervaringen te delen met historici en schoolkinderen.",
      spotifyUrl: "https://open.spotify.com/episode/1ezdL2LcfszVeIyHFB1MWZ",
      spotifyEmbedId: "1ezdL2LcfszVeIyHFB1MWZ",
      duration: "32 minuten",
      location: "Amsterdam",
      timeframe: "1942-1944",
      imageUrl: "https://images.unsplash.com/photo-1562895978-63222af2d7dd?auto=format&fit=crop&q=80&w=500"
    });
    
    this.addStory({
      title: "Jan Bakker: De drukker van het verzet",
      subtitle: "Met zijn verborgen drukpers produceerde Jan illegale kranten en vervalste documenten die levens redden. Zijn verhaal laat zien hoe gewone ambachtslieden buitengewone helden werden.",
      description: "Jan Bakker was een meesterdrukker met een kleine drukkerij in Rotterdam. Toen de bezetting begon, besloot hij zijn vakmanschap te gebruiken om tegen de Duitsers te vechten. In een geheime kelder onder zijn werkplaats installeerde hij een oude drukpers waarop hij illegale kranten zoals 'Het Parool' en 'Trouw' drukte. Maar zijn belangrijkste bijdrage aan het verzet waren de duizenden vervalste identiteitsbewijzen, voedselbonnen en andere officiële documenten die hij produceerde. Deze vervalsingen waren zo vakkundig gemaakt dat ze door de meeste controles kwamen en daardoor levens redden van onderduikers, Joodse Nederlanders en geallieerde piloten. Jan werkte vaak hele nachten door, met gevaar voor eigen leven. In 1943 ontsnapte hij ternauwernood aan arrestatie toen Duitse soldaten zijn buurt doorzochten, maar ze ontdekten zijn ondergrondse werkplaats nooit. Na de oorlog bleef Jan drukker en vertelde hij zijn verhaal aan jongere generaties tot aan zijn dood in 1982.",
      spotifyUrl: "https://open.spotify.com/episode/1ezdL2LcfszVeIyHFB1MWZ",
      spotifyEmbedId: "1ezdL2LcfszVeIyHFB1MWZ",
      duration: "29 minuten",
      location: "Rotterdam",
      timeframe: "1940-1945",
      imageUrl: "https://images.unsplash.com/photo-1551845889-a19ca8932169?auto=format&fit=crop&q=80&w=500"
    });
    
    this.addStory({
      title: "Familie Cohen: Onderduik en redding",
      subtitle: "Het verhaal van de familie Cohen die meer dan twee jaar ondergedoken leefde op een zolder in Utrecht. Een verhaal over angst, hoop en de buitengewone moed van de mensen die hen hielpen.",
      description: "In april 1942 dook de familie Cohen - David, Ruth en hun twee jonge kinderen Sarah en Jacob - onder op de zolder van een boekwinkel in Utrecht. De eigenaar, Pieter de Wit, was een vooroorlogse vriend die zonder aarzelen besloot hen te helpen toen de deportaties begonnen. De zolderruimte was klein, slechts 15 vierkante meter, en daar leefden ze 25 maanden lang in stilte en angst. Overdag moesten de kinderen, toen 6 en 8 jaar oud, fluisteren en op sokken lopen om niet ontdekt te worden door klanten in de winkel beneden. De familie Cohen overleefde dankzij een netwerk van helpers: naast Pieter waren er nog minstens vijf andere mensen die boodschappen brachten, voor medische zorg zorgden en soms zelfs boeken en speelgoed voor de kinderen meebrachten. Hun onderduikperiode werd gekenmerkt door momenten van intense angst - zoals de keer dat Duitse soldaten de winkel doorzochten - maar ook door kleine vreugdes en de kracht van menselijke verbondenheid. Na de bevrijding emigreerde de familie uiteindelijk naar Israël, maar hielden altijd contact met hun redders in Nederland.",
      spotifyUrl: "https://open.spotify.com/episode/1ezdL2LcfszVeIyHFB1MWZ",
      spotifyEmbedId: "1ezdL2LcfszVeIyHFB1MWZ",
      duration: "38 minuten",
      location: "Utrecht",
      timeframe: "1942-1944",
      imageUrl: "https://images.unsplash.com/photo-1575994927432-249edb65cc87?auto=format&fit=crop&q=80&w=500"
    });
    
    // Seed locations
    this.addLocation({
      name: "Amsterdam",
      posX: 150,
      posY: 150,
      storyId: 1
    });
    
    this.addLocation({
      name: "Rotterdam",
      posX: 250,
      posY: 200,
      storyId: 2
    });
    
    this.addLocation({
      name: "Utrecht",
      posX: 200,
      posY: 220,
      storyId: 3
    });
    
    this.addLocation({
      name: "Nijmegen",
      posX: 300,
      posY: 300,
      storyId: 0
    });
    
    this.addLocation({
      name: "Eindhoven",
      posX: 200,
      posY: 350,
      storyId: 0
    });
    
    // Seed timeline events
    // Tijdlijn weerstandhelden specifieke events
    this.addTimelineEvent({
      year: "1893",
      date: "26 mei 1893",
      title: "Geboorte van Helena Kuipers-Rietberg",
      description: "Helena Kuipers-Rietberg, later bekend als \"Tante Riek\", wordt geboren in Winterswijk.",
      position: "left"
    });
    
    this.addTimelineEvent({
      year: "1896",
      date: "22 februari 1896",
      title: "Geboorte van Reinder de Lange",
      description: "Reinder Gebbienus de Lange wordt geboren in Sleen, Drenthe.",
      position: "right"
    });
    
    this.addTimelineEvent({
      year: "1911",
      date: "1 januari 1911",
      title: "Geboorte van Frans Duwaer",
      description: "Frans Duwaer wordt geboren in Amsterdam. Hij zou later een cruciale rol spelen bij het vervalsen van persoonsbewijzen.",
      position: "left"
    });
    
    this.addTimelineEvent({
      year: "43",
      date: "April 1943",
      title: "Aanslag op het bevolkingsregister",
      description: "Verzetsstrijders plegen een aanslag op het Amsterdamse bevolkingsregister om deportaties te bemoeilijken.",
      position: "left"
    });
    
    this.addTimelineEvent({
      year: "44",
      date: "September 1944",
      title: "Operatie Market Garden",
      description: "Het verzet speelt een cruciale rol bij de geallieerde operatie, door inlichtingen te verzamelen en piloten te helpen.",
      position: "right"
    });
    
    this.addTimelineEvent({
      year: "45",
      date: "Mei 1945",
      title: "Bevrijding",
      description: "Na vijf jaar bezetting wordt Nederland bevrijd. Het verzet speelt een belangrijke rol in de overgang naar vrede.",
      position: "left"
    });
    
    // Seed memorials
    this.addMemorial({
      name: "Emma Jansen",
      message: "Mijn opa vertelde altijd over de moed van de verzetsstrijders. Hun verhalen mogen nooit vergeten worden. Dank voor deze prachtige podcast die hun stemmen laat horen.",
      date: this.getDaysAgo(3),
      isCandle: false
    });
    
    this.addMemorial({
      name: "",
      message: "Als we deze verhalen vertellen, leven zij door. Vrijheid is niet vanzelfsprekend, dat besef ik elke keer weer als ik naar deze podcast luister.",
      date: this.getDaysAgo(5),
      isCandle: false
    });
    
    this.addMemorial({
      name: "Peter Visser",
      message: "Het verhaal van Jan Bakker raakte me diep. Mijn eigen opa was ook drukker. Deze verhalen verbinden generaties en laten ons nooit vergeten wat er op het spel stond.",
      date: this.getDaysAgo(7),
      isCandle: false
    });
    
    // Seed candles
    this.addMemorial({
      name: "Anna",
      message: "In herinnering aan allen die vochten voor onze vrijheid.",
      date: this.getDaysAgo(2),
      isCandle: true
    });
    
    this.addMemorial({
      name: "Marco",
      message: "Voor mijn grootouders, die de oorlog meemaakten.",
      date: this.getDaysAgo(3),
      isCandle: true
    });
    
    this.addMemorial({
      name: "Eva",
      message: "Opdat we nooit vergeten.",
      date: this.getDaysAgo(1),
      isCandle: true
    });
    
    this.addMemorial({
      name: "Paul",
      message: "Voor alle helden van het verzet.",
      date: this.getDaysAgo(4),
      isCandle: true
    });
    
    this.addMemorial({
      name: "Sophie",
      message: "Laten we de lessen uit het verleden meenemen naar de toekomst.",
      date: this.getDaysAgo(2),
      isCandle: true
    });
    
    this.addMemorial({
      name: "Thomas",
      message: "Voor vrijheid en vrede.",
      date: this.getDaysAgo(5),
      isCandle: true
    });
  }
  
  // Helper method for adding a story
  private addStory(storyData: Omit<Story, 'id'>): void {
    const id = this.storyCurrentId++;
    const story: Story = { ...storyData, id };
    this.storiesMap.set(id, story);
  }
  
  // Helper method for adding a location
  private addLocation(locationData: Omit<Location, 'id'>): void {
    const id = this.locationCurrentId++;
    const location: Location = { ...locationData, id };
    this.locationsMap.set(id, location);
  }
  
  // Helper method for adding a timeline event
  private addTimelineEvent(eventData: Omit<TimelineEvent, 'id'>): void {
    const id = this.timelineEventCurrentId++;
    const event: TimelineEvent = { ...eventData, id };
    this.timelineEventsMap.set(id, event);
  }
  
  // Helper method for adding a memorial
  private addMemorial(memorialData: Omit<Memorial, 'id'>): void {
    const id = this.memorialCurrentId++;
    const memorial: Memorial = { ...memorialData, id };
    this.memorialsMap.set(id, memorial);
  }
  
  // Helper for creating dates in the past
  private getDaysAgo(days: number): Date {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return date;
  }
}

export const storage = new MemStorage();
