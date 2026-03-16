// @ts-nocheck
import { useState, useRef, useEffect } from "react";

var DEFAULT_RETS = ["Amazon","Target","Walmart","Best Buy","Revolve","Nordstrom","ShopMy","LTK","Other"];
var DEFAULT_CATS = ["Apparel","Accessories","Tech & Gadgets","Home & Living","Kitchen & Dining","Fitness & Outdoors","Beauty & Grooming","Books & Media","Gifts","Food & Beverage","Toys & Games","Pet","Office & Desk","Travel Gear"];
var STATUSES = ["Concept","In Development","Ready to Launch","Live"];
var STCOL = {Concept:"#94a3b8","In Development":"#f59e0b","Ready to Launch":"#3b82f6",Live:"#10b981"};

var MALEYA = {
  id:"maleya",name:"Maleya Nichole",handle:"@maleyanichole",tagline:"Fashion \u00b7 Beauty \u00b7 Lifestyle \u00b7 LA | HI",
  customCategories:["Dresses","Outerwear","Handbags & Accessories","Shoes","Tops & Blouses","Swimwear","Home Decor","Gifts","Beauty","Jewelry"],
  customRetailers:["Amazon","Revolve","Peppermayo","LTK","ShopMy","Poshmark"],
  summary:"Fashion, beauty, and lifestyle creator based in Los Angeles (originally from Hawaii) with ~130K-150K+ cross-platform followers. Highly shoppable trend-forecasting content engine centered on seasonal fashion via Amazon, with secondary affiliations through Revolve, LTK, ShopMy, and Peppermayo.",
  keyInsight:"Remarkably consistent series-driven content, producing 50+ part seasonal trend series on TikTok alone, making it an ideal foundation for digital storefronts.",
  platforms:[{name:"TikTok",reach:"100K+",role:"Primary growth engine"},{name:"Instagram",reach:"~28K",role:"Visual portfolio"},{name:"YouTube",reach:"Growing",role:"Long-form hauls"},{name:"Pinterest",reach:"Active",role:"Discovery funnel"},{name:"Amazon Storefront",reach:"166+ posts",role:"Core shoppable layer"},{name:"LTK",reach:"Active",role:"Outfit shopping"},{name:"ShopMy",reach:"Active",role:"Cross-retailer recs"}],
  retailers:[{name:"Amazon",type:"Primary",note:"70-80% of content"},{name:"Revolve",type:"Secondary",note:"Aspirational Splurge Pick tier"},{name:"LTK",type:"Affiliate",note:"Full-look conversions"},{name:"ShopMy",type:"Affiliate",note:"Cross-retailer links"},{name:"Peppermayo",type:"Partner",note:"Trend-forward hauls"},{name:"Poshmark",type:"Personal",note:"Circular fashion resale"}],
  contentPillars:[{name:"Seasonal Trend Forecasting",rating:5,desc:"50+ parts/season translating runway to Amazon."},{name:"Amazon Fashion Finds",rating:5,desc:"Try-on reviews, what I ordered vs got."},{name:"Aesthetic & Cultural Styling",rating:4,desc:"Bridgerton, cottagecore, mob wife."},{name:"Category Deep-Dives",rating:4,desc:"Handbags, shoes, outerwear spotlights."},{name:"How to Style",rating:4,desc:"Educational styling driving conversion."},{name:"Home & Lifestyle",rating:3,desc:"Growing renter-friendly decor pillar."}],
  audienceContext:"Maleya Nichole, fashion/beauty/lifestyle, LA-based, ~130-150K reach. Women 18-34, budget-to-mid shoppers. 50+ part seasonal series. Pillars: Seasonal Trends 95/100 (521K likes), Summer Siren 88, Holiday Guide 85, Cottagecore 82, Mob Wife 78, Streetwear 72, Home 68. Values: Named aesthetics, affordable Amazon finds, how to style, seasonal anticipation. Retailers: Amazon 70-80%, Revolve aspirational, Peppermayo trend-forward.",
  themes:[
    {id:1,name:"Fall 2026 Trends",description:"Seasonal trend collection.",status:"Concept",aesthetic:"Warm earth tones, layered textures",season:"Fall",sentimentScore:95,sentimentReasoning:"#1 pillar. 521K likes.",engagementNotes:"",retailers:["Amazon","Revolve"],categories:["Dresses","Outerwear","Shoes"],products:[{id:1,name:"Faux Fur Midi Coat",retailer:"Amazon",category:"Outerwear",priceRange:"$45-$80",notes:""},{id:2,name:"Leather Ballet Flats",retailer:"Amazon",category:"Shoes",priceRange:"$25-$40",notes:""},{id:3,name:"Knit Midi Dress",retailer:"Revolve",category:"Dresses",priceRange:"$120-$180",notes:""}]},
    {id:2,name:"Cottagecore & Garden Fairy",description:"Bridgerton-era aesthetic.",status:"Concept",aesthetic:"Soft florals, milkmaid silhouettes",season:"Spring/Summer",sentimentScore:82,sentimentReasoning:"Strong Pinterest saves.",engagementNotes:"",retailers:["Amazon","Revolve","Peppermayo"],categories:["Dresses","Jewelry","Shoes"],products:[{id:4,name:"Milkmaid Midi Dress",retailer:"Amazon",category:"Dresses",priceRange:"$30-$50",notes:""},{id:5,name:"Pearl Drop Earrings",retailer:"Amazon",category:"Jewelry",priceRange:"$12-$20",notes:""}]},
    {id:3,name:"Summer Siren Edit",description:"Glam siren aesthetic.",status:"Concept",aesthetic:"Bold glamour, metallic accents",season:"Summer",sentimentScore:88,sentimentReasoning:"17+ part TikTok series.",engagementNotes:"",retailers:["Amazon","Revolve"],categories:["Dresses","Swimwear","Jewelry"],products:[{id:6,name:"Satin Slip Dress",retailer:"Amazon",category:"Dresses",priceRange:"$28-$45",notes:""}]},
    {id:4,name:"Mob Wife Glam",description:"Fur coats, bold accessories.",status:"Concept",aesthetic:"Fur, leather, gold, dramatic",season:"Fall/Winter",sentimentScore:78,sentimentReasoning:"Niche but passionate.",engagementNotes:"",retailers:["Amazon","Revolve"],categories:["Outerwear","Jewelry"],products:[{id:7,name:"Faux Fur Statement Coat",retailer:"Amazon",category:"Outerwear",priceRange:"$55-$90",notes:""}]},
    {id:5,name:"Holiday Looks & Gift Guide",description:"Party outfits and gifts.",status:"Concept",aesthetic:"Sparkle, velvet, festive glamour",season:"Winter/Holiday",sentimentScore:85,sentimentReasoning:"79+ Amazon items. Proven Q4.",engagementNotes:"",retailers:["Amazon","Revolve","ShopMy"],categories:["Dresses","Gifts","Beauty"],products:[{id:8,name:"Sequin Mini Dress",retailer:"Amazon",category:"Dresses",priceRange:"$35-$60",notes:""}]},
    {id:6,name:"Streetwear Edge",description:"Race car jackets, biker boots.",status:"Concept",aesthetic:"Moto-inspired, urban cool",season:"Year-round",sentimentScore:72,sentimentReasoning:"Expanding range.",engagementNotes:"",retailers:["Amazon"],categories:["Outerwear","Shoes"],products:[{id:9,name:"Racer Jacket",retailer:"Amazon",category:"Outerwear",priceRange:"$35-$55",notes:""}]},
    {id:7,name:"Home & Lifestyle",description:"Renter-friendly decor.",status:"Concept",aesthetic:"Cozy, Pinterest-inspired",season:"Year-round",sentimentScore:68,sentimentReasoning:"Growing cross-sell.",engagementNotes:"",retailers:["Amazon"],categories:["Home Decor"],products:[{id:10,name:"Faux Fireplace Mantle",retailer:"Amazon",category:"Home Decor",priceRange:"$80-$150",notes:""}]}
  ]
};

// Storage - fresh keys, bulletproof
var SK_C = "ds3-creators";
var SK_A = "ds3-active";

function sGet(k: string) {
  try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : null; }
  catch(e) { console.error("sGet error:", k, e); return null; }
}
function sSet(k: string, v: any) {
  try { localStorage.setItem(k, JSON.stringify(v)); }
  catch(e) { console.error("sSet error:", k, e); }
}
function sClear() {
  try { localStorage.removeItem(SK_C); } catch(e) {}
  try { localStorage.removeItem(SK_A); } catch(e) {}
}

