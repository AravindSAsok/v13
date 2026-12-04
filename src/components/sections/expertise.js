import React from 'react';
import styled from 'styled-components';

const ExpertiseSection = styled.section`
  max-width: 1000px;

  .expertise-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    margin: 0 0 56px;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }

  .expertise-card {
    min-height: 190px;
    padding: 25px 23px;
    border: 1px solid rgba(142, 160, 185, 0.16);
    border-radius: 10px;
    background: linear-gradient(145deg, rgba(22, 27, 38, 0.96), rgba(15, 20, 29, 0.92));
    transition: transform 250ms ease, border-color 250ms ease, box-shadow 250ms ease;

    &:hover {
      transform: translateY(-5px);
      border-color: rgba(255, 85, 85, 0.5);
      box-shadow: 0 18px 42px rgba(0, 0, 0, 0.22);
    }

    .index {
      display: block;
      margin-bottom: 20px;
      color: var(--gold);
      font: 12px var(--font-mono);
    }

    h3 {
      margin-bottom: 12px;
      font: 700 19px var(--font-display);
      color: var(--lightest-slate);
    }

    p {
      color: var(--slate);
      font-size: 14px;
      line-height: 1.75;
    }
  }

  .skills-heading {
    margin: 0 0 22px;
    color: var(--lightest-slate);
    font: 700 clamp(22px, 3vw, 28px) var(--font-display);
  }

  .skill-groups {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;

    @media (max-width: 600px) {
      grid-template-columns: 1fr;
    }
  }

  .skill-group {
    padding: 20px 22px;
    border: 1px solid rgba(142, 160, 185, 0.13);
    border-radius: 9px;
    background: rgba(22, 27, 38, 0.72);

    h4 {
      margin: 0 0 10px;
      color: var(--gold);
      font: 500 12px var(--font-mono);
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }

    p {
      margin: 0;
      color: var(--light-slate);
      font-size: 14px;
      line-height: 1.8;
    }
  }
`;

const groups = [
  {
    title: 'AI & LLM Platforms',
    skills:
      'Amazon Bedrock · Azure OpenAI · Azure AI Foundry · Azure AI Search · Microsoft Agent Framework · Semantic Kernel · OpenAI API · Anthropic Claude · RAG · embeddings · guardrails · LLM evaluation',
  },
  {
    title: 'Agentic AI',
    skills:
      'LangChain · LangGraph · agentic workflows · multi-agent orchestration · tool calling · Model Context Protocol (MCP)',
  },
  {
    title: 'Backend & APIs',
    skills:
      'Python · TypeScript · JavaScript · React · Node.js · NestJS · Express · FastAPI · Flask · REST APIs · streaming · OAuth/OIDC · rate limiting · Stripe',
  },
  {
    title: 'Cloud & DevOps',
    skills:
      'AWS · Microsoft Azure · GCP · Docker · Kubernetes · Terraform · CloudFormation · Azure DevOps · GitHub Actions · CI/CD · IAM · Microsoft Entra ID · Managed Identity · Azure Key Vault',
  },
  {
    title: 'Data & Observability',
    skills:
      'PostgreSQL · MySQL · MongoDB · CloudWatch · Application Insights · Azure Monitor · Prometheus · Grafana · OpenTelemetry · incident response',
  },
  {
    title: 'MLOps',
    skills:
      'MLflow · SageMaker · model registry · experiment tracking · deployment and rollback · evaluation gates',
  },
];

const Expertise = () => (
  <ExpertiseSection id="expertise">
    <h2 className="numbered-heading">Core Expertise</h2>
    <div className="expertise-grid">
      <article className="expertise-card">
        <span className="index">01 / ENGINEERING</span>
        <h3>Backend Architecture</h3>
        <p>
          Production APIs, service design, data modeling, performance optimization, secure
          integrations and operational reliability.
        </p>
      </article>
      <article className="expertise-card">
        <span className="index">02 / INTELLIGENCE</span>
        <h3>Applied AI Systems</h3>
        <p>
          LLM-powered applications, retrieval pipelines, embeddings, agent workflows, tool calling
          and evaluation.
        </p>
      </article>
      <article className="expertise-card">
        <span className="index">03 / DELIVERY</span>
        <h3>Cloud & Operations</h3>
        <p>
          Containerized deployments, CI/CD, observability, production troubleshooting and controlled
          release practices.
        </p>
      </article>
    </div>
    <h3 className="skills-heading">Technical Toolkit</h3>
    <div className="skill-groups">
      {groups.map(group => (
        <div className="skill-group" key={group.title}>
          <h4>{group.title}</h4>
          <p>{group.skills}</p>
        </div>
      ))}
    </div>
  </ExpertiseSection>
);

export default Expertise;
