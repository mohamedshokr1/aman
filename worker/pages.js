// Page templates for Aman. Arabic UI, RTL, mobile first.
// Copy is deliberately short: the number and the verdict carry the screen.

const MARK = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <path d="M12 2.6 4.4 5.5v6.1c0 4.7 3.2 8.3 7.6 9.8 4.4-1.5 7.6-5.1 7.6-9.8V5.5L12 2.6Z" stroke="#E9EBEF" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="m8.9 11.9 2.2 2.2 4-4.4" stroke="#5ECFA4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const CSS = String.raw`
/* الخطوط المحلية — IBM Plex Sans Arabic / IBM Plex Sans / IBM Plex Mono / Noto Kufi Arabic */
@font-face {
  font-family: 'Noto Kufi Arabic';
  font-style: normal;
  font-weight: 200;
  font-display: swap;
  src: url(/f/kufi-4.woff2) format('woff2');
  unicode-range: U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1;
}
@font-face {
  font-family: 'Noto Kufi Arabic';
  font-style: normal;
  font-weight: 200;
  font-display: swap;
  src: url(/f/kufi-3.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Noto Kufi Arabic';
  font-style: normal;
  font-weight: 300;
  font-display: swap;
  src: url(/f/kufi-4.woff2) format('woff2');
  unicode-range: U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1;
}
@font-face {
  font-family: 'Noto Kufi Arabic';
  font-style: normal;
  font-weight: 300;
  font-display: swap;
  src: url(/f/kufi-3.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Noto Kufi Arabic';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url(/f/kufi-4.woff2) format('woff2');
  unicode-range: U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1;
}
@font-face {
  font-family: 'Noto Kufi Arabic';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url(/f/kufi-3.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Noto Kufi Arabic';
  font-style: normal;
  font-weight: 500;
  font-display: swap;
  src: url(/f/kufi-4.woff2) format('woff2');
  unicode-range: U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1;
}
@font-face {
  font-family: 'Noto Kufi Arabic';
  font-style: normal;
  font-weight: 500;
  font-display: swap;
  src: url(/f/kufi-3.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Noto Kufi Arabic';
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url(/f/kufi-4.woff2) format('woff2');
  unicode-range: U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1;
}
@font-face {
  font-family: 'Noto Kufi Arabic';
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url(/f/kufi-3.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Noto Kufi Arabic';
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url(/f/kufi-4.woff2) format('woff2');
  unicode-range: U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1;
}
@font-face {
  font-family: 'Noto Kufi Arabic';
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url(/f/kufi-3.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Noto Kufi Arabic';
  font-style: normal;
  font-weight: 800;
  font-display: swap;
  src: url(/f/kufi-4.woff2) format('woff2');
  unicode-range: U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1;
}
@font-face {
  font-family: 'Noto Kufi Arabic';
  font-style: normal;
  font-weight: 800;
  font-display: swap;
  src: url(/f/kufi-3.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'IBM Plex Sans Arabic';
  font-style: normal;
  font-weight: 300;
  font-display: swap;
  src: url(/f/plex-8.woff2) format('woff2');
  unicode-range: U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1;
}
@font-face {
  font-family: 'IBM Plex Sans Arabic';
  font-style: normal;
  font-weight: 300;
  font-display: swap;
  src: url(/f/plex-9.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'IBM Plex Sans Arabic';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url(/f/plex-0.woff2) format('woff2');
  unicode-range: U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1;
}
@font-face {
  font-family: 'IBM Plex Sans Arabic';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url(/f/plex-1.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'IBM Plex Sans Arabic';
  font-style: normal;
  font-weight: 500;
  font-display: swap;
  src: url(/f/plex-12.woff2) format('woff2');
  unicode-range: U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1;
}
@font-face {
  font-family: 'IBM Plex Sans Arabic';
  font-style: normal;
  font-weight: 500;
  font-display: swap;
  src: url(/f/plex-13.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'IBM Plex Sans';
  font-style: normal;
  font-weight: 300;
  font-stretch: 100%;
  font-display: swap;
  src: url(/f/plexlatin-5.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'IBM Plex Sans';
  font-style: normal;
  font-weight: 400;
  font-stretch: 100%;
  font-display: swap;
  src: url(/f/plexlatin-5.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'IBM Plex Sans';
  font-style: normal;
  font-weight: 500;
  font-stretch: 100%;
  font-display: swap;
  src: url(/f/plexlatin-5.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'IBM Plex Sans';
  font-style: normal;
  font-weight: 600;
  font-stretch: 100%;
  font-display: swap;
  src: url(/f/plexlatin-5.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'IBM Plex Mono';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url(/f/plexmono-0.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'IBM Plex Mono';
  font-style: normal;
  font-weight: 500;
  font-display: swap;
  src: url(/f/plexmono-9.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}

/* المدرسة — المتغيرات. الألوان مقفولة: متغيرهاش، هتكسر الشخصية. */
:root{
  /* لون */
  --bg:#08090a;
  --text:#f7f8f8;
  --muted:#8a8f98;
  --dim:#5b6068;
  --line:rgba(255,255,255,.075);
  --line-strong:rgba(255,255,255,.13);
  --glass:rgba(255,255,255,.035);
  --glass-2:rgba(255,255,255,.055);
  --accent:#8b95ff;
  --accent-soft:rgba(139,149,255,.14);
  --live:#4ade80;
  --warn:#f0c884;

  /* خطوط */
  --font:'IBM Plex Sans','IBM Plex Sans Arabic',system-ui,sans-serif;
  --font-mono:'IBM Plex Mono',ui-monospace,monospace;
  --font-brand:'Noto Kufi Arabic','IBM Plex Sans Arabic',sans-serif;

  /* إيقاع مسافات: بيتوسّع مع المستوى، مش متساوي */
  --s1:4px; --s2:6px; --s3:10px; --s4:16px; --s5:24px; --s6:38px; --s7:60px;

  /* أنصاف أقطار */
  --r-sm:9px; --r-md:12px; --r-lg:18px; --r-xl:22px;

  /* حركة */
  --ease:cubic-bezier(.2,.7,.2,1);
  --ease-out:cubic-bezier(.4,0,.2,1);
  --t-fast:150ms; --t-base:220ms; --t-enter:560ms;
}

/* المدرسة — الأساس: الخلفية، الخط، الشبكة، الحركة */
*,*::before,*::after{box-sizing:border-box}
html,body{margin:0;padding:0}
body{
  min-height:100vh;
  background-color:var(--bg);
  color:var(--text);
  font-family:var(--font);
  font-weight:400;
  background-image:
    radial-gradient(880px 420px at 76% -10%, rgba(139,149,255,.17), transparent 64%),
    radial-gradient(720px 380px at 8% 2%, rgba(80,200,190,.07), transparent 62%);
  background-repeat:no-repeat;
  -webkit-font-smoothing:antialiased;
  text-rendering:optimizeLegibility;
}
h1,h2,h3,h4,p,figure{margin:0}
a{color:inherit}
.wrap{width:min(1080px,calc(100% - 56px));margin:0 auto}
/* أرقام لاتينية جوه سطر عربي: اعزلها بـ dir="ltr" أو <bdi> */
.ltr{direction:ltr;unicode-bidi:isolate;display:inline-block}
@media (prefers-reduced-motion:reduce){
  *{animation:none !important;transition:none !important}
}
@media (max-width:760px){
  .wrap{width:calc(100% - 32px)}
}

/* المدرسة — المكوّنات. الكلاسات كلها مستخدمة في index.html */
.wrap{width:min(1080px,calc(100% - 56px));margin:0 auto}
/* ---------- أيقونات ---------- */
.ic{width:18px;height:18px;flex:none;stroke:currentColor;fill:none;stroke-width:1.5;
  stroke-linecap:round;stroke-linejoin:round}
.ic-sm{width:15px;height:15px}
.ic-lg{width:22px;height:22px}
/* ---------- الهيدر ---------- */
.hdr{position:sticky;top:0;z-index:20;background:rgba(8,9,10,.58);
  backdrop-filter:blur(20px) saturate(160%);-webkit-backdrop-filter:blur(20px) saturate(160%);
  border-bottom:1px solid var(--line)}
.bar{display:flex;align-items:center;gap:var(--s5);height:66px}
.lockup{display:flex;align-items:center;gap:var(--s3);text-decoration:none;color:inherit}
.mark{width:30px;height:30px;border-radius:9px;position:relative;display:grid;place-items:center;
  background:linear-gradient(158deg,#aab1ff 0%,#6b76e0 46%,#2a2e4d 100%);
  box-shadow:0 0 0 1px rgba(255,255,255,.16) inset, 0 8px 22px -10px rgba(139,149,255,.9)}
.mark svg{width:16px;height:16px;stroke:#0b0c10;stroke-width:1.9;fill:none;stroke-linecap:round}
.wordmark{display:block;font-family:var(--font-brand);font-weight:700;font-size:18px;letter-spacing:-.01em;line-height:1}
.tagline{display:block;font-size:10.5px;color:var(--dim);letter-spacing:.02em;margin-top:4px;font-weight:300}
.nav{display:flex;gap:2px}
.nav a{color:var(--muted);text-decoration:none;font-size:13.5px;font-weight:300;
  padding:7px 11px;border-radius:var(--r-sm);
  transition:color var(--t-fast) var(--ease), background var(--t-fast) var(--ease)}
.nav a:hover{color:var(--text);background:rgba(255,255,255,.045)}
.nav a.on{color:var(--text);font-weight:400}
.nav a.on::after{content:"";display:block;height:1px;margin-top:6px;border-radius:1px;
  background:linear-gradient(90deg,transparent,var(--accent),transparent)}
.meta-label{margin-inline-start:auto;font-family:var(--font-mono);font-size:11px;letter-spacing:.14em;
  color:var(--muted);border:1px solid var(--line);background:var(--glass);
  padding:6px 11px;border-radius:999px;direction:ltr}
.eyebrow{display:inline-flex;align-items:center;gap:var(--s3);font-size:11.5px;color:var(--muted);
  font-weight:300;margin-bottom:var(--s5)}
.eyebrow .num{font-family:var(--font-mono);font-size:11px;letter-spacing:.08em;color:#c9cdd6}
.dot{width:6px;height:6px;border-radius:50%;background:var(--live);
  box-shadow:0 0 0 4px rgba(74,222,128,.12);flex:none}
h1 .soft{color:#b9bfff}
.lede{margin-top:var(--s4);font-size:15px;line-height:1.9;color:var(--muted);max-width:600px;font-weight:300}
.search .ic{color:var(--muted);transition:color var(--t-base) var(--ease)}
.search:focus-within .ic{color:var(--accent)}
.chips{display:flex;gap:var(--s2);flex-wrap:wrap}
.chip{font-family:inherit;font-size:13px;font-weight:300;color:var(--muted);cursor:pointer;
  display:inline-flex;align-items:center;gap:var(--s2);padding:10px 14px;border-radius:999px;
  border:1px solid var(--line);background:transparent;
  transition:color var(--t-fast) var(--ease), background var(--t-fast) var(--ease),
             border-color var(--t-fast) var(--ease), transform var(--t-fast) var(--ease)}
.chip:hover{color:var(--text);background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.12)}
.chip:active{transform:scale(.985)}
.chip:focus-visible,.chip.is-focus{outline:none;box-shadow:0 0 0 2px var(--bg),0 0 0 4px rgba(139,149,255,.7)}
.chip.on{color:#0b0c10;font-weight:500;background:#e9eaff;border-color:transparent}
.chip .n{font-family:var(--font-mono);font-size:11px;opacity:.55;letter-spacing:.02em}
.chip.on .n{opacity:.6}
.status{display:inline-flex;align-items:center;gap:var(--s2);justify-self:start;
  font-size:11.5px;font-weight:400;padding:5px 10px;border-radius:999px;white-space:nowrap;
  border:1px solid var(--line);color:var(--muted)}
.status.live{color:#bdf5d3;border-color:rgba(74,222,128,.28);background:rgba(74,222,128,.08)}
.status.live i{width:5px;height:5px;border-radius:50%;background:var(--live);display:block;
  animation:pulse 2.4s var(--ease) infinite}
.status.past{color:var(--dim);border-color:rgba(255,255,255,.045)}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.8)}}
/* ---------- حالات: فاضي / تحميل ---------- */
.empty{padding:var(--s7) var(--s5);text-align:center}
.empty .ring{width:52px;height:52px;border-radius:16px;display:grid;place-items:center;margin:0 auto var(--s4);
  border:1px solid var(--line);background:var(--glass);color:var(--muted)}
.empty h4{font-size:15.5px;font-weight:500;letter-spacing:-.01em}
.empty p{font-size:13px;color:var(--dim);margin-top:var(--s3);font-weight:300;line-height:1.8}
.empty button{margin-top:var(--s5);font-family:inherit;font-size:13px;color:var(--text);cursor:pointer;
  padding:9px 16px;border-radius:var(--r-sm);border:1px solid var(--line-strong);
  background:rgba(255,255,255,.06);
  transition:background var(--t-fast) var(--ease),border-color var(--t-fast) var(--ease)}
.empty button:hover{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.22)}
@keyframes shimmer{from{background-position:200% 0}to{background-position:-200% 0}}
/* ---------- الفوتر ---------- */
.ftr{margin-top:var(--s6);border-top:1px solid var(--line)}
.foot-in{padding:var(--s4) 0 var(--s5)}
.foot-row{display:flex;align-items:center;justify-content:space-between;gap:var(--s4)}
.foot-name{font-family:var(--font-brand);font-size:12.5px;font-weight:500;color:#b3b9c2}
.gh{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;color:#8a8f98;
  border:1px solid var(--line);background:transparent;text-decoration:none;
  transition:color var(--t-fast) var(--ease),background var(--t-fast) var(--ease),border-color var(--t-fast) var(--ease)}
.gh svg{width:13px;height:13px}
.gh:hover{color:var(--text);background:var(--glass-2);border-color:var(--line-strong)}
.gh:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.copy{margin-top:var(--s2);font-size:10.5px;color:#8a8f98;font-family:var(--font-mono);letter-spacing:.02em}
/* ---------- حركة الدخول ---------- */
@keyframes rise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@media (max-width:760px){
  .wrap{width:calc(100% - 32px)}
  .nav,.tagline,.kbd{display:none}
  .lede{font-size:14px;line-height:1.9;margin-top:var(--s3)}
  .chips{flex-wrap:nowrap;overflow-x:auto;max-width:100%;scrollbar-width:none;padding-bottom:2px}
  .chips::-webkit-scrollbar{display:none}
  .chip{flex:none}
  .status{grid-column:2;grid-row:1;justify-self:end}
  .ftr{margin-top:var(--s5)}
  .foot-in{padding:var(--s4) 0 var(--s4)}
}
/* ---------- أزرار ---------- */
.btn{display:inline-flex;align-items:center;gap:var(--s2);font-family:inherit;font-size:13.5px;
  font-weight:400;text-decoration:none;cursor:pointer;padding:11px 18px;border-radius:var(--r-md);
  border:1px solid transparent;transition:all var(--t-base) var(--ease)}
.btn .ic{width:16px;height:16px}
.btn-primary{color:#0b0c10;background:#e9eaff;border-color:transparent;
  box-shadow:0 14px 30px -18px rgba(139,149,255,.9)}
.btn-primary:hover{background:#fff;transform:translateY(-1px)}
.btn-ghost{color:var(--text);border-color:var(--line-strong);background:rgba(255,255,255,.04)}
.btn-ghost:hover{background:rgba(255,255,255,.09);border-color:rgba(255,255,255,.22)}
.btn:active{transform:scale(.99)}
.btn:focus-visible{outline:none;box-shadow:0 0 0 2px var(--bg),0 0 0 4px rgba(139,149,255,.75)}
.gov-tag{font-size:11.5px;padding:5px 11px;border-radius:999px;border:1px solid rgba(139,149,255,.3);
  background:rgba(139,149,255,.1);color:#c6cbff;white-space:nowrap}
.when-big{display:flex;align-items:flex-end;gap:var(--s4);flex-wrap:wrap}
.when-big .num{font-family:var(--font-mono);font-size:44px;line-height:1;letter-spacing:-.03em;
  font-feature-settings:'tnum' 1;direction:ltr}
.when-big .unit{font-size:13px;color:var(--muted);padding-bottom:5px;font-weight:300}
.when-big .status{margin-bottom:3px}
.svc{display:grid;gap:var(--s4);margin-top:var(--s2)}
.svc div{display:flex;align-items:center;gap:var(--s3);font-size:13.5px;font-weight:300;color:#d8dae0}
.svc .ic{color:var(--accent)}
@media (max-width:760px){
  .btn{padding:10px 15px;font-size:13px}
  .when-big .num{font-size:34px}
}

/* ---------- زجاج + انعكاس بيتبع الماوس ---------- */
.glass{position:relative;isolation:isolate;overflow:hidden}
.glass::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;
  background:radial-gradient(440px 280px at var(--mx,50%) var(--my,-10%),rgba(190,196,255,.11),transparent 64%);
  opacity:0;transition:opacity 260ms var(--ease)}
.glass:hover::after{opacity:1}
.glass > *{position:relative;z-index:1}
/* ---------- الهيرو ---------- */
.hero2{display:grid;grid-template-columns:1fr 392px;gap:var(--s6);align-items:end;
  padding:calc(var(--s7) + 16px) 0 var(--s6)}
.hero2 h1{font-size:50px;line-height:1.15;letter-spacing:-.028em;font-weight:500;max-width:620px;text-wrap:balance}
.hero2 h1 .soft{color:#b9bfff}
.hero2 .lede{font-size:15.5px;line-height:1.85;max-width:520px;margin-top:var(--s5)}
.hero2 .actions{display:flex;gap:var(--s3);margin-top:var(--s5);flex-wrap:wrap}
/* بطاقة العنصر المميز */
.spot{border-radius:var(--r-xl);padding:var(--s5);
  border:1px solid var(--line);border-top-color:rgba(255,255,255,.16);
  background:linear-gradient(168deg,rgba(255,255,255,.085),rgba(255,255,255,.02) 58%,rgba(139,149,255,.055));
  backdrop-filter:blur(26px) saturate(160%);-webkit-backdrop-filter:blur(26px) saturate(160%);
  box-shadow:0 1px 0 rgba(255,255,255,.09) inset,0 40px 90px -54px #000,0 30px 90px -70px rgba(139,149,255,.9)}
.spot::before{content:"";position:absolute;top:0;left:12%;right:12%;height:1px;
  background:linear-gradient(90deg,transparent,rgba(200,205,255,.65),transparent)}
.spot-top{display:flex;align-items:center;justify-content:space-between;gap:var(--s3);margin-bottom:var(--s5)}
.spot-top .lbl{display:inline-flex;align-items:center;gap:var(--s2);font-size:11.5px;color:var(--muted);font-weight:300}
.spot-top .lbl .dot{width:6px;height:6px;border-radius:50%;background:var(--accent);
  box-shadow:0 0 0 4px rgba(139,149,255,.14)}
.spot-top .lbl .dot.live{background:var(--live);box-shadow:0 0 0 4px rgba(74,222,128,.16);animation:pulse 2.4s var(--ease) infinite}
.cd{font-family:var(--font-mono);font-size:11px;letter-spacing:.02em;color:#cfd3ff;
  border:1px solid rgba(139,149,255,.3);background:rgba(139,149,255,.12);
  padding:4px 9px;border-radius:999px;white-space:nowrap}
.cd.live{color:#bdf5d3;border-color:rgba(74,222,128,.3);background:rgba(74,222,128,.1)}
.spot-place{font-size:25px;font-weight:500;letter-spacing:-.02em;line-height:1.25}
.spot-when{margin-top:var(--s3);font-size:13px;color:var(--muted);font-weight:300;line-height:1.7}
.spot-when b{color:var(--text);font-weight:500}
.spot-foot{margin-top:var(--s5);padding-top:var(--s4);border-top:1px solid var(--line);
  display:flex;align-items:center;justify-content:space-between;gap:var(--s3)}
.spot-foot .who{font-size:11.5px;color:var(--dim);font-weight:300;min-width:0}
.spot-go{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;color:var(--text);
  text-decoration:none;white-space:nowrap;padding:6px 2px;transition:gap var(--t-base) var(--ease)}
.spot-go .ic{width:15px;height:15px;color:var(--accent);transition:transform var(--t-base) var(--ease)}
.spot-go:hover{gap:10px}
.spot-go:hover .ic{transform:translateX(-2px)}
/* ---------- شريط الأرقام ---------- */
.strip2{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;margin-top:var(--s5);
  border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.strip2 div{padding:var(--s5) 0}
.strip2 div + div{border-inline-start:1px solid var(--line);padding-inline-start:var(--s5)}
.strip2 b{display:block;font-family:var(--font-mono);font-size:30px;font-weight:400;letter-spacing:-.03em;
  line-height:1;direction:ltr;text-align:right;font-feature-settings:'tnum' 1}
.strip2 small{display:block;margin-top:var(--s3);font-size:12px;color:var(--muted);font-weight:300}
/* ---------- قسم القائمة ---------- */
.sect{padding:var(--s7) 0 var(--s6)}
.sect-head{display:flex;align-items:baseline;justify-content:space-between;gap:var(--s4);margin-bottom:var(--s4)}
.sect-head h2{font-size:21px;font-weight:500;letter-spacing:-.016em}
.sect-head .meta{font-size:11.5px;color:var(--dim);font-weight:300}
.filterbar{display:flex;align-items:center;gap:var(--s3);padding:8px 8px 8px 14px;
  border-radius:var(--r-md);border:1px solid var(--line);border-top-color:var(--line-strong);
  background:linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.02));
  backdrop-filter:blur(20px) saturate(155%);-webkit-backdrop-filter:blur(20px) saturate(155%);
  box-shadow:0 1px 0 rgba(255,255,255,.05) inset,0 20px 40px -34px #000;
  transition:border-color var(--t-base) var(--ease),box-shadow var(--t-base) var(--ease)}
.filterbar:focus-within{border-color:rgba(139,149,255,.45);box-shadow:0 0 0 4px var(--accent-soft)}
.filterbar .sep{width:1px;height:22px;background:var(--line);flex:none}
.chips{display:flex;gap:6px;flex-wrap:wrap}
.count2{display:flex;align-items:baseline;justify-content:space-between;gap:var(--s4);
  margin:var(--s4) 0 var(--s3);font-size:12px;color:var(--dim);font-weight:300}
.count2 b{font-weight:500;color:var(--text)}
.count2 .sort{font-family:var(--font-mono);font-size:10px;letter-spacing:.12em;direction:ltr;color:var(--dim)}
/* ---------- اللوحة ---------- */
.lst{border-radius:var(--r-lg);overflow:hidden;
  border:1px solid var(--line);border-top-color:var(--line-strong);
  background:linear-gradient(180deg,rgba(255,255,255,.062),rgba(255,255,255,.016));
  backdrop-filter:blur(24px) saturate(155%);-webkit-backdrop-filter:blur(24px) saturate(155%);
  box-shadow:0 1px 0 rgba(255,255,255,.07) inset,0 40px 90px -54px #000}
.lst-head,.lst-row{display:grid;grid-template-columns:138px 1fr 132px 118px;align-items:center;
  gap:var(--s5);padding:0 var(--s5)}
.lst-head{height:42px;border-bottom:1px solid var(--line);background:rgba(255,255,255,.014)}
.lst-head span{font-size:11px;color:var(--dim);font-weight:400}
.lst-row{position:relative;height:78px;border-bottom:1px solid rgba(255,255,255,.048);
  text-decoration:none;color:inherit;transition:background var(--t-base) var(--ease)}
.lst-row:last-child{border-bottom:0}
.lst-row:hover,.lst-row.is-hover{background:rgba(255,255,255,.045)}
.lst-row:focus-visible{outline:none;background:rgba(139,149,255,.07);box-shadow:0 0 0 1px rgba(139,149,255,.5) inset}
.lst-row .when{font-size:13.5px;font-weight:500;white-space:nowrap;font-feature-settings:'tnum' 1}
.lst-row .when small{display:block;font-size:11.5px;color:var(--dim);font-weight:300;margin-top:5px}
.lst-row .where{min-width:0}
.lst-row .where h3{font-size:15.5px;font-weight:500;letter-spacing:-.012em;display:flex;align-items:center;gap:var(--s2);
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lst-row .where h3 .ic{width:14px;height:14px;color:var(--dim)}
.lst-row .where p{font-size:11.5px;color:var(--dim);margin-top:5px;font-weight:300;padding-inline-start:22px;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lst-row .src{font-size:11.5px;color:var(--muted);font-weight:300;display:flex;align-items:center;gap:6px}
.lst-row .src .ic{width:13px;height:13px;color:var(--dim)}
.lst-row .end{display:flex;align-items:center;justify-content:space-between;gap:var(--s2)}
.lst-row .go{opacity:0;transform:translateX(4px);color:var(--muted);transition:all var(--t-base) var(--ease)}
.lst-row .go .ic{width:16px;height:16px}
.lst-row:hover .go{opacity:1;transform:none}
.status{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:400;
  padding:5px 10px;border-radius:999px;white-space:nowrap;border:1px solid var(--line);color:var(--muted)}
.status.live{color:#bdf5d3;border-color:rgba(74,222,128,.28);background:rgba(74,222,128,.08)}
.status.live i{width:5px;height:5px;border-radius:50%;background:var(--live);display:block;animation:pulse 2.4s var(--ease) infinite}
.status.past{color:var(--dim);border-color:rgba(255,255,255,.045)}
/* فاضي */
.empty{padding:var(--s7) var(--s5);text-align:center}
.empty .ring{width:50px;height:50px;border-radius:15px;display:grid;place-items:center;margin:0 auto var(--s4);
  border:1px solid var(--line);background:var(--glass);color:var(--muted)}
.empty h4{font-size:15px;font-weight:500}
.empty p{font-size:12.5px;color:var(--dim);margin-top:var(--s2);font-weight:300}
.empty button{margin-top:var(--s4);font-family:inherit;font-size:12.5px;color:var(--text);cursor:pointer;
  padding:9px 15px;border-radius:var(--r-sm);border:1px solid var(--line-strong);background:rgba(255,255,255,.06);
  transition:background var(--t-fast) var(--ease)}
.empty button:hover{background:rgba(255,255,255,.1)}
/* سطر المصادر الهادي */
.provenance{margin-top:var(--s5);font-size:11.5px;color:var(--dim);font-weight:300;line-height:1.9}
.provenance b{color:var(--muted);font-weight:400}
/* ---------- صفحة التفاصيل ---------- */
.dt{padding:var(--s5) 0 0}
.dt-top{display:flex;align-items:flex-start;justify-content:space-between;gap:var(--s5);flex-wrap:wrap}
.dt-top h1{font-size:40px;line-height:1.2;letter-spacing:-.026em;font-weight:500;max-width:640px;text-wrap:balance}
.dt-top .sub{margin-top:var(--s3);font-size:13px;color:var(--muted);display:flex;align-items:center;gap:var(--s2);font-weight:300}
.dt-top .sub .ic{width:14px;height:14px;color:var(--dim)}
.gov-tag{font-size:11.5px;padding:6px 12px;border-radius:999px;border:1px solid rgba(139,149,255,.3);
  background:rgba(139,149,255,.1);color:#c6cbff;white-space:nowrap}
.grid2{display:grid;grid-template-columns:1.1fr 1fr;gap:var(--s4);margin-top:var(--s6)}
.card2{border:1px solid var(--line);border-top-color:var(--line-strong);border-radius:var(--r-lg);
  background:linear-gradient(180deg,rgba(255,255,255,.065),rgba(255,255,255,.018));
  backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);
  box-shadow:0 1px 0 rgba(255,255,255,.06) inset,0 30px 70px -52px #000;padding:var(--s5)}
.card2 h4{font-size:10.5px;letter-spacing:.1em;color:var(--dim);font-weight:500;margin-bottom:var(--s4)}
.card2-h{display:flex;align-items:center;justify-content:space-between;gap:var(--s3);margin-bottom:var(--s4)}
.card2-h h4{margin:0}
.when-big{display:flex;align-items:flex-end;gap:var(--s4);flex-wrap:wrap}
.when-big .num{font-family:var(--font);font-weight:500;font-size:42px;line-height:1;letter-spacing:-.03em;
  font-feature-settings:'tnum' 1}
.when-big .num.sm{font-size:23px;letter-spacing:-.01em}
.when-big .unit{font-size:12.5px;color:var(--muted);padding-bottom:4px;font-weight:300;line-height:1.7}
.kv2{display:grid;gap:var(--s4)}
.kv2 div{display:grid;grid-template-columns:104px 1fr;gap:var(--s3);align-items:start}
.kv2 span:first-child{font-size:11.5px;color:var(--dim);font-weight:300}
.kv2 span:last-child{font-size:13px;color:var(--text);font-weight:400}
.svc{display:grid;gap:var(--s3);margin-top:var(--s2)}
.svc div{display:flex;align-items:center;gap:var(--s3);font-size:13px;font-weight:300;color:#d8dae0}
.svc .ic{width:15px;height:15px;color:var(--accent)}
.src-card{display:flex;align-items:center;justify-content:space-between;gap:var(--s4);
  padding:var(--s4);border-radius:var(--r-md);border:1px solid var(--line);background:rgba(255,255,255,.028);
  text-decoration:none;color:inherit;margin-top:var(--s4);
  transition:background var(--t-base) var(--ease),border-color var(--t-base) var(--ease)}
.src-card:hover{background:rgba(255,255,255,.055);border-color:rgba(255,255,255,.16)}
.src-card .t{font-size:12.5px;font-weight:400;line-height:1.7}
.src-card .t small{display:block;font-size:11px;color:var(--dim);margin-top:5px;font-weight:300}
.src-card .ic{width:15px;height:15px;color:var(--muted);flex:none}
.note2{margin-top:var(--s4);padding:var(--s4);border-radius:var(--r-md);border:1px dashed rgba(255,255,255,.1);
  font-size:12px;color:var(--muted);line-height:1.9;font-weight:300}
.note2 b{color:var(--text);font-weight:500}
.wide{grid-column:1/-1}
/* ---------- حركة ---------- */
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.8)}}
@keyframes rise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.rv{animation:rise .5s var(--ease) both}
.hero2-txt > *{animation:rise .58s var(--ease) both}
.hero2-txt > *:nth-child(2){animation-delay:.07s}
.hero2-txt > *:nth-child(3){animation-delay:.14s}
.hero2-txt > *:nth-child(4){animation-delay:.2s}
.spot{animation:rise .68s var(--ease) .12s both}
.strip2{animation:rise .5s var(--ease) .24s both}
.filterbar{animation:rise .5s var(--ease) .1s both}
.lst{animation:rise .6s var(--ease) .16s both}
.lst-row{animation:rise .42s var(--ease) both}
@media (max-width:900px){
  .hero2{grid-template-columns:1fr;gap:var(--s6);align-items:start;padding:var(--s6) 0 var(--s5)}
  .hero2 h1{font-size:34px;max-width:100%}
  .hero2 .lede{font-size:14px;margin-top:var(--s4);max-width:100%}
  .hero2 .actions{margin-top:var(--s5)}
  .spot{padding:var(--s4)}
  .spot-place{font-size:22px}
  .strip2{grid-template-columns:1fr;margin-top:var(--s5)}
  .strip2 div{padding:var(--s4) 0}
  .strip2 div + div{border-inline-start:0;border-top:1px solid var(--line);padding-inline-start:0}
  .strip2 b{font-size:20px;display:inline;margin-inline-end:var(--s3);text-align:start}
  .strip2 small{display:inline;margin:0}
  .sect{padding:var(--s6) 0 var(--s5)}
  .sect-head h2{font-size:18px}
  .sect-head .meta{display:none}
  .filterbar{flex-wrap:wrap;padding:10px;gap:var(--s3)}
  .filterbar .sep{display:none}
  .count2 .sort{display:none}
  .chips{flex-wrap:nowrap;overflow-x:auto;width:100%;scrollbar-width:none;padding-bottom:2px}
  .chips::-webkit-scrollbar{display:none}
  .chip{flex:none;font-size:12px;padding:8px 11px}
  .chip .n{display:none}
  .lst-head{display:none}
  .lst-row{grid-template-columns:1fr auto;gap:var(--s2) var(--s4);height:auto;padding:var(--s4)}
  .lst-row .when{grid-column:1;grid-row:1;font-size:12.5px;display:flex;align-items:baseline;gap:6px}
  .lst-row .when small{margin:0;font-size:11px}
  .lst-row .end{grid-column:2;grid-row:1;justify-self:end}
  .lst-row .go{display:none}
  .lst-row .where{grid-column:1/-1;grid-row:2;margin-top:var(--s2)}
  .lst-row .where h3{font-size:15px}
  .lst-row .where p{padding-inline-start:0}
  .lst-row .src{grid-column:1/-1;grid-row:3;font-size:11px}
  .dt-top h1{font-size:27px}
  .grid2{grid-template-columns:1fr;gap:var(--s3);margin-top:var(--s5)}
  .when-big .num{font-size:34px}
  .kv2 div{grid-template-columns:1fr;gap:2px}
}
/* ---------- إضافات ---------- */
.hdr.scrolled{box-shadow:0 14px 30px -24px #000;border-bottom-color:var(--line-strong)}
.sect-head .spot-go{font-size:12.5px;color:var(--muted)}
.sect-head .spot-go:hover{color:var(--text)}
/* ---------- حالات البيانات الحية ---------- */
.stale{display:flex;align-items:center;gap:9px;margin-top:18px;padding:10px 14px;border-radius:12px;
  border:1px solid rgba(255,190,90,.22);background:rgba(255,190,90,.07);color:#f0c884;font-size:12.5px;font-weight:300}
.stale .dot{background:#f0c884;box-shadow:0 0 0 4px rgba(240,200,132,.12)}
.state{padding:110px 0 130px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px}
.state-ring{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;margin-bottom:6px;
  border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.035);color:var(--accent)}
.state-ring .ic{width:22px;height:22px}
.state-ring.err{color:#f0c884;border-color:rgba(240,200,132,.25)}
.spin{width:16px;height:16px;border-radius:50%;border:1.5px solid rgba(139,149,255,.25);border-top-color:var(--accent);animation:qwspin .9s linear infinite}
@keyframes qwspin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion: reduce){
  .spin{animation:none;border-top-color:rgba(139,149,255,.6)}
}
.state h4{font-size:17px;font-weight:500}
.state p{font-size:13px;color:var(--muted);font-weight:300;max-width:420px;line-height:1.8}
.state button{margin-top:8px;font-family:var(--font);font-size:13px;color:var(--text);padding:9px 18px;border-radius:999px;
  border:1px solid var(--line-strong);background:rgba(255,255,255,.05);cursor:pointer}
.state button:hover{background:rgba(255,255,255,.09)}
.svc-none{color:var(--dim);font-size:13px;font-weight:300}
.spec-row{display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin-top:14px}
.spec-lbl{font-size:11.5px;color:var(--dim);margin-inline-end:4px}
.spec-chip{font-size:11.5px;color:#cfd3ff;border:1px solid rgba(139,149,255,.26);background:rgba(139,149,255,.1);padding:4px 10px;border-radius:999px}
/* ---------- بحث الفلتر (جوه .filterbar) ---------- */
.filterbar .search{flex:1 1 240px;display:flex;align-items:center;gap:var(--s3);height:38px;border:0;
  background:none;box-shadow:none;padding:0;backdrop-filter:none}
.filterbar .search .ic{color:var(--muted);width:17px;height:17px}
.filterbar .search:focus-within .ic{color:var(--accent)}
.filterbar .search input{all:unset;flex:1;min-width:0;font:inherit;font-size:14px;font-weight:300;color:var(--text)}
.filterbar .search input::placeholder{color:var(--dim)}
@media (max-width:900px){
  .filterbar .search{flex:1 1 100%;height:34px}
}


/* ---------- أمان: الطبقة الخاصة بالموقع فوق مكتبة الشكل ---------- */
.wrap{box-sizing:border-box;width:100%;max-width:940px;margin-inline:auto;padding-inline:var(--s5)}
.site{display:flex;align-items:center;justify-content:space-between;gap:var(--s4);padding:var(--s4) 0;border-bottom:1px solid var(--line)}
.brand{display:inline-flex;align-items:center;gap:var(--s2);font-size:15px;font-weight:700;letter-spacing:-.01em;color:var(--text);text-decoration:none}
.brand svg{width:20px;height:20px;display:block}
.link-quiet{font-size:12.5px;font-weight:300;color:var(--muted);text-decoration:none;border:1px solid var(--line);border-radius:999px;padding:7px 14px}
.link-quiet:hover{color:var(--text);background:rgba(255,255,255,.05)}
.hero{padding:var(--s7) 0 var(--s6)}
.hero h1{font-size:44px;line-height:1.16;letter-spacing:-.026em;font-weight:500;margin:0;max-width:22ch;text-wrap:balance;overflow-wrap:anywhere}
.lead{margin:var(--s4) 0 0;font-size:14px;line-height:1.95;color:var(--muted);font-weight:300;max-width:54ch}
.cta{display:flex;gap:var(--s2);flex-wrap:wrap;margin-top:var(--s5)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--s2);font-family:inherit;font-size:13.5px;font-weight:400;text-decoration:none;cursor:pointer;padding:12px 18px;border-radius:var(--r-md);border:0}
.btn-primary{color:#0b0c10;background:#e9eaff;box-shadow:0 14px 30px -18px rgba(139,149,255,.9)}
.btn-primary:hover{background:#fff}
.btn-ghost{color:var(--text);background:transparent;border:1px solid var(--line)}
.btn-ghost:hover{background:rgba(255,255,255,.05)}
.checks{display:grid;grid-template-columns:1fr 1fr;gap:var(--s3);margin-top:var(--s6)}
.check{padding:var(--s4) var(--s5);border-radius:var(--r-lg);border:1px solid var(--line);border-top-color:var(--line-strong);background:linear-gradient(180deg,rgba(255,255,255,.062),rgba(255,255,255,.016));backdrop-filter:blur(24px) saturate(155%);-webkit-backdrop-filter:blur(24px) saturate(155%);box-shadow:0 1px 0 rgba(255,255,255,.07) inset,0 40px 90px -54px #000}
.check h2{font-size:14px;font-weight:500;letter-spacing:-.01em;margin:0 0 var(--s2)}
.check p{margin:0;font-size:12.5px;color:var(--muted);font-weight:300;line-height:1.9}
.small-note{font-size:11.5px;color:var(--dim);font-weight:300;line-height:1.95;margin:var(--s5) 0 0}
footer{border-top:1px solid var(--line);margin-top:var(--s6);padding:var(--s5) 0;display:grid;gap:var(--s2)}
footer p{margin:0;font-size:11.5px;color:var(--dim);font-weight:300;line-height:1.95}
.scan-head{padding:var(--s6) 0 var(--s4)}
.scan-head h1{font-size:32px;line-height:1.2;letter-spacing:-.024em;font-weight:500;margin:0;overflow-wrap:anywhere}
.form{display:grid;gap:var(--s3);margin-top:var(--s5)}
.field{display:flex;align-items:center;gap:var(--s2);padding:6px 6px 6px 12px;border-radius:var(--r-md);border:1px solid var(--line);background:rgba(255,255,255,.03)}
.field:focus-within{border-color:rgba(139,149,255,.45);box-shadow:0 0 0 4px var(--accent-soft)}
.field input{all:unset;flex:1;min-width:0;font:inherit;font-size:13.5px;font-weight:300;font-family:var(--font-mono);color:var(--text);direction:ltr;text-align:start;font-feature-settings:'tnum' 1;padding:8px 0}
.field input::placeholder{color:var(--dim)}
.paste{font-family:inherit;font-size:11.5px;font-weight:300;color:var(--muted);cursor:pointer;padding:7px 12px;border-radius:999px;border:1px solid var(--line);background:transparent;flex:none}
.paste:hover{color:var(--text);background:rgba(255,255,255,.05)}
.hint{margin:var(--s3) 0 0;font-size:11.5px;color:var(--dim);font-weight:300;line-height:1.9}
.msg{display:none;margin:var(--s2) 0 0;font-size:12.5px;color:var(--warn);font-weight:300;line-height:1.9}
.msg:empty{display:none}
.result{display:none;margin-top:var(--s5);padding:var(--s5);border-radius:var(--r-lg);border:1px solid var(--line);border-top-color:var(--line-strong);background:linear-gradient(180deg,rgba(255,255,255,.062),rgba(255,255,255,.016));backdrop-filter:blur(24px) saturate(155%);-webkit-backdrop-filter:blur(24px) saturate(155%);box-shadow:0 1px 0 rgba(255,255,255,.07) inset,0 40px 90px -54px #000}
.result.show{display:block;animation:rise .5s var(--ease) both}
.result.v-clear .dot{background:var(--live)}
.result.v-caution .dot{background:var(--warn)}
.result.v-suspicious .dot{background:var(--warn)}
.result.v-danger .dot{background:#f08a8a}
.scanned{margin:0;font-family:var(--font-mono);font-size:11px;color:var(--dim);direction:ltr;text-align:start;overflow-wrap:anywhere;line-height:1.7}
.score-line{display:flex;align-items:flex-end;gap:var(--s2);margin-top:var(--s4)}
.score{font-family:var(--font-mono);font-size:72px;line-height:1;letter-spacing:-.045em;direction:ltr;font-feature-settings:'tnum' 1;color:var(--text)}
.of{font-family:var(--font-mono);font-size:13px;color:var(--dim);direction:ltr;padding-bottom:8px}
.verdict{display:flex;align-items:center;gap:var(--s2);margin-top:var(--s3);font-size:14px;font-weight:500}
.dot{width:7px;height:7px;border-radius:50%;background:var(--live);display:inline-block;flex:none}
.verdict-note{margin:var(--s2) 0 0;font-size:12.5px;color:var(--muted);font-weight:300;line-height:1.9}
.bar{height:3px;border-radius:999px;background:rgba(255,255,255,.08);overflow:hidden;margin-top:var(--s4)}
.bar i{display:block;height:100%;width:0;background:var(--accent);border-radius:999px}
.sec{display:flex;align-items:baseline;justify-content:space-between;gap:var(--s3);margin:var(--s5) 0 0;font-family:var(--font-mono);font-size:10.5px;letter-spacing:.14em;color:var(--dim);direction:rtl}
.sec h2{font-family:inherit;font-size:10.5px;font-weight:400;letter-spacing:.14em;margin:0;color:var(--dim)}
#signals{margin-top:var(--s3)}
#signals > *{padding:var(--s3) 0;border-top:1px solid rgba(255,255,255,.05);font-size:12.5px;font-weight:300;line-height:1.9;color:var(--muted);overflow-wrap:anywhere}
#signals b,#signals strong{color:var(--text);font-weight:500}
.result-foot{margin:var(--s4) 0 0;font-size:11.5px;color:var(--dim);font-weight:300;line-height:1.9}

:root{--v:#f0c884}
.msg.show{display:block}
.lst{border-radius:var(--r-lg);overflow:hidden}
.sig{border-top:1px solid rgba(255,255,255,.05)}
.sig summary{list-style:none;cursor:pointer}
.sig summary::-webkit-details-marker{display:none}
.sig-row{display:flex;align-items:center;gap:var(--s3);padding:var(--s3) 0}
.sig .dot{width:7px;height:7px;border-radius:50%;flex:none}
.sig-main{flex:1;min-width:0;display:grid;gap:2px}
.sig-name{font-size:12.5px;font-weight:500;color:var(--text)}
.sig-head{font-size:12px;font-weight:300;color:var(--muted);line-height:1.8;overflow-wrap:anywhere}
.sig-points{font-family:var(--font-mono);font-size:12px;direction:ltr;color:var(--text);white-space:nowrap}
.sig-points.zero{color:var(--dim)}
.chev{font-family:var(--font-mono);font-size:11px;color:var(--dim)}
.fade{animation:rise .42s var(--ease) both}
@media (max-width:760px){
  .wrap{padding-inline:var(--s4)}
  .hero{padding:var(--s6) 0 var(--s5)}
  .hero h1{font-size:30px;max-width:none}
  .checks{grid-template-columns:1fr}
  .scan-head h1{font-size:26px}
  .score{font-size:52px}
  .result{padding:var(--s4)}
}

`;

function shell({ title, description, body, script = '' }) {
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#0A0B0D">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2.6 4.4 5.5v6.1c0 4.7 3.2 8.3 7.6 9.8 4.4-1.5 7.6-5.1 7.6-9.8V5.5L12 2.6Z' fill='none' stroke='%23E9EBEF' stroke-width='1.6'/%3E%3C/svg%3E">
<style>${CSS}</style>
</head>
<body>
${body}
${script ? `<script>${script}</script>` : ''}
</body>
</html>`;
}

export function landingPage() {
  const body = `
<div class="wrap">
  <header class="site">
    <a class="brand" href="/">${MARK}<span>أمان</span></a>
    <a class="link-quiet" href="/check">افحص لينك</a>
  </header>

  <main class="hero">
    <h1>لينك جالك على واتساب؟ افحصه قبل ما تدوس.</h1>
    <p class="lead">الصق اللينك، وأمان يقولك فيه علامات نصب ولا لأ — وليه. بنبص على الدومين في سجلات النطاقات المفتوحة، واللينك نفسه مش بيتفتح.</p>
    <div class="cta">
      <a class="btn btn-primary" href="/check">افحص لينك</a>
      <a class="btn btn-ghost" href="#how">إزاي بنحكم؟</a>
    </div>
  </main>

  <section class="checks" id="how">
    <div class="check">
      <h2>عمر الدومين</h2>
      <p>الدومين اللي عمره أيام قليلة هو أول علامة على حملة نصب. بنسأل سجل النطاقات الرسمي.</p>
    </div>
    <div class="check">
      <h2>التشابه مع مواقع معروفة</h2>
      <p>بنقارن اسم الدومين بأسماء بنوك وشركات ومحافظ إلكترونية، ونقيس الفرق حرف بحرف.</p>
    </div>
    <div class="check">
      <h2>الاستضافة والاختصارات</h2>
      <p>استضافة مجانية من غير تحقق من الهوية، أو لينك مختصر بيخفي الوجهة الحقيقية.</p>
    </div>
    <div class="check">
      <h2>شكل اللينك</h2>
      <p>كلمات زي login و free و otp، ملفات بتتنزّل، وعناوين بدل أسماء مواقع.</p>
    </div>
  </section>

  <p class="small-note">النتيجة من ١٠٠، وكل علامة ليها وزن. لو مفيش علامات، أمان بيقول كده صريح: مفيش علامات مشبوهة. وده مش ضمان.</p>

  <footer>
    <p>أمان بيفحص الدومين بس. مش بيفتح اللينك، ومش بيطلب منك أي بيانات.</p>
    <p>لو حد طلب منك فلوس أو كود تحويل، متبعتش — حتى لو اللينك طلع نضيف.</p>
  </footer>
</div>`;
  return shell({
    title: 'أمان — افحص اللينك قبل ما تدوس',
    description: 'الصق أي لينك وأمان يقولك فيه علامات نصب ولا لأ، بنتيجة من ١٠٠ وأسباب مفهومة. من غير ما يفتح اللينك.',
    body,
  });
}

const SCAN_SCRIPT = String.raw`
(function () {
  var form = document.getElementById('form');
  var input = document.getElementById('url');
  var button = document.getElementById('go');
  var msg = document.getElementById('msg');
  var result = document.getElementById('result');
  var hint = document.getElementById('hint');
  var defaultHint = hint.textContent;
  var paste = document.getElementById('paste');

  function showMsg(text) {
    msg.textContent = text;
    msg.className = 'msg show';
  }
  function clearMsg() {
    msg.className = 'msg';
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function renderSignal(signal, index) {
    var hasLines = signal.lines && signal.lines.length > 0;
    var row = document.createElement(hasLines ? 'details' : 'div');
    row.className = 'sig fade';
    row.style.animationDelay = (index * 40) + 'ms';
    var summary = document.createElement(hasLines ? 'summary' : 'div');
    summary.className = 'sig-row';
    var dot = el('span', 'dot');
    dot.style.background = signal.points >= 12 ? 'var(--v)' : signal.points > 0 ? '#8B929E' : '#3A3F49';
    summary.appendChild(dot);
    var main = el('span', 'sig-main');
    main.appendChild(el('span', 'sig-name', signal.label));
    main.appendChild(el('span', 'sig-head', signal.headline));
    summary.appendChild(main);
    summary.appendChild(el('span', 'sig-points' + (signal.points ? '' : ' zero'), signal.points ? '+' + signal.points : '0'));
    if (hasLines) summary.appendChild(el('span', 'chev'));
    row.appendChild(summary);
    if (hasLines) {
      var body = el('div', 'sig-body');
      var ul = el('ul');
      signal.lines.forEach(function (line) { ul.appendChild(el('li', null, line)); });
      body.appendChild(ul);
      row.appendChild(body);
    }
    return row;
  }

  function countUp(node, target) {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { node.textContent = String(target); return; }
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / 520);
      var eased = 1 - Math.pow(1 - p, 3);
      node.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function render(data) {
    result.className = 'result show v-' + data.verdict.key;
    document.getElementById('scanned').textContent = data.host;
    countUp(document.getElementById('score'), data.score);
    document.getElementById('verdict').textContent = data.verdict.label;
    document.getElementById('vnote').textContent = data.verdict.note;
    document.getElementById('barfill').style.width = Math.max(2, data.score) + '%';
    var list = document.getElementById('signals');
    list.textContent = '';
    data.signals.forEach(function (s, i) { list.appendChild(renderSignal(s, i)); });
    var flagged = data.signals.filter(function (s) { return s.points > 0; }).length;
    document.getElementById('sigcount').textContent = flagged + ' من ' + data.signals.length;
    var foot = document.getElementById('rfoot');
    if (data.confidence && data.confidence.partial) {
      foot.textContent = 'مقدرناش نتحقق من: ' + data.confidence.missing.join('، ') + '. النتيجة دي أقل دقة، وده مش معناه إن اللينك آمن.';
    } else {
      foot.textContent = 'النتيجة دي مش ضمان. لو حد طلب منك فلوس أو كود تحويل، متبعتش.';
    }
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  async function scan(raw) {
    clearMsg();
    button.disabled = true;
    button.textContent = 'بيفحص...';
    hint.textContent = 'بندور على الدومين في السجلات المفتوحة...';
    try {
      var res = await fetch('/api/scan?url=' + encodeURIComponent(raw), { headers: { accept: 'application/json' } });
      var data = await res.json();
      if (!data.ok) {
        if (data.error === 'empty') showMsg('مفيش لينك. الصق لينك الأول.');
        else if (data.error === 'scheme') showMsg('اللينك لازم يبدأ بـ http أو https.');
        else showMsg('مش عارف أقرأ اللينك ده. اتأكد إنه لينك كامل زي https://example.com');
        return;
      }
      var u = new URL(location.href);
      u.searchParams.set('u', raw);
      history.replaceState(null, '', u);
      render(data);
    } catch (err) {
      showMsg('حصلت مشكلة في الفحص. جرّب تاني بعد شوية.');
    } finally {
      button.disabled = false;
      button.textContent = 'افحص';
      hint.textContent = defaultHint;
    }
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var raw = input.value.trim();
    if (!raw) { showMsg('مفيش لينك. الصق لينك الأول.'); input.focus(); return; }
    scan(raw);
  });

  if (paste) {
    paste.addEventListener('click', async function () {
      try {
        var text = await navigator.clipboard.readText();
        if (text) { input.value = text.trim(); clearMsg(); input.focus(); }
      } catch (err) {
        input.focus();
      }
    });
  }

  var preset = new URL(location.href).searchParams.get('u');
  if (preset) { input.value = preset; scan(preset); }
})();
`;

export function toolPage() {
  const body = `
<div class="wrap">
  <header class="site">
    <a class="brand" href="/">${MARK}<span>أمان</span></a>
    <a class="link-quiet" href="/">رجوع</a>
  </header>

  <main class="scan-head">
    <h1>افحص لينك</h1>
    <form class="form" id="form" autocomplete="off">
      <label class="field">
        <input id="url" name="url" type="text" inputmode="url" spellcheck="false"
               placeholder="https://example.com/..." aria-label="اللينك اللي عايز تفحصه">
        <button class="paste" type="button" id="paste">الصق</button>
      </label>
      <button class="btn btn-primary" type="submit" id="go">افحص</button>
    </form>
    <p class="hint" id="hint">بنسأل سجلات النطاقات المفتوحة عن الدومين. اللينك نفسه مش بيتفتح.</p>
    <p class="msg" id="msg" role="status"></p>
  </main>

  <section class="result" id="result" aria-live="polite">
    <p class="scanned" id="scanned"></p>
    <div class="score-line">
      <span class="score" id="score">0</span>
      <span class="of">/ 100</span>
    </div>
    <div class="verdict"><span class="dot"></span><span id="verdict"></span></div>
    <p class="verdict-note" id="vnote"></p>
    <div class="bar"><i id="barfill"></i></div>

    <div class="sec"><h2>العلامات</h2><span id="sigcount"></span></div>
    <div id="signals"></div>
    <p class="result-foot" id="rfoot"></p>
  </section>

  <footer>
    <p>أمان بيفحص الدومين بس: السجلات الرسمية للنطاقات، والـ DNS، والاستضافة. مش بيفتح اللينك.</p>
  </footer>
</div>`;
  return shell({
    title: 'افحص لينك — أمان',
    description: 'الصق اللينك وشوف النتيجة من ١٠٠ مع أسباب مفهومة: عمر الدومين، التشابه مع مواقع معروفة، الاستضافة، وشكل اللينك.',
    body,
    script: SCAN_SCRIPT,
  });
}

export function notFoundPage() {
  const body = `
<div class="wrap">
  <header class="site">
    <a class="brand" href="/">${MARK}<span>أمان</span></a>
  </header>
  <main class="hero">
    <h1>الصفحة دي مش موجودة</h1>
    <p class="lead">يمكن اللينك قديم أو فيه غلطة.</p>
    <div class="cta"><a class="btn btn-primary" href="/check">افحص لينك</a></div>
  </main>
</div>`;
  return shell({ title: 'مش موجود — أمان', description: 'الصفحة مش موجودة.', body });
}
