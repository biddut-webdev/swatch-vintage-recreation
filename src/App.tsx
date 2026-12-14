import { useEffect, useState } from 'react'
import './App.css'

const asset = (name: string, width = 900) => `https://swatchvintage.nl/cdn/shop/files/${name}?width=${width}`
const moods = [
  { title: 'Classic', image: 'ChatGPT_Image_Jul_11_2026_12_47_45_PM.png', description: 'Discover timeless Swatch designs with clean lines, balanced colors, and lasting appeal. Our Classic collection brings together carefully selected pre-owned watches from over 43 years of Swatch history.' },
  { title: 'Bold', image: 'WhatsApp_Image_2026-07-11_at_8.14.31_PM.jpg', description: 'Explore Swatch designs with strong personality and unmistakable presence. Carefully selected pre-owned watches with vibrant colors, confident shapes, and collector-worthy details.' },
  { title: 'Funky', image: 'content_6.png', description: 'Discover Swatch designs with an energetic, sport-inspired look. Bold straps, fresh colors, and dynamic styling from different Swatch eras.' },
  { title: 'Sporty', image: 'content_7_ebc0930a-eb8c-43fe-b411-d9e547f7ef9c.png', description: 'Explore active-inspired Swatches with bold straps, fresh colors, and dynamic styling, including collectible pieces from different eras.' },
]
const colors = [['Red','#bc3131'],['Blue','#456f9a'],['Black','#242424'],['White','#dedbd1'],['Green','#6b8a62'],['Pink','#d796a4']]
const products = [
  ['Gent Swatch Artist Special THE LADY & THE MIRROR GN170 (1997)','il_fullxfull.6521221122_rmpc.jpg','9500'],
  ['Midi Pop Swatch BATHING BEAUTY PMK113 (1996)','PopSwatchBathingBeautyPMK113.jpg','13600'],
  ['Midi Pop Swatch BETULLA PMK105 (1993)','Bazaart_2026-10-20_151543.jpg','18500'],
  ['Midi Pop Swatch BLACK WIDOW PMW100 (1995)','Bazaart_2026-10-20_151455.jpg','19900'],
  ['Midi Pop Swatch BOUEE PMN107 (1998)','il_fullxfull.6402129305_sm5q.jpg','17700'],
  ['Midi Pop Swatch BUTTERFLY PMG102 (1997)','IMG_7694_f4d9548e-00be-4bed-9499-9cad6240aa59.png','16300'],
  ['Midi Pop Swatch CINTURINO PMC100 (2001)','Bazaart_2026-10-20_151520.jpg','20400'],
  ['Midi Pop Swatch CREMY GOLD PMK127 (2000)','il_fullxfull.6573958555_d1jm.jpg','17100'],
]

