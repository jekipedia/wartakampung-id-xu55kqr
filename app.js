import { ComponentRegistry, DOMRenderer, AioApp } from "@aio-ui/core";
import { HashRouter } from "@aio-ui/router";
import { HttpService } from "@aio-ui/http-service";
import { AnimationsService } from "@aio-ui/animations";

/** Generated from preset.json — edit the preset, not this file. */
const PRESET = {
  "id": "wartakampung-id",
  "presetSchema": 1,
  "engine": {
    "range": "^0.3.4",
    "resolved": "0.3.4"
  },
  "model": "blog",
  "theme": "default",
  "colorTheme": "Violaris",
  "colorMode": "light",
  "site": {
    "name": "wartakampung.id",
    "locale": "id",
    "tagline": "Cerita, kabar, dan agenda kampung yang ditulis warga untuk warga.",
    "seo": {
      "title": "Warta Kampung",
      "description": "Warta Kampung menyajikan berita lokal: kegiatan warga, pengumuman resmi, dan agenda desa. Dikelola warga untuk warga.",
      "keywords": [
        "berita kampung",
        "info desa",
        "kegiatan warga",
        "pengumuman desa",
        "agenda kampung"
      ]
    }
  },
  "pages": [
    {
      "id": "home",
      "route": "/",
      "label": "Beranda",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "wartakampung.id",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Blog",
                "href": "/blog"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "div#hero": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Suara Kampung, Kabar untuk Semua",
              "description": "Warta Kampung merangkum kegiatan warga, pengumuman resmi, dan agenda desa dalam satu tempat yang mudah diakses siapa saja.",
              "imageUrl": "",
              "actions": [
                {
                  "label": "Hubungi Kami",
                  "href": "/blog"
                }
              ]
            }
          ]
        },
        "div#benefits": {
          "builder": "carousel",
          "isRoot": true,
          "config": {
            "animation": "slide"
          },
          "content": [
            {
              "title": "Kabar Kegiatan Terbaru",
              "desc": "Liputan singkat dan hangat tentang kerja bakti, rapat warga, hingga acara kampung lainnya.",
              "image": ""
            },
            {
              "title": "Pengumuman Resmi",
              "desc": "Informasi penting dari pengurus kampung disampaikan dengan jelas, tanpa kabar simpang siur.",
              "image": ""
            },
            {
              "title": "Agenda Desa",
              "desc": "Jadwal posyandu, bazar, dan pertemuan warga hadir lebih awal supaya tidak ada yang terlewat.",
              "image": ""
            },
            {
              "title": "Ditulis oleh Warga",
              "desc": "Setiap tulisan disiapkan warga sendiri, sehingga lebih dekat dan sesuai keadaan di lapangan.",
              "image": ""
            }
          ]
        },
        "div#about": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Rumah Berita untuk Warga",
              "description": "Warta Kampung dikelola secara mandiri oleh warga yang peduli pada informasi lingkungan sekitar. Kami percaya kabar yang rapi dan mudah dibaca membuat kampung lebih terhubung.",
              "imageUrl": "",
              "actions": []
            }
          ]
        },
        "div#cta": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Punya Kabar atau Acara Kampung?",
              "description": "Kirimkan informasi, foto kegiatan, atau jadwal acara ke redaksi kami. Kami bantu merapikan dan menayangkannya untuk warga.",
              "imageUrl": "",
              "actions": [
                {
                  "label": "Hubungi Kami",
                  "href": "/blog"
                }
              ]
            }
          ]
        }
      },
      "modules": [
        "animations",
        "http"
      ]
    },
    {
      "id": "posts",
      "route": "/blog",
      "label": "Blog",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "wartakampung.id",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Blog",
                "href": "/blog"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Blog Warta Kampung",
              "description": "Kumpulan tulisan seputar kegiatan, pengumuman, dan agenda kampung yang disusun redaksi bersama warga.",
              "imageUrl": ""
            }
          ]
        },
        "div#posts": {
          "builder": "article",
          "isRoot": true,
          "content": {
            "data": [
              {
                "title": "Tips Merawat Kulit",
                "slug": "tips-merawat-kulit",
                "category": "Tips",
                "tags": "kulit, perawatan",
                "summary": "Cara sederhana merawat produk kulit.",
                "body": "Rawat produk kulit dengan lap kering dan krim khusus sebulan sekali.",
                "imageUrl": "https://picsum.photos/seed/kulit/600/400",
                "date": "2026-12-18",
                "author": "Budi Santoso"
              },
              {
                "title": "Dari Bengkel ke Toko",
                "slug": "dari-bengkel-ke-toko",
                "category": "Kabar",
                "tags": "usaha",
                "summary": "Perjalanan usaha kerajinan kulit.",
                "body": "Berawal dari bengkel kecil di Braga, kini punya toko sendiri.",
                "imageUrl": "https://picsum.photos/seed/bengkel/600/400",
                "date": "2026-12-10",
                "author": "Budi Santoso"
              }
            ]
          }
        }
      },
      "modules": [
        "http"
      ]
    },
    {
      "id": "post",
      "route": "/blog/:id",
      "label": "Artikel",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "wartakampung.id",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Blog",
                "href": "/blog"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Berita Warga",
              "description": "Setiap tulisan di Warta Kampung dibuat singkat, jelas, dan berdasarkan informasi langsung dari warga atau pengurus kampung.",
              "imageUrl": ""
            }
          ]
        },
        "div#post": {
          "builder": "article",
          "isRoot": true,
          "content": [
            {
              "title": "Kerja Bakti Bersama Membersihkan Saluran Air",
              "description": "Pada Minggu pagi, warga berkumpul di lapangan kampung membawa cangkul, sapu, dan karung. Fokus kegiatan kali ini adalah saluran air di sepanjang jalan utama yang sudah lama tertutup lumpur dan sampah plastik.",
              "imageUrl": ""
            },
            {
              "title": "Antusiasme dari Semua Kalangan",
              "description": "Bapak-bapak, ibu-ibu, hingga pemuda ikut bergiliran, sementara warga yang tidak sempat turun menyumbang air minum dan camilan. Semangat ini yang membuat pekerjaan terasa ringan dan cepat selesai.",
              "imageUrl": ""
            },
            {
              "title": "Rencana Tindak Lanjut",
              "description": "Pengurus mengingatkan warga untuk tidak membuang sampah ke saluran air dan berencana memasang jadwal pembersihan rutin setiap bulan agar hasilnya terjaga.",
              "imageUrl": ""
            }
          ]
        }
      }
    },
    {
      "id": "about",
      "route": "/tentang",
      "label": "Tentang",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "wartakampung.id",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Blog",
                "href": "/blog"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Tentang Warta Kampung",
              "description": "Warta Kampung adalah blog berita kecil milik warga, dikelola oleh Siti Rahayu bersama warga lain yang membantu mencari, menulis, dan merapikan kabar kampung.",
              "imageUrl": ""
            }
          ]
        },
        "div#story": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Berawal dari Info yang Terserak",
              "description": "Kabar kampung dulu berpindah dari mulut ke mulut dan grup percakapan, sehingga sering terlewat. Warta Kampung hadir untuk merapikan semua itu dalam satu halaman.",
              "imageUrl": "",
              "actions": []
            },
            {
              "title": "Ditulis Bersama Warga",
              "description": "Redaksi kami terbuka bagi warga yang ingin berkirim cerita, foto kegiatan, atau kabar duka dan syukuran. Laporan warga akan disunting ringan sebelum ditayangkan.",
              "imageUrl": "",
              "actions": []
            },
            {
              "title": "Dari Kampung, untuk Kampung",
              "description": "Kami percaya informasi yang rapi membuat warga lebih mudah bergotong royong, saling membantu, dan ikut menjaga lingkungan tetap aman dan nyaman.",
              "imageUrl": "",
              "actions": []
            },
            {
              "title": "Hubungi Redaksi",
              "description": "Saran, kritik, atau kiriman kabar dapat disampaikan melalui surel redaksi@wartakampung.id atau berkunjung ke Jl. Melati No. 3.",
              "imageUrl": "",
              "actions": []
            }
          ]
        }
      }
    }
  ],
  "data": [
    {
      "id": "content",
      "sheet": "content",
      "endpoint": "https://script.google.com/macros/s/AKfycbwUJFI_grREuaVCwSopjGmiV7uTLXFt6P19SQF4wOYvEsZvRkamMZWB8SoDfx4PSSUf/exec",
      "params": {
        "apiKey": "CMSJcvITkQQuPCM7nGs34J5LJvgZ7PlPokGJ"
      }
    },
    {
      "id": "homepage",
      "sheet": "homepage",
      "endpoint": "https://script.google.com/macros/s/AKfycbwUJFI_grREuaVCwSopjGmiV7uTLXFt6P19SQF4wOYvEsZvRkamMZWB8SoDfx4PSSUf/exec",
      "params": {
        "apiKey": "CMSJcvITkQQuPCM7nGs34J5LJvgZ7PlPokGJ"
      }
    },
    {
      "id": "posts",
      "sheet": "posts",
      "endpoint": "https://script.google.com/macros/s/AKfycbwUJFI_grREuaVCwSopjGmiV7uTLXFt6P19SQF4wOYvEsZvRkamMZWB8SoDfx4PSSUf/exec",
      "params": {
        "apiKey": "CMSJcvITkQQuPCM7nGs34J5LJvgZ7PlPokGJ"
      }
    }
  ],
  "wizard": {
    "answers": {
      "web-type": "news",
      "web-name": "wartakampung.id",
      "web-reason": "menyajikan informasi lokal kampung: kegiatan warga, pengumuman, dan agenda desa",
      "web-author": "Siti Rahayu",
      "contact-email": "redaksi@wartakampung.id",
      "contact-company": "Warta Kampung",
      "address-jalan": "jl. melati no.3",
      "address-propinsi": "12",
      "address-kota": "171",
      "address-kecamatan": "2037",
      "address-kelurahan": "27380",
      "address-kodepos": "16670",
      "confirmation": true
    },
    "generatedAt": "2026-12-19T08:14:30.723Z"
  }
};

