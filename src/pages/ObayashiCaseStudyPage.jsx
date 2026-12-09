import { useEffect } from 'react';
import manifest from '../../public/assets/obayashi-v13-figma/manifest.json';
import revision from '../data/obayashiRevision.json';
import { assetUrl, siteUrl } from '../lib/urls.js';
import { obayashiLinks } from '../data/obayashiLinks.js';
import CareersLaptop from '../components/CareersLaptop/CareersLaptop.jsx';
import './ObayashiCaseStudyPage.css';

const nodes = { ...manifest.nodes, ...revision.nodes };
const assets = { ...manifest.assets, ...revision.assets };
const media = {
  home: 'imgHomeCopy2', homeDetail: 'imgHome3', markets: 'imgOurMarketsCopy2', rail: 'imgRailCopy2',
  bridge: 'imgScreenshot202512051639131', sketches: 'img0Dd9Dccd134A4E0CA22B8Aca3E490A652',
  wireframe: 'imgObayashiOurMarketsWebsiteWireframe1', audit: 'imgScreenshot20261015At80513Pm1',
  careers: 'imgCareers1', laptop: 'imgAppleIntelligenceBqi8Tl754CfmLarge2X1',
  careersBefore: 'careersBefore',
};
const src = name => assetUrl(assets[media[name] ?? name].path.replace(/^assets\//, ''));
const laptopAssets = { laptop: { file: 'laptop.png', width: assets[media.laptop].width, height: assets[media.laptop].height } };

function Copy({ id, as: Tag = 'p', className = '', htmlId, style }) {
  const node = nodes[id];
  return <Tag id={htmlId} className={className} data-figma-node={id} style={{ ...node.style, maxWidth: node.width, ...style }}>{node.segments.map(([value, weight, color], i) => weight >= 700 ? <strong key={i} style={{ color }}>{value}</strong> : <span key={i} style={{ color }}>{value}</span>)}</Tag>;
}
function Heading({ label, title, id }) {
  return <><Copy id={label} className="obayashi-label" /><Copy id={title} as="h2" htmlId={id} className="obayashi-heading" /></>;
}
function Rule({ id, className = '' }) {
  return <div data-figma-node={id} className={`obayashi-rule ${className}`} style={nodes[id].stroke} aria-hidden="true" />;
}
// Coordinates are local to an illustration, never to the whole page.
function position(id, x, y, width, height) {
  const n = nodes[id];
  return { left: `${(n.x - x) / width * 100}%`, top: `${(n.y - y) / height * 100}%`, width: `${n.width / width * 100}%`, height: `${n.height / height * 100}%` };
}
function Exhibit({ name, id, boundsId = id, mask, alt, className = '', style, eager = false, children }) {
  const asset = assets[media[name]];
  const layer = nodes[id];
  const bounds = nodes[boundsId];
  const transform = layer.imageTransform;
  const paint = transform ? { width: `${100 / transform[0][0]}%`, height: `${100 / transform[1][1]}%`, left: `${-transform[0][2] / transform[0][0] * 100}%`, top: `${-transform[1][2] / transform[1][1] * 100}%`, objectFit: 'fill' } : undefined;
  return <a href={src(name)} target="_blank" rel="noopener noreferrer" className={`obayashi-exhibit ${className}`} aria-label={`Open full-size ${alt}`} style={style}>
    <span className="obayashi-image-viewport" data-figma-slot={boundsId} style={{ aspectRatio: `${bounds.width} / ${bounds.height}`, ...(mask && { maskImage: `url("${src(mask)}")` }) }}>
      <span className="obayashi-image-layer" data-figma-node={id} style={position(id, bounds.x, bounds.y, bounds.width, bounds.height)}>
        <img src={src(name)} width={asset.width} height={asset.height} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" style={paint} />
      </span>
      {children}
    </span>
  </a>;
}
const insightCards = [
  ['751:11', '752:22', '750:59', 'imgGroup162'],
  ['752:14', '752:23', '750:60', 'imgGroup163'],
  ['752:15', '752:24', '750:61', 'imgGroup181'],
  ['752:16', '752:25', '750:62', 'imgGroup182'],
];
const decisions = [
  ['755:111', '755:104', '755:109', ['755:106', '755:124', '755:125'], '755:129', '755:126'],
  ['756:131', '756:132', '756:133', ['756:134', '756:135', '756:136'], '756:137', '755:127'],
  ['756:139', '756:140', '756:141', ['756:142', '756:143', '756:144'], '756:145', '755:128'],
];

export default function ObayashiCaseStudyPage() {
  useEffect(() => { document.title = 'Obayashi / Kiana George'; }, []);
  return <article className="obayashi-case" data-figma-node="715:7">
    <header className="obayashi-intro">
      <Copy id="715:21" as="h1" />
      <div className="obayashi-project-details">
        <Copy id="876:411" className="obayashi-intro__summary" />
        <dl className="obayashi-facts">{[['719:15', '719:16'], ['716:14', '716:36'], ['719:18', '719:19']].map(([label, body]) => <div key={label}><Copy as="dt" id={label} /><Copy as="dd" id={body} /></div>)}</dl>
      </div>
    </header>
    <div className="obayashi-showcase" data-figma-node="801:35" aria-label="Obayashi Home and Our Markets designs">
      <Exhibit name="home" id="876:439" alt="redesigned Obayashi homepage" eager style={position('876:439', 122, 460, 1204, 562)} />
      <Exhibit name="markets" id="715:174" alt="redesigned Obayashi Markets page" eager style={position('715:174', 122, 460, 1204, 562)} />
    </div>
    <section className="obayashi-problem" aria-labelledby="obayashi-problem-title">
      <Copy id="719:21" className="obayashi-label" />
      <div className="obayashi-two-column">
        <Copy id="719:48" as="h2" htmlId="obayashi-problem-title" />
        <div>{['722:72', '721:63', '721:60', '876:408'].map(id => <Copy id={id} key={id} />)}</div>
      </div>
    </section>
    <section className="obayashi-solution" aria-labelledby="obayashi-solution-title">
      <Heading label="720:52" title="720:49" id="obayashi-solution-title" />
      <div className="obayashi-solution-art">
        <Copy id="738:20" className="obayashi-annotation obayashi-solution-art__slider" style={position('738:20', 120, 1676, 1208, 785)} />
        <Exhibit name="homeDetail" id="738:14" boundsId="1006:11" mask="imgHome1" alt="Obayashi homepage project slider" style={position('1006:11', 120, 1676, 1208, 785)} />
        <Copy id="738:21" className="obayashi-annotation obayashi-solution-art__market" style={position('738:21', 120, 1676, 1208, 785)} />
        <Exhibit name="rail" id="876:429" boundsId="876:428" alt="Obayashi Rail and Transit market design" className="obayashi-bordered" style={position('876:428', 120, 1676, 1208, 785)} />
        <Exhibit name="bridge" id="738:11" alt="Hoover Dam Bypass Bridge case study" className="obayashi-bordered" style={position('738:11', 120, 1676, 1208, 785)} />
        <Copy id="738:19" className="obayashi-annotation obayashi-solution-art__case" style={position('738:19', 120, 1676, 1208, 785)} />
        <span className="obayashi-slider-border" aria-hidden="true" style={position('1006:19', 120, 1676, 1208, 785)} />
        {['1006:8', '1006:9'].map(id => <span key={id} className="obayashi-image-cleanup" aria-hidden="true" style={position(id, 120, 1676, 1208, 785)} />)}
      </div>
      <CareersLaptop assets={laptopAssets} nodeId="715:36" captionId={null} href={src('careers')} caption={<Copy id="721:58" as="span" />} />
    </section>
    <section id="internal-research" className="obayashi-research" aria-labelledby="obayashi-research-title">
      <Copy id="742:12" as="h2" />
      <Rule id="743:16" />
      <Copy id="743:13" className="obayashi-label" />
      <div className="obayashi-two-column">
        <Copy id="743:11" as="h3" htmlId="obayashi-research-title" />
        <Copy id="743:14" />
      </div>
      <Copy id="751:13" className="obayashi-insights-label" />
      <div className="obayashi-insights">{insightCards.map(([id, title, body, icon]) => <div key={id} data-figma-node={id} className="obayashi-insight">
        {icon === 'imgGroup182' ? <span className="obayashi-insight__icon obayashi-insight__hr" aria-hidden="true"><img src={src(icon)} alt="" /><img src={src('imgGroup180')} alt="" /></span> : <img src={src(icon)} alt="" aria-hidden="true" className="obayashi-insight__icon" />}
        <Copy id={title} as="h4" /><Copy id={body} />
      </div>)}</div>
      <figure className="obayashi-quote"><Copy id="756:213" as="blockquote" /><Copy id="750:64" as="figcaption" /></figure>
      <Rule id="774:7" />
    </section>
    <section id="web-audit" className="obayashi-audit" aria-labelledby="obayashi-audit-title">
      <div><Heading label="752:29" title="752:26" id="obayashi-audit-title" /><Copy id="752:27" className="obayashi-body" /></div>
      <div className="obayashi-audit__image"><Exhibit name="audit" id="715:145" alt="Obayashi competitive analysis and site audit matrix" />
        <a className="obayashi-cta" data-figma-node="934:25" data-audit-destination={obayashiLinks.audit ? 'external' : 'full-size-matrix'} href={obayashiLinks.audit || src('audit')} target="_blank" rel="noopener noreferrer">View full audit</a>
      </div>
    </section>
    <section id="design-direction" className="obayashi-direction obayashi-dark" data-figma-node="755:105" aria-labelledby="obayashi-direction-title">
      <div className="obayashi-direction__inner">
        <Heading label="755:103" title="755:100" id="obayashi-direction-title" />
        <Copy id="755:101" className="obayashi-direction__intro" />
        <div className="obayashi-decisions">
          <Rule id="755:112" />
          <div className="obayashi-decisions__head"><Copy id="755:115" /><Copy id="755:121" /></div>
          <Rule id="755:113" />
          {decisions.map(([number, title, body, evidence, divider, end], index) => <div className={`obayashi-decision obayashi-decision--${index + 1}`} key={number}>
            <div className="obayashi-decision__row">
              <Copy id={number} className="obayashi-decision__number" />
              <div className="obayashi-decision__copy"><Copy id={title} as="h3" /><Copy id={body} /></div>
              <div className="obayashi-decision__evidence"><span className="obayashi-vertical-rule" data-figma-node={divider} aria-hidden="true" /><ul>{evidence.map(id => <li key={id}><Copy id={id} /></li>)}</ul></div>
            </div><Rule id={end} />
          </div>)}
        </div>
      </div>
    </section>
    <section id="homepage" className="obayashi-homepage" aria-labelledby="obayashi-homepage-title">
      <Heading label="933:13" title="933:10" id="obayashi-homepage-title" />
      <div className="obayashi-homepage-detail">
        <Exhibit name="home" id="934:17" boundsId="934:19" mask="imgHomeCopy3" alt="annotated Obayashi homepage design" className="obayashi-bordered" >
          <span className="obayashi-homepage-shade" aria-hidden="true" data-figma-node="933:9" />
        </Exhibit>
        <div className="obayashi-homepage-notes">{['756:190', '932:9', '934:14'].map(id => <Copy id={id} key={id} />)}</div>
      </div>
      <Rule id="784:12" />
    </section>
    <section id="site-design" className="obayashi-markets" aria-labelledby="obayashi-markets-title">
      <Heading label="784:10" title="784:7" id="obayashi-markets-title" /><Copy id="784:8" className="obayashi-body" />
      <div className="obayashi-market-stages">
        <Copy id="784:14" className="obayashi-market-caption obayashi-market-caption--sketch" style={{ left: '12.963%', top: 0 }} />
        <Copy id="784:16" className="obayashi-market-caption obayashi-market-caption--wireframe" style={{ left: '34.603%', top: 0 }} />
        <Copy id="784:17" className="obayashi-market-caption obayashi-market-caption--overview" style={{ left: '34.603%', top: '86.538%' }} />
        <Exhibit name="sketches" id="715:40" boundsId="779:24" mask="img0Dd9Dccd134A4E0CA22B8Aca3E490A651" alt="Obayashi Markets page sketches" style={position('779:24', 120, 8295, 1208, 520)} />
        <Exhibit name="wireframe" id="715:42" alt="Obayashi Markets page wireframe" className="obayashi-bordered" style={position('715:42', 120, 8295, 1208, 520)} />
        <Copy id="784:18" className="obayashi-annotation" style={position('784:18', 120, 8295, 1208, 520)} />
        <Exhibit name="markets" id="738:12" alt="Obayashi Markets final design" className="obayashi-bordered" style={position('738:12', 120, 8295, 1208, 520)} />
        <Copy id="876:435" className="obayashi-annotation" style={position('876:435', 120, 8295, 1208, 520)} />
        <Exhibit name="rail" id="876:433" boundsId="876:432" alt="Obayashi Rail and Transit final design" className="obayashi-bordered" style={position('876:432', 120, 8295, 1208, 520)} />
      </div>
      <Rule id="1006:22" />
    </section>
    <section id="careers" className="obayashi-careers-redesign" aria-labelledby="obayashi-careers-title">
      <Heading label="756:222" title="756:219" id="obayashi-careers-title" /><Copy id="756:220" className="obayashi-body" />
      <div className="obayashi-careers-comparison">
        <div className="obayashi-careers-before"><Copy id="876:415" /><Exhibit name="careersBefore" id="756:197" alt="original Obayashi Careers job portal" className="obayashi-bordered" /></div>
        <div className="obayashi-careers-after"><Copy id="876:416" /><Exhibit name="careers" id="555:30" alt="redesigned Obayashi Careers page" className="obayashi-bordered" /></div>
        <div className="obayashi-careers-notes">
          <Copy id="801:43" /><div className="obayashi-careers-video"><Copy id="756:230" /><a className="obayashi-cta" data-figma-node="952:11" href={obayashiLinks.video} target="_blank" rel="noopener noreferrer">Watch Video</a></div>
          <Copy id="762:24" /><Copy id="756:250" />
        </div>
      </div>
    </section>
    <section id="retrospective" className="obayashi-outcome obayashi-dark" data-figma-node="784:36" aria-labelledby="obayashi-outcome-title">
      <div className="obayashi-outcome__inner">
        <Copy id="788:45" as="h2" htmlId="obayashi-outcome-title" /><Copy id="788:44" className="obayashi-outcome__summary" />
        <div className="obayashi-two-column">
          <div><Heading label="784:34" title="784:31" id="obayashi-learned-title" /><Copy id="784:32" className="obayashi-body" /></div>
          <div><Heading label="787:41" title="787:39" id="obayashi-next-title" /><Copy id="787:38" className="obayashi-body" /></div>
        </div>
        <a className="obayashi-next-study" href={siteUrl('projects/pointly/')} data-figma-node="1006:29">SEE POINT.LY<br />CASE STUDY <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  </article>;
}
