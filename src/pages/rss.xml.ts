import rss from '@astrojs/rss';
import { getPosts, postUrl } from '../lib/blog';
import { site } from '../lib/site';

export const GET = async () =>
  rss({
    title: `${site.name}: blog`,
    description: 'Novosti iz Šah kluba Končar.',
    site: import.meta.env.SITE,
    items: (await getPosts()).map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postUrl(post),
    })),
    customData: '<language>hr</language>',
  });