function homepageRow(record, column) {
  if (!record || column === undefined || column === null) return "";
  const value = record[column];
  return value === undefined || value === null ? "" : value;
}

/** Same cache key HttpService._constructCacheKey() builds for a GET query. */
function homepageCacheKey(query) {
  const parts = Object.entries(query || {})
    .filter(([, value]) => value !== undefined && value !== null)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([key, value]) => key + "-" + String(value));
  return (parts.join("|") || "root") + "-get";
}

/**
 * Writes the build-time envelope into localStorage under the key HttpService asks
 * for. Must run BEFORE the HttpService instance is created: its constructor clears
 * the namespace when the expiry marker is missing or stale.
 */
function homepageSeed(seed) {
  if (!seed || !seed.prefix || !Array.isArray(seed.queries)) return;
  try {
    const ttl = (seed.ttlDays || 1) * 24 * 3600 * 1000;
    const now = Date.now();
    const marker = seed.prefix + ":expired-time";
    const known = Number(localStorage.getItem(marker) || 0);
    const fresh = known > now;
    if (!fresh) localStorage.setItem(marker, String(now + ttl));
    const expire = fresh ? known : now + ttl;
    seed.queries.forEach((entry) => {
      const key = seed.prefix + ":" + homepageCacheKey(entry.query);
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, JSON.stringify({ data: entry.envelope, expire }));
    });
  } catch (error) {
    console.warn("[homepage] seed skipped", error);
  }
}

