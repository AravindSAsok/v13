import React from 'react';
import PropTypes from 'prop-types';
import styled, { keyframes } from 'styled-components';
import { socialMedia } from '@config';
import { Side } from '@components';
import { Icon } from '@components/icons';

const beam = keyframes`
  0% { transform: translateY(-90px); opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { transform: translateY(90px); opacity: 0; }
`;

const StyledSocialList = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0;
  padding: 0;
  list-style: none;
  position: relative;

  &:after {
    content: '';
    display: block;
    position: relative;
    width: 1px;
    height: 90px;
    margin: 14px auto 0;
    background: linear-gradient(to bottom, rgba(255, 85, 85, 0.7), rgba(142, 160, 185, 0.12));
  }

  &:before {
    content: '';
    position: absolute;
    bottom: 0;
    left: calc(50% - 1px);
    width: 3px;
    height: 28px;
    background: var(--gold);
    filter: blur(3px);
    animation: ${beam} 3.8s ease-in-out infinite;
  }

  li {
    position: relative;
    margin: 5px 0;

    a {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border: 1px solid rgba(142, 160, 185, 0.16);
      border-radius: 50%;
      background: rgba(22, 27, 38, 0.82);
      color: var(--light-slate);
      transition: var(--transition);

      svg {
        width: 17px;
        height: 17px;
      }

      &:hover,
      &:focus {
        color: var(--gold);
        border-color: rgba(255, 85, 85, 0.65);
        background: rgba(255, 85, 85, 0.08);
        box-shadow: 0 0 22px rgba(255, 85, 85, 0.13);
        transform: translateY(-3px) scale(1.04);
      }

      &:after {
        content: attr(aria-label);
        position: absolute;
        right: 50px;
        top: 50%;
        transform: translate(5px, -50%);
        padding: 6px 9px;
        border: 1px solid rgba(255, 85, 85, 0.2);
        border-radius: 4px;
        background: #161b26;
        color: var(--gold);
        font: 10px var(--font-mono);
        white-space: nowrap;
        opacity: 0;
        pointer-events: none;
        transition: var(--transition);
      }

      &:hover:after,
      &:focus:after {
        opacity: 1;
        transform: translate(0, -50%);
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    &:before {
      animation: none;
    }
  }
`;

const Social = ({ isHome }) => (
  <Side isHome={isHome} orientation="left">
    <StyledSocialList>
      {socialMedia.map(({ url, name }) => (
        <li key={name}>
          <a href={url} aria-label={name} title={name} target="_blank" rel="noopener noreferrer">
            <Icon name={name} />
          </a>
        </li>
      ))}
    </StyledSocialList>
  </Side>
);

Social.propTypes = { isHome: PropTypes.bool };
export default Social;
