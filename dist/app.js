const products = [
 {name:'Hibiscus',category:'Botanicals',description:'Dried hibiscus calyces with a rich red colour, commonly used in herbal beverages, teas and food products.'},
 {name:'Dry Ginger',category:'Spices',description:'Dried ginger, valued for its distinctive aromatic and pungent flavour in culinary, beverage and ingredient applications.'},
 {name:'Sesame Seeds',category:'Seeds & nuts',description:'Versatile sesame seeds used in food manufacturing, oil processing, baking and culinary applications.'},
 {name:'Turmeric',alias:'tumeric',category:'Spices',description:'A distinctive golden spice used in food, seasoning and ingredient applications.'},
 {name:"Bird’s Eye Chili",alias:'bird eye chilli birds eye chili bird eye chili',category:'Spices',description:'Small, intensely flavoured chilies suitable for seasoning, spice blends and food processing.'},
 {name:'Peanuts',category:'Seeds & nuts',description:'A widely used oilseed and food ingredient for snacking, processing and culinary products.'},
 {name:'Cashew Nuts',category:'Seeds & nuts',description:'A highly valued nut used in snack production, confectionery and food manufacturing.'},
 {name:'Gum Arabic',alias:'arabic gum',category:'Botanicals',description:'Natural acacia gum used as an ingredient in food, beverage and other industrial applications.'},
 {name:'Cloves',category:'Spices',description:'Aromatic dried flower buds prized for their warm, distinctive flavour in spice blends and beverages.'},
 {name:'Tigernuts',category:'Seeds & nuts',description:'Naturally sweet, nut-like tubers used in beverages, flour and food products.'},
 {name:'Vanilla',category:'Spices',description:'A fragrant ingredient valued in flavouring, baking, beverages and food products.'}
].map((p,i)=>({...p,id:i,position:((i%4)*100/3)+'% '+(Math.floor(i/4)*50)+'%'}));
let category='All commodities',query='',selected=new Set(),activeProduct=null;
const filters=document.getElementById('filters'),grid=document.getElementById('productGrid'),search=document.getElementById('search'),modal=document.getElementById('productModal');
const icons=()=>{if(window.lucide?.createIcons)window.lucide.createIcons();};
const categories=[['All commodities','layout-grid'],['Spices','flame'],['Seeds & nuts','sprout'],['Botanicals','leaf']];
function renderFilters(){filters.innerHTML=categories.map(([name,icon])=>`<button class="filter-btn" data-filter="${name}" aria-pressed="${category===name}"><i data-lucide="${icon}" class="size-4"></i>${name}</button>`).join('');icons();}
let catalogueMotion;
function animateCatalogue(){
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !grid.animate) return;
  catalogueMotion?.cancel();
  catalogueMotion=grid.animate([{opacity:.65,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],{duration:320,easing:'cubic-bezier(.2,.7,.2,1)'});
}
function renderProducts(){
 const entries=products.filter(p=>(category==='All commodities'||p.category===category)&&(`${p.name} ${p.category} ${p.alias||''}`).toLowerCase().replace(/’/g,"'").includes(query.toLowerCase().trim().replace(/’/g,"'")));
 grid.innerHTML=entries.map(p=>`<article class="product-card"><button class="product-image block" aria-label="View ${p.name} details" data-detail="${p.id}" style="background-position:${p.position}"></button><div class="p-3 sm:p-5 flex flex-col flex-1"><p class="category mb-2">${p.category}</p><h3>${p.name}</h3><div class="flex items-center justify-between gap-1 mt-4 border-t border-[#e3e9df] pt-3"><button class="card-button" data-detail="${p.id}">View details <i data-lucide="info" class="size-4"></i></button><button class="add-icon shrink-0" title="${selected.has(p.id)?'Remove from enquiry':'Add to enquiry'}" aria-label="${selected.has(p.id)?'Remove':'Add'} ${p.name} ${selected.has(p.id)?'from':'to'} enquiry" aria-pressed="${selected.has(p.id)}" data-add="${p.id}"><i data-lucide="${selected.has(p.id)?'check':'plus'}" class="size-5"></i></button></div></div></article>`).join('');
 document.getElementById('productCount').textContent=entries.length===products.length?'Showing all 11 commodities':`Showing ${entries.length} of ${products.length} commodities`;
 document.getElementById('noResults').classList.toggle('hidden',entries.length>0);icons();
}
function showToast(text){const toast=document.getElementById('toast');toast.textContent=text;toast.classList.remove('hidden');clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.add('hidden'),3200)}
function updateSelection(){
 const chips=document.getElementById('selectedProducts');
 chips.innerHTML=Array.from(selected).map(id=>`<span class="selection-chip">${products[id].name}<button type="button" data-remove="${id}" aria-label="Remove ${products[id].name}"><i data-lucide="x" class="size-3.5"></i></button></span>`).join('');
 document.getElementById('selectedHint').classList.toggle('hidden',selected.size>0);
 const link=document.getElementById('selectionLink');link.classList.toggle('hidden',selected.size===0);document.getElementById('selectionCount').textContent=`${selected.size} selected · View enquiry`;
 const count=document.getElementById('navCount');count.classList.toggle('hidden',selected.size===0);count.textContent=selected.size;
 if(activeProduct!==null){document.getElementById('modalAdd').innerHTML=`<i data-lucide="${selected.has(activeProduct)?'check':'plus'}" class="size-4"></i> ${selected.has(activeProduct)?'Remove from enquiry':'Add to enquiry'}`;}
 renderProducts();icons();
}
function toggleProduct(id){if(selected.has(id)){selected.delete(id);showToast(products[id].name+' removed from your enquiry.')}else{selected.add(id);showToast(products[id].name+' added to your enquiry.')}updateSelection();}
function showProduct(id){activeProduct=id;const p=products[id];document.getElementById('modalImage').style.backgroundPosition=p.position;document.getElementById('modalCategory').textContent=p.category;document.getElementById('modalTitle').textContent=p.name;document.getElementById('modalDescription').textContent=p.description;updateSelection();modal.showModal();}
filters.addEventListener('click',e=>{const btn=e.target.closest('[data-filter]');if(!btn)return;category=btn.dataset.filter;renderFilters();renderProducts();animateCatalogue();});
grid.addEventListener('click',e=>{const detail=e.target.closest('[data-detail]'),add=e.target.closest('[data-add]');if(detail)showProduct(Number(detail.dataset.detail));if(add)toggleProduct(Number(add.dataset.add));});
search.addEventListener('input',e=>{query=e.target.value;renderProducts();animateCatalogue()});
document.getElementById('resetFilters').addEventListener('click',()=>{category='All commodities';query='';search.value='';renderFilters();renderProducts();animateCatalogue()});
document.getElementById('closeModal').addEventListener('click',()=>modal.close());modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});modal.addEventListener('close',()=>{activeProduct=null});
document.getElementById('modalAdd').addEventListener('click',()=>toggleProduct(activeProduct));
document.getElementById('modalQuote').addEventListener('click',()=>{if(activeProduct!==null)selected.add(activeProduct);updateSelection();modal.close();document.getElementById('contact').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
const select=document.getElementById('commoditySelect');select.innerHTML+=[...products].map(p=>`<option value="${p.id}">${p.name}</option>`).join('');select.addEventListener('change',e=>{if(e.target.value==='')return;selected.add(Number(e.target.value));e.target.value='';updateSelection()});
document.getElementById('selectedProducts').addEventListener('click',e=>{const btn=e.target.closest('[data-remove]');if(btn){selected.delete(Number(btn.dataset.remove));updateSelection()}});
const form=document.getElementById('quoteForm');
function enquirySubject(){return document.getElementById('subject').value.trim() || (selected.size ? 'Commodity quotation enquiry' : 'General enquiry');}
function enquiry(){const data=new FormData(form);return `Hello Vibras Resources Limited,\n\nSubject: ${enquirySubject()}\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nCompany: ${data.get('company')||'Not specified'}\nDelivery destination: ${data.get('destination')||'Not specified'}\nCommodities: ${Array.from(selected).map(id=>products[id].name).join(', ')||'See requirements'}\n\nMessage:\n${data.get('message')}\n\nThank you.`;}
form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;location.href='mailto:Vibrasresourcesltd@gmail.com?subject='+encodeURIComponent(enquirySubject())+'&body='+encodeURIComponent(enquiry());showToast('Your enquiry has been prepared for your email application.')});
document.getElementById('copyEnquiry').addEventListener('click',async()=>{if(!form.reportValidity())return;try{await navigator.clipboard.writeText(enquiry());showToast('Enquiry copied. Paste it into your email application.')}catch{showToast('Clipboard access is unavailable. Use Open email enquiry instead.')}});
const menu=document.getElementById('mobileNav'),toggle=document.getElementById('menuToggle');
function setMenu(open){menu.classList.toggle('hidden',!open);menu.classList.toggle('flex',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');toggle.innerHTML=`<i data-lucide="${open?'x':'menu'}"></i>`;icons();}
toggle.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));menu.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
const navLinks=[...document.querySelectorAll('.nav-link')];
const observed=navLinks.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
const observer=new IntersectionObserver(entries=>{const entry=entries.find(e=>e.isIntersecting);if(entry)navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id))},{rootMargin:'-110px 0px -62% 0px'});observed.forEach(s=>observer.observe(s));
document.getElementById('year').textContent=new Date().getFullYear();
renderFilters();renderProducts();icons();

