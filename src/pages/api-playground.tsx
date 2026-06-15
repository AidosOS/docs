import React, { useEffect, useRef } from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';

function RedocLoader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const specUrl = useBaseUrl('/docs/api/openapi.yaml');

  useEffect(() => {
    const loadRedoc = async () => {
      const script = document.createElement('script');
      script.src = 'https://cdn.redoc.ly/redoc/latest/bundles/redoc.standalone.js';
      script.onload = () => {
        if (containerRef.current && (window as any).Redoc) {
          (window as any).Redoc.init(specUrl, {
            theme: {
              colors: { primary: { main: '#6366f1' } },
              sidebar: { backgroundColor: '#0a0a1a' },
              rightPanel: { backgroundColor: '#0f0f2a' },
            },
            hideDownloadButton: false,
            sortOperationsAlphabetically: true,
          }, containerRef.current);
        }
      };
      document.body.appendChild(script);
    };
    loadRedoc();
  }, [specUrl]);

  return <div ref={containerRef} style={{ height: 'calc(100vh - 60px)' }} />;
}

export default function ApiPlayground(): JSX.Element {
  return (
    <Layout
      title="API Playground"
      description="Interactive API documentation for Genesis AI - test endpoints, view schemas, and explore the full API."
    >
      <RedocLoader />
    </Layout>
  );
}
