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
  {
    id: 'memory-09b81388',
    file: 'memory-09b81388.jpg',
    alt: 'A candid moment of us sharing a quiet smile',
    caption: 'Caught in the act of us',
    note: 'The best photos are the ones you don\'t pose for.',
    position: 'center',
  },
  {
    id: 'memory-7303ce78',
    file: 'memory-7303ce78.jpg',
    alt: 'A sweet selfie of us together',
    caption: 'Just us, no filter needed',
    note: 'Your smile makes every picture perfect.',
    position: 'center',
  },
  {
    id: 'memory-8299a03d',
    file: 'memory-8299a03d.jpg',
    alt: 'Us laughing together in a candid moment',
    caption: 'Laughter that echoes',
    note: 'The sound of your laugh is my favourite melody.',
    position: 'center',
  },
  {
    id: 'memory-d0bd6d02',
    file: 'memory-d0bd6d02.jpg',
    alt: 'A tender moment captured between us',
    caption: 'Small moments, big feelings',
    note: 'It\'s the quiet moments that stay the loudest.',
    position: 'center',
  },
  {
    id: 'memory-whatsapp-20260913',
    file: 'memory-whatsapp-20260913.jpg',
    alt: 'A precious memory shared on WhatsApp',
    caption: 'Sent with love, kept forever',
    note: 'Every message from you is a treasure.',
    position: 'center',
  },
  {
    id: 'memory-whatsapp-20260916-1',
    file: 'memory-whatsapp-20260916-1.jpg',
    alt: 'A lovely moment from our chats',
    caption: 'Little notes, big heart',
    note: 'The daily reminders that you care.',
    position: 'center',
  },
  {
    id: 'memory-whatsapp-20260916-2',
    file: 'memory-whatsapp-20260916-2.jpg',
    alt: 'Another sweet memory from our conversations',
    caption: 'Words that feel like hugs',
    note: 'Your words wrap around my heart.',
    position: 'center',
  },
  {
    id: 'memory-whatsapp-20260916-3',
    file: 'memory-whatsapp-20260916-3.jpg',
    alt: 'A cherished photo from our shared moments',
    caption: 'Frames of us',
    note: 'Every frame tells a story only we know.',
    position: 'center',
  },
  {
    id: 'memory-whatsapp-20260916-4',
    file: 'memory-whatsapp-20260916-4.jpg',
    alt: 'A beautiful memory captured and shared',
    caption: 'Moments that became memories',
    note: 'Time flies, but these stay.',
    position: 'center',
  },
  {
    id: 'memory-whatsapp-20260916-5',
    file: 'memory-whatsapp-20260916-5.jpg',
    alt: 'One more precious moment from us',
    caption: 'The collection keeps growing',
    note: 'And I want to save every single one.',
    position: 'center',
  },
  {
    id: 'memory-img2136',
    file: 'memory-img2136.jpg',
    alt: 'A beautiful captured moment of us',
    caption: 'Frozen in time, forever ours',
    note: 'Some moments are too precious to let go.',
    position: 'center',
  },
  {
    id: 'memory-img2242',
    file: 'memory-img2242.jpg',
    alt: 'A precious moment captured in time',
    caption: 'Every glance tells a story',
    note: 'The way you look at me says everything.',
    position: 'center',
  },
  {
    id: 'memory-img2243',
    file: 'memory-img2243.jpg',
    alt: 'A tender moment between us',
    caption: 'Holding onto this forever',
    note: 'These are the moments that define us.',
    position: 'center',
  },
  {
    id: 'memory-img3161',
    file: 'memory-img3161.jpg',
    alt: 'A beautiful memory frozen in time',
    caption: 'Time stands still when we are together',
    note: 'Every second with you is a treasure.',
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
  {
    id: 'memory-42e797b9',
    file: 'memory-42e797b9.mp4',
    title: 'A day to remember',
    description: 'Moving moments that feel like yesterday.',
    poster: 'memory-09b81388.jpg',
  },
  {
    id: 'memory-whatsapp-video-20260913',
    file: 'memory-whatsapp-video-20260913.mp4',
    title: 'Shared with love',
    description: 'A video memory sent across the distance.',
    poster: 'memory-whatsapp-20260913.jpg',
  },
  {
    id: 'memory-whatsapp-video-20260916',
    file: 'memory-whatsapp-video-20260916.mp4',
    title: 'Another day, another memory',
    description: 'Little videos that mean the world.',
    poster: 'memory-whatsapp-20260916-1.jpg',
  },
  {
    id: 'memory-img3196',
    file: 'memory-img3196.mp4',
    title: 'A beautiful day captured',
    description: 'Moving moments that feel like yesterday.',
    poster: 'memory-img3161.jpg',
  },
  {
    id: 'memory-img3195',
    file: 'memory-img3195.mp4',
    title: 'Another precious memory in motion',
    description: 'Little moments that mean everything.',
    poster: 'memory-img2136.jpg',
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
