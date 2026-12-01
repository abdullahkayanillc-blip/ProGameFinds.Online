import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
const root=process.cwd(), errors=[];
const read=p=>readFileSync(resolve(root,p),"utf8");
const check=(ok,msg)=>{if(!ok)errors.push(msg);};
const pages=["index.html","gaming-products.html","gaming-setup-combos.html","gamesir-g7-pro-research.html","guides.html",
  "blog/index.html","blog/controller-stick-sensor-technology.html","blog/handheld-pc-usbc-docking.html","blog/vram-vs-ram-vs-storage.html","blog/streaming-microphone-basics.html","blog/understanding-game-latency.html",
  "guides/selecting-a-gaming-mouse.html",
  "guides/selecting-a-gaming-keyboard.html",
  "guides/gaming-headset-compatibility-guide.html",
  "guides/controller-platform-compatibility.html",
  "guides/gaming-monitor-resolution-refresh-rate.html",
  "guides/wired-vs-wireless-gaming-gear-guide.html",
  "guides/balanced-gaming-setup-planning.html",
  "guides/gaming-desk-space-and-fit.html",
  "guides/handheld-pc-gaming-accessory-compatibility.html",
  "guides/verify-gaming-product-listing.html",
"about.html","how-we-review.html","affiliate-disclosure.html","privacy.html","terms.html","support.html","product-research-archive.html"];
for(const p of pages){
 check(existsSync(resolve(root,p)),"Missing required page: "+p);
 if(!existsSync(resolve(root,p)))continue;
 const h=read(p);
 check(/<html\b[^>]*lang="en"/i.test(h),p+": language missing");
 check(/<title>[^<]+<\/title>/i.test(h),p+": title missing");
 check(/<meta name="description" content="[^"]{30,}">/i.test(h),p+": description missing");
 check(/<link rel="canonical" href="https:\/\/progamefinds\.online/i.test(h),p+": canonical missing");
 check(/name="viewport"/i.test(h),p+": responsive viewport missing");
 check(!/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(h),p+": remote font dependency");
}
const home=read("index.html"),catalogue=read("gaming-products.html"),disclosure=read("affiliate-disclosure.html");
const register=JSON.parse(read("data/product-verification.json"));
const archive=read("product-research-archive.html");
const archiveData=JSON.parse(read("data/historical-22-product-research.json"));
const policy=register.outbound_link_policy||{},tag=policy.associate_tag;
check(/Discover Gaming Gear/.test(home),"Homepage title is not gaming focused");
check(/gaming mice/i.test(home)&&/handheld PC/i.test(home)&&/sim racing/i.test(home),"Homepage missing restored gaming categories");
check(/gaming-3d\.css/.test(home),"3D gaming stylesheet not loaded");
const combos=read("gaming-setup-combos.html");
check(/Gaming setup combos/.test(combos),"Setup combo page title missing");
for(const topic of ["PC gaming starter combo","Console living-room combo","Handheld travel combo","Streaming creator combo"])check(combos.includes(topic),"Setup combo page missing: "+topic);
check(/compatibility first/i.test(combos),"Setup combos must prioritize compatibility checks");
check(!/amazon\.(?:com|[a-z.]+)\/(?:s\?k=|dp\/)|tag=progamefinds-20|\$[0-9]+/.test(combos),"Setup combos must not publish unverified retailer links, tracking tags or prices");
check(/progamefinds-logo-horizontal\.svg/.test(home),"Brand logo asset not loaded");
check((catalogue.match(/class="product-card"/g)||[]).length>=20,"Gaming product candidate catalogue has fewer than 20 cards");
check(!/amazon\.(?:com|[a-z.]+)\/(?:s\?k=|dp\/)/i.test(catalogue),"Retail product-shopping links must remain disabled");
check(!/amazon\.com\/dp\//i.test(catalogue),"Unverified direct ASIN links are prohibited");
const requiredDisclosure="As an Amazon Associate I earn from qualifying purchases.";
check(!disclosure.includes(requiredDisclosure),"No Amazon Associate earnings claim should be present while shopping links are disabled");
check(!catalogue.includes(requiredDisclosure),"Catalogue must not display an active Amazon Associates claim");
check(policy.special_links_enabled===false,"Amazon Special Links must be disabled");
check(policy.affiliate_account_approval==="not_applicable_links_removed","Affiliate account must not be represented as active in the public-link manifest");
check(policy.associate_tag===null,"Tracking ID must be removed from the active site manifest");
check(tag===null,"No Associates Tracking ID may remain in the site manifest");
const amazonLinks=[...catalogue.matchAll(/href="(https?:\/\/[^"]*amazon\.[^"]+)"/gi)].map(m=>m[1]);
check(amazonLinks.length===0,"No Amazon product-shopping links may remain in the catalogue");
check(!/tag=progamefinds-20/i.test(catalogue),"Affiliate Tracking ID must be removed from the catalogue");
check(!/affiliate-link-disclosure|\(affiliate link\)/i.test(catalogue),"Affiliate link labels must be removed while no affiliate links are active");
check(register.status==="gaming_catalogue_restored_retailer_verification_pending","Product register status mismatch");
check(register.candidate_products.length>=20,"Product evidence register missing candidates");
check(register.candidate_products.every(p=>p.status==="candidate_not_verified"&&p.asin===null&&p.retailer_url===null),"Unverified products incorrectly marked verified");
check((archive.match(/class="archive-card"/g)||[]).length===22,"Historical research archive must render exactly 22 records");
check(archiveData.products.length===22,"Historical research JSON must contain 22 records");
check(archiveData.products.filter(p=>p.asin!==null).length===20,"Historical research JSON must contain 20 candidate ASINs");
check(archiveData.products.every(p=>p.asin ? p.asin_status==="unverified_historical_candidate" : p.asin_status==="not_applicable_category_only"),"Historical ASIN evidence states are inconsistent");
check(archiveData.products.every(p=>p.amazon_listing_status==="not_checked"&&p.seller_status==="not_checked"&&p.variant_status==="not_checked"),"Unverified marketplace evidence was incorrectly promoted");
check(archiveData.affiliate_and_retail_policy.amazon_special_links===false&&archiveData.affiliate_and_retail_policy.affiliate_tracking===false,"Archive must not contain affiliate functionality");
check(!/amazon\.com\/(?:dp\/|s\?k=)|tag=progamefinds-20/i.test(archive),"Archive must not publish retailer product or affiliate links");
check(read("sitemap.xml").includes("https://progamefinds.online/product-research-archive.html"),"Sitemap missing historical research archive");
check(read("sitemap.xml").includes("https://progamefinds.online/gaming-products.html"),"Sitemap missing gaming catalogue");
check(read("sitemap.xml").includes("https://progamefinds.online/gaming-setup-combos.html"),"Sitemap missing gaming setup combos");
check(read("sitemap.xml").includes("https://progamefinds.online/guides.html"),"Sitemap missing public gaming guides index");
for(const route of ["/gaming-mice.html","/gaming-keyboards.html","/gaming-headsets.html","/gaming-controllers.html","/gaming-chairs-desks.html","/gaming-room-setup.html"])check(read("_redirects").includes(route),"Legacy gaming route missing: "+route);
check(/Sitemap: https:\/\/progamefinds\.online\/sitemap\.xml/.test(read("robots.txt")),"robots sitemap pointer missing");
const headers=read("_headers");
for(const h of ["X-Content-Type-Options","Referrer-Policy","X-Frame-Options","Content-Security-Policy"])check(headers.includes(h),"Security header missing: "+h);
const css=read("assets/gaming-3d.css");
check(css.length<30*1024,"Gaming CSS exceeds 30KB");
check(/prefers-reduced-motion/.test(css),"Reduced motion support missing");
check(/:focus-visible/.test(css),"Visible focus style missing");
const research=read("gamesir-g7-pro-research.html");
check(/GameSir G7 Pro/.test(research),"GameSir G7 Pro research page content missing");
check(/Manufacturer-confirmed specifications/.test(research),"Research page must distinguish manufacturer-confirmed specifications");
check(/not a photograph/i.test(research),"Research illustration must be clearly labelled as non-photographic");
check(/mailto:support@progamefinds\.online/.test(research),"Community review email submission route missing");
for(const p of pages){ if(!existsSync(resolve(root,p)) || p.startsWith("blog/")) continue; const pageHtml=read(p); check(!/<a\b[^>]*href=["']https?:\/\//i.test(pageHtml),p+": external website links must remain disabled"); }
check(!/amazon\.com\/dp\/|linkCode=|tag=progamefinds-20/i.test(research),"Research profile must not publish an Amazon shopping or affiliate link");
check(read("sitemap.xml").includes("https://progamefinds.online/gamesir-g7-pro-research.html"),"Sitemap missing GameSir research profile");
const blogIndex=read("blog/index.html");
const blogArticlePaths=["blog/controller-stick-sensor-technology.html","blog/handheld-pc-usbc-docking.html","blog/vram-vs-ram-vs-storage.html","blog/streaming-microphone-basics.html","blog/understanding-game-latency.html"];
check((blogIndex.match(/class="blog-card"/g)||[]).length===5,"Blog index must display exactly five original articles");
check(/ProGameFinds Editorial Team/.test(blogIndex),"Blog index must identify its editorial publisher");
for(const path of blogArticlePaths){
 const html=read(path);
 const words=(html.replace(/<[^>]*>/g," ").replace(/&[^;]+;/g," ").match(/\b[\w'-]+\b/g)||[]).length;
 check(words>=500,path+": article content is too short for a substantial editorial explainer");
 check(/class="post-sources"/.test(html),path+": source notes are missing");
 check(/ProGameFinds Editorial Team/.test(html),path+": editorial byline is missing");
 check(/article:published_time/.test(html),path+": publication date metadata is missing");
 check(!/amazon\.(?:com|co\.uk|ca|de|co\.jp)|tag=progamefinds-20|amazon\.com\/(?:dp|s\?k=)/i.test(html),path+": retailer or affiliate link detected");
}
for(const url of ["https://progamefinds.online/blog/","https://progamefinds.online/blog/controller-stick-sensor-technology.html","https://progamefinds.online/blog/handheld-pc-usbc-docking.html","https://progamefinds.online/blog/vram-vs-ram-vs-storage.html","https://progamefinds.online/blog/streaming-microphone-basics.html","https://progamefinds.online/blog/understanding-game-latency.html"]) check(read("sitemap.xml").includes(url),"Blog sitemap entry missing: "+url);
if(errors.length){console.error("PROGAMEFINDS GAMING VALIDATION: FAIL");for(const e of errors)console.error("- "+e);process.exit(1);}
console.log("PROGAMEFINDS GAMING VALIDATION: PASS");
console.log("Required pages: "+pages.length+"; product candidates: "+register.candidate_products.length+"; active retailer shopping links: "+amazonLinks.length+".");
