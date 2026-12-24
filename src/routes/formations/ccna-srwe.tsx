import { createFileRoute } from '@tanstack/react-router'
import { SchemaCours } from '../../components/SchemaCours'
import { Header } from '../../components/Header'
import { Footer } from '../../components/Footer'
import { InfoCertifiante } from '../../components/InfoCertifiante'
import { TarifsModalites } from '../../components/TarifsModalites'
import { CheckCircle, Clock, Calendar, Users, MapPin, Phone, Mail, Award, BookOpen, Monitor, AlertCircle, Network } from 'lucide-react'

export const Route = createFileRoute('/formations/ccna-srwe')({
  component: CcnaSrwePage,
  head: () => ({
    meta: [
      { property: 'og:url', content: 'https://galactusdigital.com/formations/ccna-srwe' },
      { title: "CCNA Module 2/3 — Commutation et routage Cisco | GALACTUS Digital" },
      { name: "description", content: "CCNA Commutation Routage Wi-Fi SRWE Module 2/3. 70 h. Certification CCNA 200-301. VLAN STP OSPF WAN. Certifié Qualiopi." },
    ],
    links: [{ rel: 'canonical', href: 'https://galactusdigital.com/formations/ccna-srwe' }],
  }),
})

const DATA = {
  editeur: 'Cisco', famille: 'Cisco Networking Academy — CCNA', titre: 'CCNA — Commutation, Routage et Wi-Fi (SRWE)', sousTitre: 'Module 2 sur 3 · Référence officielle : CCNA-SRWE',
  ref: 'CCNA-SRWE-002', niveau: 'Intermédiaire', partenaire: 'Partenaire Cisco n° 3018982', certification: 'Cisco Certified Network Associate (CCNA 200-301)',
  duree: '70 heures', groupeMin: 4, groupeMax: 12, lieux: ['Martinique', 'Guadeloupe', 'Paris'],
  description: `Deuxième module du cursus CCNA officiel Cisco, cette formation se concentre sur les technologies de commutation de couche 2, le routage avancé et les réseaux sans fil. Elle couvre les VLAN, STP, EtherChannel, DHCPv4/v6, les routes statiques et la sécurité LAN. Prérequis : avoir validé le module CCNA ITN (module 1).`,
  objectifs: [
    'Configurer les VLAN et le routage inter-VLAN (router-on-a-stick et SVI) en appliquant les meilleures pratiques de sécurité',
    'Configurer la redondance sur un réseau commuté avec STP Rapid PVST+ et EtherChannel',
    'Configurer et dépanner DHCPv4 et DHCPv6 sur des routeurs et des commutateurs',
    'Implémenter les protocoles FHRP (HSRP) pour assurer la redondance de passerelle',
    'Configurer et sécuriser un réseau local sans fil (WLAN) avec WPA2',
    'Configurer et dépanner des routes statiques IPv4 et IPv6',
  ],
  public: ['Administrateurs réseaux', 'Techniciens support IT', 'Ingénieurs systèmes', 'Candidats à la certification CCNA ayant validé le module 1'],
  prerequis: ['Avoir validé le module CCNA 1 (ITN) ou posséder les connaissances équivalentes', 'Maîtrise des concepts OSI, TCP/IP, adressage IPv4/IPv6', 'Bases de la configuration Cisco IOS (CLI)'],
  modules: [
    { num: '01–04', titre: 'Commutation, VLAN et routage inter-VLAN', duree: '18 h', contenu: ['Concepts de commutation — table CAM, transfert de trames', 'Configuration et dépannage des VLAN et du trunking (802.1Q)', 'Routage inter-VLAN : router-on-a-stick et couche 3 SVI', 'TP — Implémentation VLAN et routage inter-VLAN'] },
    { num: '05–06', titre: 'Réseaux redondants (STP)', duree: '12 h', contenu: ['Spanning Tree Protocol (STP) et Rapid PVST+', 'PortFast et sécurisation du spanning tree', 'EtherChannel (LACP / PAgP) — configuration et vérification', 'TP — Configuration STP et EtherChannel'] },
    { num: '07–09', titre: 'Réseaux disponibles et fiables', duree: '14 h', contenu: ['Protocoles FHRP — HSRP pour la redondance de passerelle', 'DHCPv4 — serveur, relais et client sur Cisco IOS', 'SLAAC et DHCPv6 stateless / stateful pour IPv6', 'TP — Déploiement DHCP et redondance de passerelle'] },
    { num: '10–13', titre: 'Sécurité de couche 2 et WLAN', duree: '16 h', contenu: ['Concepts et bonnes pratiques de sécurité LAN', 'Sécurité des commutateurs — port security, DHCP snooping, DAI', 'Concepts WLAN et architecture (AP autonome et contrôlé WLC)', 'Sécurité WLAN (WPA2/WPA3, 802.1X) et configuration WLC', 'TP — Sécurisation LAN et configuration WLAN'] },
    { num: '14–16', titre: 'Concepts et configuration du routage', duree: '10 h', contenu: ['Concepts de routage — table de routage, décision de transfert', 'Routes statiques IPv4 et IPv6 — types et cas d\'usage', 'Routes statiques par défaut et flottantes (failover)', 'TP — Topologie multi-routeurs avec routes statiques'] },
    { num: 'v1.1', titre: 'Module complémentaire CCNA v1.1', duree: '+', supplement: true, contenu: [{ text: 'Mécanismes de commutation : Root guard, loop guard, BPDU filter et BPDU guard', neuf: true }, { text: 'Accès de gestion des équipements réseau, y compris cloud-managed', neuf: true }] },
  ],
  examen: { code: '200-301 CCNA (blueprint v1.1)', duree: '120 minutes', langue: 'Français', organisme: 'Cisco (Pearson VUE)', format: 'QCM, drag-and-drop, simulation réseau', score: "Défini par l'éditeur (variable)", note: 'Ce module est le 2e des 3 requis. La certification CCNA est obtenue après les modules ITN + SRWE + ENSA. Le badge et le certificat Cisco Networking Academy sont délivrés à l\'issue du cours et compris dans le tarif. Le voucher d\'examen surveillé n\'est pas inclus : le candidat qui souhaite passer la certification de l\'éditeur l\'acquiert auprès du centre agréé. Le blueprint v1.1 est proposé jusqu\'au 2 février 2027 ; la version v2.0 entre en vigueur le 3 février 2027, le code d\'examen restant 200-301.' },
  methodes: [
    "Formation dispensée par un formateur certifié Cisco (instructeur Cisco Networking Academy officiel)",
    "Accès à la plateforme Cisco Networking Academy 24h/24 pendant et après la formation",
    "Travaux pratiques sur Cisco Packet Tracer (simulateur officiel Cisco)",
    "Badge numérique Cisco Networking Academy remis à l'issue du parcours — visible sur Credly",
    "Quiz de validation des acquis à chaque fin de module sur Cisco Networking Academy",
    "Auto-évaluation formative en début et en fin de formation",
    "Évaluation formateur selon 4 niveaux : non évalué · non acquis · en cours · acquis",
    "Plan de travail individuel remis avant démarrage (Circ. DGEFP/MOC/2026/30 Art. 3)",
    "Supports de cours officiels Cisco inclus (version numérique Cisco Networking Academy)",
    "Certification Cisco Certified Network Associate (CCNA 200-301) envoyée par mail à l'issue du parcours",
    "Attestation de formation, de présence et plan de travail individuel (Circ. DGEFP/MOC/2026/30 Art. 3)",
    "Examen final du cours Cisco Networking Academy intégré au programme — certificat et badge compris ; l'examen CCNA 200-301 se passe à l'issue des trois modules, séparément et en option",
  ],
}

