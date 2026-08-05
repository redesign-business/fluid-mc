const phoneHref = "tel:+17755155800";
const cta = "Call (775) 515-5800";

const services = [
  "Burner retrofits",
  "Boiler installations",
  "Hot water heaters",
  "Boiler repair",
  "Maintenance",
  "Efficiency tuning",
  "Piping repair",
  "Custom fabrication",
];

const communities = [
  "Carson City",
  "Reno",
  "Sparks",
  "Fernley",
  "Minden",
  "Gardnerville",
  "Dayton",
  "Mound House",
  "South Lake Tahoe",
  "Las Vegas",
  "Elko",
  "Winnemucca",
  "Stateline",
  "Battle Mountain",
  "Federal buildings",
];

export default function Home() {
  return (
    <main>
      <div className="alert">
        <span className="pulse" /> 24/7 emergency boiler service across Northern Nevada
      </div>

      <nav aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Fluid Dynamics home">
          <span className="brand-mark">FD</span>
          <span>FLUID DYNAMICS<small>MECHANICAL CONTRACTORS</small></span>
        </a>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#coverage">Coverage</a>
          <a href="#about">About</a>
        </div>
        <a className="button button-small" href={phoneHref}>{cta}</a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">BOILER SPECIALISTS · CARSON CITY, NV</p>
          <h1>When the heat is mission critical.</h1>
          <p className="hero-lead">
            One accountable mechanical contractor for boiler service, parts,
            sales, and emergency response.
          </p>
          <div className="hero-actions">
            <a className="button" href={phoneHref}>{cta}</a>
            <span>Emergency dispatch available 24/7</span>
          </div>
        </div>
        <div className="hero-media">
          <img src="/images/black-3e1ab9dc5d.jpg" alt="Fluid Dynamics boiler specialists and mechanical contractors" />
          <div className="gauge" aria-hidden="true">
            <span>FD / MC</span>
            <i />
          </div>
          <p>Built for high-stakes mechanical work.</p>
        </div>
      </section>

      <div className="proof-bar" aria-label="Key credentials">
        <div><strong>LICENSED</strong><span>Mechanical contractor</span></div>
        <div><strong>24 / 7</strong><span>Emergency response</span></div>
        <div><strong>15</strong><span>Nevada communities served</span></div>
        <div><strong>ONE TEAM</strong><span>Service · Parts · Sales</span></div>
      </div>

      <section className="federal" id="about">
        <div className="credential-visual" aria-label="Federal contractor credential graphic">
          <div className="seal"><b>FD</b><span>LICENSED<br />MECHANICAL<br />CONTRACTOR</span></div>
          <div className="blueprint-lines" />
          <p>NEVADA · COMMERCIAL · INDUSTRIAL</p>
        </div>
        <div className="section-copy">
          <p className="eyebrow">PROVEN WHERE IT COUNTS</p>
          <h2>Trusted inside federal buildings.</h2>
          <p>
            Fluid Dynamics has served as a licensed mechanical contractor to
            federal facilities across Nevada. That trust is earned through
            disciplined work, professional execution, and the capability to
            handle complex boiler systems.
          </p>
          <div className="check-row"><span>01</span> Licensed Nevada contractor</div>
          <div className="check-row"><span>02</span> Commercial and industrial experience</div>
          <div className="check-row"><span>03</span> Work tailored to facility requirements</div>
        </div>
      </section>

      <section className="services" id="services">
        <div className="services-heading">
          <p className="eyebrow">ONE ACCOUNTABLE PARTNER</p>
          <h2>Service. Parts. Sales.<br />We do it all.</h2>
          <p>
            From diagnosis to fabrication and long-term maintenance, your
            project stays with one experienced team.
          </p>
        </div>
        <div className="service-console">
          <div className="console-top"><span>CAPABILITY BOARD</span><i>ONLINE</i></div>
          <div className="service-grid">
            {services.map((service, index) => (
              <div className="service-item" key={service}>
                <b>{String(index + 1).padStart(2, "0")}</b>
                <span>{service}</span>
                <i>+</i>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="coverage" id="coverage">
        <div className="coverage-map" aria-label="Northern Nevada emergency coverage graphic">
          <div className="radar r1" /><div className="radar r2" /><div className="radar r3" />
          <div className="map-core"><b>24/7</b><span>DISPATCH</span></div>
          <span className="map-label label-a">RENO</span>
          <span className="map-label label-b">CARSON CITY</span>
          <span className="map-label label-c">ELKO</span>
          <span className="map-label label-d">LAS VEGAS</span>
        </div>
        <div className="section-copy coverage-copy">
          <p className="eyebrow">HELP WHEN SYSTEMS FAIL</p>
          <h2>On call across Nevada. Around the clock.</h2>
          <p>
            Boiler problems do not keep business hours. Our emergency line
            connects facilities across 15 communities with experienced help,
            day or night.
          </p>
          <div className="city-list">
            {communities.map((community) => <span key={community}>{community}</span>)}
          </div>
          <a className="button" href={phoneHref}>{cta}</a>
        </div>
      </section>

      <section className="process">
        <div className="section-center">
          <p className="eyebrow">A CLEAR PATH FORWARD</p>
          <h2>From first call to fired up.</h2>
        </div>
        <div className="process-track">
          <article><b>01</b><span>ASSESS</span><h3>Tell us what is happening.</h3><p>We listen, diagnose, and establish what your facility needs.</p></article>
          <article><b>02</b><span>EXECUTE</span><h3>Get the right work done.</h3><p>Repair, retrofit, installation, piping, or custom fabrication.</p></article>
          <article><b>03</b><span>MAINTAIN</span><h3>Keep efficiency on track.</h3><p>Ongoing tuning and maintenance protect system performance.</p></article>
        </div>
      </section>

      <section className="faq">
        <div className="faq-meter" aria-hidden="true">
          <span>FLUID SYSTEM STATUS</span>
          <div className="meter-face"><b>READY</b><i /></div>
          <small>RESPONSE · SERVICE · SUPPORT</small>
        </div>
        <div className="faq-copy">
          <p className="eyebrow">GOOD TO KNOW</p>
          <h2>Boiler room answers.</h2>
          <details open><summary>Do you provide emergency boiler service?</summary><p>Yes. Fluid Dynamics is available 24/7 at (775) 515-5800.</p></details>
          <details><summary>What types of facilities do you serve?</summary><p>Commercial, industrial, and federal facilities across Nevada and beyond.</p></details>
          <details><summary>Can one team handle parts and installation?</summary><p>Yes. Service, parts, sales, installation, repair, and fabrication are all handled under one roof.</p></details>
          <details><summary>Where are you based?</summary><p>Fluid Dynamics is based in Carson City and serves communities throughout Northern Nevada.</p></details>
        </div>
      </section>

      <section className="final-cta">
        <div>
          <p className="eyebrow">THE BOILER DOESN&apos;T WAIT. NEITHER DO WE.</p>
          <h2>Put an experienced team on it.</h2>
        </div>
        <a className="button button-light" href={phoneHref}>{cta}</a>
      </section>

      <footer>
        <div className="brand footer-brand"><span className="brand-mark">FD</span><span>FLUID DYNAMICS<small>MECHANICAL CONTRACTORS</small></span></div>
        <p>Carson City, Nevada · Commercial · Industrial · Federal</p>
        <p><a href="mailto:Admin@fluid-mc.com">Admin@fluid-mc.com</a><br />© {new Date().getFullYear()} Fluid Dynamics</p>
      </footer>

      <style>{`
        :root{--ink:#101820;--steel:#53616b;--mist:#eef1ef;--cream:#f7f4ec;--acid:#e7ff45;--orange:#f05a28;--blue:#123b5a}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--cream);color:var(--ink);font-family:Arial,Helvetica,sans-serif}a{color:inherit;text-decoration:none}.alert{height:32px;background:var(--ink);color:white;display:flex;align-items:center;justify-content:center;font:700 11px/1 Arial;letter-spacing:1.8px;text-transform:uppercase}.pulse{width:7px;height:7px;border-radius:50%;background:var(--acid);box-shadow:0 0 0 4px #e7ff4530;margin-right:12px}nav{height:88px;display:flex;align-items:center;justify-content:space-between;padding:0 4vw;border-bottom:1px solid #10182022;background:var(--cream);position:relative;z-index:5}.brand{display:flex;align-items:center;gap:12px;font-weight:900;font-size:17px;letter-spacing:-.5px}.brand small{display:block;font-size:8px;letter-spacing:1.9px;margin-top:3px}.brand-mark{display:grid;place-items:center;width:42px;height:42px;background:var(--orange);color:white;font-style:italic;font-size:16px;clip-path:polygon(0 0,100% 0,82% 100%,0 100%)}.nav-links{display:flex;gap:32px;font-size:12px;text-transform:uppercase;font-weight:800;letter-spacing:1px}.button{display:inline-flex;justify-content:center;align-items:center;background:var(--acid);color:var(--ink);padding:17px 23px;font-size:12px;font-weight:900;letter-spacing:1px;text-transform:uppercase;border:1px solid var(--ink);box-shadow:4px 4px 0 var(--ink);transition:.2s}.button:hover{transform:translate(2px,2px);box-shadow:2px 2px 0 var(--ink)}.button-small{padding:12px 17px}.hero{min-height:680px;display:grid;grid-template-columns:1.05fr .95fr;padding:54px 4vw 64px;gap:5vw;overflow:hidden}.hero-copy{display:flex;flex-direction:column;justify-content:center;max-width:750px}.eyebrow{font-size:11px;font-weight:900;letter-spacing:2.5px;color:var(--orange);margin:0 0 20px}.hero h1{font-family:Georgia,serif;font-weight:400;font-size:clamp(62px,7.3vw,112px);line-height:.86;letter-spacing:-5px;margin:0;max-width:800px}.hero-lead{font-size:19px;line-height:1.5;color:var(--steel);max-width:560px;margin:35px 0}.hero-actions{display:flex;align-items:center;gap:26px}.hero-actions span{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:1px}.hero-media{position:relative;min-height:560px;background:var(--blue);overflow:hidden;clip-path:polygon(8% 0,100% 0,100% 91%,90% 100%,0 100%,0 8%)}.hero-media:after{content:"";position:absolute;inset:0;background:linear-gradient(135deg,transparent 30%,#123b5ae8 77%)}.hero-media img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.2);opacity:.75}.hero-media>p{position:absolute;left:38px;bottom:28px;z-index:2;color:white;font:700 12px/1 Arial;letter-spacing:2px;text-transform:uppercase}.gauge{position:absolute;z-index:2;right:42px;top:38px;width:155px;height:155px;border:1px solid #ffffff66;border-radius:50%;display:grid;place-items:center;color:white}.gauge:before,.gauge:after{content:"";position:absolute;inset:12px;border:1px dashed #ffffff66;border-radius:50%}.gauge:after{inset:47%;border:0;background:var(--acid)}.gauge span{font:900 22px/1 Arial}.gauge i{position:absolute;width:55px;height:2px;background:var(--acid);left:50%;top:50%;transform-origin:left;transform:rotate(-42deg)}.proof-bar{background:var(--blue);color:white;display:grid;grid-template-columns:repeat(4,1fr);padding:0 4vw}.proof-bar div{padding:28px 22px;border-right:1px solid #ffffff26;display:flex;gap:15px;align-items:center}.proof-bar strong{font:900 19px/1 Arial;color:var(--acid)}.proof-bar span{font-size:10px;line-height:1.3;text-transform:uppercase;letter-spacing:1.2px;color:#d4dde2}.federal,.coverage,.faq{padding:120px 7vw;display:grid;grid-template-columns:1fr 1fr;gap:9vw;align-items:center}.credential-visual{height:560px;position:relative;background:var(--ink);color:white;overflow:hidden;padding:35px;display:flex;align-items:center;justify-content:center}.credential-visual:before{content:"FEDERAL";position:absolute;font:900 100px/1 Arial;color:#ffffff08;transform:rotate(-90deg);left:-130px}.credential-visual>p{position:absolute;bottom:26px;font:700 10px/1 Arial;letter-spacing:2px}.seal{width:300px;height:300px;border:2px solid var(--acid);border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;position:relative;z-index:2;box-shadow:0 0 0 12px var(--ink),0 0 0 13px #e7ff4555}.seal b{font:italic 900 72px/1 Arial;color:var(--acid)}.seal span{font:900 12px/1.5 Arial;letter-spacing:2px}.blueprint-lines{position:absolute;inset:0;background:linear-gradient(#ffffff0d 1px,transparent 1px),linear-gradient(90deg,#ffffff0d 1px,transparent 1px);background-size:34px 34px}.section-copy h2,.services h2,.process h2,.faq h2,.final-cta h2{font:400 clamp(45px,5.2vw,76px)/.95 Georgia,serif;letter-spacing:-3px;margin:0 0 28px}.section-copy>p:not(.eyebrow),.services-heading>p:not(.eyebrow){font-size:17px;line-height:1.7;color:var(--steel);margin-bottom:34px}.check-row{border-top:1px solid #10182033;padding:18px 0;font-weight:700;font-size:13px}.check-row span{display:inline-block;width:44px;color:var(--orange);font-size:10px}.services{padding:120px 7vw;background:var(--mist);display:grid;grid-template-columns:.75fr 1.25fr;gap:7vw;align-items:start}.service-console{background:var(--ink);color:white;box-shadow:14px 14px 0 var(--orange)}.console-top{height:58px;border-bottom:1px solid #ffffff2b;display:flex;align-items:center;justify-content:space-between;padding:0 22px;font:800 10px/1 Arial;letter-spacing:2px}.console-top i{font-style:normal;color:var(--acid)}.service-grid{display:grid;grid-template-columns:1fr 1fr}.service-item{height:105px;border-right:1px solid #ffffff1f;border-bottom:1px solid #ffffff1f;padding:20px;display:grid;grid-template-columns:35px 1fr auto;align-items:center}.service-item b{color:var(--orange);font-size:10px}.service-item span{font-weight:700;font-size:14px}.service-item i{color:var(--acid);font-style:normal;font-size:20px}.coverage{background:var(--cream)}.coverage-map{aspect-ratio:1;max-height:600px;background:var(--blue);position:relative;overflow:hidden;display:grid;place-items:center}.coverage-map:before{content:"";position:absolute;inset:0;background:linear-gradient(#ffffff12 1px,transparent 1px),linear-gradient(90deg,#ffffff12 1px,transparent 1px);background-size:40px 40px}.radar{position:absolute;border:1px solid #e7ff4566;border-radius:50%}.r1{width:25%;height:25%}.r2{width:52%;height:52%}.r3{width:80%;height:80%}.map-core{background:var(--acid);width:105px;height:105px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:2}.map-core b{font-size:30px}.map-core span{font-size:9px;font-weight:900;letter-spacing:1px}.map-label{position:absolute;color:white;font:800 9px/1 Arial;letter-spacing:1px}.map-label:before{content:"";display:inline-block;width:7px;height:7px;background:var(--orange);border-radius:50%;margin-right:7px}.label-a{left:17%;top:24%}.label-b{left:20%;bottom:26%}.label-c{right:14%;top:29%}.label-d{right:18%;bottom:20%}.city-list{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:0 0 35px}.city-list span{font-size:11px;font-weight:800;padding-bottom:8px;border-bottom:1px solid #10182020}.process{background:var(--ink);color:white;padding:110px 7vw}.section-center{text-align:center;max-width:800px;margin:0 auto 65px}.section-center .eyebrow{color:var(--acid)}.process-track{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid #ffffff25}.process article{min-height:300px;padding:34px;border-right:1px solid #ffffff25;position:relative}.process article:last-child{border:0}.process article>b{font:400 72px/1 Georgia,serif;color:#ffffff15;position:absolute;right:22px;top:20px}.process article>span{font-size:9px;letter-spacing:2px;color:var(--acid);font-weight:900}.process h3{font:400 30px/1.1 Georgia,serif;margin:80px 0 18px;max-width:250px}.process article p{color:#aeb8bd;font-size:13px;line-height:1.6}.faq{background:var(--mist)}.faq-meter{height:540px;background:var(--orange);display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative}.faq-meter>span,.faq-meter>small{font-size:9px;font-weight:900;letter-spacing:2px;margin:22px}.meter-face{width:290px;height:290px;background:var(--cream);border:20px solid var(--ink);border-radius:50%;display:grid;place-items:center;box-shadow:inset 0 0 0 2px var(--ink)}.meter-face b{font-size:32px}.meter-face i{position:absolute;width:100px;height:5px;background:var(--ink);transform-origin:right;transform:translateX(-50px) rotate(25deg)}details{border-top:1px solid #10182035;padding:20px 0}summary{font-size:14px;font-weight:800;cursor:pointer;list-style:none;display:flex;justify-content:space-between}summary:after{content:"+";color:var(--orange);font-size:20px}details[open] summary:after{content:"−"}details p{font-size:13px;line-height:1.6;color:var(--steel);max-width:580px}.final-cta{background:var(--orange);padding:75px 7vw;display:flex;justify-content:space-between;align-items:center;gap:40px}.final-cta .eyebrow{color:var(--ink)}.final-cta h2{margin:0;max-width:760px}.button-light{background:var(--cream);white-space:nowrap}footer{background:var(--ink);color:white;padding:55px 4vw;display:grid;grid-template-columns:1fr 1fr 1fr;align-items:end;gap:30px}footer p{margin:0;color:#aeb8bd;font-size:10px;line-height:1.8;letter-spacing:1px;text-transform:uppercase}footer p:last-child{text-align:right}.footer-brand{color:white}
        @media(max-width:900px){.nav-links{display:none}.hero{grid-template-columns:1fr;min-height:auto}.hero h1{font-size:68px;letter-spacing:-3px}.hero-media{min-height:430px}.proof-bar{grid-template-columns:1fr 1fr}.federal,.coverage,.faq,.services{grid-template-columns:1fr;padding:80px 6vw}.services-heading{max-width:650px}.coverage-map{order:2}.process-track{grid-template-columns:1fr}.process article{border-right:0;border-bottom:1px solid #ffffff25}.final-cta{align-items:flex-start;flex-direction:column}footer{grid-template-columns:1fr}footer p:last-child{text-align:left}}
        @media(max-width:560px){nav{height:74px}.brand{font-size:13px}.brand-mark{width:36px;height:36px}.button-small{display:none}.hero{padding:55px 5vw}.hero h1{font-size:53px}.hero-lead{font-size:16px}.hero-actions{align-items:flex-start;flex-direction:column}.hero-media{min-height:350px}.proof-bar{grid-template-columns:1fr}.proof-bar div{border-bottom:1px solid #ffffff26}.credential-visual{height:400px}.seal{width:230px;height:230px}.seal b{font-size:56px}.service-grid{grid-template-columns:1fr}.city-list{grid-template-columns:1fr 1fr}.section-copy h2,.services h2,.process h2,.faq h2,.final-cta h2{font-size:43px;letter-spacing:-2px}.faq-meter{height:400px}.meter-face{width:230px;height:230px}.final-cta{padding:65px 6vw}.final-cta .button{width:100%}}
      `}</style>
    </main>
  );
}
