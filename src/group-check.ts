
import { Page } from 'playwright';

const MY_FACEBOOK_ID = '100001386906811';

export async function hasPendingPost(page: Page): Promise<boolean> {
  const pendingText = 'Очікує схвалення адміністратора';

  const count = await page.getByText(pendingText, {
    exact: false,
  }).count();

  console.log(`Pending text occurrences: ${count}`);

  return count > 0;
}

export async function hasMyLastPost(page: Page): Promise<boolean> {
  console.log('Checking the latest group post...');

  const articles = page.locator('[role="article"]');
  const count = await articles.count();

  if (count === 0) {
    throw new Error('Could not find group posts. Cannot safely continue.');
  }

  const latestPost = articles.first();

  const authorLinks = await latestPost.locator('a[href*="/user/"]').evaluateAll(
    (elements) =>
      elements.map((element) => ({
        text: (element as HTMLAnchorElement).innerText.trim(),
        href: (element as HTMLAnchorElement).getAttribute('href') || '',
      }))
  );

  const author = authorLinks.find((link) =>
    link.href.includes('/user/')
  );

  if (!author) {
    throw new Error('Could not identify the latest post author.');
  }

  const match = author.href.match(/\/user\/(\d+)/);

  if (!match) {
    throw new Error('Could not extract author Facebook ID.');
  }

  const authorId = match[1];

  console.log(`Latest post author: ${author.text}`);
  console.log(`Latest post author ID: ${authorId}`);

  const isMyPost = authorId === MY_FACEBOOK_ID;

  console.log(
    isMyPost
      ? '⚠️ Latest post belongs to your account.'
      : '✅ Latest post belongs to another user.'
  );

  return isMyPost;
}