function SectionTitle({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (<><h2 style={{ fontFamily: 'var(--font-title)', fontSize: 'clamp(1.2rem,2vw,1.6rem)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: light ? '#fff' : 'var(--g-black)', margin: '0 0 0.5rem' }}>{children}</h2><div className="g-rule" /></>)
}
function CheckItem({ text, light = false }: { text: string; light?: boolean }) {
  return (<li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.88rem', color: light ? 'rgba(255,255,255,0.70)' : '#4a4a48' }}><CheckCircle size={16} color="#E41F26" style={{ flexShrink: 0, marginTop: '2px' }} />{text}</li>)
}
function NewBadge() {
  return (<span style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0, fontFamily: 'var(--font-title)', fontSize: '0.55rem', fontWeight: 700, letterSpacing: '0.10em', textTransform: 'uppercase', color: '#fff', background: 'var(--g-red)', padding: '1px 6px', marginLeft: '0.4rem', borderRadius: '2px', verticalAlign: 'middle' }}>Nouveau v1.1</span>)
}
// Un item de contenu/objectif est soit une chaîne, soit { text, neuf }
type Item = string | { text: string; neuf?: boolean }
const itemText = (it: Item) => typeof it === 'string' ? it : it.text
const itemNeuf = (it: Item) => typeof it === 'string' ? false : !!it.neuf
function DelaisAcces() {
  return (<div style={{ background: 'rgba(228,31,38,0.06)', border: '1px solid rgba(228,31,38,0.18)', borderLeft: '4px solid var(--g-red)', padding: '1.25rem 1.5rem' }}><div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}><AlertCircle size={15} color="#E41F26" /><span style={{ fontFamily: 'var(--font-title)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--g-red)' }}>Délais d'accès à la formation</span></div>{[{ label: 'Standard', val: '1 mois après signature du devis et de la convention.' }, { label: 'Financement OPCO', val: '3 mois (montage du dossier compris).' }, { label: 'Inscription min.', val: "Entrées permanentes : aucune date limite. Accès plateforme ouverts sous 72 heures après validation administrative." }, ].map(d => (<p key={d.label} style={{ fontSize: '0.84rem', color: '#4a4a48', margin: '0 0 0.35rem', lineHeight: 1.6 }}><strong style={{ color: 'var(--g-black)' }}>{d.label} — </strong>{d.val}</p>))}</div>)
}

function CcnaSrwePage() {
  return (
    <>
      <SchemaCours slug="ccna-srwe" />
      <Header />
      <main style={{ paddingTop: '72px' }}>
        <section style={{ background: 'var(--g-black)', borderBottom: '3px solid var(--g-red)', padding: '4rem 2rem' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              {['Formations', DATA.editeur, DATA.famille].map((c, i, arr) => (<span key={c} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>{i < arr.length - 1 ? (<a href={i === 0 ? '/formations' : `/formations?editeur=${encodeURIComponent(DATA.editeur)}`} style={{ fontFamily: 'var(--font-title)', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', textDecoration: 'none', borderBottom: '1px solid rgba(255,255,255,0.18)' }}>{c}</a>) : (<span style={{ fontFamily: 'var(--font-title)', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--g-red)' }}>{c}</span>)}{i < arr.length - 1 && <span style={{ color: 'rgba(255,255,255,0.20)' }}>›</span>}</span>))}
            </div>
            <h1 style={{ fontFamily: 'var(--font-title)', fontSize: 'clamp(1.8rem,3vw,2.8rem)', fontWeight: 700, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.4rem' }}>{DATA.titre}</h1>
            <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.50)', marginBottom: '1.25rem' }}>{DATA.sousTitre}</p>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
              {[{ label: `Certification : ${DATA.certification}`, main: true }, { label: `Niveau ${DATA.niveau}` }, { label: `Réf. ${DATA.ref}` }, { label: DATA.partenaire }].map(b => (<div key={b.label} style={{ padding: '0.35rem 0.9rem', background: b.main ? 'rgba(228,31,38,0.15)' : 'rgba(255,255,255,0.07)', border: `1px solid ${b.main ? 'rgba(228,31,38,0.35)' : 'rgba(255,255,255,0.12)'}`, fontFamily: 'var(--font-title)', fontSize: '0.68rem', letterSpacing: '0.10em', textTransform: 'uppercase', color: b.main ? 'rgba(255,255,255,0.90)' : 'rgba(255,255,255,0.55)' }}>{b.label}</div>))}
            </div>
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
              {[{ icon: <Clock size={14} />, text: DATA.duree }, { icon: <Users size={14} />, text: 'Parcours individuel' }, { icon: <Calendar size={14} />, text: 'Entrées permanentes' }].map((m, i) => (<div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.84rem', color: 'rgba(255,255,255,0.65)' }}><span style={{ color: 'var(--g-red)' }}>{m.icon}</span>{m.text}</div>))}
            </div>
          </div>
        </section>

        {/* ── Modalités & tarifs ── */}
        <TarifsModalites slug="ccna-srwe" />

        <section style={{ background: 'var(--g-offwhite)', padding: '4rem 2rem' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <SectionTitle>À propos de cette formation</SectionTitle>
            <p style={{ fontSize: '0.95rem', color: '#5a5a58', lineHeight: 1.8, maxWidth: '800px' }}>{DATA.description}</p>
          </div>
        </section>

        <section style={{ background: 'var(--g-white)', padding: '4rem 2rem' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <SectionTitle>Objectifs pédagogiques</SectionTitle>
            <p style={{ fontSize: '0.88rem', color: '#888', marginBottom: '1.5rem', fontStyle: 'italic' }}>À l'issue de la formation, les participants seront capables de :</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.25rem' }} className="fiche-objectifs">
              {DATA.objectifs.map((obj, i) => (<div key={i} style={{ border: '1px solid rgba(187,187,187,0.4)', borderTop: '3px solid var(--g-red)', padding: '1.5rem', background: 'var(--g-offwhite)' }}><div style={{ width: '32px', height: '32px', background: 'var(--g-red)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}><Network size={16} color="white" /></div><p style={{ fontSize: '0.85rem', color: '#4a4a48', lineHeight: 1.6, margin: 0 }}>{obj}</p></div>))}
            </div>
          </div>
        </section>

        <section style={{ background: 'var(--g-offwhite)', padding: '4rem 2rem' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }} className="fiche-public">
            <div><SectionTitle>Public concerné</SectionTitle><ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>{DATA.public.map((item, i) => <CheckItem key={i} text={item} />)}</ul></div>
            <div><SectionTitle>Prérequis</SectionTitle><ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>{DATA.prerequis.map((item, i) => <CheckItem key={i} text={item} />)}</ul></div>
          </div>
        </section>

        <section style={{ background: 'var(--g-white)', padding: '4rem 2rem' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <SectionTitle>Programme détaillé</SectionTitle>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '1.25rem' }}>
              {DATA.modules.map(mod => (<div key={mod.num} style={{ border: mod.supplement ? '2px solid var(--g-red)' : '1px solid rgba(187,187,187,0.3)', overflow: 'hidden' }}><div style={{ background: 'var(--g-red)', padding: '0.75rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><div><div style={{ fontFamily: 'var(--font-title)', fontSize: '0.60rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)', marginBottom: '0.2rem' }}>{mod.supplement ? 'Ajout' : 'Module'} {mod.num}</div><div style={{ fontFamily: 'var(--font-title)', fontSize: '0.88rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#fff' }}>{mod.titre}</div></div><div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)' }}>{mod.supplement ? <NewBadge /> : <><Clock size={13} />{mod.duree}</>}</div></div><div style={{ padding: '1rem 1.25rem', background: 'var(--g-white)' }}><ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>{mod.contenu.map((item, i) => (<li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.83rem', color: '#5a5a58', lineHeight: 1.5 }}><div style={{ width: '5px', height: '5px', background: 'var(--g-red)', flexShrink: 0, marginTop: '6px' }} /><span>{itemText(item)}{itemNeuf(item) && <NewBadge />}</span></li>))}</ul></div></div>))}
            </div>
          </div>
        </section>

        <section style={{ background: 'var(--g-offwhite)', padding: '4rem 2rem' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <SectionTitle>Examen de certification</SectionTitle>
            <div style={{ background: 'var(--g-white)', border: '1px solid rgba(187,187,187,0.3)', borderLeft: '4px solid var(--g-red)', padding: '2rem', display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
              <div style={{ width: '56px', height: '56px', background: 'var(--g-red)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Award size={28} color="white" /></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-title)', fontSize: '1rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--g-black)', marginBottom: '1rem' }}>{DATA.certification}</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(175px,1fr))', gap: '0.75rem' }} className="fiche-exam-grid">
                  {[{ label: 'Code examen', val: DATA.examen.code }, { label: 'Durée', val: DATA.examen.duree }, { label: 'Langue', val: DATA.examen.langue }, { label: 'Organisme', val: DATA.examen.organisme }, { label: 'Format', val: DATA.examen.format }, { label: 'Score minimal', val: DATA.examen.score }].map(row => (<div key={row.label} style={{ padding: '0.75rem', background: 'var(--g-offwhite)', border: '1px solid rgba(187,187,187,0.25)' }}><div style={{ fontFamily: 'var(--font-title)', fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--g-red)', marginBottom: '0.25rem' }}>{row.label}</div><div style={{ fontSize: '0.84rem', color: 'var(--g-black)', fontWeight: 600 }}>{row.val}{typeof row.val === 'string' && row.val.includes('v1.1') && <NewBadge />}</div></div>))}
                </div>
                <div style={{ marginTop: '1rem', padding: '0.75rem 1rem', background: 'rgba(228,31,38,0.06)', border: '1px solid rgba(228,31,38,0.15)' }}><p style={{ fontSize: '0.84rem', color: '#5a5a58', margin: 0, lineHeight: 1.6 }}><strong style={{ color: 'var(--g-black)' }}>Note importante — </strong>{DATA.examen.note}</p></div>
              </div>
            </div>
          </div>
        </section>

        <section style={{ background: 'var(--g-white)', padding: '4rem 2rem' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <SectionTitle>Méthodes pédagogiques</SectionTitle>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }} className="fiche-methodes">
              {DATA.methodes.map((item, i) => (<div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', padding: '0.75rem 1rem', background: 'var(--g-offwhite)', border: '1px solid rgba(187,187,187,0.25)' }}><CheckCircle size={16} color="#E41F26" style={{ flexShrink: 0, marginTop: '2px' }} /><span style={{ fontSize: '0.86rem', color: '#4a4a48', lineHeight: 1.5 }}>{item}</span></div>))}
            </div>
          </div>
        </section>

        <section style={{ background: 'var(--g-offwhite)', padding: '4rem 2rem' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }} className="fiche-public">
            <div>
              <SectionTitle>Conformité réglementaire</SectionTitle>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[{ ref: 'Art. L.6313-1', title: 'Action de formation', desc: 'Formation reconnue au sens du Code du travail.' }, { ref: 'Qualiopi Ind. 4', title: 'Convocation', desc: 'Convocation avec programme, lieu, horaires et règlement intérieur envoyée avant démarrage.' }, { ref: 'Critère 3 Qualiopi', title: 'Évaluation des acquis', desc: 'Quiz Cisco Networking Academy + auto-évaluation formateur selon 4 niveaux : non acquis → acquis.' },                   { ref: 'Circ. DGEFP/MOC/2026/30', title: 'Plan de travail individuel', desc: "Un plan de travail individuel est remis à chaque apprenant avant le démarrage de toute formation à distance, conformément à la circulaire DGEFP du 17 février 2026." },
                  { ref: 'Ind. 19 Qualiopi', title: 'Plateau technique', desc: 'Accès Cisco Networking Academy vérifié avant démarrage. Test Packet Tracer organisé avant ouverture des accès.' }].map(c => (<div key={c.ref} style={{ background: 'var(--g-white)', border: '1px solid rgba(187,187,187,0.3)', padding: '1rem', display: 'flex', gap: '0.75rem' }}><div style={{ flexShrink: 0 }}><div style={{ fontFamily: 'var(--font-title)', fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--g-red)', background: 'rgba(228,31,38,0.08)', padding: '0.2rem 0.55rem', whiteSpace: 'nowrap' }}>{c.ref}</div></div><div><div style={{ fontFamily: 'var(--font-title)', fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--g-black)', marginBottom: '0.2rem' }}>{c.title}</div><p style={{ fontSize: '0.82rem', color: '#5a5a58', margin: 0, lineHeight: 1.55 }}>{c.desc}</p></div></div>))}
              </div>
            </div>
            <div><SectionTitle>Délais d'accès</SectionTitle><DelaisAcces /></div>
          </div>
        </section>

        <section style={{ background: 'var(--g-black)', padding: '3rem 2rem', borderTop: '4px solid var(--g-red)' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '2rem', flexWrap: 'wrap' }}>
            <div><h2 className="section-h2-light" style={{ marginBottom: '0.4rem' }}>S'inscrire à cette formation</h2><p style={{ fontSize: '0.90rem', color: 'rgba(255,255,255,0.55)', margin: 0, lineHeight: 1.7 }}></p></div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', flexShrink: 0 }}>
              <a href="tel:+33781074746" className="btn-red"><Phone size={16} /> Nous appeler</a>
              <a href="/?f=ccna-srwe#contact" className="btn-ghost"><Mail size={16} /> Demander un devis</a>
            </div>
          </div>
        </section>
        {/* Responsive mobile */}
        <style>{`
          @media (max-width: 768px) {
            .fiche-objectifs { grid-template-columns: 1fr !important; }
            .fiche-exam-grid { grid-template-columns: 1fr 1fr !important; }
            .fiche-methodes  { grid-template-columns: 1fr !important; }
            .fiche-public    { grid-template-columns: 1fr !important; }
            .fiche-conformite{ grid-template-columns: 1fr !important; }
          }
          @media (max-width: 480px) {
            .fiche-exam-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
        {/* ── Information du public — RNQ V2 indicateurs 1, 2 et 3 ── */}
        <InfoCertifiante slug="ccna-srwe" />

      </main>
      <Footer />
    </>
  )
}
