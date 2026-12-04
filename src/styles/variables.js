import { css } from 'styled-components';

const variables = css`
  :root {
    --dark-navy: #080b11;
    --navy: #0b0e14;
    --light-navy: #161b26;
    --lightest-navy: #202838;
    --navy-shadow: rgba(2, 7, 15, 0.72);
    --dark-slate: #475366;
    --slate: #aab4c4;
    --light-slate: #c1cad7;
    --lightest-slate: #f0f3f8;
    --white: #ffffff;
    --green: #ff5555;
    --green-tint: rgba(255, 85, 85, 0.1);
    --pink: #dda7c7;
    --blue: #8ea9c9;

    --gold: #ff5555;
    --font-display: 'Syne', 'Plus Jakarta Sans', sans-serif;
    --font-sans: 'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    --font-mono: 'JetBrains Mono', 'SF Mono', 'Fira Code', monospace;

    --fz-xxs: 11px;
    --fz-xs: 12px;
    --fz-sm: 14px;
    --fz-md: 15px;
    --fz-lg: 17px;
    --fz-xl: 19px;
    --fz-xxl: 22px;
    --fz-heading: 34px;

    --border-radius: 10px;
    --nav-height: 86px;
    --nav-scroll-height: 72px;
    --tab-height: 44px;
    --tab-width: 120px;
    --easing: cubic-bezier(0.645, 0.045, 0.355, 1);
    --transition: all 0.28s cubic-bezier(0.645, 0.045, 0.355, 1);
    --hamburger-width: 30px;
    --ham-before: top 0.1s ease-in 0.25s, opacity 0.1s ease-in;
    --ham-before-active: top 0.1s ease-out, opacity 0.1s ease-out 0.12s;
    --ham-after: bottom 0.1s ease-in 0.25s, transform 0.22s cubic-bezier(0.55, 0.055, 0.675, 0.19);
    --ham-after-active: bottom 0.1s ease-out,
      transform 0.22s cubic-bezier(0.215, 0.61, 0.355, 1) 0.12s;
  }
`;

export default variables;