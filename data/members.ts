export interface Member {
  name: string;
  username?: string;
  role: 'founder' | 'admin' | 'member';
  title?: string;
  visibility: 'public' | 'private';
  bio?: string;
}

export const FOUNDER: Member = {
  name: 'Salman Ahmad',
  username: 'ahmmikun',
  role: 'founder',
  title: 'Founder & Full Stack Architect',
  visibility: 'public',
  bio: 'Visionary behind CodeNoSekai. Leading collaborative open-source ecosystems, AI bots, and modern web architectures.',
};

export const ADMINS: Member[] = [
  {
    name: '𝚪𝚯𝚴𝚰𝚴',
    username: '7thRA-ONE',
    role: 'admin',
    title: 'Core Administrator & Security Lead',
    visibility: 'public',
  },
  {
    name: 'Aeon-San',
    role: 'admin',
    title: 'Core Systems Architect & Admin',
    visibility: 'public',
  },
  {
    name: 'Iron Man',
    username: 'IRON-M4N',
    role: 'admin',
    title: 'Backend Specialist & Infra',
    visibility: 'public',
  },
  {
    name: 'Ditzzzy',
    username: 'OhMyDitzzy',
    role: 'admin',
    title: 'Full Stack & Bot Developer',
    visibility: 'public',
  },
  {
    name: 'M Zain Ul Abideen',
    username: 'ZainulabdeenOfficial',
    role: 'admin',
    title: 'Frontend Lead & Tooling Creator',
    visibility: 'public',
  },
];

export const MEMBERS: Member[] = [
  {
    name: 'Alι Aryαɴ',
    username: 'AliAryanTech',
    role: 'member',
    title: 'Backend Developer',
    visibility: 'public',
  },
  {
    name: 'Siraj',
    username: 'BK9dev',
    role: 'member',
    title: 'Full Stack Developer',
    visibility: 'public',
  },
  {
    name: 'Daniel Scotfield',
    username: 'Danscot',
    role: 'member',
    title: 'Frontend Engineer',
    visibility: 'public',
  },
  {
    name: 'Tylor',
    username: 'Dark-Xploit',
    role: 'member',
    title: 'Security Researcher & Dev',
    visibility: 'public',
  },
  {
    name: 'Efeurhobo Bullish',
    username: 'empiretechlabs',
    role: 'member',
    title: 'Systems Developer',
    visibility: 'public',
  },
  {
    name: 'Gul Shair',
    username: 'gulshairdev',
    role: 'member',
    title: 'Web & API Developer',
    visibility: 'public',
  },
  {
    name: 'GURU SENSEI',
    username: 'Guru322',
    role: 'member',
    title: 'Full Stack Engineer',
    visibility: 'public',
  },
  {
    name: 'Kiyo Editz',
    username: 'KiyoEditz',
    role: 'member',
    title: 'UI/UX & Creative Dev',
    visibility: 'public',
  },
  {
    name: 'Muhammad Restu',
    username: 'MuhammadRestu999',
    role: 'member',
    title: 'Frontend Developer',
    visibility: 'public',
  },
  {
    name: 'Nopal Mau Makan',
    username: 'NopalDev1',
    role: 'member',
    title: 'Full Stack Developer',
    visibility: 'public',
  },
  {
    name: 'Ronen singha',
    username: 'Ronen6999',
    role: 'member',
    title: 'Backend Developer',
    visibility: 'public',
  },
  {
    name: 'ZEESHAN SARFRAZ',
    username: 'xeeshan-zs',
    role: 'member',
    title: 'Web & API Developer',
    visibility: 'public',
  },
];

export const ALL_COMMUNITY_MEMBERS: Member[] = [
  FOUNDER,
  ...ADMINS,
  ...MEMBERS,
];