// API
async function callAPI(sys, msg, opts) {
  opts = opts || {};
  try {
    var body = {model:"claude-sonnet-4-20250514",max_tokens:opts.maxTokens||1024,messages:[{role:"user",content:msg}]};
    if (sys) body.system = sys;
    if (opts.webSearch) body.tools = [{type:"web_search_20250305",name:"web_search"}];
    var res = await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
    var data = await res.json();
    if (data.error) { console.error("API err:", data.error); return null; }
    var txt = "";
    var blocks = data.content || [];
    for (var i = 0; i < blocks.length; i++) { if (blocks[i].type === "text" && blocks[i].text) txt += blocks[i].text + "\n"; }
    txt = txt.trim();
    if (!txt) return null;
    if (opts.raw) return txt;
    var clean = txt.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();
    var fi = clean.indexOf("{"), li = clean.lastIndexOf("}");
    if (fi !== -1 && li > fi) clean = clean.slice(fi, li + 1);
    try { return JSON.parse(clean); } catch(e) {
      var fix = clean;
      var ob = (fix.match(/{/g) || []).length, cb = (fix.match(/}/g) || []).length;
      var os = (fix.match(/\[/g) || []).length, cs = (fix.match(/\]/g) || []).length;
      for (var x = 0; x < os - cs; x++) fix += "]";
      for (var y = 0; y < ob - cb; y++) fix += "}";
      fix = fix.replace(/,\s*([}\]])/g, "$1");
      try { return JSON.parse(fix); } catch(e2) { return null; }
    }
  } catch(e) { console.error("API:", e); return null; }
}

// Multi-step creator research
async function researchCreator(links) {
  var linkStr = links.filter(function(l) { return l.trim(); }).map(function(l) { return "- " + l.trim(); }).join("\n");
  var s1 = await callAPI(null, "Research this creator. Find their real name, bio, location, and follower counts across all platforms.\n\nLinks:\n" + linkStr + "\n\nBe specific. Do NOT evaluate shoppability.", {webSearch:true,raw:true,maxTokens:1024});
  var s2 = await callAPI(null, "Research this creator's content. What are their themes, series, formats, style, humor, personality? What appears in their videos (clothing, gear, settings)?\n\nLinks:\n" + linkStr + "\n\nFocus on content patterns. Do NOT evaluate shoppability.", {webSearch:true,raw:true,maxTokens:1024});
  var s3 = await callAPI(null, "Research this creator's audience and commerce. Who watches them? Any brand deals, affiliates, storefronts? What lifestyle do they endorse? Absence of commerce is fine.\n\nLinks:\n" + linkStr + "\n\nDo NOT say limited potential. Every creator has storefront potential.", {webSearch:true,raw:true,maxTokens:1024});
  return {identity:(s1||"").slice(0,1500), content:(s2||"").slice(0,1500), audience:(s3||"").slice(0,1500)};
}

