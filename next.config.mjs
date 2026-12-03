import nextra from 'nextra';

export default nextra({})({
  output: 'export',
  basePath: '/docs',
  trailingSlash: true,
  images: { unoptimized: true }
});
