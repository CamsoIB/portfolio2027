const featured = [
  {
    client: 'GS2E / CIE / SODECI', year: '2026', art: 'telecom',
    title: 'Supervision des quotas téléphoniques',
    summary: 'Une application de suivi des consommations et de contrôle des appels, intégrée à Cisco CUCM.',
    context: 'Gestion de quotas en FCFA par utilisateur et suivi des coûts des appels en temps réel.',
    points: ['Déduction du coût des appels, contrôle du crédit et réinitialisation périodique.', 'Intégration Cisco CUCM 15 et synchronisation avec Active Directory pour plus de 12 000 utilisateurs.', 'Recette sur site avec les utilisateurs pilotes de GS2E, cinq scénarios validés.', 'Sauvegardes PostgreSQL sous Debian et suivi des environnements Live et Backup.'],
    stack: 'Cisco CUCM · Active Directory · PostgreSQL · Linux Debian'
  },
  {
    client: 'MTN Bénin / WEB Fountain', year: '2019', art: 'payment',
    title: 'Paiement Mobile Money',
    summary: 'Des connecteurs applicatifs pour les paiements des administrations publiques via Mobile Money.',
    context: 'Interconnexion des services de paiement et des applications des administrations publiques.',
    points: ['Développement de connecteurs C# pour l’éligibilité, le contrôle du solde et le déclenchement du paiement.', 'Suivi des statuts de transaction et prévention des doublons.', 'Participation aux tests, à la recette et à la mise en production.'],
    stack: 'C# · .NET · Mobile Money · API'
  },
  {
    client: 'SODECI', year: '2025', art: 'integration',
    title: 'Intégration Genesys Cloud',
    summary: 'Préparation des échanges entre Genesys Cloud et les API métier pour les opérations du centre de contact.',
    context: 'Cadrage de l’intégration des services du centre de contact avec les applications métier.',
    points: ['Préparation des Data Actions et des échanges HTTPS.', 'Suivi des prérequis techniques et des tests d’intégration.', 'Accompagnement de la recette et coordination des intervenants.'],
    stack: 'Genesys Cloud · API REST · Data Actions'
  }
];

const others = [
  {
    title: 'Application mobile de gestion des tickets', category: 'SONABEL · 2023',
    context: 'Application mobile destinée aux équipes de support de SONABEL au Burkina Faso pour suivre les demandes et intervenir en mobilité.',
    points: ['Développement de bout en bout en Flutter et Dart.', 'Tableau de bord, recherche et classement des tickets par urgence.', 'Consultation, traitement, transfert et historique des tickets.', 'Notifications push, gestion des droits et tests avant livraison.'],
    stack: 'Flutter · Dart · Notifications push'
  },
  {
    title: 'Centre de contact SONABEL', category: 'Télécoms · Centre de contact',
    context: 'Contribution à la personnalisation d’une solution de centre de contact pour structurer le traitement des appels entrants.',
    points: ['Personnalisation des scripts de la plateforme Altitude / Enghouse.', 'Affichage des informations utiles aux agents et recueil des demandes.', 'Contribution à la création et au suivi des tickets jusqu’à leur résolution.', 'Exploitation de données et de procédures stockées pour le suivi.'],
    stack: 'Altitude / Enghouse · SQL Server · Procédures stockées'
  },
  {
    title: 'Gestion des interventions terrain', category: 'Application mobile',
    context: 'Application de suivi des interventions de dépannage pour les agents et superviseurs sur le terrain.',
    points: ['Filtrage des tickets par zone et centre de distribution.', 'Consultation de l’historique et mise à jour des interventions géolocalisées.', 'Suivi des articles et outils utilisés pendant les interventions.', 'Validation des interventions par un superviseur et gestion des rôles.'],
    stack: 'Flutter · Node.js / Express · SQL Server · API REST'
  },
  {
    title: 'Gestion des tickets GLPI Mobile', category: 'Application mobile · API',
    context: 'Application Flutter connectée à GLPI pour rendre le suivi des demandes de support accessible depuis un smartphone.',
    points: ['Tableau de bord et indicateurs de suivi des tickets.', 'Recherche, consultation et classement par niveau d’urgence.', 'Transfert des tickets et consultation de leur historique.', 'Réception de notifications relatives aux demandes.'],
    stack: 'Flutter · Dart · API REST GLPI · Notifications push'
  },
  {
    title: 'Intranet ministériel', category: 'Application web',
    context: 'Application web de consultation et de gestion centralisée de documents pour un environnement ministériel.',
    points: ['Interface de consultation et de gestion documentaire.', 'Téléchargement contrôlé et gestion des autorisations.', 'Traçabilité des consultations et des accès.', 'Déploiement dans un environnement Linux.'],
    stack: 'PHP · JavaScript · MySQL · Linux'
  },
  {
    title: 'Gestion de projets collaboratifs', category: 'Application web',
    context: 'Plateforme de coordination des équipes et de suivi de l’avancement des projets.',
    points: ['Tableau de bord avec rapports et indicateurs.', 'Vues Kanban et calendrier pour organiser les tâches.', 'Gestion des équipes, des rôles et des notifications.', 'Messagerie intégrée et échanges en temps réel selon la configuration.'],
    stack: 'React · TypeScript · Node.js · PostgreSQL · Socket.io'
  }
];

