interface ISiteMetadataResult {
  siteTitle: string;
  siteUrl: string;
  description: string;
  logo: string;
  navLinks: {
    name: string;
    url: string;
  }[];
}

const getBasePath = () => {
  const baseUrl = import.meta.env.BASE_URL;
  return baseUrl === '/' ? '' : baseUrl;
};

const data: ISiteMetadataResult = {
  siteTitle: '青沙雨的跑步空间',
  siteUrl: 'https://www.zhihu.com/people/qing-sha-yu-71',
  logo: 'https://test.fukit.cn/autoupload/en/bEoHxe17USu8eQbbBmrF6t7Dp-yv5n-XB7p3Q3ZL76uyl5f0KlZfm6UsKj-HyTuv/20260227/WlzU/540X540/637a5a510b5102202a812c77.webp',
  description: 'Personal site and blog',
  navLinks: [
    {
      name: 'Summary',
      url: `${getBasePath()}/summary`,
    },
    {
      name: 'Strava',
      url: `https://www.strava.com/athletes/203969589`,
    },
    {
      name: '知乎',
      url: `https://www.zhihu.com/people/qing-sha-yu-71`,
    },
    {
      name: '小红书',
      url: `https://www.xiaohongshu.com/user/profile/60dd6e13000000000101f146`,
    }
  ],
};

export default data;