// Reveal content once when it enters the viewport. Never hide content by default.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('motion-revealed');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  const revealGroups = ['.value-item', '#products .section-title', '#productGrid .product-card',
    '.about-photo', '#about .section-title', '.pillar', '.process-card', '#team .section-title',
    '#teamGrid > *', '#contact > div > *'];
  revealGroups.forEach(selector => document.querySelectorAll(selector).forEach((node, index) => {
    node.style.setProperty('--reveal-delay', (Math.min(index % 4, 3) * 80) + 'ms');
    revealObserver.observe(node);
  }));
}

// Leadership biographies supplied in the Vibras company profile.
const leadership = {
  francis: {
    name:'Francis Ogboro',role:'Chairman',photo:'francis.webp',cls:'chair',
    bio:[
      'Francis Ogboro is an accomplished businessman with more than four decades of experience. He began his business career in the United Kingdom in 1979 and has built successful ventures across multiple industries.',
      'His business experience includes supplying uniforms to the Nigerian Army and Nigerian Police, and building exchanges for NITEL, Nigeria’s former national telecommunications company, through Options International. He has also been involved in importing generators and air conditioners into Nigeria through HBM.',
      'He is also Chairman of Bimbo Detergent.'
    ]
  },
  elizabeth: {
    name:'Elizabeth T Abel',role:'Managing Director',photo:'temitope.webp',cls:'temi',
    bio:[
      'Elizabeth T Abel is an entrepreneur with extensive experience in agricultural commodity exportation. Before entering the export business, she supplied agricultural commodities to food and agro-allied companies in Nigeria.',
      'She holds both a B.Sc. and an M.Sc. in Metallurgical and Materials Engineering from the University of Lagos, an MBA from Obafemi Awolowo University and a Certificate in Entrepreneurial Management from the Enterprise Development Centre, Pan-Atlantic University.',
      'Elizabeth has attended training programmes in Nigeria and internationally to strengthen her expertise in agricultural commodity exportation. She is a results-driven business leader and the MD/CEO of Sobol Global Services, a Nigerian polyethylene manufacturing and recycling company.'
    ]
  },
  olayinka: {
    name:'Olayinka Toyobo',role:'Operations Director',photo:'olayinka.jpg',cls:'olayinka',
    bio:[
      'Olayinka Toyobo has extensive experience in supply chain management, sales and distribution. He is a graduate of Chemical Engineering from Obafemi Awolowo University, Ile-Ife.',
      'He has worked in supply chain management, operations, sales and distribution roles across Nigeria’s logistics and manufacturing industries. His professional training includes operations management and process improvement, as well as export management at Lagos Business School.',
      'Olayinka has practical experience exporting goods from Nigeria to international destinations.'
    ]
  },
  sarumi: {
    name:'Sarumi Oluwakemi',role:'Head, Human Resources',photo:'sarumi.jpg',cls:'sarumi-portrait',
    bio:[
      'Sarumi Oluwakemi leads Human Resources at Vibras Resources Limited. She has held several human resources management positions, including leading the HR department at Accentril Global Services Limited, a logistics company in Lagos. Her areas of expertise are organisational culture and human development.',
      'She holds a master’s degree in Industrial Relations and Personnel Management from the University of Lagos and a B.Sc. in Political Science from Covenant University, Ota.',
      'She is a student member of the Chartered Institute of Personnel Management.'
    ]
  }
};
const profileModal=document.getElementById('profileModal');
document.getElementById('teamGrid').addEventListener('click',event=>{
  const button=event.target.closest('[data-profile]');
  if(!button)return;
  const p=leadership[button.dataset.profile];if(!p)return;
  const photo=document.getElementById('profilePhoto');photo.src='./assets/'+p.photo;photo.alt=p.name;
  document.getElementById('profilePhotoWrap').className='profile-avatar '+p.cls;
  document.getElementById('profileName').textContent=p.name;document.getElementById('profileRole').textContent=p.role;
  const body=document.getElementById('profileBio');body.replaceChildren(...p.bio.map(paragraph=>{const node=document.createElement('p');node.textContent=paragraph;return node}));
  profileModal.showModal();
});
document.getElementById('closeProfile').addEventListener('click',()=>profileModal.close());
profileModal.addEventListener('click',event=>{if(event.target===profileModal)profileModal.close()});
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const visionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('motion-revealed');visionObserver.unobserve(entry.target)}}),{threshold:.12});
  document.querySelectorAll('#vision-mission .section-title,#vision-mission article').forEach(node=>visionObserver.observe(node));
}
