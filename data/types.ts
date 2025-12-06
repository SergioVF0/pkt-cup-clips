export interface Clip {
  id: string;
  title: string;
  views?: number;
  duration?: string;
  url?: string;
}

export interface Participant {
  id: string;
  name: string;
  partner: string | null;
  avatarUrl: string;
  themeColor: string;
  clips: Clip[];
}