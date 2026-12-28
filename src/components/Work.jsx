import Monitor from "./Monitor";
import { featured, more } from "@/lib/data";

export default function Work() {
  return (
    <section id="work" className="wrap">
      <div className="opening">
        <h2>Live work you can open</h2>
        <p>
          Three of the {featured.length + more.length} sites I worked on. Most of them were with{" "}
          <a href="https://my-portfolio-wine-omega-55.vercel.app/">Rana Talha</a>.
        </p>
      </div>
      <div className="stack">
        {featured.slice(0, 3).map((p, i) => (
          <article className="panel" key={p.name} style={{ "--i": i }}>
            <div className="panel-text">
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <p className="built">{p.built}</p>
              <a className="button" href={p.url} target="_blank" rel="noopener">Open {p.name}</a>
            </div>
            <Monitor image={p.image} alt={`Home page of ${p.name}`} />
          </article>
        ))}
      </div>
      <p className="rest lead">
        The other {featured.length + more.length - 3} sites are behind the <a href="#skills">Frontend door</a>.
      </p>
    </section>
  );
}
