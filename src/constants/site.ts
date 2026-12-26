export const SITE = {
  description: '개발자 김민지의 블로그입니다. 배우고 경험한 것을 기록합니다.',
  shortTitle: 'mnz',
  title: '김민지 블로그',
};

export const AUTHOR = {
  email: 'minzidev@gmail.com',
  githubUrl: 'https://github.com/mnxmnz',
  jobTitle: '개발자',
  linkedInUrl: 'https://www.linkedin.com/in/dev-mnxmnz',
  name: '김민지',
};

export const SECTIONS = {
  about: { href: '/about/', title: 'About' },
  books: { href: '/books/', title: 'Books' },
  posts: { href: '/', title: 'Posts' },
};

const today = Temporal.Now.plainDateISO();

export const COPYRIGHT = `© 2021-${today.year} ${AUTHOR.name}`;

export const RSS_PATH = '/rss.xml';

export const FEEDBACK_URL = 'https://forms.gle/TVvPQHE5yJrZhtzF9';
