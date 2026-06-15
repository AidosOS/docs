import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

import styles from './index.module.css';

const PROJECTS = [
  { name: 'igon7 Engine', icon: '⚡', desc: "Moteur d'orchestration workflows DAG — 304+ nœuds", path: '/docs/igon7-engine/overview' },
  { name: 'RayDark Nexus', icon: '🧠', desc: 'Cerveau central — routage neural & protocole A2A v2', path: '/docs/genesis-nexus/overview' },
  { name: 'Clisis Agent', icon: '🛡️', desc: "Agent système — Guardian Layer 4 couches", path: '/docs/clisis-agent/overview' },
  { name: 'RayDark Temporal', icon: '⏱️', desc: 'Workflows durables — Temporal + CHASM custom', path: '/docs/genesis-temporal/overview' },
];

const FEATURES = [
  { title: '🔐 Zero-Knowledge', desc: 'Chiffrement AES-256-GCM de bout en bout' },
  { title: '🤖 Multi-Agents', desc: '12 projets interconnectés via A2A v2' },
  { title: '⚡ Workflows Durables', desc: 'Exécution garantie — Temporal + igon7' },
  { title: '🔌 MCP-Native', desc: 'Model Context Protocol pour outils LLM' },
  { title: '📊 Observabilité', desc: 'Prometheus, Grafana, tracing distribué' },
  { title: '🚀 Cloud-Ready', desc: 'Kubernetes, Terraform, CI/CD automatisé' },
];

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.heroBanner}>
      <div className={styles.heroGrid} />
      <div className="container">
        <div className={styles.heroBadge}>Écosystème Multi-Agents v2.0</div>
        <h1 className={styles.heroTitle}>
          {siteConfig.title.split(' ')[0]} <span className={styles.heroTitleAccent}>A</span>
        </h1>
        <p className={styles.heroSubtitle}>
          Documentation de l'écosystème <strong>RayDark A</strong> — 12 projets interconnectés,<br />
          orchestration distribuée, zero-knowledge & MCP-natif.
        </p>
        <div className={styles.buttons}>
          <Link
            className={styles.btnPrimary}
            to="/docs/introduction/overview">
            Commencer →
          </Link>
          <Link
            className={styles.btnSecondary}
            to="/docs/api-reference/overview">
            API Reference
          </Link>
        </div>
      </div>
    </header>
  );
}

function HomepageQuickLinks() {
  return (
    <section className={styles.quickLinks}>
      <div className="container">
        <div className="row">
          {PROJECTS.map((p) => (
            <div key={p.name} className="col col--3">
              <div className={styles.quickCard}>
                <div className={styles.quickCardIcon}>{p.icon}</div>
                <h3 className={styles.quickCardTitle}>{p.name}</h3>
                <p className={styles.quickCardDesc}>{p.desc}</p>
                <Link
                  className={styles.quickCardLink}
                  to={p.path}>
                  Voir la doc →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <h2 className={styles.featuresTitle}>Pourquoi <span className={styles.heroTitleAccent}>RayDark A</span> ?</h2>
        <div className="row">
          {FEATURES.map((f, i) => (
            <div key={i} className="col col--4 margin-bottom--lg">
              <div className={styles.featureCard}>
                <div className={styles.featureIcon}>{f.title.split(' ')[0]}</div>
                <h3 className={styles.featureCardTitle}>{f.title}</h3>
                <p className={styles.featureCardDesc}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="Documentation Officielle"
      description="Documentation complète de l'écosystème RayDark A — Orchestration distribuée d'agents intelligents">
      <HomepageHeader />
      <main>
        <HomepageQuickLinks />
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