function App() {
  const [overlay, setOverlay] = useState<'search'|'wishlist'|'cart'|'menu'|null>(null)
  const [query, setQuery] = useState('')
  const [year, setYear] = useState('')
  const [saved, setSaved] = useState<string[]>([])
  const [cart, setCart] = useState(0)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOverlay(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const shown = products.filter(([name]) => name.toLowerCase().includes(query.toLowerCase()))
  return <>
    <div className="notice">Authentic vintage Swatches · Carefully selected, always timeless</div>
    <header className="header">
      <button className="icon-button menu-toggle" aria-label={overlay === 'menu' ? 'Close menu' : 'Open menu'} aria-expanded={overlay === 'menu'} aria-controls="mobile-navigation" onClick={() => setOverlay(overlay === 'menu' ? null : 'menu')}><span aria-hidden="true">☰</span></button>
      <a className="brand" href="#top" aria-label="SwatchVintage home"><img src="https://swatchvintage.nl/cdn/shop/files/Swatch-Vintage-logo-tagline.png?v=1742792561&width=600" alt="SwatchVintage" /></a>
      <nav className="nav"><a href="#moods">Shop by</a><a href="#colors">Color</a><a href="#finder">Swatch Finder</a><a href="#collection">Browse Preloved</a><a href="#footer">Blogs</a><a href="#footer">Contact</a></nav>
      <div className="actions">
        <button className="icon-button search-button" aria-label="Search" onClick={() => setOverlay('search')}><svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 5 5"/></svg></button>
        <button className="icon-button" aria-label="Wishlist" onClick={() => setOverlay('wishlist')}><svg viewBox="0 0 24 24"><path d="M20.8 8.8c0 5-8.8 11-8.8 11s-8.8-6-8.8-11a4.5 4.5 0 0 1 8.8-1.2 4.5 4.5 0 0 1 8.8 1.2Z"/></svg><small>{saved.length}</small></button>
        <button className="icon-button" aria-label="Cart" onClick={() => setOverlay('cart')}><svg viewBox="0 0 24 24"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.5L21 8H6"/><circle cx="10" cy="21" r="1"/><circle cx="18" cy="21" r="1"/></svg><small>{cart}</small></button>
      </div>
    </header>
    <div className="mobile-searchbar">
      <input aria-label="Search products" placeholder="Search products" readOnly onClick={() => setOverlay('search')} />
      <button aria-label="Open search" onClick={() => setOverlay('search')}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 5 5"/></svg></button>
    </div>
    {overlay === 'menu' && <nav id="mobile-navigation" className="mobile-menu" aria-label="Mobile navigation"><button onClick={() => setOverlay(null)} className="close" aria-label="Close menu">×</button>{['Shop by','Color','Swatch Finder','Browse Preloved','Blogs','Contact'].map((x,i)=><a key={x} onClick={()=>setOverlay(null)} href={['#moods','#colors','#finder','#collection','#footer','#footer'][i]}>{x}</a>)}</nav>}
    <main id="top">
      <section className="hero"><img src={asset('Screenshot_2026-07-09_at_4.12.21_PM.png',2600)} alt="A collection of colorful vintage Swatch watches"/><div className="hero-copy"><span>Pre-loved. Authentic. Timeless.</span><h1>Wear a Piece<br/>of History</h1><p>From colorful classics to rare finds, browse our collection of pre-loved authentic vintage Swatch watches and rediscover an icon that never goes out of style.</p><a href="#collection" className="button dark">Explore the collection</a></div></section>
      <section className="section moods" id="moods"><div className="section-heading"><span className="eyebrow">Find your style</span><h2>Find Your Swatch Mood</h2><p>From timeless classics to loud collector pieces, explore vintage Swatches by the energy they bring to your wrist.</p></div><div className="mood-grid">{moods.map((item,i)=><a className="mood-card" href="#collection" key={item.title}><img src={asset(item.image,700)} alt={`Vintage ${item.title.toLowerCase()} Swatch watch`}/><div><span>0{i+1} / COLLECTION</span><h3>{item.title}</h3><p>{item.description}</p><b>Explore {item.title} <span>↗</span></b></div></a>)}</div></section>
      <section className="color-section" id="colors"><div className="section-heading"><span className="eyebrow">Explore the palette</span><h2>Discover By Color</h2><p>Explore vintage Swatch watches by color and find the perfect tone for your wrist or collection.</p></div><div className="color-grid">{colors.map(([name,color])=><a href="#collection" key={name} className="color-card"><i style={{background:color}}/><span>{name}<b>↗</b></span></a>)}</div><a className="text-link" href="#collection">View all colors <span>→</span></a></section>
      <section className="finder" id="finder"><div className="finder-copy"><span className="eyebrow">The archive</span><h2>Find Vintage Swatch Watches by Year</h2><p>Choose a release year, then browse the watches that match the exact production period you want.</p><label htmlFor="year">Choose a year to begin</label><select id="year" value={year} onChange={e=>setYear(e.target.value)}><option value="">Select production year</option>{Array.from({length:44},(_,i)=>2026-i).map(y=><option key={y}>{y}</option>)}</select><a className="button outline" href="#collection">View full archive</a></div><div className="finder-art"><img src={asset('ChatGPT_Image_Jul_11_2026_12_47_45_PM.png',900)} alt="Vintage Swatch watch from the collection"/><span>43 years<br/>of design</span></div></section>
      <section className="section products-section" id="collection"><div className="section-heading product-heading"><div><span className="eyebrow">Curated vintage finds</span><h2>{year ? `Swatches from ${year}` : 'Explore the Collection'}</h2></div><button className="text-link" onClick={()=>setOverlay('search')}>Search collection <span>⌕</span></button></div><div className="product-grid">{shown.map(([name,image,price])=><article className="product" key={name}><div className="product-image"><img src={asset(image,560)} alt={name}/><button aria-label={`Add ${name} to wishlist`} onClick={()=>setSaved(saved.includes(name)?saved.filter(x=>x!==name):[...saved,name])} className={saved.includes(name)?'heart active':'heart'}>♡</button><button className="quick-add" onClick={()=>setCart(cart+1)}>Add to cart</button></div><p className="product-meta">VINTAGE SWATCH · COLLECTOR'S FIND</p><h3>{name}</h3><b className="price">Tk {Number(price).toLocaleString()}.00</b></article>)}</div><button className="button outline load-more" onClick={()=>setOverlay('search')}>View all used Swatches</button></section>
      <section className="trust"><span className="eyebrow">A little history, made personal</span><h2>Made to be worn. Loved for years.</h2><p>Every pre-loved Swatch has a story. Find the one that feels like yours.</p><a className="button dark" href="#collection">Discover your Swatch</a></section>
    </main>
    <footer id="footer"><div className="footer-main"><div className="footer-brand"><img src="https://swatchvintage.nl/cdn/shop/files/Swatch-Vintage-logo-tagline.png?v=1742792561&width=600" alt="SwatchVintage"/><p>Pre-loved. Authentic. Timeless.<br/>A home for vintage Swatch collectors.</p></div><div><h3>Explore</h3><a href="#moods">Shop by style</a><a href="#colors">Shop by color</a><a href="#finder">Swatch Finder</a><a href="#collection">Browse preloved</a></div><div><h3>Information</h3><a href="#footer">About us</a><a href="#footer">Contact</a><a href="#footer">Shipping & returns</a><a href="#footer">Privacy policy</a></div><div><h3>Stay in the loop</h3><p>Stories and finds from the world of vintage Swatch.</p><form onSubmit={e=>e.preventDefault()}><input aria-label="Email address" placeholder="Your email address"/><button aria-label="Subscribe">→</button></form></div></div><div className="footer-bottom"><span>© 2026 SwatchVintage · Independent assessment demo, not affiliated with Swatch.</span><span>Secure payments · Visa · Mastercard · PayPal</span></div></footer>
    {overlay && overlay !== 'menu' && <div className="scrim" onClick={()=>setOverlay(null)}><section className="panel" role="dialog" aria-modal="true" aria-label={overlay} onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setOverlay(null)} aria-label="Close">×</button>{overlay==='search'?<><span className="eyebrow">Search</span><h2>Search our store</h2><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search vintage Swatches…"/><p className="panel-hint" aria-live="polite">{query ? `${shown.length} matching pieces in this demo collection` : 'Popular searches: 1983 · band · pop swatch'}</p></>:overlay==='wishlist'?<><span className="eyebrow">Your collection</span><h2>Wishlist ({saved.length})</h2>{saved.length?saved.map(x=><p key={x}>{x}</p>):<p>Your saved Swatches will appear here.</p>}</>:<><span className="eyebrow">Your bag</span><h2>Cart ({cart})</h2><p>{cart?'Items are saved in this local demo cart.':'Your cart is currently empty.'}</p></>}</section></div>}
    <nav className="mobile-tabbar" aria-label="Quick navigation">
      <a href="#top" aria-label="Home"><svg viewBox="0 0 24 24"><path d="m3 11 9-8 9 8v9h-6v-6H9v6H3z"/></svg></a>
      <a href="#collection" aria-label="Browse collection"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg></a>
      <button aria-label={`Cart, ${cart} items`} onClick={() => setOverlay('cart')}><svg viewBox="0 0 24 24"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.5L21 8H6"/><circle cx="10" cy="21" r="1"/><circle cx="18" cy="21" r="1"/></svg>{cart > 0 && <small>{cart}</small>}</button>
      <button aria-label="Search" onClick={() => setOverlay('search')}><svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 5 5"/></svg></button>
    </nav>
    <div className="demo-tag">Independent demo · Not affiliated with Swatch</div>
  </>
}
export default App
