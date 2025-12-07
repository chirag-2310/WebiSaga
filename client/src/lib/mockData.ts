import { subDays, addDays } from "date-fns";
import fantasyCover from "@assets/generated_images/fantasy_comic_cover_with_magic_and_sword.png";
import romanceCover from "@assets/generated_images/romance_comic_cover_high_school.png";
import actionCover from "@assets/generated_images/action_manhwa_cover_dark_fantasy.png";
import sliceCover from "@assets/generated_images/slice_of_life_comic_cover_cozy_cafe.png";
import scifiCover from "@assets/generated_images/sci-fi_cyberpunk_comic_cover.png";
import comedyCover from "@assets/generated_images/comedy_webtoon_cover_developer_life.png";
import fantasyRomanceCover from "@assets/generated_images/fantasy_romance_webtoon_cover_princess.png";
import ghostCover from "@assets/generated_images/ghost_roommate_webtoon_cover.png";
import spaceCover from "@assets/generated_images/space_courier_sci-fi_cover.png";
import cookingCover from "@assets/generated_images/magic_cooking_fantasy_cover.png";

// --- Types ---

export interface Series {
  id: string;
  title: string;
  coverImage: string;
  authors: string[];
  genres: string[];
  description: string;
  views: string;
  likes: string;
  subscribers: string;
  rating: number;
  updateSchedule: string;
  tags: string[];
  isOriginal: boolean;
  isCanvas: boolean;
  status: "Ongoing" | "Completed" | "Hiatus";
}

export interface Episode {
  id: string;
  seriesId: string;
  title: string;
  number: number;
  releaseDate: string;
  likes: number;
  commentsCount: number;
  thumbnailImage: string;
}

export interface Comment {
  id: string;
  episodeId: string;
  authorName: string;
  avatarUrl: string;
  timestamp: string;
  text: string;
  likes: number;
}

// --- Mock Data ---

export const GENRES = [
  "Drama", "Fantasy", "Comedy", "Action", "Slice of Life", 
  "Romance", "Superhero", "Sci-fi", "Thriller", "Supernatural", "Mystery", "Horror", "Historical"
];

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const MOCK_SERIES: Series[] = [
  {
    id: "1",
    title: "The Crystal Sword",
    coverImage: fantasyCover,
    authors: ["ArtMaster", "StoryTeller"],
    genres: ["Fantasy", "Action"],
    description: "A young hero discovers an ancient crystal sword that grants him the power to save his floating kingdom from the void.",
    views: "123M",
    likes: "5.2M",
    subscribers: "1.2M",
    rating: 9.8,
    updateSchedule: "EVERY TUESDAY",
    tags: ["Magic", "Adventure", "Sword"],
    isOriginal: true,
    isCanvas: false,
    status: "Ongoing"
  },
  {
    id: "2",
    title: "My High School Crush",
    coverImage: romanceCover,
    authors: ["RomanceQueen"],
    genres: ["Romance", "Drama"],
    description: "She never noticed him until the day he dropped his eraser. A sweet story of first love.",
    views: "89M",
    likes: "3.1M",
    subscribers: "800K",
    rating: 9.6,
    updateSchedule: "EVERY FRIDAY",
    tags: ["School", "Sweet", "Couple"],
    isOriginal: true,
    isCanvas: false,
    status: "Ongoing"
  },
  {
    id: "3",
    title: "Shadow Hunter",
    coverImage: actionCover,
    authors: ["DarkArtist"],
    genres: ["Action", "Supernatural"],
    description: "In a world where shadows come to life, only one hunter can stop them.",
    views: "240M",
    likes: "12M",
    subscribers: "3M",
    rating: 9.9,
    updateSchedule: "EVERY WEDNESDAY",
    tags: ["Monsters", "Dark", "Fighting"],
    isOriginal: true,
    isCanvas: false,
    status: "Ongoing"
  },
  {
    id: "4",
    title: "Cafe Cats",
    coverImage: sliceCover,
    authors: ["CozyVibes"],
    genres: ["Slice of Life", "Comedy"],
    description: "Welcome to the cafe where all the staff are cats... or are they?",
    views: "45M",
    likes: "1.5M",
    subscribers: "500K",
    rating: 9.7,
    updateSchedule: "EVERY SUNDAY",
    tags: ["Cats", "Coffee", "Funny"],
    isOriginal: true,
    isCanvas: false,
    status: "Ongoing"
  },
  {
    id: "5",
    title: "Neon Heart",
    coverImage: scifiCover,
    authors: ["CyberPunk"],
    genres: ["Sci-fi", "Thriller"],
    description: "In 2099, love is just a glitch in the system.",
    views: "15M",
    likes: "800K",
    subscribers: "200K",
    rating: 9.4,
    updateSchedule: "EVERY MONDAY",
    tags: ["Future", "Robots", "AI"],
    isOriginal: false,
    isCanvas: true,
    status: "Ongoing"
  },
  {
    id: "6",
    title: "Daily Life of a Dev",
    coverImage: comedyCover,
    authors: ["CodeMonkey"],
    genres: ["Comedy", "Slice of Life"],
    description: "Bugs, features, and coffee. The life of a developer.",
    views: "50K",
    likes: "2K",
    subscribers: "1K",
    rating: 8.5,
    updateSchedule: "EVERY THURSDAY",
    tags: ["Tech", "Humor"],
    isOriginal: false,
    isCanvas: true,
    status: "Ongoing"
  },
  {
    id: "7",
    title: "The Lost Princess",
    coverImage: fantasyRomanceCover,
    authors: ["IndieArtist"],
    genres: ["Fantasy", "Romance"],
    description: "A princess wakes up in a modern world with no memory.",
    views: "120K",
    likes: "5K",
    subscribers: "3K",
    rating: 9.2,
    updateSchedule: "EVERY SATURDAY",
    tags: ["Isekai", "Royalty"],
    isOriginal: false,
    isCanvas: true,
    status: "Ongoing"
  },
  {
    id: "8",
    title: "My Roommate is a Ghost",
    coverImage: ghostCover,
    authors: ["SpookyDraws"],
    genres: ["Comedy", "Supernatural"],
    description: "Living with a ghost isn't scary, it's just annoying.",
    views: "45K",
    likes: "1.5K",
    subscribers: "800",
    rating: 8.9,
    updateSchedule: "EVERY FRIDAY",
    tags: ["Ghost", "Roommates"],
    isOriginal: false,
    isCanvas: true,
    status: "Ongoing"
  },
  {
    id: "9",
    title: "Space Courier",
    coverImage: spaceCover,
    authors: ["StarWalker"],
    genres: ["Sci-fi", "Action"],
    description: "Delivering packages across the galaxy, one danger at a time.",
    views: "30K",
    likes: "1K",
    subscribers: "500",
    rating: 8.7,
    updateSchedule: "EVERY MONDAY",
    tags: ["Space", "Action"],
    isOriginal: false,
    isCanvas: true,
    status: "Ongoing"
  },
  {
    id: "10",
    title: "Cooking with Magic",
    coverImage: cookingCover,
    authors: ["ChefWitch"],
    genres: ["Fantasy", "Slice of Life"],
    description: "Every dish has a magical side effect.",
    views: "80K",
    likes: "3.5K",
    subscribers: "2K",
    rating: 9.4,
    updateSchedule: "EVERY SUNDAY",
    tags: ["Cooking", "Magic"],
    isOriginal: false,
    isCanvas: true,
    status: "Ongoing"
  }
];

