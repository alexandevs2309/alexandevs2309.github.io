import React from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { Bug, Code2, ExternalLink, FileText, GitBranch, Scale } from 'lucide-react';
import { PROJECT } from '@site/src/data/project.en';

const CHANNELS = [
  {
    icon: GitBranch,
    title: 'GitHub repository',
    text: 'Source code of the language (Rust implementation in prototipo/), project documentation, and releases.',
    href: PROJECT.repoUrl,
    cta: 'github.com/alexandevs2309/nexo',
  },
  {
    icon: Bug,
    title: 'Report issues',
    text: 'Open an issue with your version (basilisco --version), the output of basilisco doctor, and a minimal reproducible .bsk example.',
    href: 'https://github.com/alexandevs2309/nexo/issues',
    cta: 'Create an issue',
  },
  {
    icon: Code2,
    title: 'Contribute',
    text: 'Fork, branch, and open a pull request against main. The repo governance (AGENTS.md) defines strict rules: no parallel branches by default and phase-scoped changes.',
    href: PROJECT.repoUrl + '/tree/main',
    cta: 'View the repository',
  },
  {
    icon: FileText,
    title: 'Propose features',
    text: 'Proposals are discussed as issues. Keep in mind: development moves forward in approved phases (00–15 closed; 16 not started).',
    href: 'https://github.com/alexandevs2309/nexo/issues',
    cta: 'Propose in issues',
  },
  {
    icon: Scale,
    title: 'License',
    text: 'Apache License 2.0. You can use, modify, and redistribute BASILISCO under the attribution conditions of the license.',
    href: PROJECT.repoUrl + '/blob/main/LICENSE',
    cta: 'Read the LICENSE',
  },
];

export default function Community(): React.JSX.Element {
  const mascot = useBaseUrl('/img/mascota.webp');
  return (
    <Layout
      title="BASILISCO Community"
      description="Real BASILISCO community channels: GitHub repository, issues, contributions, and Apache-2.0 license. No made-up channels.">
      <main className="container py-10 md:py-14">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-basilisco-primary m-0">Community</p>
            <h1 className="font-editorial text-display-md text-basilisco-champagne mt-3 mb-4">Participate without made-up intermediaries</h1>
            <p className="text-body-lg text-basilisco-muted max-w-2xl mb-0">
              BASILISCO is an independent project. Its community lives on GitHub: there is no Discord, forum, or
              other official channel announced for 0.8.1, and this website does not invent any.
            </p>
          </div>
          <figure className="lg:col-span-4 m-0 justify-self-start lg:justify-self-end">
            <div className="relative border border-basilisco-border bg-basilisco-surface/50 p-4 w-44 md:w-52">
              <span className="corner-plus" aria-hidden="true">+</span>
              <span className="corner-plus corner-plus--br" aria-hidden="true">+</span>
              <img src={mascot} alt="BASILISCO mascot" className="w-full h-auto object-contain" loading="lazy" />
            </div>
            <figcaption className="font-mono text-caption text-basilisco-muted mt-2">FIG. 01 — the mascot, on guard</figcaption>
          </figure>
        </div>

        <div className="border-t border-basilisco-border">
          {CHANNELS.map((c) => (
            <a
              key={c.title}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-5 py-7 border-b border-basilisco-border no-underline -mx-2 px-2 hover:bg-basilisco-surface transition-colors">
              <span className="border border-basilisco-border bg-basilisco-background p-3 shrink-0 group-hover:border-basilisco-primary/60 transition-colors">
                <c.icon size={20} className="text-basilisco-primary" aria-hidden="true" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block font-editorial text-heading-md text-basilisco-champagne group-hover:text-basilisco-primary transition-colors">
                  {c.title}
                </span>
                <span className="block text-body-sm text-basilisco-muted mt-1.5 max-w-2xl">{c.text}</span>
              </span>
              <span className="hidden md:inline-flex items-center gap-1.5 font-mono text-caption text-basilisco-muted group-hover:text-basilisco-primary transition-colors shrink-0 pt-2">
                {c.cta} <ExternalLink size={13} />
              </span>
            </a>
          ))}
          <div className="flex items-start gap-5 py-7 -mx-2 px-2">
            <span className="border border-basilisco-border bg-basilisco-background p-3 shrink-0">
              <FileText size={20} className="text-basilisco-muted" aria-hidden="true" />
            </span>
            <div className="flex-1 min-w-0">
              <h2 className="font-editorial text-heading-md text-basilisco-champagne m-0">Code of conduct</h2>
              <p className="text-body-sm text-basilisco-muted mt-1.5 mb-0 max-w-2xl">
                No CODE_OF_CONDUCT.md was found in the public repository at the time of this website.
                The standard expectation of respect and good faith applies in issues and pull requests; if the
                project publishes a code of conduct, this page will link to it.
              </p>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
