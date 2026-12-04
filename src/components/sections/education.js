import React from 'react';
import styled from 'styled-components';

const EducationSection = styled.section`
  max-width: 1000px;

  .education-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;

    @media (max-width: 700px) {
      grid-template-columns: 1fr;
    }
  }

  .education-card {
    position: relative;
    padding: 25px 26px 27px;
    border: 1px solid rgba(142, 160, 185, 0.16);
    border-radius: 9px;
    background: linear-gradient(145deg, rgba(22, 27, 38, 0.94), rgba(15, 20, 29, 0.9));

    &:before {
      content: '';
      position: absolute;
      top: 0;
      left: 25px;
      width: 44px;
      height: 2px;
      background: var(--gold);
      box-shadow: 0 0 12px rgba(255, 85, 85, 0.45);
    }

    .period {
      display: block;
      margin-bottom: 18px;
      color: var(--gold);
      font: 11px var(--font-mono);
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    h3 {
      margin: 0 0 10px;
      color: var(--lightest-slate);
      font: 700 20px/1.35 var(--font-display);
    }

    p {
      margin: 0;
      color: var(--slate);
      font-size: 14px;
      line-height: 1.7;
    }
  }
`;

const Education = () => (
  <EducationSection id="education">
    <h2 className="numbered-heading">Education</h2>
    <div className="education-list">
      <article className="education-card">
        <span className="period">2017 - 2020</span>
        <h3>Bachelor's Degree in Computer Science</h3>
        <p>University of Kerala</p>
      </article>
      <article className="education-card">
        <span className="period">Diploma</span>
        <h3>Diploma in Computer Application</h3>
        <p>CDIT (Centre for Development of Imaging Technology), Kerala</p>
      </article>
    </div>
  </EducationSection>
);

export default Education;
