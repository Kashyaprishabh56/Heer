export type SitePage = 'home' | 'memories' | 'diary' | 'letter' | 'final-surprise'

export type MemoryPhoto = {
  id: string
  file: string
  alt: string
  caption: string
  note: string
  position?: string
}

export const media = (file: string) => `${import.meta.env.BASE_URL}media/${file}`

export const photos: MemoryPhoto[] = [
  {
    id: 'chai',
    file: 'chai-stall.jpeg',
    alt: 'A warm chai-stall portrait of a couple sharing a quiet moment',
    caption: 'A little chai, a lot of us',
    note: 'The kind of ordinary moment that somehow feels like a whole story.',
    position: 'center',
  },
  {
    id: 'road',
    file: 'same-road.jpeg',
    alt: 'A pencil-style portrait of a couple smiling together in a car',
    caption: 'Same road, better together',
    note: 'Every road feels softer when it leads back to you.',
    position: 'center',
  },
  {
    id: 'garden',
    file: 'blossom-garden.jpeg',
    alt: 'A couple beneath a flowering garden tree',
    caption: 'Under a thousand flowers',
    note: 'A little spring, saved forever.',
    position: 'center',
  },
  {
    id: 'wine',
    file: 'wine-sari.jpeg',
    alt: 'A warm vintage-style portrait of a couple sitting together',
    caption: 'The quiet kind of forever',
    note: 'My favourite place has always been next to you.',
    position: 'center',
  },
  {
    id: 'car',
    file: 'car-sketch.jpeg',
    alt: 'A sketched portrait of a couple looking at each other in a car',
    caption: 'The way you look at me',
    note: 'One look, and the whole world goes quiet.',
    position: 'center',
  },
  {
    id: 'cassette',
    file: 'cassette-sketch.jpeg',
    alt: 'A hand-drawn couple dancing beside a vintage car',
    caption: 'Our own little movie',
    note: 'Every memory with you deserves a replay.',
    position: 'center',
  },
]

export const videos = [
  {
    id: 'memory-one',
    file: 'memory-one.mp4',
    title: 'A moment worth replaying',
    description: 'A moving memory from us.',
    poster: 'chai-stall.jpeg',
  },
  {
    id: 'memory-two',
    file: 'memory-two.mp4',
    title: 'Keep this one close',
    description: 'Because the best moments deserve to move, laugh, and stay.',
    poster: 'wine-sari.jpeg',
  },
]

export const navItems: { id: SitePage; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'memories', label: 'Memories' },
  { id: 'diary', label: 'Diary' },
  { id: 'letter', label: 'Letter' },
  { id: 'final-surprise', label: 'Final surprise' },
]

export const proposalLetter =
  'Heer, tumhare bina meri zindagi ka har din ek khwaab jaisa lagta hai, aur main chahta hoon ki ye khwaab hamesha haqeeqat bana rahe. Jab se tum meri zindagi mein aayi ho, har cheez kitni sunder aur khushi se bhari lagne lagi hai. Tumhari muskaan mere din ko roshan kar deti hai, aur tumhari baatein mere dil ko sukoon deti hain. Main tumhare har ek ehsaas, har ek khushi aur gham ko apna banana chahta hoon. Kya tum meri zindagi ki sabse khoobsurat kahani ka hissa banogi? Heer, mujhse shaadi karlo aur mujhe duniya ka sabse khushkismat insaan bana do.'
