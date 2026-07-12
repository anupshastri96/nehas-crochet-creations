const galleryItems = [
  // Add gallery items here. Example:
  // { type: "image", src: "assets/your-photo.jpg", title: "Crochet creation", caption: "Made by hand" },
  // { type: "video", src: "assets/your-video.mp4", title: "Behind the stitches", caption: "A work in progress" }
];

const instagramReels = [
  "https://www.instagram.com/reel/DaaZMQ4tpSf/",
  "https://www.instagram.com/reel/DanpWr1tiAp/",
  "https://www.instagram.com/reel/Dak4r-itghn/",
  "https://www.instagram.com/reel/DaiabJityKQ/",
  "https://www.instagram.com/reel/DadDjrVsSVT/"
];

const gallery = document.querySelector("#gallery");
const emptyState = document.querySelector("#gallery-empty");
instagramReels.forEach((permalink) => {
  const wrapper = document.createElement("div");
  wrapper.className = "instagram-reel reveal";
  const embed = document.createElement("blockquote");
  embed.className = "instagram-media";
  embed.dataset.instgrmPermalink = permalink;
  embed.dataset.instgrmVersion = "14";
  wrapper.append(embed);
  gallery.append(wrapper);
});


galleryItems.forEach((item) => {
  const figure = document.createElement("figure");
  figure.className = "gallery-card reveal";
  const media = document.createElement(item.type === "video" ? "video" : "img");
  media.src = item.src;
  media.loading = "lazy";
  if (item.type === "video") {
    media.controls = true;
    media.preload = "metadata";
  } else {
    media.alt = item.title || "A crochet creation by Neha";
  }
  const caption = document.createElement("figcaption");
  const title = document.createElement("h3");
  title.textContent = item.title || "Handmade creation";
  const description = document.createElement("p");
  description.textContent = item.caption || "Made with care by Neha";
  caption.append(title, description);
  figure.append(media, caption);
  gallery.append(figure);
});

if (galleryItems.length || instagramReels.length) emptyState.classList.add("hidden");

const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("#site-nav");
menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
document.querySelector("#year").textContent = new Date().getFullYear();



const instagramEmbedScript = document.createElement("script");
instagramEmbedScript.async = true;
instagramEmbedScript.src = "https://www.instagram.com/embed.js";
document.body.append(instagramEmbedScript);
