export interface VodLink {
  title: string;
  url: string;
}

export interface Clip {
  id: string;
  title: string;
  duration?: string;
  url?: string;
  thumbnail?: string | null; // <--- AÑADE ESTA LÍNEA
}

export interface Participant {
  id: string;
  name: string;
  partner: string | null;
  avatarUrl: string;
  themeColor: string;
  clips: Clip[];
  vods?: VodLink[];
}