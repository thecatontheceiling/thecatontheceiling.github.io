import { defineMdastPlugin } from 'satteri';
import { isExternal } from './links.js';

export default defineMdastPlugin({
  name: 'external-links',
  link(node, ctx) {
    if (!isExternal(node.url)) return;

    const data = node.data;
    const hProperties = {
      ...data?.hProperties,
      class: [data?.hProperties?.class, 'external'].filter(Boolean).join(' '),
      target: '_blank',
      rel: 'noopener noreferrer',
    };

    ctx.setProperty(node, 'data', { ...data, hProperties });
  },
});
