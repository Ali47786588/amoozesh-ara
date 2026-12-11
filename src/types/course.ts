export type ScreenType =
  | 'architecture'
  | 'android-chrome'
  | 'termux'
  | 'android-files';

export interface TouchHighlight {
  stepNumber: number;
  targetLabel: string;
  instruction: string;
}

export interface StoryboardScene {
  id: string;
  sceneNumber: number;
  title: string;
  durationSec: number;
  screenType: ScreenType;
  screenHeader: string;
  screenUrlOrTitle: string;
  screenLines: string[];
  highlightTermuxKey?: string;
  touchHighlights: TouchHighlight[];
  narrationScript: string;
  visualDirectorNote: string;
}

export interface TermuxCommandStep {
  id: string;
  title: string;
  plainExplanation: string;
  command: string;
  expectedOutput: string;
  safetyNote?: string;
  runsOn: 'android-termux' | 'vps-ssh' | 'psql-prompt';
}

export interface TroubleshootingItem {
  id: string;
  errorTitle: string;
  errorSnippet: string;
  cause: string;
  safeFix: string;
  fixCommand?: string;
}

export interface CourseChapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  levelLabel: string;
  goalSummary: string;
  illustrationPath?: string;
  illustrationCaption?: string;
  plainLanguageIntro: string[];
  androidTouchSteps: string[];
  storyboardScenes: StoryboardScene[];
  commands: TermuxCommandStep[];
  troubleshooting: TroubleshootingItem[];
  completionChecklist: string[];
}

export interface SafeCourseVariables {
  serverIp: string;
  domain: string;
  linuxUser: string;
  dbName: string;
  dbUser: string;
  repoUrl: string;
  appPort: string;
}