/** The CMS sometimes echoes the header labels as data[0]; never treat that as a node. */
function homepageHeaderRow(row) {
  return String(homepageRow(row, "key")) === "key" || String(homepageRow(row, "component")) === "component";
}

function homepageAt(root, path) {
  let current = root;
  for (const segment of path || []) {
    if (current === null || current === undefined) return null;
    current = current[segment];
  }
  return current;
}

/** Patches the AST by composite key: text → node.content, imageUrl → attrs.src, item → payload fields. */
function homepageApply(page, plan, rows) {
  const byKey = {};
  (rows || []).forEach((row) => {
    if (homepageHeaderRow(row)) return;
    const key = String(homepageRow(row, "key") || "").trim();
    if (key) byKey[key] = row;
  });
  (plan || []).forEach((entry) => {
    const row = byKey[entry.key];
    if (!row) return;
    const target = homepageAt(page, entry.path);
    if (!target || typeof target !== "object") return;
    const text = String(homepageRow(row, "text"));
    const image = String(homepageRow(row, "imageUrl"));
    if (entry.kind === "item") {
      const fields = entry.fields || { name: "title", text: "description", image: "image" };
      const name = String(homepageRow(row, "name"));
      if (name !== "" && fields.name) target[fields.name] = name;
      if (text !== "" && fields.text) target[fields.text] = text;
      if (image !== "" && fields.image) target[fields.image] = image;
      return;
    }
    if (text !== "") target.content = text;
    if (image !== "") {
      target.attrs = target.attrs || {};
      target.attrs.src = image;
    }
  });
}

