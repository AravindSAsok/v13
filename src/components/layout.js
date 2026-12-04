import React, { useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import styled, { ThemeProvider } from 'styled-components';
import { Head, Loader, Nav, Social, Email, Footer } from '@components';
import { GlobalStyle, theme } from '@styles';
import InteractiveEffects from './interactive-effects';

const StyledContent = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const Layout = ({ children, location }) => {
  const isHome =
    location.pathname === '/' || location.pathname === '/v13' || location.pathname === '/v13/';
  const [isLoading, setIsLoading] = useState(isHome);
  const finishLoading = useCallback(() => setIsLoading(false), []);

  const handleExternalLinks = () => {
    Array.from(document.querySelectorAll('a')).forEach(link => {
      if (link.host && link.host !== window.location.host) {
        link.setAttribute('rel', 'noopener noreferrer');
        if (!link.hasAttribute('target')) {
          link.setAttribute('target', '_blank');
        }
      }
    });
  };

  useEffect(() => {
    if (isLoading) {
      return undefined;
    }
    if (location.hash) {
      const id = location.hash.substring(1);
      const timeout = window.setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 0);
      handleExternalLinks();
      return () => window.clearTimeout(timeout);
    }
    handleExternalLinks();
    return undefined;
  }, [isLoading, location.hash]);

  return (
    <>
      <Head />
      <div id="root">
        <ThemeProvider theme={theme}>
          <GlobalStyle />
          <InteractiveEffects />
          <a className="skip-to-content" href="#content">
            Skip to Content
          </a>
          {isLoading && isHome ? (
            <Loader finishLoading={finishLoading} />
          ) : (
            <StyledContent>
              <Nav isHome={isHome} />
              <Social isHome={isHome} />
              <Email isHome={isHome} />
              <div id="content">
                {children}
                <Footer />
              </div>
            </StyledContent>
          )}
        </ThemeProvider>
      </div>
    </>
  );
};

Layout.propTypes = { children: PropTypes.node.isRequired, location: PropTypes.object.isRequired };
export default Layout;