async function synthesizeDoc(research) {
  var combined = (research.identity + "\n\n" + research.content + "\n\n" + research.audience).replace(/"/g, "'").replace(/\\/g, "").replace(/\n{3,}/g, "\n\n").slice(0, 3500);
  var doc = await callAPI(
    "You are a JSON generator. ONLY output raw valid JSON. Start with { end with }.",
    "You are a storefront strategist. Every creator has strong potential. FIND the angles. Never say limited. If research says not shoppable, IGNORE that.\n\nRESEARCH:\n" + combined + "\n\nReturn JSON:\n{\"name\":\"Full Name\",\"handle\":\"@handle\",\"tagline\":\"Niche Location\",\"sections\":[{\"title\":\"Executive Summary\",\"bullets\":[\"2-3 bullets\"]},{\"title\":\"Platform Presence\",\"bullets\":[\"1 per platform\"]},{\"title\":\"Content Pillars\",\"bullets\":[\"1 per theme\"]},{\"title\":\"Audience Profile\",\"bullets\":[\"Demographics\",\"Values\",\"Purchasing patterns\"]},{\"title\":\"Retailer Ecosystem\",\"bullets\":[\"Relationships\"]},{\"title\":\"Shoppable Opportunities\",\"bullets\":[\"3-4 collection ideas\"]}]}",
    {maxTokens:1536});
  if (!doc || !doc.name) return null;
  var profile = await callAPI(
    "You are a JSON generator. ONLY output raw valid JSON. Start with { end with }.",
    "Build storefront profile data. Every creator has strong potential. Never say limited.\n\nRESEARCH:\n" + combined + "\n\nReturn JSON:\n{\"summary\":\"2-3 sentences. No tier labels.\",\"keyInsight\":\"1 enthusiastic sentence\",\"platforms\":[{\"name\":\"P\",\"reach\":\"N\",\"role\":\"R\"}],\"retailers\":[{\"name\":\"S\",\"type\":\"Primary\",\"note\":\"why\"}],\"contentPillars\":[{\"name\":\"N\",\"rating\":4,\"desc\":\"opportunity\"}],\"customCategories\":[\"6-8 categories\"],\"customRetailers\":[\"4-6 retailers\"],\"audienceContext\":\"Dense paragraph with scores 70-95. Frame as opportunity.\",\"suggestedThemes\":[{\"name\":\"T1\",\"aesthetic\":\"2 sentences\",\"season\":\"Year-round\",\"score\":82,\"label\":\"High\",\"reasoning\":\"why\",\"retailers\":[\"Amazon\"],\"categories\":[\"Cat\"],\"products\":[{\"name\":\"P\",\"retailer\":\"Amazon\",\"category\":\"C\",\"priceRange\":\"$25-$45\"}]},{\"name\":\"T2\",\"aesthetic\":\"2 sentences\",\"season\":\"Season\",\"score\":78,\"label\":\"High\",\"reasoning\":\"why\",\"retailers\":[\"Amazon\"],\"categories\":[\"Cat\"],\"products\":[{\"name\":\"P\",\"retailer\":\"Amazon\",\"category\":\"C\",\"priceRange\":\"$30-$55\"}]}]}",
    {maxTokens:2048});
  doc.profileData = profile || {summary:"",keyInsight:"",platforms:[],retailers:[],contentPillars:[],customCategories:DEFAULT_CATS,customRetailers:DEFAULT_RETS,audienceContext:"",suggestedThemes:[]};
  return doc;
}

async function predictSent(name, aes, ctx) {
  var r = await callAPI("You ONLY respond with valid JSON.",
    "You are an audience analyst. Every creator has strong curation potential. Focus on opportunities.\n\nCREATOR:\n" + (ctx || "None") + "\n\nCOLLECTION: \"" + name + "\"\nANGLE: \"" + aes + "\"\n\nReturn: {\"score\":75,\"label\":\"High\",\"reasoning\":\"2-3 sentences\",\"opportunities\":\"1 sentence\",\"risks\":\"1 sentence\"}");
  return r || {score:70,label:"High",reasoning:"Unable to predict.",opportunities:"Review manually.",risks:"N/A"};
}

async function genConcept(seed, ctx, themes) {
  var seedT = seed ? "Build a concept around: \"" + seed + "\"." : "Generate a novel concept not yet explored.";
  var existing = (themes || []).map(function(t) { return t.name; }).join(", ");
  return await callAPI("You ONLY respond with valid JSON. Start with {.",
    "You find compelling product curation angles for any creator. Every audience has purchasing patterns.\n\nCREATOR:\n" + (ctx || "None") + "\n\nAVOID: " + (existing || "None") + "\n\n" + seedT + "\n\nReturn: {\"name\":\"theme\",\"aesthetic\":\"3-4 sentences\",\"season\":\"Season\",\"score\":82,\"label\":\"Very High\",\"reasoning\":\"2-3 sentences\",\"trendContext\":\"2-3 sentences\",\"products\":[{\"name\":\"p1\",\"retailer\":\"Amazon\",\"category\":\"Cat\",\"priceRange\":\"$25-$45\"},{\"name\":\"p2\",\"retailer\":\"Amazon\",\"category\":\"Cat\",\"priceRange\":\"$30-$50\"},{\"name\":\"p3\",\"retailer\":\"Target\",\"category\":\"Cat\",\"priceRange\":\"$15-$30\"},{\"name\":\"p4\",\"retailer\":\"Amazon\",\"category\":\"Cat\",\"priceRange\":\"$35-$55\"},{\"name\":\"p5\",\"retailer\":\"Amazon\",\"category\":\"Cat\",\"priceRange\":\"$20-$40\"}],\"retailers\":[\"Amazon\",\"Target\"],\"categories\":[\"C1\",\"C2\",\"C3\"]}");
}

// UI Components
var LS = {display:"block",fontSize:10,fontWeight:600,color:"rgba(255,255,255,0.4)",marginBottom:5,textTransform:"uppercase",letterSpacing:"0.08em"};
var IS = {width:"100%",padding:"10px 14px",background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:10,color:"#e2e8f0",fontSize:13,fontFamily:"inherit",boxSizing:"border-box",outline:"none"};
var BP = {padding:"9px 20px",borderRadius:10,border:"none",background:"linear-gradient(135deg,rgba(168,130,255,0.8),rgba(100,80,220,0.9))",color:"#fff",fontSize:13,fontWeight:600,cursor:"pointer",boxShadow:"0 4px 16px rgba(128,90,255,0.25)"};
var BG = {padding:"7px 15px",borderRadius:10,border:"1px solid rgba(255,255,255,0.1)",background:"rgba(255,255,255,0.03)",color:"rgba(255,255,255,0.5)",fontSize:12,cursor:"pointer"};

function Pill(p) { return <span style={{display:"inline-flex",padding:"3px 11px",borderRadius:20,fontSize:11,fontWeight:500,color:p.color||"rgba(255,255,255,0.6)",background:p.bg||"rgba(255,255,255,0.06)",border:"1px solid "+(p.bc||"rgba(255,255,255,0.08)")}}>{p.label}</span>; }

function SBar(p) {
  var s = p.score, c = s >= 85 ? "#10b981" : s >= 70 ? "#60a5fa" : s >= 50 ? "#f59e0b" : "#ef4444";
  var l = s >= 85 ? "Very High" : s >= 70 ? "High" : s >= 50 ? "Moderate" : "Low";
  return <div style={{display:"flex",alignItems:"center",gap:10}}>
    <div style={{flex:1,height:6,background:"rgba(255,255,255,0.06)",borderRadius:3,overflow:"hidden"}}>
      <div style={{width:s+"%",height:"100%",background:"linear-gradient(90deg,"+c+"66,"+c+")",borderRadius:3,transition:"width 0.8s"}}/>
    </div>
    <span style={{fontSize:11,color:c,fontWeight:600,minWidth:75}}>{s}/100 {l}</span>
  </div>;
}

function Stars(p) {
  return <span style={{fontSize:12,letterSpacing:1}}>
    {[0,1,2,3,4].map(function(i) { return <span key={i} style={{color:i < p.r ? "#c084fc" : "rgba(255,255,255,0.12)"}}>{"\u2605"}</span>; })}
  </span>;
}

function Spin() {
  return <div style={{width:16,height:16,border:"2px solid rgba(168,130,255,0.3)",borderTopColor:"#a78bfa",borderRadius:"50%",flexShrink:0,animation:"dsp .8s linear infinite"}} />;
}

function Fld(p) {
  var fid = "f-" + p.label.replace(/\s+/g, "-").toLowerCase();
  if (p.textarea) {
    return <div style={{marginBottom:16}}><label htmlFor={fid} style={LS}>{p.label}</label><textarea id={fid} name={fid} value={p.value||""} onChange={function(e){p.onChange(e.target.value)}} placeholder={p.placeholder} style={Object.assign({},IS,{resize:"vertical",minHeight:80})}/></div>;
  }
  return <div style={{marginBottom:16}}><label htmlFor={fid} style={LS}>{p.label}</label><input id={fid} name={fid} value={p.value||""} onChange={function(e){p.onChange(e.target.value)}} placeholder={p.placeholder} style={IS}/></div>;
}

function Chips(p) {
  return <div style={{marginBottom:16}}>
    <label style={LS}>{p.label}</label>
    <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
      {p.options.map(function(o) {
        var sel = p.selected.includes(o);
        return <button key={o} onClick={function(){sel?p.onChange(p.selected.filter(function(s){return s!==o})):p.onChange(p.selected.concat([o]))}} style={{padding:"5px 13px",borderRadius:20,fontSize:12,border:sel?"1px solid rgba(168,130,255,0.5)":"1px solid rgba(255,255,255,0.1)",background:sel?"rgba(168,130,255,0.15)":"transparent",color:sel?"#c4b5fd":"rgba(255,255,255,0.4)",cursor:"pointer"}}>{o}</button>;
      })}
    </div>
  </div>;
}

function GC(p) {
  var hState = useState(false);
  var isH = hState[0], setH = hState[1];
  return <div onMouseEnter={function(){setH(true)}} onMouseLeave={function(){setH(false)}} style={Object.assign({
    background:isH&&p.hover?"rgba(255,255,255,0.07)":"rgba(255,255,255,0.04)",
    backdropFilter:"blur(20px)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:24,
    transition:"all 0.3s",transform:isH&&p.hover?"translateY(-2px)":"none",
    boxShadow:isH&&p.hover?"0 8px 32px rgba(0,0,0,0.3)":"0 4px 16px rgba(0,0,0,0.1)"
  },p.style||{})}>{p.children}</div>;
}

function Mdl(p) {
  if (!p.open) return null;
  return <div onClick={p.onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",backdropFilter:"blur(8px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,padding:20}}>
    <div onClick={function(e){e.stopPropagation()}} style={{background:"rgba(15,10,30,0.92)",backdropFilter:"blur(40px)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:20,width:"100%",maxWidth:p.width||600,maxHeight:"85vh",overflow:"auto",padding:28,boxShadow:"0 24px 80px rgba(0,0,0,0.5)"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
        <h2 style={{fontSize:20,fontWeight:700,color:"#f1f5f9",margin:0}}>{p.title}</h2>
        <button onClick={p.onClose} style={{background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.1)",color:"#94a3b8",fontSize:16,cursor:"pointer",borderRadius:8,width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center"}}>x</button>
      </div>
      {p.children}
    </div>
  </div>;
}

function ProgressBar(p) {
  return <div style={{marginBottom:20}}>
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
      <span style={{fontSize:12,color:"rgba(255,255,255,0.5)"}}>{p.label}</span>
      <span style={{fontSize:12,color:"#a78bfa"}}>{p.pct}%</span>
    </div>
    <div style={{height:4,background:"rgba(255,255,255,0.06)",borderRadius:2,overflow:"hidden"}}>
      <div style={{width:p.pct+"%",height:"100%",background:"linear-gradient(90deg,#a78bfa,#7c3aed)",borderRadius:2,transition:"width 0.5s ease"}}/>
    </div>
  </div>;
}

// ── MAIN ──
export default function App() {
  var creatorsState = useState([]);
  var creators = creatorsState[0], setCreators = creatorsState[1];
  var aidState = useState(null);
  var activeId = aidState[0], setActiveId = aidState[1];
  var loadedState = useState(false);
  var loaded = loadedState[0], setLoaded = loadedState[1];
  var savedState = useState(null);
  var lastSaved = savedState[0], setLastSaved = savedState[1];
  var viewState = useState("grid");
  var view = viewState[0], setView = viewState[1];
  var editThState = useState(null);
  var editTh = editThState[0], setEditTh = editThState[1];
  var editProdState = useState(null);
  var editProd = editProdState[0], setEditProd = editProdState[1];
  var expThState = useState(null);
  var expTh = expThState[0], setExpTh = expThState[1];
  var fStatState = useState("All");
  var fStat = fStatState[0], setFStat = fStatState[1];
  var fSeasState = useState("All");
  var fSeas = fSeasState[0], setFSeas = fSeasState[1];
  var tabState = useState("overview");
  var tab = tabState[0], setTab = tabState[1];
  var showNewState = useState(false);
  var showNew = showNewState[0], setShowNew = showNewState[1];
  var nThState = useState({name:"",description:"",aesthetic:"",season:"",status:"Concept",engagementNotes:"",retailers:[],categories:[],products:[]});
  var nTh = nThState[0], setNTh = nThState[1];
  var predictingState = useState(false);
  var predicting = predictingState[0], setPredicting = predictingState[1];
  var predState = useState(null);
  var pred = predState[0], setPred = predState[1];
  var nProdState = useState({name:"",retailer:"",category:"",priceRange:"",notes:""});
  var nProd = nProdState[0], setNProd = nProdState[1];
  var showGenState = useState(false);
  var showGen = showGenState[0], setShowGen = showGenState[1];
  var gSeedState = useState("");
  var gSeed = gSeedState[0], setGSeed = gSeedState[1];
  var genningState = useState(false);
  var genning = genningState[0], setGenning = genningState[1];
  var gResState = useState(null);
  var gRes = gResState[0], setGRes = gResState[1];
  var showAddState = useState(false);
  var showAdd = showAddState[0], setShowAdd = showAddState[1];
  var cLinksState = useState(["","",""]);
  var cLinks = cLinksState[0], setCLinks = cLinksState[1];
  var analyzingState = useState(false);
  var analyzing = analyzingState[0], setAnalyzing = analyzingState[1];
  var aPctState = useState(0);
  var aPct = aPctState[0], setAPct = aPctState[1];
  var aLabelState = useState("");
  var aLabel = aLabelState[0], setALabel = aLabelState[1];
  var aErrState = useState("");
  var aErr = aErrState[0], setAErr = aErrState[1];
  var showReviewState = useState(false);
  var showReview = showReviewState[0], setShowReview = showReviewState[1];
  var reviewDocState = useState(null);
  var reviewDoc = reviewDocState[0], setReviewDoc = reviewDocState[1];
  var showPickerState = useState(false);
  var showPicker = showPickerState[0], setShowPicker = showPickerState[1];

  var nid = useRef(20);
  var npid = useRef(100);

  var act = creators.find(function(c) { return c.id === activeId; }) || null;
  var themes = act ? act.themes : [];
  var aCats = (act && act.customCategories) ? act.customCategories : DEFAULT_CATS;
  var aRets = (act && act.customRetailers) ? act.customRetailers : DEFAULT_RETS;
  var filt = themes.filter(function(t) { return (fStat === "All" || t.status === fStat) && (fSeas === "All" || t.season === fSeas || t.season === "Year-round"); });
  var tProds = themes.reduce(function(a, t) { return a + t.products.length; }, 0);

  // Load with full error protection
  useEffect(function() {
    (async function() {
      try {
        var sv = await sGet(SK_C);
        var ai = await sGet(SK_A);
        if (sv && Array.isArray(sv) && sv.length > 0) {
          var mig = sv.map(function(c) {
            return Object.assign({}, c, {
              customCategories: c.customCategories || DEFAULT_CATS,
              customRetailers: c.customRetailers || DEFAULT_RETS,
              themes: (c.themes || []).map(function(t) {
                return Object.assign({}, t, {
                  products: (t.products || []).map(function(p, i) {
                    return Object.assign({}, p, {id: (typeof p.id === "number" && !isNaN(p.id)) ? p.id : i + 1});
                  })
                });
              })
            });
          });
          setCreators(mig);
          setActiveId(ai || mig[0].id);
          var tids = []; var pids = [];
          mig.forEach(function(c) { (c.themes || []).forEach(function(t) { if (typeof t.id === "number" && !isNaN(t.id)) tids.push(t.id); (t.products || []).forEach(function(p) { if (typeof p.id === "number" && !isNaN(p.id)) pids.push(p.id); }); }); });
          nid.current = tids.length > 0 ? Math.max.apply(null, tids) + 1 : 20;
          npid.current = pids.length > 0 ? Math.max.apply(null, pids) + 1 : 100;
        } else {
          setCreators([MALEYA]);
          setActiveId("maleya");
        }
      } catch(e) {
        console.error("Load failed, using defaults:", e);
        await sClear();
        setCreators([MALEYA]);
        setActiveId("maleya");
      }
      setLoaded(true);
    })();
  }, []);

  // Save
  useEffect(function() {
    if (!loaded || creators.length === 0) return;
    var n = new Date().toLocaleString();
    setLastSaved(n);
    sSet(SK_C, creators);
    sSet(SK_A, activeId);
  }, [creators, activeId, loaded]);

  function upAct(fn) { setCreators(function(cs) { return cs.map(function(c) { return c.id === activeId ? fn(c) : c; }); }); }
  function setTh(fn) { upAct(function(c) { return Object.assign({}, c, {themes: typeof fn === "function" ? fn(c.themes) : fn}); }); }

  async function doAnalyze() {
    var lks = cLinks.filter(function(l) { return l.trim(); });
    if (!lks.length) return;
    setAnalyzing(true); setAErr(""); setAPct(5); setALabel("Starting research...");
    try {
      setAPct(10); setALabel("Scanning platforms and identity...");
      var research = await researchCreator(lks);
      setAPct(50); setALabel("Building analysis document...");
      var doc = await synthesizeDoc(research);
      setAPct(90); setALabel("Finalizing...");
      if (!doc || !doc.name) { setAErr("Could not complete. Try different links."); setAnalyzing(false); setAPct(0); return; }
      setAPct(100); setALabel("Ready for review");
      setReviewDoc(doc); setShowAdd(false); setShowReview(true); setAnalyzing(false); setAPct(0);
    } catch(e) { console.error(e); setAErr("Error: " + e.message); setAnalyzing(false); setAPct(0); }
  }

  function approveDoc() {
    if (!reviewDoc) return;
    var pd = reviewDoc.profileData || {};
    var id = "c-" + Date.now();
    var ths = (pd.suggestedThemes || []).map(function(t) {
      return Object.assign({}, t, {id:nid.current++, status:"Concept", sentimentReasoning:t.reasoning||"", engagementNotes:"",
        products:(t.products||[]).map(function(pr) { return Object.assign({}, pr, {id:npid.current++, notes:""}); })
      });
    });
    var nc = {id:id, name:reviewDoc.name, handle:reviewDoc.handle||"", tagline:reviewDoc.tagline||"",
      summary:pd.summary||"", keyInsight:pd.keyInsight||"", platforms:pd.platforms||[], retailers:pd.retailers||[],
      contentPillars:pd.contentPillars||[], audienceContext:pd.audienceContext||"",
      customCategories:pd.customCategories||DEFAULT_CATS, customRetailers:pd.customRetailers||DEFAULT_RETS, themes:ths};
    setCreators(function(cs) { return cs.concat([nc]); });
    setActiveId(id); setShowReview(false); setReviewDoc(null); setCLinks(["","",""]); setTab("overview");
  }

  function switchC(id) { setActiveId(id); setShowPicker(false); setExpTh(null); setFStat("All"); setFSeas("All"); setTab("overview"); }
  function removeC(id) { setCreators(function(cs) { if (cs.length <= 1) return cs; var rem = cs.filter(function(c) { return c.id !== id; }); if (activeId === id) setActiveId(rem[0] ? rem[0].id : null); return rem; }); }
  async function doPredict() { if (!nTh.name || !nTh.aesthetic || !act) return; setPredicting(true); setPred(null); var r = await predictSent(nTh.name, nTh.aesthetic, act.audienceContext); setPred(r); setPredicting(false); }
  function addTheme() { setTh(function(ts) { return ts.concat([Object.assign({}, nTh, {id:nid.current++, products:[], sentimentScore:pred?pred.score:70, sentimentReasoning:pred?pred.reasoning:""})]); }); setShowNew(false); setNTh({name:"",description:"",aesthetic:"",season:"",status:"Concept",engagementNotes:"",retailers:[],categories:[],products:[]}); setPred(null); }
  function impConcept(c) { var ps = (c.products||[]).map(function(p) { return Object.assign({}, p, {id:npid.current++, notes:""}); }); setTh(function(ts) { return ts.concat([{id:nid.current++, name:c.name, description:c.trendContext||"", aesthetic:c.aesthetic, season:c.season||"", status:"Concept", sentimentScore:c.score, sentimentReasoning:c.reasoning, engagementNotes:c.trendContext||"", retailers:c.retailers||[], categories:c.categories||[], products:ps}]); }); setShowGen(false); setGRes(null); setGSeed(""); }
  async function doGen() { if (!act) return; setGenning(true); setGRes(null); var r = await genConcept(gSeed, act.audienceContext, themes); if (r && r.concepts && r.concepts.length) setGRes(r.concepts[0]); else if (r && r.name) setGRes(r); else setGRes(false); setGenning(false); }
  function saveTh(t) { setTh(function(ts) { return ts.map(function(x) { return x.id === t.id ? t : x; }); }); setEditTh(null); }
  function delTh(id) { setTh(function(ts) { return ts.filter(function(t) { return t.id !== id; }); }); if (expTh === id) setExpTh(null); }
  function addProd(tid) { setTh(function(ts) { return ts.map(function(t) { return t.id === tid ? Object.assign({}, t, {products:t.products.concat([Object.assign({}, nProd, {id:npid.current++})])}) : t; }); }); setNProd({name:"",retailer:aRets[0]||"Amazon",category:"",priceRange:"",notes:""}); setEditProd(null); }
  function remProd(tid, pid) { setTh(function(ts) { return ts.map(function(t) { return t.id === tid ? Object.assign({}, t, {products:t.products.filter(function(p) { return p.id !== pid; })}) : t; }); }); }
  async function doReset() { await sClear(); setCreators([MALEYA]); setActiveId("maleya"); setTab("overview"); }

  if (!loaded) return <div style={{minHeight:"100vh",background:"#06050e",display:"flex",alignItems:"center",justifyContent:"center",gap:12}}>
    <Spin/><span style={{color:"rgba(255,255,255,0.4)"}}>Loading...</span>
    <style>{"\n@keyframes dsp { to { transform: rotate(360deg); } }\n"}</style>
  </div>;
  if (!act) return <div style={{minHeight:"100vh",background:"#06050e",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:16}}>
    <p style={{color:"rgba(255,255,255,0.4)"}}>No creator loaded.</p>
    <button onClick={doReset} style={BP}>Reset to Defaults</button>
    <style>{"\n@keyframes dsp { to { transform: rotate(360deg); } }\n"}</style>
  </div>;

  return <div style={{minHeight:"100vh",background:"#06050e",color:"#e2e8f0",fontFamily:"Inter,sans-serif",position:"relative",overflow:"hidden"}}>
    <style>{"\n@keyframes dsp { to { transform: rotate(360deg); } }\n"}</style>
    <div style={{position:"fixed",top:-200,left:-200,width:600,height:600,borderRadius:"50%",background:"radial-gradient(circle,rgba(120,60,200,0.15),transparent 70%)",pointerEvents:"none",zIndex:0}}/>
    <div style={{position:"fixed",bottom:-300,right:-200,width:700,height:700,borderRadius:"50%",background:"radial-gradient(circle,rgba(80,40,180,0.1),transparent 70%)",pointerEvents:"none",zIndex:0}}/>
    <div style={{position:"relative",zIndex:1}}>

    {/* Header */}
    <div style={{padding:"24px 32px",borderBottom:"1px solid rgba(255,255,255,0.06)",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:16,backdropFilter:"blur(12px)",background:"rgba(255,255,255,0.02)"}}>
      <div>
        <div style={{fontSize:10,fontWeight:600,color:"#a78bfa",letterSpacing:"0.14em",textTransform:"uppercase",marginBottom:4}}>Digital Storefronts</div>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <h1 style={{fontSize:28,fontWeight:700,margin:0,color:"#f8fafc"}}>{act.name}</h1>
          <button onClick={function(){setShowPicker(true)}} style={Object.assign({},BG,{fontSize:10,padding:"4px 10px",color:"#a78bfa"})}>Switch</button>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:12,marginTop:2}}>
          <span style={{fontSize:13,color:"rgba(255,255,255,0.35)"}}>{act.handle}</span>
          {lastSaved && <span style={{fontSize:10,color:"rgba(255,255,255,0.2)",padding:"2px 8px",background:"rgba(255,255,255,0.04)",borderRadius:6}}>Saved {lastSaved}</span>}
        </div>
      </div>
      <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
        <button onClick={function(){setShowGen(true);setGRes(null);setGSeed("")}} style={Object.assign({},BP,{background:"linear-gradient(135deg,rgba(168,130,255,0.6),rgba(120,90,220,0.8))"})}>{"\u2726"} Generate</button>
        <button onClick={function(){setShowNew(true);setPred(null)}} style={BP}>+ New Theme</button>
      </div>
    </div>

    {/* Tabs */}
    <div style={{padding:"0 32px",borderBottom:"1px solid rgba(255,255,255,0.06)",display:"flex",background:"rgba(255,255,255,0.01)"}}>
      {[["overview","Creator Overview"],["themes","Storefront Themes"],["sentiment","Sentiment"]].map(function(x) {
        return <button key={x[0]} onClick={function(){setTab(x[0])}} style={{padding:"14px 22px",background:"none",border:"none",borderBottom:tab===x[0]?"2px solid #a78bfa":"2px solid transparent",color:tab===x[0]?"#f1f5f9":"rgba(255,255,255,0.3)",fontSize:13,fontWeight:600,cursor:"pointer"}}>{x[1]}</button>;
      })}
    </div>

    <div style={{padding:"28px 32px",maxWidth:1200}}>

    {/* OVERVIEW */}
    {tab === "overview" && <>
      <GC style={{marginBottom:20,borderLeft:"3px solid rgba(168,130,255,0.4)"}}>
        <div style={{fontSize:10,fontWeight:600,color:"#a78bfa",textTransform:"uppercase",marginBottom:8}}>Creator Snapshot</div>
        <p style={{fontSize:14,color:"rgba(255,255,255,0.7)",lineHeight:1.7,margin:"0 0 12px"}}>{act.summary}</p>
        {act.keyInsight && <p style={{fontSize:13,color:"rgba(168,130,255,0.7)",lineHeight:1.6,margin:0,fontStyle:"italic"}}>{act.keyInsight}</p>}
      </GC>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:12,marginBottom:24}}>
        {[{l:"Themes",v:themes.length},{l:"Products",v:tProds},{l:"Platforms",v:(act.platforms||[]).length}].map(function(k,i) {
          return <GC key={i} style={{padding:16,textAlign:"center"}}><div style={{fontSize:10,color:"rgba(255,255,255,0.3)",fontWeight:600,textTransform:"uppercase"}}>{k.l}</div><div style={{fontSize:26,fontWeight:700,color:"#f1f5f9",marginTop:4}}>{k.v}</div></GC>;
        })}
      </div>
      {(act.platforms||[]).length > 0 && <GC style={{marginBottom:20}}>
        <h3 style={{fontSize:12,fontWeight:600,color:"rgba(255,255,255,0.35)",margin:"0 0 16px",textTransform:"uppercase"}}>Platforms</h3>
        <div style={{display:"grid",gap:8}}>{act.platforms.map(function(p,i) {
          return <div key={i} style={{display:"grid",gridTemplateColumns:"140px 90px 1fr",gap:12,alignItems:"center",padding:"10px 14px",background:"rgba(255,255,255,0.03)",borderRadius:10,fontSize:13}}>
            <span style={{color:"#e2e8f0",fontWeight:600}}>{p.name}</span>
            <span style={{color:"#a78bfa",fontWeight:600,fontSize:12}}>{p.reach}</span>
            <span style={{color:"rgba(255,255,255,0.4)",fontSize:12}}>{p.role}</span>
          </div>;
        })}</div>
      </GC>}
      {(act.retailers||[]).length > 0 && <GC style={{marginBottom:20}}>
        <h3 style={{fontSize:12,fontWeight:600,color:"rgba(255,255,255,0.35)",margin:"0 0 16px",textTransform:"uppercase"}}>Retailer Ecosystem</h3>
        <div style={{display:"grid",gap:8}}>{act.retailers.map(function(r,i) {
          return <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 16px",background:"rgba(255,255,255,0.03)",borderRadius:10}}>
            <div style={{minWidth:100}}><div style={{fontSize:14,fontWeight:600,color:"#e2e8f0"}}>{r.name}</div><Pill label={r.type} color={r.type==="Primary"?"#a78bfa":"rgba(255,255,255,0.5)"} bg={r.type==="Primary"?"rgba(168,130,255,0.15)":"rgba(255,255,255,0.05)"}/></div>
            <div style={{fontSize:12,color:"rgba(255,255,255,0.4)",lineHeight:1.5}}>{r.note}</div>
          </div>;
        })}</div>
      </GC>}
      {(act.contentPillars||[]).length > 0 && <GC>
        <h3 style={{fontSize:12,fontWeight:600,color:"rgba(255,255,255,0.35)",margin:"0 0 16px",textTransform:"uppercase"}}>Content Pillars</h3>
        <div style={{display:"grid",gap:10}}>{act.contentPillars.map(function(p,i) {
          return <div key={i} style={{padding:"14px 16px",background:"rgba(255,255,255,0.03)",borderRadius:10}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:4}}><span style={{fontSize:14,fontWeight:600,color:"#e2e8f0"}}>{p.name}</span><Stars r={p.rating}/></div>
            <div style={{fontSize:12,color:"rgba(255,255,255,0.4)",lineHeight:1.5}}>{p.desc}</div>
          </div>;
        })}</div>
      </GC>}
    </>}

    {/* THEMES */}
    {tab === "themes" && <>
      <div style={{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap",alignItems:"center"}}>
        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>{["All"].concat(STATUSES).map(function(s) {
          return <button key={s} onClick={function(){setFStat(s)}} style={Object.assign({},BG,fStat===s?{background:"rgba(168,130,255,0.12)",color:"#c4b5fd",borderColor:"rgba(168,130,255,0.3)"}:{})}>{s}</button>;
        })}</div>
        <select value={fSeas} onChange={function(e){setFSeas(e.target.value)}} style={{padding:"7px 12px",borderRadius:10,border:"1px solid rgba(255,255,255,0.1)",background:"rgba(255,255,255,0.04)",color:"rgba(255,255,255,0.5)",fontSize:12}}>
          <option value="All">All Seasons</option>
          {["Spring","Summer","Spring/Summer","Fall","Fall/Winter","Winter","Winter/Holiday","Year-round"].map(function(s) { return <option key={s} value={s}>{s}</option>; })}
        </select>
        <div style={{marginLeft:"auto",display:"flex",gap:6}}>
          <button onClick={function(){setView("grid")}} style={Object.assign({},BG,view==="grid"?{borderColor:"rgba(168,130,255,0.3)",color:"#c4b5fd"}:{})}>Grid</button>
          <button onClick={function(){setView("list")}} style={Object.assign({},BG,view==="list"?{borderColor:"rgba(168,130,255,0.3)",color:"#c4b5fd"}:{})}>List</button>
        </div>
      </div>
      <div style={{display:view==="grid"?"grid":"flex",gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))",flexDirection:"column",gap:16}}>
        {filt.map(function(th) {
          return <GC key={th.id} hover style={{cursor:"default",position:"relative"}}>
            <div style={{position:"absolute",top:18,right:18}}><span style={{fontSize:10,fontWeight:700,padding:"3px 10px",borderRadius:20,background:(STCOL[th.status]||"#94a3b8")+"15",color:STCOL[th.status],textTransform:"uppercase"}}>{th.status}</span></div>
            <div onClick={function(){setExpTh(expTh===th.id?null:th.id)}} style={{cursor:"pointer"}}>
              <div style={{fontSize:10,color:"#a78bfa",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:4}}>{th.season}</div>
              <h3 style={{fontSize:18,fontWeight:700,color:"#f1f5f9",margin:"0 0 6px",paddingRight:80}}>{th.name}</h3>
              <p style={{fontSize:12,color:"rgba(255,255,255,0.35)",lineHeight:1.5,margin:"0 0 12px"}}>{th.description}</p>
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:12}}>
              {(th.retailers||[]).map(function(r) { return <Pill key={r} label={r} color="#a78bfa" bg="rgba(168,130,255,0.1)" bc="rgba(168,130,255,0.15)"/>; })}
              {(th.categories||[]).slice(0,3).map(function(c) { return <Pill key={c} label={c}/>; })}
            </div>
            <div style={{marginBottom:8}}><div style={{fontSize:10,color:"rgba(255,255,255,0.25)",fontWeight:600,textTransform:"uppercase",marginBottom:4}}>Audience Fit</div><SBar score={th.sentimentScore}/></div>
            <div style={{fontSize:12,color:"rgba(255,255,255,0.25)"}}>{th.products.length} product{th.products.length !== 1 ? "s" : ""}</div>
            {expTh === th.id && <div style={{marginTop:18,paddingTop:18,borderTop:"1px solid rgba(255,255,255,0.06)"}}>
              {th.aesthetic && <div style={{marginBottom:14}}><div style={{fontSize:10,color:"rgba(255,255,255,0.25)",fontWeight:600,textTransform:"uppercase",marginBottom:4}}>Aesthetic</div><div style={{fontSize:13,color:"rgba(255,255,255,0.5)",fontStyle:"italic"}}>{th.aesthetic}</div></div>}
              {th.sentimentReasoning && <div style={{marginBottom:14,padding:"10px 14px",background:"rgba(168,130,255,0.06)",borderRadius:10,border:"1px solid rgba(168,130,255,0.1)"}}><div style={{fontSize:10,color:"#a78bfa",fontWeight:600,textTransform:"uppercase",marginBottom:4}}>AI Analysis</div><div style={{fontSize:12,color:"rgba(255,255,255,0.5)",lineHeight:1.6}}>{th.sentimentReasoning}</div></div>}
              <div style={{marginBottom:12}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                  <div style={{fontSize:10,color:"rgba(255,255,255,0.25)",fontWeight:600,textTransform:"uppercase"}}>Products ({th.products.length})</div>
                  <button onClick={function(e){e.stopPropagation();setNProd({name:"",retailer:aRets[0]||"Amazon",category:"",priceRange:"",notes:""});setEditProd(th.id)}} style={Object.assign({},BG,{fontSize:11,padding:"4px 10px"})}>+ Add</button>
                </div>
                {th.products.length > 0 ? <div style={{display:"grid",gap:6}}>{th.products.map(function(p) {
                  return <div key={p.id} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 12px",background:"rgba(255,255,255,0.03)",borderRadius:8,fontSize:12,flexWrap:"wrap"}}>
                    <div style={{flex:1,minWidth:120}}><span style={{color:"#e2e8f0",fontWeight:500}}>{p.name}</span></div>
                    <Pill label={p.retailer} color="#a78bfa" bg="rgba(168,130,255,0.08)"/>
                    <span style={{color:"rgba(255,255,255,0.3)",fontSize:11}}>{p.priceRange}</span>
                    <button onClick={function(e){e.stopPropagation();remProd(th.id,p.id)}} style={{background:"none",border:"none",color:"rgba(255,255,255,0.2)",cursor:"pointer",fontSize:14}}>x</button>
                  </div>;
                })}</div> : <div style={{fontSize:12,color:"rgba(255,255,255,0.15)",fontStyle:"italic"}}>No products yet</div>}
              </div>
              <div style={{display:"flex",gap:8,marginTop:16}}>
                <button onClick={function(e){e.stopPropagation();setEditTh(Object.assign({},th))}} style={BP}>Edit</button>
                <button onClick={function(e){e.stopPropagation();delTh(th.id)}} style={Object.assign({},BG,{color:"#f87171"})}>Delete</button>
              </div>
            </div>}
          </GC>;
        })}
      </div>
      {filt.length === 0 && <div style={{textAlign:"center",padding:60,color:"rgba(255,255,255,0.15)"}}>{themes.length === 0 ? "No themes yet" : "No matches"}</div>}
    </>}

    {/* SENTIMENT */}
    {tab === "sentiment" && <GC>
      <h3 style={{fontSize:12,fontWeight:600,color:"rgba(255,255,255,0.35)",margin:"0 0 16px",textTransform:"uppercase"}}>Sentiment by Theme</h3>
      {themes.length > 0 ? <div style={{display:"grid",gap:14}}>{themes.slice().sort(function(a,b){return b.sentimentScore-a.sentimentScore}).map(function(t) {
        return <div key={t.id} style={{display:"grid",gridTemplateColumns:"200px 1fr",gap:16,alignItems:"start",padding:16,background:"rgba(255,255,255,0.03)",borderRadius:12}}>
          <div><div style={{fontSize:15,fontWeight:600,color:"#f1f5f9"}}>{t.name}</div><div style={{fontSize:11,color:"rgba(255,255,255,0.25)",marginTop:2}}>{t.season}</div><div style={{marginTop:8}}><SBar score={t.sentimentScore}/></div></div>
          <div style={{fontSize:12,color:"rgba(255,255,255,0.4)",lineHeight:1.6}}>{t.sentimentReasoning || "No analysis"}</div>
        </div>;
      })}</div> : <div style={{textAlign:"center",padding:30,color:"rgba(255,255,255,0.2)"}}>Add themes to see sentiment</div>}
    </GC>}

    </div>

    {/* MODALS */}

    {/* Creator Picker */}
    <Mdl open={showPicker} onClose={function(){setShowPicker(false)}} title="Switch Creator" width={480}>
      <div style={{display:"grid",gap:10,marginBottom:16}}>{creators.map(function(c) {
        return <div key={c.id} onClick={function(){switchC(c.id)}} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 18px",background:c.id===activeId?"rgba(168,130,255,0.1)":"rgba(255,255,255,0.03)",border:c.id===activeId?"1px solid rgba(168,130,255,0.3)":"1px solid rgba(255,255,255,0.06)",borderRadius:12,cursor:"pointer"}}>
          <div><div style={{fontSize:15,fontWeight:600,color:"#f1f5f9"}}>{c.name}</div><div style={{fontSize:12,color:"rgba(255,255,255,0.35)"}}>{c.themes.length} themes</div></div>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            {c.id === activeId && <Pill label="Active" color="#a78bfa" bg="rgba(168,130,255,0.15)"/>}
            {creators.length > 1 && <button onClick={function(e){e.stopPropagation();removeC(c.id)}} style={{background:"none",border:"none",color:"rgba(255,255,255,0.2)",cursor:"pointer",fontSize:16}}>x</button>}
          </div>
        </div>;
      })}</div>
      <button onClick={function(){setShowPicker(false);setShowAdd(true);setAErr("");setAPct(0)}} style={Object.assign({},BP,{width:"100%"})}>+ Analyze New Creator</button>
    </Mdl>

    {/* Add Creator */}
    <Mdl open={showAdd} onClose={function(){if(!analyzing){setShowAdd(false);setAErr("")}}} title="Analyze New Creator" width={560}>
      <p style={{fontSize:13,color:"rgba(255,255,255,0.45)",lineHeight:1.6,margin:"0 0 20px"}}>Paste social links. AI runs multi-step deep research, then presents an analysis for your review.</p>
      {["Social Link 1 (Primary)","Social Link 2 (Optional)","Social Link 3 (Optional)"].map(function(l,i) {
        return <Fld key={i} label={l} value={cLinks[i]} onChange={function(v){var n=cLinks.slice();n[i]=v;setCLinks(n)}} placeholder={i===0?"https://tiktok.com/@creator":"Additional link..."}/>;
      })}
      {analyzing ? <div style={{padding:"20px 0"}}><ProgressBar pct={aPct} label={aLabel}/><div style={{display:"flex",alignItems:"center",gap:10,justifyContent:"center"}}><Spin/><span style={{fontSize:12,color:"rgba(255,255,255,0.4)"}}>{aLabel}</span></div></div> :
      <div>{aErr && <div style={{fontSize:12,color:"#f87171",marginBottom:12}}>{aErr}</div>}<div style={{display:"flex",gap:10,marginTop:10}}><button onClick={doAnalyze} disabled={!cLinks.some(function(l){return l.trim()})} style={Object.assign({},BP,{opacity:cLinks.some(function(l){return l.trim()})?1:0.4})}>Analyze Creator</button><button onClick={function(){setShowAdd(false);setAErr("")}} style={BG}>Cancel</button></div></div>}
    </Mdl>

    {/* Review Doc */}
    <Mdl open={showReview} onClose={function(){setShowReview(false);setReviewDoc(null)}} title={reviewDoc ? "Analysis: " + reviewDoc.name : "Review"} width={700}>
      {reviewDoc && <div>
        <div style={{marginBottom:20,padding:"14px 18px",background:"rgba(168,130,255,0.06)",borderRadius:12,border:"1px solid rgba(168,130,255,0.1)"}}>
          <div style={{fontSize:11,color:"#a78bfa",fontWeight:600,textTransform:"uppercase",marginBottom:4}}>Review before building dashboard</div>
          <div style={{fontSize:12,color:"rgba(255,255,255,0.4)"}}>This analysis powers the sentiment predictor and concept generator.</div>
        </div>
        {(reviewDoc.sections || []).map(function(sec, i) {
          return <div key={i} style={{marginBottom:20}}>
            <h3 style={{fontSize:14,fontWeight:600,color:"#f1f5f9",margin:"0 0 10px"}}>{sec.title}</h3>
            <div style={{display:"grid",gap:6}}>{(sec.bullets || []).map(function(b, j) {
              return <div key={j} style={{display:"flex",gap:10,padding:"8px 14px",background:"rgba(255,255,255,0.03)",borderRadius:8,fontSize:13,color:"rgba(255,255,255,0.6)",lineHeight:1.6}}>
                <span style={{color:"#a78bfa",flexShrink:0}}>{"\u2022"}</span><span>{b}</span>
              </div>;
            })}</div>
          </div>;
        })}
        <div style={{display:"flex",gap:10,marginTop:24,paddingTop:20,borderTop:"1px solid rgba(255,255,255,0.06)"}}>
          <button onClick={approveDoc} style={Object.assign({},BP,{fontSize:14,padding:"11px 28px"})}>Approve & Build Dashboard</button>
          <button onClick={function(){setShowReview(false);setReviewDoc(null)}} style={BG}>Cancel</button>
        </div>
      </div>}
    </Mdl>

    {/* Generator */}
    <Mdl open={showGen} onClose={function(){setShowGen(false);setGRes(null)}} title={"\u2726 Concept Generator"} width={700}>
      <p style={{fontSize:13,color:"rgba(255,255,255,0.45)",lineHeight:1.6,margin:"0 0 16px"}}>Generate a curated product collection for {act.name}.</p>
      <Fld label="Creative Seed (Optional)" value={gSeed} onChange={setGSeed} placeholder='e.g., "gaming setup", "date night"...'/>
      <div style={{display:"flex",justifyContent:"flex-end",marginBottom:20}}>
        <button onClick={doGen} disabled={genning} style={Object.assign({},BP,{opacity:genning?0.5:1})}>{genning ? "Generating..." : "\u2726 Generate"}</button>
      </div>
      {genning && <div style={{display:"flex",alignItems:"center",gap:12,padding:30,justifyContent:"center"}}><Spin/><span style={{fontSize:13,color:"rgba(255,255,255,0.4)"}}>Analyzing...</span></div>}
      {gRes && gRes !== false && !genning && (function() {
        var c = gRes, sc = c.score >= 85 ? "#10b981" : c.score >= 70 ? "#60a5fa" : c.score >= 50 ? "#f59e0b" : "#ef4444";
        return <div style={{padding:22,background:"rgba(255,255,255,0.03)",borderRadius:14,border:"1px solid rgba(255,255,255,0.08)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
            <div style={{flex:1}}><h4 style={{fontSize:20,fontWeight:700,color:"#f1f5f9",margin:"0 0 6px"}}>{c.name}</h4><p style={{fontSize:13,color:"rgba(255,255,255,0.55)",lineHeight:1.7,margin:0,fontStyle:"italic"}}>{c.aesthetic}</p></div>
            <div style={{textAlign:"right",marginLeft:20}}><div style={{fontSize:36,fontWeight:700,color:sc}}>{c.score}</div><div style={{fontSize:10,color:sc,fontWeight:600}}>{c.label}</div></div>
          </div>
          <div style={{marginBottom:16}}><SBar score={c.score}/></div>
          <div style={{fontSize:13,color:"rgba(255,255,255,0.5)",lineHeight:1.7,marginBottom:14}}>{c.reasoning}</div>
          {c.trendContext && <div style={{marginBottom:14,padding:"12px 16px",background:"rgba(168,130,255,0.05)",borderRadius:10,border:"1px solid rgba(168,130,255,0.1)"}}><div style={{fontSize:10,color:"#a78bfa",fontWeight:600,textTransform:"uppercase",marginBottom:6}}>Trend Context</div><div style={{fontSize:13,color:"rgba(255,255,255,0.5)",lineHeight:1.7}}>{c.trendContext}</div></div>}
          {c.products && c.products.length > 0 && <div style={{marginBottom:18}}><div style={{fontSize:10,color:"rgba(255,255,255,0.25)",fontWeight:600,textTransform:"uppercase",marginBottom:8}}>Products</div><div style={{display:"grid",gap:6}}>{c.products.map(function(p,j) {
            return <div key={j} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 12px",background:"rgba(255,255,255,0.03)",borderRadius:8,fontSize:12}}><span style={{color:"#e2e8f0",fontWeight:500,flex:1}}>{p.name}</span><Pill label={p.retailer} color="rgba(255,255,255,0.5)" bg="rgba(255,255,255,0.04)"/><span style={{color:"rgba(255,255,255,0.3)",fontSize:11}}>{p.priceRange}</span></div>;
          })}</div></div>}
          <button onClick={function(){impConcept(c)}} style={BP}>Import as Theme</button>
        </div>;
      })()}
      {gRes === false && !genning && <div style={{textAlign:"center",padding:30,color:"rgba(255,255,255,0.3)"}}><button onClick={doGen} style={BP}>Retry</button></div>}
      {gRes === null && !genning && <div style={{textAlign:"center",padding:30,color:"rgba(255,255,255,0.15)"}}><div style={{fontSize:32,marginBottom:8}}>{"\u2726"}</div><div style={{fontSize:13}}>Generate to discover a concept</div></div>}
    </Mdl>

    {/* New Theme */}
    <Mdl open={showNew} onClose={function(){setShowNew(false);setPred(null)}} title="New Theme" width={660}>
      <Fld label="Theme Name" value={nTh.name} onChange={function(v){setNTh(Object.assign({},nTh,{name:v}))}} placeholder="e.g., Resort Vacation Edit"/>
      <Fld label="Aesthetic Direction" value={nTh.aesthetic} onChange={function(v){setNTh(Object.assign({},nTh,{aesthetic:v}))}} textarea placeholder="Mood, colors, products..."/>
      <div style={{marginBottom:20,padding:"16px 18px",background:"rgba(168,130,255,0.06)",borderRadius:12,border:"1px solid rgba(168,130,255,0.12)"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:pred?14:0}}>
          <div><div style={{fontSize:11,fontWeight:700,color:"#a78bfa",textTransform:"uppercase"}}>AI Sentiment Predictor</div></div>
          <button onClick={doPredict} disabled={!nTh.name||!nTh.aesthetic||predicting} style={Object.assign({},BP,{opacity:(!nTh.name||!nTh.aesthetic||predicting)?0.4:1,fontSize:12,padding:"8px 16px"})}>{predicting?"Analyzing...":"Predict"}</button>
        </div>
        {predicting && <div style={{display:"flex",alignItems:"center",gap:10,paddingTop:12}}><Spin/><span style={{fontSize:12,color:"rgba(255,255,255,0.4)"}}>Analyzing...</span></div>}
        {pred && !predicting && <div>
          <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:12}}>
            <div style={{fontSize:36,fontWeight:700,color:pred.score>=85?"#10b981":pred.score>=70?"#60a5fa":"#f59e0b"}}>{pred.score}</div>
            <div style={{flex:1}}><div style={{fontSize:13,fontWeight:600,color:"#e2e8f0",marginBottom:4}}>Fit: {pred.label}</div><SBar score={pred.score}/></div>
          </div>
          <div style={{fontSize:12,color:"rgba(255,255,255,0.5)",lineHeight:1.6,marginBottom:10}}>{pred.reasoning}</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            <div style={{padding:"8px 12px",background:"rgba(16,185,129,0.08)",borderRadius:8,border:"1px solid rgba(16,185,129,0.15)"}}><div style={{fontSize:10,fontWeight:600,color:"#10b981",textTransform:"uppercase",marginBottom:3}}>Opportunity</div><div style={{fontSize:11,color:"rgba(255,255,255,0.5)"}}>{pred.opportunities}</div></div>
            <div style={{padding:"8px 12px",background:"rgba(248,113,113,0.06)",borderRadius:8,border:"1px solid rgba(248,113,113,0.12)"}}><div style={{fontSize:10,fontWeight:600,color:"#f87171",textTransform:"uppercase",marginBottom:3}}>Risk</div><div style={{fontSize:11,color:"rgba(255,255,255,0.5)"}}>{pred.risks}</div></div>
          </div>
        </div>}
      </div>
      <Fld label="Description" value={nTh.description} onChange={function(v){setNTh(Object.assign({},nTh,{description:v}))}} textarea placeholder="Summary..."/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
        <Fld label="Season" value={nTh.season} onChange={function(v){setNTh(Object.assign({},nTh,{season:v}))}} placeholder="Spring/Summer"/>
        <div style={{marginBottom:16}}><label style={LS}>Status</label><select value={nTh.status} onChange={function(e){setNTh(Object.assign({},nTh,{status:e.target.value}))}} style={IS}>{STATUSES.map(function(s){return <option key={s} value={s}>{s}</option>})}</select></div>
      </div>
      <Chips label="Retailers" options={aRets} selected={nTh.retailers} onChange={function(v){setNTh(Object.assign({},nTh,{retailers:v}))}}/>
      <Chips label="Categories" options={aCats} selected={nTh.categories} onChange={function(v){setNTh(Object.assign({},nTh,{categories:v}))}}/>
      <div style={{display:"flex",gap:10,marginTop:22}}>
        <button onClick={addTheme} disabled={!nTh.name} style={Object.assign({},BP,{opacity:nTh.name?1:0.4})}>Create{pred?" ("+pred.score+")":""}</button>
        <button onClick={function(){setShowNew(false);setPred(null)}} style={BG}>Cancel</button>
      </div>
    </Mdl>

    {/* Edit Theme */}
    <Mdl open={!!editTh} onClose={function(){setEditTh(null)}} title="Edit Theme" width={640}>
      {editTh && <>
        <Fld label="Name" value={editTh.name} onChange={function(v){setEditTh(Object.assign({},editTh,{name:v}))}}/>
        <Fld label="Description" value={editTh.description} onChange={function(v){setEditTh(Object.assign({},editTh,{description:v}))}} textarea/>
        <Fld label="Aesthetic" value={editTh.aesthetic} onChange={function(v){setEditTh(Object.assign({},editTh,{aesthetic:v}))}} textarea/>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <Fld label="Season" value={editTh.season} onChange={function(v){setEditTh(Object.assign({},editTh,{season:v}))}}/>
          <div style={{marginBottom:16}}><label style={LS}>Status</label><select value={editTh.status} onChange={function(e){setEditTh(Object.assign({},editTh,{status:e.target.value}))}} style={IS}>{STATUSES.map(function(s){return <option key={s} value={s}>{s}</option>})}</select></div>
        </div>
        <div style={{marginBottom:16}}><label style={LS}>Sentiment: {editTh.sentimentScore}</label><input type="range" min={0} max={100} value={editTh.sentimentScore} onChange={function(e){setEditTh(Object.assign({},editTh,{sentimentScore:parseInt(e.target.value)}))}} style={{width:"100%",accentColor:"#a78bfa"}}/></div>
        <Chips label="Retailers" options={aRets} selected={editTh.retailers||[]} onChange={function(v){setEditTh(Object.assign({},editTh,{retailers:v}))}}/>
        <Chips label="Categories" options={aCats} selected={editTh.categories||[]} onChange={function(v){setEditTh(Object.assign({},editTh,{categories:v}))}}/>
        <div style={{display:"flex",gap:10,marginTop:22}}><button onClick={function(){saveTh(editTh)}} style={BP}>Save</button><button onClick={function(){setEditTh(null)}} style={BG}>Cancel</button></div>
      </>}
    </Mdl>

    {/* Add Product */}
    <Mdl open={!!editProd} onClose={function(){setEditProd(null)}} title="Add Product" width={480}>
      <Fld label="Product Name" value={nProd.name} onChange={function(v){setNProd(Object.assign({},nProd,{name:v}))}} placeholder="e.g., Ring Light Kit"/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
        <div style={{marginBottom:16}}><label style={LS}>Retailer</label><select value={nProd.retailer} onChange={function(e){setNProd(Object.assign({},nProd,{retailer:e.target.value}))}} style={IS}>{aRets.map(function(r){return <option key={r} value={r}>{r}</option>})}</select></div>
        <div style={{marginBottom:16}}><label style={LS}>Category</label><select value={nProd.category} onChange={function(e){setNProd(Object.assign({},nProd,{category:e.target.value}))}} style={IS}><option value="">Select...</option>{aCats.map(function(c){return <option key={c} value={c}>{c}</option>})}</select></div>
      </div>
      <Fld label="Price Range" value={nProd.priceRange} onChange={function(v){setNProd(Object.assign({},nProd,{priceRange:v}))}} placeholder="$35-$60"/>
      <div style={{display:"flex",gap:10,marginTop:22}}><button onClick={function(){addProd(editProd)}} disabled={!nProd.name} style={Object.assign({},BP,{opacity:nProd.name?1:0.4})}>Add</button><button onClick={function(){setEditProd(null)}} style={BG}>Cancel</button></div>
    </Mdl>

    </div>
  </div>;
}