async function homepageHydrate(page, plan, http, query) {
  if (!http || !query || !Array.isArray(plan) || !plan.length) return;
  let payload;
  try {
    payload = await http.get(query);
  } catch (error) {
    console.warn("[homepage]", query.sheetName, error);
    return;
  }
  if (!payload || payload.success === false || !Array.isArray(payload.data)) return;
  // An empty sheet keeps the seed copy: an owner who cleared the sheet has
  // edited the site, it has not broken it.
  homepageApply(page, plan, payload.data);
}

/** Fills one catalogue list node from its Sheet; baked rows stay on failure/empty. */
async function catalogueHydrate(pages, specs, http) {
  if (!http || !Array.isArray(specs)) return;
  for (const spec of specs) {
    let payload;
    try {
      payload = await http.get(spec.query);
    } catch (error) {
      console.warn("[catalogue]", spec.query && spec.query.sheetName, error);
      continue;
    }
    if (!payload || payload.success === false || !Array.isArray(payload.data) || !payload.data.length) continue;
    const page = pages[spec.route];
    const node = page && page[spec.node];
    if (!node || typeof node !== "object") continue;
    node.content = spec.shape === "items" ? { items: payload.data } : spec.shape === "data" ? { data: payload.data } : payload.data;
  }
}


const assets = {
  modules: {
  "@aio-ui/animations": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/animations.js"),
  "@aio-ui/article": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/article.js"),
  "@aio-ui/base": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/base.js"),
  "@aio-ui/carousel": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/carousel.js"),
  "@aio-ui/core": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/core.js"),
  "@aio-ui/http-service": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/http-service.js"),
  "@aio-ui/menu": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/menu.js"),
  "@aio-ui/router": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/router.js"),
  "@aio-ui/section": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/section.js"),
  "@aio-ui/theme": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/theme.js"),
  "@aio-ui/theme-default": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/theme-default.js")
  },
  // Stylesheets are linked in index.html; the registry reads the same specifiers
  // from the injected links, so this map stays empty on purpose.
  styles: {},
};

