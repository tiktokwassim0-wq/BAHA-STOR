 "use client";
import { useMemo, useState } from "react";
import { Search, ShoppingBag, X, Plus, Minus, ArrowUpRight } from "lucide-react";

type Lang = "fr" | "ar";
type Product = {id:number; name:{fr:string;ar:string}; category:string; price:number; emoji:string; tag?:string; alt?:boolean};
const products:Product[]=[
{id:1,name:{fr:"Écouteurs sans fil",ar:"سماعات لاسلكية"},category:"tech",price:249,emoji:"🎧",tag:"BEST-SELLER"},
{id:2,name:{fr:"Montre minimaliste",ar:"ساعة أنيقة"},category:"accessoires",price:329,emoji:"⌚",tag:"NOUVEAU",alt:true},
{id:3,name:{fr:"Sac quotidien",ar:"حقيبة يومية"},category:"mode",price:189,emoji:"👜",alt:true},
{id:4,name:{fr:"Lampe design",ar:"مصباح عصري"},category:"maison",price:219,emoji:"💡"},
{id:5,name:{fr:"Appareil photo instantané",ar:"كاميرا فورية"},category:"tech",price:599,emoji:"📷",tag:"COUP DE CŒUR"},
{id:6,name:{fr:"Lunettes de soleil",ar:"نظارات شمسية"},category:"accessoires",price:159,emoji:"🕶️"},
{id:7,name:{fr:"Sneakers urbaines",ar:"حذاء رياضي"},category:"mode",price:399,emoji:"👟",alt:true},
{id:8,name:{fr:"Diffuseur d'ambiance",ar:"ناشر العطور"},category:"maison",price:179,emoji:"🪴"}
];
const copy={
fr:{announcement:"LIVRAISON OFFERTE À PARTIR DE 500 DH",home:"Accueil",shop:"Boutique",categories:"Catégories",about:"À propos",heroEyebrow:"LE QUOTIDIEN, EN MIEUX",heroTitle:"Les belles trouvailles commencent ici.",heroText:"Explorez une sélection soigneusement choisie pour la maison, le style et votre quotidien. Une expérience shopping simple et inspirante.",discover:"DÉCOUVRIR LA BOUTIQUE",benefit1:"Paiement sécurisé",benefit1s:"Vos achats en toute confiance",benefit2:"Livraison au Maroc",benefit2s:"Partout où vous êtes",benefit3:"Service à votre écoute",benefit3s:"Nous sommes là pour vous",catEyebrow:"EXPLOREZ",catTitle:"Nos univers",catText:"Tout ce que vous aimez, réuni au même endroit.",tech:"Technologie",mode:"Mode",maison:"Maison",accessoires:"Accessoires",shopEyebrow:"NOTRE SÉLECTION",shopTitle:"Les incontournables",shopText:"Des essentiels choisis avec soin.",all:"Tout voir",search:"Rechercher un produit...",add:"AJOUTER",cart:"Votre panier",empty:"Votre panier est encore vide.",subtotal:"Sous-total",checkout:"PASSER LA COMMANDE",newsletter:"Une touche d'inspiration dans votre boîte mail",newsText:"Inscrivez-vous pour découvrir nos nouveautés et offres.",email:"Votre adresse e-mail",subscribe:"S'INSCRIRE",thanks:"Merci ! Votre inscription est enregistrée (démo).",footerText:"Une boutique, mille découvertes. Découvrez une sélection pour chaque moment de la vie.",links:"Explorer",contact:"Contact",rights:"Tous droits réservés.",added:"Ajouté au panier",currency:"DH"},
ar:{announcement:"توصيل مجاني للطلبات ابتداءً من 500 درهم",home:"الرئيسية",shop:"المتجر",categories:"الأقسام",about:"من نحن",heroEyebrow:"حياتك اليومية، بلمسة أجمل",heroTitle:"اكتشف أشياء تستحق أن تكون لك.",heroText:"تسوّق مجموعة مختارة بعناية من المنتجات للمنزل والأناقة والحياة اليومية. تجربة تسوق سهلة وممتعة.",discover:"اكتشف المتجر",benefit1:"دفع آمن",benefit1s:"تسوّق بكل ثقة",benefit2:"التوصيل في المغرب",benefit2s:"إلى مختلف المدن",benefit3:"خدمة في الاستماع إليك",benefit3s:"نحن هنا لمساعدتك",catEyebrow:"اكتشف",catTitle:"تسوّق حسب الأقسام",catText:"كل ما تحبه، في مكان واحد.",tech:"الإلكترونيات",mode:"الأزياء",maison:"المنزل",accessoires:"الإكسسوارات",shopEyebrow:"اختياراتنا",shopTitle:"منتجات مميزة",shopText:"منتجات مختارة بعناية من أجلك.",all:"الكل",search:"ابحث عن منتج...",add:"أضف للسلة",cart:"سلة المشتريات",empty:"سلتك فارغة حالياً.",subtotal:"المجموع",checkout:"إتمام الطلب",newsletter:"كن أول من يكتشف جديدنا",newsText:"اشترك لتصلك أحدث المنتجات والعروض.",email:"بريدك الإلكتروني",subscribe:"اشترك",thanks:"شكراً! تم تسجيل اشتراكك (تجريبي).",footerText:"متجر واحد، واكتشافات لا تنتهي. منتجات مختارة لكل لحظة.",links:"اكتشف",contact:"تواصل معنا",rights:"جميع الحقوق محفوظة.",added:"تمت الإضافة إلى السلة",currency:"درهم"}
};
const money=(n:number)=>`${n.toLocaleString("fr-FR")} DH`;
export default function Home(){
 const [lang,setLang]=useState<Lang>("fr");
 const [filter,setFilter]=useState("all");
 const [query,setQuery]=useState("");
 const [cart,setCart]=useState<Record<number,number>>({});
 const [cartOpen,setCartOpen]=useState(false);
 const [toast,setToast]=useState("");
 const [email,setEmail]=useState("");
 const [subscribed,setSubscribed]=useState(false);
 const t=copy[lang], rtl=lang==="ar";
 const count=Object.values(cart).reduce((a,b)=>a+b,0);
 const total=products.reduce((s,p)=>s+p.price*(cart[p.id]||0),0);
 const visible=useMemo(()=>products.filter(p=>(filter==="all"||p.category===filter)&&(`${p.name.fr} ${p.name.ar}`).toLowerCase().includes(query.toLowerCase())),[filter,query]);
 const add=(id:number)=>{setCart(c=>({...c,[id]:(c[id]||0)+1}));setToast(t.added);setTimeout(()=>setToast(""),1800)};
 const change=(id:number,d:number)=>setCart(c=>{const n=(c[id]||0)+d;const next={...c};if(n<=0)delete next[id];else next[id]=n;return next});
 const category=(key:string)=>{setFilter(key);document.getElementById("shop")?.scrollIntoView({behavior:"smooth"})};
 return <main dir={rtl?"rtl":"ltr"}>
  <div className="topbar">{t.announcement}</div>
  <header className="header"><div className="container headrow">
   <a className="logo" href="#" aria-label="BAHA STOR">BAHA <span>STOR</span></a>
   <nav className="nav"><a href="#">{t.home}</a><a href="#shop">{t.shop}</a><a href="#categories">{t.categories}</a><a href="#footer">{t.about}</a></nav>
   <div className="actions"><button className="lang" onClick={()=>setLang(rtl?"fr":"ar")}>{rtl?"FR":"عر"}</button><button className="iconbtn" onClick={()=>setCartOpen(true)} aria-label={t.cart}><ShoppingBag size={19}/><span className="cartlabel">{t.cart}</span><b>({count})</b></button></div>
  </div></header>
  <section className="hero"><div className="hero-copy"><span className="eyebrow">{t.heroEyebrow}</span><h1>{t.heroTitle}</h1><p>{t.heroText}</p><button className="primary" onClick={()=>document.getElementById("shop")?.scrollIntoView({behavior:"smooth"})}>{t.discover} <ArrowUpRight size={14} style={{display:"inline",marginInlineStart:8}}/></button></div><div className="hero-art" aria-label="BAHA STOR"></div></section>
  <div className="container benefits"><div className="benefit"><strong>✧ {t.benefit1}</strong>{t.benefit1s}</div><div className="benefit"><strong>⌖ {t.benefit2}</strong>{t.benefit2s}</div><div className="benefit"><strong>♡ {t.benefit3}</strong>{t.benefit3s}</div></div>
  <section className="section" id="categories"><div className="container"><div className="sectionhead"><small>{t.catEyebrow}</small><h2>{t.catTitle}</h2><p>{t.catText}</p></div><div className="categories">
   {[["tech","⌘"],["mode","✧"],["maison","⌂"],["accessoires","◇"]].map(([key,icon])=><button className="category" key={key} onClick={()=>category(key)}><div className="cat-icon">{icon}</div><strong>{t[key as keyof typeof t]}</strong><span>Découvrir / اكتشف</span></button>)}
  </div></div></section>
  <section className="section" id="shop" style={{background:"#fbfaf7"}}><div className="container"><div className="sectionhead"><small>{t.shopEyebrow}</small><h2>{t.shopTitle}</h2><p>{t.shopText}</p></div>
   <div className="shopbar"><div className="filters">{[["all",t.all],["tech",t.tech],["mode",t.mode],["maison",t.maison],["accessoires",t.accessoires]].map(([k,v])=><button key={k} className={`filter ${filter===k?"active":""}`} onClick={()=>setFilter(k)}>{v}</button>)}</div><label className="search" style={{display:"flex",gap:8,alignItems:"center"}}><Search size={16}/><input aria-label={t.search} placeholder={t.search} value={query} onChange={e=>setQuery(e.target.value)} style={{border:0,outline:0,width:"100%",background:"transparent"}}/></label></div>
   <div className="products">{visible.map(p=><article className="product" key={p.id}><div className={`product-art ${p.alt?"alt":""}`}>{p.tag&&<span className="tag">{p.tag}</span>}{p.emoji}</div><div className="product-info"><div className="product-cat">{t[p.category as keyof typeof t]}</div><div className="product-name">{p.name[lang]}</div><div className="product-bottom"><span className="price">{money(p.price)}</span><button className="add" onClick={()=>add(p.id)}>{t.add}</button></div></div></article>)}</div>
   {visible.length===0&&<p style={{textAlign:"center",padding:30,color:"#75817b"}}>Aucun produit trouvé / لا توجد منتجات</p>}
  </div></section>
  <section className="newsletter"><h2>{t.newsletter}</h2><p>{t.newsText}</p><form onSubmit={e=>{e.preventDefault();if(email.includes("@"))setSubscribed(true)}}><input type="email" required placeholder={t.email} value={email} onChange={e=>setEmail(e.target.value)}/><button className="primary">{t.subscribe}</button></form>{subscribed&&<p role="status">{t.thanks}</p>}</section>
  <footer className="footer" id="footer"><div className="container"><div className="footergrid"><div><div className="logo" style={{color:"#fff"}}>BAHA <span>STOR</span></div><p>{t.footerText}</p></div><div><h4>{t.links}</h4><p><a href="#shop">{t.shop}</a><br/><a href="#categories">{t.categories}</a><br/><a href="#">{t.home}</a></p></div><div><h4>{t.contact}</h4><p>Contact : à configurer<br/>Instagram : à configurer</p></div></div><div className="copyright">© {new Date().getFullYear()} BAHA STOR. {t.rights}</div></div></footer>
  {cartOpen&&<><div className="overlay" onClick={()=>setCartOpen(false)}></div><aside className="cartpanel" dir={rtl?"rtl":"ltr"}><div className="carthead"><strong style={{fontFamily:"Georgia",fontSize:23}}>{t.cart} ({count})</strong><button className="iconbtn" onClick={()=>setCartOpen(false)} aria-label="Close"><X/></button></div><div className="cartitems">{count===0?<p className="empty">{t.empty}</p>:products.filter(p=>cart[p.id]).map(p=><div className="cartitem" key={p.id}><div><strong>{p.name[lang]}</strong><div style={{fontSize:13,color:"#75817b",marginTop:6}}>{money(p.price)}</div><div className="qty"><button onClick={()=>change(p.id,-1)}><Minus size={12}/></button>{cart[p.id]}<button onClick={()=>change(p.id,1)}><Plus size={12}/></button></div></div><strong>{money(p.price*cart[p.id])}</strong></div>)}</div><div className="cartfoot"><div style={{display:"flex",justifyContent:"space-between",marginBottom:15}}><strong>{t.subtotal}</strong><strong>{money(total)}</strong></div><button className="primary" style={{width:"100%",margin:0}} onClick={()=>alert(rtl?"سيتم تفعيل الطلبات بعد ربط وسيلة الدفع والتوصيل.":"La commande sera activée après configuration du paiement et de la livraison.")}>{t.checkout}</button><p style={{fontSize:10,color:"#75817b",textAlign:"center"}}>Démo — paiement non activé / الدفع غير مفعل حالياً</p></div></aside></>}
  {toast&&<div className="toast" role="status">{toast}</div>}
 </main>;
}