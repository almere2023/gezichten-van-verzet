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
      description: "",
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
      description: "",
      spotifyUrl: "https://open.spotify.com/episode/6c3CAo3VBADkswX15ctrue",
      spotifyEmbedId: "6c3CAo3VBADkswX15ctrue",
      audioFile: "",
      duration: "9:37 minuten",
      location: "Nederlands-Indië",
      timeframe: "1896-1943",
      imageUrl: "/Reinder de Lange(c)OGS.jpg"
    });
    
    this.addStory({
      title: "Helena Kuipers-Rietberg: Moeder van het verzet",
      subtitle: "Helena Kuipers-Rietberg was een van de oprichters van de Landelijke Organisatie voor Hulp aan Onderduikers (LO).",
      description: "",
      spotifyUrl: "https://open.spotify.com/episode/6aOHMQCT3DKY5OGNQLvjk0",
      spotifyEmbedId: "6aOHMQCT3DKY5OGNQLvjk0",
      audioFile: "",
      duration: "35 minuten",
      location: "Winterswijk",
      timeframe: "1893-1944",
      imageUrl: "/Helena_Kuipers-Rietberg(c)OGS.jpg"
    });
    
    this.addStory({
      title: "Frans Duwaer: Meestervervalser voor het verzet",
      subtitle: "Frans Duwaer was een Amsterdamse drukker die duizenden valse persoonsbewijzen maakte voor het verzet",
      description: "",
      spotifyUrl: "https://open.spotify.com/episode/4eCkJoHpZ3vJh6x8mnsiaX",
      spotifyEmbedId: "4eCkJoHpZ3vJh6x8mnsiaX",
      audioFile: "",
      duration: "10:23 minuten",
      location: "Amsterdam",
      timeframe: "1911-1944",
      imageUrl: "/Frans_Duwaer(c)OGS.png"
    });rzet",
      subtitle: "Frans Duwaer gebruikte zijn drukkerij om duizenden vervalste documenten te produceren die levens redden tijdens de bezetting.",
      description: "",
      spotifyUrl: "https://open.spotify.com/episode/1ezdL2LcfszVeIyHFB1MWZ",
      spotifyEmbedId: "1ezdL2LcfszVeIyHFB1MWZ",
      audioFile: "",
      duration: "32 minuten",
      location: "Amsterdam",
      timeframe: "1911-1944",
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
