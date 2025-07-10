
export interface TravelPackage {
  title: string;
  subtitle: string;
  startingBid: string;
  description: string;
  location: string;
  imagePrompt: string; // The AI will generate this prompt for the image model
  imageUrl?: string;
}

export interface SportPackage {
    name: string;
    startingBid: string;
    details: string;
}

export interface Sponsor {
    name: string;
    level: string;
}

export interface WelcomeSection {
    title: string;
    body: string;
}

export interface AuctionFlyerContent {
  mainHeadline: string;
  tagline: string;
  heroImagePrompt: string;
  welcomeSection: WelcomeSection;
  travelPackages: TravelPackage[];
  sportsSection: {
    title: string;
    packages: SportPackage[];
  };
  sponsors: {
      title: string;
      list: Sponsor[];
  };
  howToBid: {
    title: string;
    steps: string[];
  };
  foundationInfo: string;
}

// Final data structure including the generated image URLs
export interface AuctionFlyerData extends AuctionFlyerContent {
    heroImageUrl: string;
}