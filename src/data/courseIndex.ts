import { chaptersPart1 } from './courseChaptersPart1';
import { chaptersPart2 } from './courseChaptersPart2';
import { CourseChapter, SafeCourseVariables } from '../types/course';

export const ALL_CHAPTERS: CourseChapter[] = [...chaptersPart1, ...chaptersPart2];

export const DEFAULT_SAFE_VARS: SafeCourseVariables = {
  serverIp: '185.x.x.x',
  domain: 'banneraratrading.ir',
  linuxUser: 'deploy',
  dbName: 'banner_ara_db',
  dbUser: 'banner_ara_user',
  repoUrl: 'https://github.com/your-org/banner-ara-trading.git',
  appPort: '3000',
};

export function interpolateSafeVars(text: string, vars: SafeCourseVariables): string {
  return text
    .replaceAll('<SERVER_IP>', vars.serverIp.trim() || '185.x.x.x')
    .replaceAll('<YOUR_DOMAIN>', vars.domain.trim() || 'banneraratrading.ir')
    .replaceAll('<LINUX_USER>', vars.linuxUser.trim() || 'deploy')
    .replaceAll('<DB_NAME>', vars.dbName.trim() || 'banner_ara_db')
    .replaceAll('<DB_USER>', vars.dbUser.trim() || 'banner_ara_user')
    .replaceAll('<REPO_URL>', vars.repoUrl.trim() || 'https://github.com/your-org/banner-ara-trading.git')
    .replaceAll('<APP_PORT>', vars.appPort.trim() || '3000');
}

export function resolveAssetUrl(assetPath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = assetPath.startsWith('/') ? assetPath.slice(1) : assetPath;
  return `${cleanBase}${cleanPath}`;
}
