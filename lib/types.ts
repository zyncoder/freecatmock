export type Section = { name: string; short: string; mins: number };
export type Question = {
  n: number;
  sec: number;
  g: number | null;
  stem: string;
  opts: string[];
  type: 'mcq' | 'tita';
  ans: number | string;
};
export type Paper = {
  id: string;
  title: string;
  source?: string;
  sections: Section[];
  questions: Question[];
  groups: Record<string, string>;
};
export type Status = 'na' | 'mk';
export type Attempt = {
  mode: 'exam' | 'practice';
  cur: number;
  sec: number;
  resp: Record<number, number | string>;
  status: Record<number, Status>;
  left: number[];
  done: boolean[];
  started: number;
  ended?: number;
  finished: boolean;
  score?: number;
  only?: number; // single-section attempt: the section index
  logged?: boolean; // results written to the progress record
};