export const MOCK_EPISODES: Record<string, Episode[]> = {
  "1": Array.from({ length: 20 }).map((_, i) => ({
    id: `ep-${20 - i}`,
    seriesId: "1",
    title: `Episode ${20 - i}`,
    number: 20 - i,
    releaseDate: subDays(new Date(), i * 7).toISOString(),
    likes: 12000 + i * 100,
    commentsCount: 500 + i * 10,
    thumbnailImage: fantasyCover
  })),
  "2": Array.from({ length: 15 }).map((_, i) => ({
    id: `ep-${15 - i}`,
    seriesId: "2",
    title: `Chapter ${15 - i}`,
    number: 15 - i,
    releaseDate: subDays(new Date(), i * 7).toISOString(),
    likes: 8000 + i * 50,
    commentsCount: 300 + i * 5,
    thumbnailImage: romanceCover
  })),
  "3": Array.from({ length: 50 }).map((_, i) => ({
    id: `ep-${50 - i}`,
    seriesId: "3",
    title: `Episode ${50 - i}`,
    number: 50 - i,
    releaseDate: subDays(new Date(), i * 7).toISOString(),
    likes: 25000 + i * 100,
    commentsCount: 1000 + i * 20,
    thumbnailImage: actionCover
  })),
  "4": Array.from({ length: 10 }).map((_, i) => ({
    id: `ep-${10 - i}`,
    seriesId: "4",
    title: `Cat ${10 - i}`,
    number: 10 - i,
    releaseDate: subDays(new Date(), i * 7).toISOString(),
    likes: 5000 + i * 100,
    commentsCount: 200 + i * 10,
    thumbnailImage: sliceCover
  })),
  "5": Array.from({ length: 5 }).map((_, i) => ({
    id: `ep-${5 - i}`,
    seriesId: "5",
    title: `System Log ${5 - i}`,
    number: 5 - i,
    releaseDate: subDays(new Date(), i * 7).toISOString(),
    likes: 2000 + i * 100,
    commentsCount: 100 + i * 10,
    thumbnailImage: scifiCover
  })),
};

export const MOCK_COMMENTS: Comment[] = [
  {
    id: "c1",
    episodeId: "ep-20",
    authorName: "WebtoonFan123",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
    timestamp: "2 hours ago",
    text: "Omg I can't believe that cliffhanger!!!",
    likes: 452
  },
  {
    id: "c2",
    episodeId: "ep-20",
    authorName: "MangaLover",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka",
    timestamp: "5 hours ago",
    text: "The art in this episode is top tier.",
    likes: 120
  },
  {
    id: "c3",
    episodeId: "ep-20",
    authorName: "ReaderX",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob",
    timestamp: "1 day ago",
    text: "Finally they are together!",
    likes: 890
  }
];