const experiences = [
  ['2021 — Aujourd’hui', 'Technical Solution Lead', 'COMAFRIQUE TECHNOLOGIES', 'Applications, API et intégration SI. Exploitation et maintenance des solutions, coordination des interventions et suivi des livrables.'],
  ['2019 — 2021', 'Lead Technical Project Engineer', 'COMAFRIQUE TECHNOLOGIES', 'Coordination de huit développeurs et ingénieurs, suivi des projets, priorisation des tâches et participation aux tests.'],
  ['2015 — 2018', 'Développeur d’applications / Data Analyst', 'COMAFRIQUE TECHNOLOGIES', 'Développement d’applications métier, traitement de données, rapports, déploiement et support.'],
  ['2014 — 2015', 'Responsable informatique', 'EM2T', 'Gestion du parc informatique, support et formation des utilisateurs, participation au développement applicatif.'],
  ['2013 — 2013', 'Consultant développeur', 'OMNITECH', 'Développements logiciels et web, participation aux études techniques.'],
  ['2012 — 2013', 'Consultant informatique', 'GROUPE CEFIAT', 'Prestations informatiques et accompagnement technique.'],
  ['2010 — 2014', 'Développeur logiciel et web', 'Activités indépendantes', 'Conception et réalisation de sites et applications selon les besoins des clients.']
];

const skills = [
  ['API & intégration', 'REST, SOAP, GraphQL, JSON, webhooks et intégration de systèmes'],
  ['Développement', 'Node.js, NestJS, Express, C#/.NET, PHP, JavaScript, TypeScript'],
  ['Bases de données', 'PostgreSQL, SQL Server, MySQL, MongoDB, Oracle Database'],
  ['Sécurité & continuité', 'JWT, OAuth2, RBAC, certificats et traçabilité des transactions'],
  ['Systèmes', 'Windows Server, Linux Debian, Active Directory, GPO, IIS, Apache, SSH'],
  ['Exploitation', 'Maintenance applicative, support, diagnostic, déploiement, sauvegardes, environnements Live et Backup'],
  ['Web & mobile', 'React, Next.js, Vue.js, React Native, Flutter, Dart'],
  ['Automatisation', 'Shell, Bash, Python et scripts d’exploitation'],
  ['Outils & plateformes', 'Docker, Git, GitHub Actions, AWS, Kubernetes, GLPI, Genesys Cloud, Cisco CUCM, Jira']
];

const pad = n => String(n).padStart(2, '0');