const registry = new ComponentRegistry(assets);
registry.register("article", () => ({ path: "@aio-ui/article" }));
registry.register("carousel", () => ({ path: "@aio-ui/carousel" }));
registry.register("menu", () => ({ path: "@aio-ui/menu" }));
registry.register("section", () => ({ path: "@aio-ui/section" }));
const HOMEPAGE_SEED = {"prefix":"aio:wartakampung-id:0.3.4:2026-12-19T08:14:30.723Z","ttlDays":1,"queries":[{"query":{"sheetName":"homepage","limit":100,"apiKey":"CMSJcvITkQQuPCM7nGs34J5LJvgZ7PlPokGJ"},"envelope":{"success":true,"message":"Data retrieved successfully.","data":[{"key":"menu:menu","component":"menu","name":"menu"},{"key":"section:hero","component":"section","name":"hero"},{"key":"section:hero:1","component":"section","name":"Suara Kampung, Kabar untuk Semua","text":"Warta Kampung merangkum kegiatan warga, pengumuman resmi, dan agenda desa dalam satu tempat yang mudah diakses siapa saja."},{"key":"carousel:benefits","component":"carousel","name":"benefits"},{"key":"carousel:benefits:1","component":"carousel","name":"Kabar Kegiatan Terbaru","text":"Liputan singkat dan hangat tentang kerja bakti, rapat warga, hingga acara kampung lainnya."},{"key":"carousel:benefits:2","component":"carousel","name":"Pengumuman Resmi","text":"Informasi penting dari pengurus kampung disampaikan dengan jelas, tanpa kabar simpang siur."},{"key":"carousel:benefits:3","component":"carousel","name":"Agenda Desa","text":"Jadwal posyandu, bazar, dan pertemuan warga hadir lebih awal supaya tidak ada yang terlewat."},{"key":"carousel:benefits:4","component":"carousel","name":"Ditulis oleh Warga","text":"Setiap tulisan disiapkan warga sendiri, sehingga lebih dekat dan sesuai keadaan di lapangan."},{"key":"section:about","component":"section","name":"about"},{"key":"section:about:1","component":"section","name":"Rumah Berita untuk Warga","text":"Warta Kampung dikelola secara mandiri oleh warga yang peduli pada informasi lingkungan sekitar. Kami percaya kabar yang rapi dan mudah dibaca membuat kampung lebih terhubung."},{"key":"section:cta","component":"section","name":"cta"},{"key":"section:cta:1","component":"section","name":"Punya Kabar atau Acara Kampung?","text":"Kirimkan informasi, foto kegiatan, atau jadwal acara ke redaksi kami. Kami bantu merapikan dan menayangkannya untuk warga."}],"fields":[{"title":"key","type":"text"},{"title":"component","type":"text"},{"title":"name","type":"text"},{"title":"text","type":"textarea"},{"title":"imageUrl","type":"url"},{"title":"timestamp","type":"text"}],"meta":{"totalItems":12,"itemsPerPage":100,"currentPage":1,"totalPages":1,"links":{}}}},{"query":{"sheetName":"posts","limit":100,"apiKey":"CMSJcvITkQQuPCM7nGs34J5LJvgZ7PlPokGJ"},"envelope":{"success":true,"message":"Data retrieved successfully.","data":[{"title":"Tips Merawat Kulit","slug":"tips-merawat-kulit","category":"Tips","tags":"kulit, perawatan","summary":"Cara sederhana merawat produk kulit.","body":"Rawat produk kulit dengan lap kering dan krim khusus sebulan sekali.","imageUrl":"https://picsum.photos/seed/kulit/600/400","date":"2026-12-18","author":"Budi Santoso"},{"title":"Dari Bengkel ke Toko","slug":"dari-bengkel-ke-toko","category":"Kabar","tags":"usaha","summary":"Perjalanan usaha kerajinan kulit.","body":"Berawal dari bengkel kecil di Braga, kini punya toko sendiri.","imageUrl":"https://picsum.photos/seed/bengkel/600/400","date":"2026-12-10","author":"Budi Santoso"}],"fields":[{"title":"title","type":"text"},{"title":"slug","type":"text"},{"title":"category","type":"text"},{"title":"tags","type":"text"},{"title":"summary","type":"textarea"},{"title":"body","type":"textarea"},{"title":"imageUrl","type":"url"},{"title":"date","type":"text"},{"title":"author","type":"text"}],"meta":{"totalItems":2,"itemsPerPage":100,"currentPage":1,"totalPages":1,"links":{}}}}]};
homepageSeed(HOMEPAGE_SEED);
const CACHE_PREFIX = "aio:wartakampung-id:0.3.4:2026-12-19T08:14:30.723Z";
const HOMEPAGE_QUERY = {"sheetName":"homepage","limit":100,"apiKey":"CMSJcvITkQQuPCM7nGs34J5LJvgZ7PlPokGJ"};
const CATALOGUE_PLAN = {"route":"blog","node":"div#posts","shape":"data","query":{"sheetName":"posts","limit":100,"apiKey":"CMSJcvITkQQuPCM7nGs34J5LJvgZ7PlPokGJ"}};
const httpService = new HttpService({ url: PRESET.data[0].endpoint, cacheEnabled: true, cachePrefix: CACHE_PREFIX, cacheTtlDays: 1, delay: 0 });
const DETAIL_PLAN = {"route":"blog","node":"div#posts","page":"/blog/:id","detail":"div#post","shape":"data","key":"slug","open":null};

