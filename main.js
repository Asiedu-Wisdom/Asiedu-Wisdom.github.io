const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
};

document.title = `${PROFILE.name} · ${PROFILE.tagline.replace(/\.$/, "")}`;
$("brand").textContent = PROFILE.name;
$("name").textContent = PROFILE.name;
$("tagline").textContent = PROFILE.tagline;
$("about-text").textContent = PROFILE.about;
$("footer-name").textContent = PROFILE.name;
$("year").textContent = new Date().getFullYear();

const grid = $("grid");
PROJECTS.forEach((p) => {
  const card = el("article", "card");
  const media = el("div", "media");
  if (p.imageBg) media.style.background = p.imageBg;
  const shots = p.images && p.images.length ? p.images : p.image ? [{ src: p.image, caption: "" }] : [];
  if (shots.length) {
    const img = el("img");
    const cap = el("p", "caption");
    const thumbs = el("div", "thumbs");
    const show = (i) => {
      img.src = shots[i].src;
      img.alt = `${p.title}: ${shots[i].caption || "screenshot"}`;
      cap.textContent = shots[i].caption || "";
      thumbs.querySelectorAll("button").forEach((b, j) => b.classList.toggle("active", j === i));
    };
    img.loading = "lazy";
    media.append(img);
    if (shots.length > 1) {
      shots.forEach((s, i) => {
        const b = el("button");
        b.type = "button";
        b.setAttribute("aria-label", s.caption || `Screenshot ${i + 1}`);
        const t = el("img");
        t.src = s.src;
        t.alt = "";
        b.append(t);
        b.onclick = () => show(i);
        thumbs.append(b);
      });
    }
    show(0);
    card.append(media);
    if (shots.length > 1) card.append(thumbs);
    if (shots.some((s) => s.caption)) card.append(cap);
  } else {
    media.append(el("span", "placeholder", p.title));
    card.append(media);
  }

  const body = el("div", "body");
  body.append(el("h3", null, p.title));
  if (p.collaboration) body.append(el("p", "collab", p.collaboration));
  if (p.status) body.append(el("p", "collab", p.status));
  body.append(el("p", null, p.summary));
  if (p.tech && p.tech.length) {
    const tags = el("ul", "tags");
    p.tech.forEach((t) => tags.append(el("li", null, t)));
    body.append(tags);
  }
  const links = el("div", "links");
  if (p.page) {
    const a = el("a", "primary", "Read the full write-up →");
    a.href = p.page;
    links.append(a);
  }
  [["code", "Code"], ["live", "Live demo"]].forEach(([k, label]) => {
    if (p.links && p.links[k]) {
      const a = el("a", null, label + " →");
      a.href = p.links[k];
      a.target = "_blank";
      a.rel = "noopener";
      links.append(a);
    }
  });
  if (links.children.length) body.append(links);
  card.append(body);
  grid.append(card);
});

const contact = $("contact-links");
[
  ["Email", PROFILE.email && `mailto:${PROFILE.email}`],
  ["GitHub", PROFILE.github],
  ["LinkedIn", PROFILE.linkedin],
].forEach(([label, href]) => {
  if (!href) return;
  const a = el("a", "btn ghost", label);
  a.href = href;
  if (!href.startsWith("mailto")) { a.target = "_blank"; a.rel = "noopener"; }
  contact.append(a);
});