function artwork(type, number) {
  let drawing = '';
  if (type === 'telecom') {
    const waves = Array.from({length: 25}, (_, i) => {
      const y = 56 + i * 6;
      const points = Array.from({length: 81}, (_, j) => {
        const x = 25 + j * 4.4;
        const amp = Math.sin(j / 80 * Math.PI) * (12 + 15 * Math.sin(i / 24 * Math.PI));
        return `${x.toFixed(1)},${(y + Math.sin(j * .17 + i * .11) * amp).toFixed(1)}`;
      }).join(' ');
      return `<polyline points="${points}" fill="none" stroke="url(#gold${number})" stroke-width="1" opacity="${.45+i/55}"/>`;
    }).join('');
    drawing = waves + '<circle cx="201" cy="128" r="31" fill="#181713" stroke="#d8b575"/><path d="M190 115c-5 6 1 19 11 25 5 3 10 1 12-3l-7-6-5 4c-5-3-8-7-10-11l4-5z" fill="#d8b575"/>';
  } else if (type === 'payment') {
    drawing = '<g transform="rotate(-10 200 130)"><rect x="74" y="60" width="205" height="119" rx="12" fill="#242119" stroke="#967744"/><path d="M92 87h80M92 96h46" stroke="#997e4e" stroke-width="2"/></g><g transform="rotate(7 200 130)"><rect x="124" y="87" width="204" height="118" rx="12" fill="url(#panel' + number + ')" stroke="#d8b575"/><rect x="143" y="108" width="28" height="20" rx="4" fill="none" stroke="#d8b575"/><path d="M143 118h28m-14-10v20M145 172h90m-90 9h57" stroke="#d8b575" stroke-width="1.5"/><circle cx="289" cy="163" r="15" fill="none" stroke="#d8b575"/><circle cx="301" cy="163" r="15" fill="none" stroke="#d8b575"/></g>';
  } else {
    drawing = '<g fill="none" stroke="#ae8d51" stroke-width="1.5"><path d="M90 78h46l42 48m-88 56h46l42-48m44-7 46-49h46m-92 56 46 49h46"/><path d="M90 78v104m224-104v104" stroke-dasharray="3 5"/></g><g fill="#201c14" stroke="#d8b575"><rect x="58" y="62" width="64" height="32" rx="5"/><rect x="58" y="166" width="64" height="32" rx="5"/><rect x="281" y="62" width="64" height="32" rx="5"/><rect x="281" y="166" width="64" height="32" rx="5"/><circle cx="201" cy="131" r="36" fill="url(#panel' + number + ')"/></g><g stroke="#d8b575" stroke-width="2" fill="none"><path d="M73 78h34m-34 104h34m189-104h34m-34 104h34M186 131h30m-15-15v30"/></g>';
  }
  return `<svg viewBox="0 0 400 260" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gold${number}" x1="0" x2="1"><stop stop-color="#66502d"/><stop offset=".5" stop-color="#efd69c"/><stop offset="1" stop-color="#8e6d35"/></linearGradient><linearGradient id="panel${number}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#4a3b23"/><stop offset="1" stop-color="#1d1a13"/></linearGradient><pattern id="grid${number}" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#b29255" stroke-opacity=".14"/></pattern></defs><rect width="400" height="260" fill="#191812"/><rect width="400" height="260" fill="url(#grid${number})"/>${drawing}<text x="18" y="239" fill="#a38b5d" font-family="monospace" font-size="9" letter-spacing="2">FIG. 0${number} / ${type.toUpperCase()}</text></svg>`;
}

document.querySelector('#featured-projects').innerHTML = featured.map((p, i) => `
  <button class="project-card" type="button" data-project="${i}" aria-label="Voir le projet ${p.title}">
    <div class="project-art">${artwork(p.art, i+1)}</div>
    <div class="project-content"><div class="project-index">${pad(i+1)} · ${p.client} · ${p.year}</div>
      <h3>${p.title}</h3><p>${p.summary}</p><div class="project-more">Découvrir le projet <span aria-hidden="true">↗</span></div></div>
  </button>`).join('');

document.querySelector('#other-projects').innerHTML = others.map((p, i) => `
  <details><summary><span class="list-number">${pad(i+4)}</span><span class="list-title">${p.title}</span><span class="list-category">${p.category}</span><span class="list-toggle" aria-hidden="true">+</span></summary>
    <div class="list-description"><p>${p.context}</p><h4>Contributions et fonctionnalités</h4><ul>${p.points.map(x => `<li>${x}</li>`).join('')}</ul><h4>Environnement technique</h4><p>${p.stack}</p></div>
  </details>`).join('');

document.querySelector('#timeline').innerHTML = experiences.map(([date, title, company, description]) => `
  <article class="timeline-row"><div class="timeline-date">${date}</div><div><h3>${title}</h3><p>${company} · ${description}</p></div></article>`).join('');

document.querySelector('#skills').innerHTML = skills.map(([title, description], i) => `
  <article class="skill"><span class="skill-index">${pad(i+1)} / 09</span><h3>${title}</h3><p>${description}</p></article>`).join('');

const dialog = document.querySelector('#project-dialog');
document.querySelector('#featured-projects').addEventListener('click', event => {
  const card = event.target.closest('[data-project]');
  if (!card) return;
  const p = featured[Number(card.dataset.project)];
  document.querySelector('#dialog-content').innerHTML = `<div class="section-kicker"><span>${pad(Number(card.dataset.project)+1)}</span> ${p.client} · ${p.year}</div><h2 id="dialog-title">${p.title}</h2><p>${p.context}</p><h3>Contributions</h3><ul>${p.points.map(x => `<li>${x}</li>`).join('')}</ul><h3>Technologies</h3><p>${p.stack}</p>`;
  dialog.showModal();
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
function closeMenu() { menu.setAttribute('aria-expanded', 'false'); navigation.classList.remove('open'); }
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
});
navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