/** A page's hash route: its path without slashes ('/produk' to 'produk'); home falls back to its id. */
const pageRoute = (page) => (String(page.route || "").split("/").filter(Boolean).join("/") || page.id).toLowerCase();
// A template page ('/produk/:id') is cloned per record at runtime and never answers a route on
// its own, so it stays out of the page map; every other key is the router's normalised form.
const pages = Object.fromEntries(
  PRESET.pages.filter((page) => !pageRoute(page).includes(":")).map((page) => [pageRoute(page), page.content]),
);
// Menu links route through the hash router: the menu builder's default onNavigate reports
// every link as already handled by the host, so its click handler stops before navigating.
const wireMenu = (content) => {
  const menu = content && content["div#menu"];
  if (menu && menu.builder === "menu") menu.config = Object.assign({}, menu.config, { onNavigate: () => false });
};
PRESET.pages.forEach((page) => wireMenu(page.content));

/**
 * The home page AST is already straight data in PRESET. The cache is seeded
 * first, so the read is a hit until TTL; a slow or failed source keeps the seed
 * copy embedded in the AST. Rows patch nodes by composite key (no marker attributes).
 */
const HOMEPAGE_PAGE_ID = "home";
const homepagePlan = [
  {
    "key": "menu:menu",
    "path": [
      "div#menu"
    ],
    "kind": "node"
  },
  {
    "key": "section:hero",
    "path": [
      "div#hero"
    ],
    "kind": "node"
  },
  {
    "key": "section:hero:1",
    "path": [
      "div#hero",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "imageUrl"
    }
  },
  {
    "key": "carousel:benefits",
    "path": [
      "div#benefits"
    ],
    "kind": "node"
  },
  {
    "key": "carousel:benefits:1",
    "path": [
      "div#benefits",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "key": "carousel:benefits:2",
    "path": [
      "div#benefits",
      "content",
      1
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "key": "carousel:benefits:3",
    "path": [
      "div#benefits",
      "content",
      2
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "key": "carousel:benefits:4",
    "path": [
      "div#benefits",
      "content",
      3
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "key": "section:about",
    "path": [
      "div#about"
    ],
    "kind": "node"
  },
  {
    "key": "section:about:1",
    "path": [
      "div#about",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "imageUrl"
    }
  },
  {
    "key": "section:cta",
    "path": [
      "div#cta"
    ],
    "kind": "node"
  },
  {
    "key": "section:cta:1",
    "path": [
      "div#cta",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "imageUrl"
    }
  }
];
const homepageReady = homepageHydrate(pages[HOMEPAGE_PAGE_ID], homepagePlan, httpService, HOMEPAGE_QUERY);
const catalogueReady = catalogueHydrate(pages, CATALOGUE_PLAN, httpService);


/**
 * One page definition per route. A node's "builder" names the component the node IS —
 * it is not a dependency list, and a component mounted from an onCreated hook is
 * invisible to a content walk, so each page declares what it needs in "requires".
 * The page tree itself stays in source.pages; the definition owns the route contract.
 */
const pageDefinitions = [
  {
    "route": "home",
    "requires": [
      "carousel",
      "menu",
      "section"
    ]
  },
  {
    "route": "blog",
    "requires": [
      "article",
      "menu",
      "section"
    ]
  },
  {
    "route": "blog/:id",
    "requires": [
      "article",
      "menu",
      "section"
    ]
  },
  {
    "route": "tentang",
    "requires": [
      "menu",
      "section"
    ]
  }
];

/**
 * A node carrying a builder name is either the component itself or a host box.
 *
 * Default: the component OWNS the element. The renderer builds the root for
 * isRoot: true and moves the key's id/classes/attrs onto it, so a generated page
 * carries no empty wrapper div per block. This is the same shape AioApp emits for
 * a page block.
 *
 * isRoot: false asks for a host: the renderer creates the key's element and the
 * bridge below mounts the component inside it. An onCreated hook also keeps the
 * host, because the hook was handed that element and owns its mount.
 */
function mount(owner) {
  if (Array.isArray(owner)) { owner.forEach(mount); return; }
  if (!owner || typeof owner !== "object") return;
  if (typeof owner.builder === "string") {
    if (owner.isRoot !== false && typeof owner.onCreated !== "function") {
      owner.isRoot = true;
      mount(owner.content);
      return;
    }
    const name = owner.builder;
    const host = owner.onCreated;
    owner.onCreated = (el, render, build) => {
      if (typeof host === "function") host(el, render, build);
      const child = build(name, owner);
      if (child && child !== el && !el.contains(child)) el.appendChild(child);
    };
    return;
  }
  for (const value of Object.values(owner)) mount(value);
}
PRESET.pages.forEach((page) => mount(page.content));

class SiteRouter extends HashRouter {
  parseUrlHash() {
    const [path, query] = window.location.hash.split("?");
    const theme = new URLSearchParams(query || "").get("theme")
      || this._normalizeTheme(localStorage.getItem("active_theme")) || this.currentThemeId || "default";
    const route = this._path(path);
    if (!route) return this.redirect(this.defaultRoute, theme);
    if (!pages[route]) return this._miss(route, theme);
    this.currentThemeId = theme;
    localStorage.setItem("active_theme", theme);
    return { route, theme, fragment: "" };
  }

  navigate(routeId, themeId, fragmentId = "") {
    const route = this._path(routeId);
    const theme = this._normalizeTheme(themeId) || this.currentThemeId || "default";
    if (!pages[route]) return this._miss(route, theme);
    const state = { route, theme, fragment: String(fragmentId || "").replace(/^#/, "") };
    this.currentThemeId = theme;
    localStorage.setItem("active_theme", theme);
    window.history.pushState(null, "", this._buildHash(state));
    this.onRouteChanged(state);
  }

  /** Hash path → route key; lower case, as AioApp normalises every route key. */
  _path(value) {
    const raw = String(value || "").trim().replace(/^#/, "");
    let decoded = raw;
    try { decoded = decodeURIComponent(raw); } catch (error) { /* keep the raw path */ }
    return decoded.split("/").filter(Boolean).join("/").toLowerCase();
  }

  /** Unknown route: a stale detail link lands on its list, a bare anchor scrolls the default page. */
  _miss(route, theme) {
    const base = route.split("/")[0];
    const target = route.includes("/") && pages[base] ? base : this.defaultRoute;
    return this.redirect(target, theme, route.includes("/") ? "" : route);
  }
}

/** The article builder reads fields the Sheet headers spell differently. */
function detailRecord(row, id) {
  return Object.assign({}, row, {
    slug: row.slug || id,
    thumbnail: row.thumbnail || row.imageUrl || "",
    largeCover: row.largeCover || row.imageUrl || "",
    body: row.body || row.description || "",
  });
}

function detailPages(pages, preset, plan) {
  if (!plan) return;
  const list = pages[plan.route];
  const node = list && list[plan.node];
  if (!node) return;
  const rows = Array.isArray(node.content) ? node.content : (node.content && (node.content.data || node.content.items)) || [];
  if (!Array.isArray(rows) || !rows.length) return;
  const template = (preset.pages || []).find((page) => page.route === plan.page);
  if (!template) return;
  if (plan.open === "actions") {
    const id = String(plan.node || "").split("#")[1];
    const styleId = "bridge-actions-" + id;
    if (id && !document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      // The grid paints its caption over the item, so the action row needs to sit above it.
      style.textContent = "#" + id + " .item .actions { position: relative; z-index: 2; }";
      document.head.appendChild(style);
    }
  }
  if (plan.open === "config") {
    node.config = Object.assign({}, node.config, {
      onOpen: (record) => {
        location.hash = "/" + plan.route + "/" + encodeURIComponent(String((record && record[plan.key]) || ""));
      },
    });
  }
  rows.forEach((row) => {
    const id = String((row && (row[plan.key] || row.id)) || "").trim();
    if (!id) return;
    // The article builder reads fields the Sheet headers spell differently, and the list row is
    // where it reads: the aliases go on the row the emitted app owns, never back to the Sheet.
    if (plan.shape === "data") {
      row.slug = row.slug || id;
      row.thumbnail = row.thumbnail || row.imageUrl || "";
    }
    const content = JSON.parse(JSON.stringify(template.content));
    const target = content[plan.detail];
    if (!target) return;
    if (plan.shape === "record") {
      target.content = Object.assign({}, row);
      target.config = Object.assign({}, target.config, { onBack: () => { location.hash = "/" + plan.route; } });
    } else {
      target.content = { data: [detailRecord(row, id)] };
      target.config = Object.assign({}, target.config, { initialView: "detail", initialSlug: id, recommendation: 0 });
    }
    wireMenu(content);
    pages[plan.route + "/" + id.toLowerCase()] = content;
    if (plan.open === "actions" && !row.actions) {
      const href = "/" + plan.route + "/" + encodeURIComponent(id);
      row.actions = [{
        label: "Detail",
        href,
        // The grid opens its lightbox from the item's own click; this stops the bubble so the
        // route change is the only thing that happens.
        onClick: (event) => { event.preventDefault(); event.stopPropagation(); location.hash = href; },
      }];
    }
  });
  // product-card-grid writes '/' + imageUrl, so a scheme would become '/https://…'. The list
  // rows get the scheme stripped ('//host/…' is already absolute); the detail copy keeps the URL.
  if (plan.open === "config" && Array.isArray(node.content)) {
    node.content = node.content.map((row) => Object.assign({}, row, {
      imageUrl: String((row && row.imageUrl) || "").replace(/^https?:/i, ""),
    }));
  }
}

/**
 * One preload pass before the first paint.
 *
 * The registry skips a component that is already loading, so two routes rendering
 * close together can build the second route before the first preload resolves — a
 * form then arrives with no modules. The preset already names every word a page
 * needs, so load that closed set once, in one call, before any route renders.
 */
const requiredComponents = [...new Set(pageDefinitions.flatMap((definition) => definition.requires))];
await registry.load(requiredComponents);
await homepageReady;
await catalogueReady;
detailPages(pages, PRESET, DETAIL_PLAN);

const app = new AioApp({
  container: document.querySelector("#app"),
  defaultRoute: PRESET.pages[0] ? pageRoute(PRESET.pages[0]) : undefined,
  theme: PRESET.theme,
  source: { pages },
});

pageDefinitions.forEach((definition) => app.registerPage(definition));

app
  .registerModule(registry)
  .registerModule(SiteRouter)
  .registerModule(DOMRenderer)
  .registerModule(httpService)
  .registerModule(AnimationsService);

document.addEventListener("click", (event) => {
  const target = event.target;
  const anchor = target instanceof Element ? target.closest("a[href]") : null;
  if (!anchor) return;
  const href = anchor.getAttribute("href");
  if (!href || !href.startsWith("/") || href.startsWith("//")) return;
  event.preventDefault();
  location.hash = href;
});

await app.render();
