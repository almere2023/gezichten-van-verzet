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
    // Ensure name is either a string or null, not undefined
    const name = memorial.name === undefined ? null : memorial.name;
    const newMemorial: Memorial = { ...memorial, id, name };
    this.memorialsMap.set(id, newMemorial);
    return newMemorial;
  }
  
  // Seed the storage with initial data
  private seedData() {
    // Seed stories met de vier bekende verzetshelden (beginnend met Samuel Esmeijer)
    this.addStory({
      title: "Samuel Esmeijer – Politieagent die zich keerde tegen het systeem",
      subtitle: "",
      description: "Samuel Esmeijer (1919-1944) was een Nederlandse politieagent die zich bij het verzet aansloot. Hij weigerde zich bij de SS te voegen en kreeg oneervol ontslag. Als verzetsstrijder gebruikte hij de schuilnaam 'Paul' en werd leider van meerdere knokploegen in Rotterdam en Zuid-Holland. Hij coördineerde overvallen op distributiekantoren, gevangenissen en leidde de bevrijding van Joodse onderduikers. In november 1944 werd hij tijdens een verkenning bij de Willem III-kazerne in Apeldoorn neergeschoten door een Duitse officier.",
      spotifyUrl: "https://open.spotify.com/episode/5er0vfLKgvF5R1gNHgN3gL",
      spotifyEmbedId: "5er0vfLKgvF5R1gNHgN3gL",
      audioFile: "/attached_assets/Gezichten van Verzet Samuel Esmeijer .MP3",
      duration: "09:40 minuten",
      location: "Rotterdam",
      timeframe: "1919-1944",
      imageUrl: "/Samuel_Esmeijer(c)OGS.jpg"
    });
    
    this.addStory({
      title: "Reinder 'Bies' de Lange – Kapitein in het verzet",
      subtitle: "Als kapitein bij de Generale Staf KNIL leidde Reinder 'Bies' de Lange het verzet in Nederlands-Indië",
      description: "Reinder Gebbienus ('Biennus' of 'Bies') de Lange (1896-1943) was een Nederlandse kapitein en verzetsstrijder in Nederlands-Indië tijdens de Tweede Wereldoorlog. Onder de schuilnaam 'De Graaf' leidde hij de 'Groep de Lange' in Bandoeng, waar hij sabotage, wapendiefstal en communicatie met de geallieerden coördineerde. Na verraad werd hij op 27 augustus 1942 gearresteerd en op 12 april 1943 geëxecuteerd in Batavia-Antjol. Voor zijn moed werd hij postuum onderscheiden met de Militaire Willems-Orde, het Verzetsherdenkingskruis en de Verzetsster Oost-Azië.",
      spotifyUrl: "https://open.spotify.com/episode/6c3CAo3VBADkswX15ctrue",
      spotifyEmbedId: "6c3CAo3VBADkswX15ctrue",
      audioFile: "",
      duration: "9:37 minuten",
      location: "Nederlands-Indië",
      timeframe: "1942-1943",
      imageUrl: "/Reinder de Lange(c)OGS.jpg"
    });
    
    this.addStory({
      title: "Helena Kuipers-Rietberg: Moeder van het verzet",
      subtitle: "Helena Kuipers-Rietberg was een van de oprichters van de Landelijke Organisatie voor Hulp aan Onderduikers (LO).",
      description: "Helena Kuipers-Rietberg (1893-1944), ook bekend als 'Tante Riek', was een Nederlandse verzetsstrijdster tijdens de Tweede Wereldoorlog. Ze was een van de oprichters van de Landelijke Organisatie voor Hulp aan Onderduikers (LO), een van de grootste verzetsorganisaties in Nederland tijdens de oorlog. De LO hielp joden, verzetsstrijders en anderen die moesten onderduiken om aan de nazi's te ontsnappen. Helena werd in 1944 gearresteerd en naar het concentratiekamp Ravensbrück gedeporteerd, waar ze later dat jaar stierf. Haar bijdrage aan het verzet en haar moed worden tot op de dag van vandaag herdacht.",
      spotifyUrl: "https://open.spotify.com/episode/1ezdL2LcfszVeIyHFB1MWZ",
      spotifyEmbedId: "1ezdL2LcfszVeIyHFB1MWZ",
      audioFile: "",
      duration: "35 minuten",
      location: "Winterswijk",
      timeframe: "1941-1944",
      imageUrl: "/Helena_Kuipers-Rietberg(c)OGS.jpg"
    });
    
    this.addStory({
      title: "Frans Duwaer: Meestervervalser voor het verzet",
      subtitle: "Frans Duwaer gebruikte zijn drukkerij om duizenden vervalste documenten te produceren die levens redden tijdens de bezetting.",
      description: "Frans Duwaer (1911-1944) was een Nederlandse drukker en verzetsstrijder tijdens de Tweede Wereldoorlog. Hij gebruikte zijn drukkerij in Amsterdam om duizenden vervalste identiteitsbewijzen, stempels, en andere documenten te produceren die cruciaal waren voor het redden van levens. Naar schatting heeft zijn werk bijgedragen aan de redding van 66.000 mensen. Duwaer werd in 1944 verraden, gearresteerd en later door de nazi's geëxecuteerd. Zijn vakmanschap en moed waren van onschatbare waarde voor het Nederlandse verzet.",
      spotifyUrl: "https://open.spotify.com/episode/1ezdL2LcfszVeIyHFB1MWZ",
      spotifyEmbedId: "1ezdL2LcfszVeIyHFB1MWZ",
      audioFile: "",
      duration: "32 minuten",
      location: "Amsterdam",
      timeframe: "1940-1944",
      imageUrl: "/Frans_Duwaer(c)OGS.png"
    });
    
    // Seed locations
    this.addLocation({
      name: "Rotterdam",
      posX: 170,
      posY: 190,
      storyId: 1
    });
    
    this.addLocation({
      name: "Bandoeng",
      posX: 300,
      posY: 80,
      storyId: 2
    });
    
    this.addLocation({
      name: "Winterswijk",
      posX: 280,
      posY: 220,
      storyId: 3
    });
    
    this.addLocation({
      name: "Amsterdam",
      posX: 150,
      posY: 150,
      storyId: 4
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
      year: "1919",
      date: "1919",
      title: "Geboorte van Samuel Esmeijer",
      description: "Samuel Esmeijer wordt geboren in Driebergen. Hij zou later als politieagent bij het verzet gaan en knokploegen leiden.",
      position: "right"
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
      name: null,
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
    // Ensure name is either a string or null, not undefined
    const name = memorialData.name === undefined ? null : memorialData.name;
    const memorial: Memorial = { ...memorialData, id, name };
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
