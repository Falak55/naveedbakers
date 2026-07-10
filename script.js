/* =========================================================
   NAVEED BAKERS & SWEETS — script.js
   Vanilla JS. No dependencies.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- PRELOADER ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('hide'), 300);
  });
  // fallback in case load already fired
  setTimeout(() => preloader && preloader.classList.add('hide'), 1800);

  /* =========================================================
     DATA — real product catalogue (no lorem ipsum, no dummy)
     ========================================================= */
  const CAKES = [
    { id:'ck1', name:'Chocolate Truffle Cake', weight:'1 kg', desc:'Rich layers of chocolate sponge soaked in truffle ganache.', oldPrice:2200, price:1800, rating:4.9, reviews:214, stock:true, img:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=75', tag:'Bestseller', cat:'cakes' },
    { id:'ck2', name:'Black Forest Cake', weight:'1 kg', desc:'Classic sponge, whipped cream and dark cherries.', oldPrice:1900, price:1600, rating:4.8, reviews:189, stock:true, img:'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=500&q=75', tag:null, cat:'cakes' },
    { id:'ck3', name:'Red Velvet Cake', weight:'1 kg', desc:'Velvety cocoa sponge with cream cheese frosting.', oldPrice:2100, price:1750, rating:4.9, reviews:256, stock:true, img:'https://plus.unsplash.com/premium_photo-1713447395823-2e0b40b75a89?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmVkJTIwdmVsdmV0JTIwY2FrZXxlbnwwfHwwfHx8MA%3D%3D', tag:'Popular', cat:'cakes' },
    { id:'ck4', name:'Pineapple Cake', weight:'1 kg', desc:'Light vanilla sponge layered with fresh pineapple cream.', oldPrice:1700, price:1450, rating:4.6, reviews:98, stock:true, img:'https://images.unsplash.com/photo-1628505048571-327399c9324c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGluZWFwcGxlJTIwY2FrZXxlbnwwfHwwfHx8MA%3D%3D', tag:null, cat:'cakes' },
    { id:'ck5', name:'Mango Cake', weight:'1 kg', desc:'Seasonal mango cream sponge, made fresh in summer.', oldPrice:1800, price:1550, rating:4.7, reviews:112, stock:true, img:'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=500&q=75', tag:'Seasonal', cat:'cakes' },
    { id:'ck6', name:'KitKat Cake', weight:'1 kg', desc:'Chocolate sponge wrapped in KitKat fingers and drip ganache.', oldPrice:2400, price:2050, rating:4.9, reviews:301, stock:true, img:'https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=500&q=75', tag:'Bestseller', cat:'cakes' },
    { id:'ck7', name:'Ferrero Rocher Cake', weight:'1 kg', desc:'Hazelnut chocolate sponge topped with Ferrero Rocher.', oldPrice:2800, price:2400, rating:5.0, reviews:167, stock:true, img:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=75', tag:'Premium', cat:'cakes' },
    { id:'ck8', name:'Lotus Biscoff Cake', weight:'1 kg', desc:'Caramelised Biscoff cream sponge with cookie crumble.', oldPrice:2600, price:2250, rating:4.8, reviews:143, stock:true, img:'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=500&q=75', tag:'New', cat:'cakes' },
    { id:'ck9', name:'Coffee Cake', weight:'1 kg', desc:'Espresso-soaked sponge with mocha buttercream.', oldPrice:1750, price:1500, rating:4.6, reviews:87, stock:true, img:'https://images.unsplash.com/photo-1685956801990-57ef97b17d45?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y29mZmVlZSUyMGNha2UlMjBpbWFnZXxlbnwwfHwwfHx8MA%3D%3D', tag:null, cat:'cakes' },
    { id:'ck10', name:'Nutella Cake', weight:'1 kg', desc:'Hazelnut chocolate sponge filled with Nutella cream.', oldPrice:2300, price:1950, rating:4.9, reviews:198, stock:true, img:'https://media.istockphoto.com/id/2217603849/photo/pancakes-with-chocolate-and-buenos-cream.webp?a=1&b=1&s=612x612&w=0&k=20&c=RZhCKUB3O-7hWJL2XAAdw6xjC6Yk0jUb49-wTEmkdUY=', tag:'Popular', cat:'cakes' },
    { id:'ck11', name:'Butter Scotch Cake', weight:'1 kg', desc:'Caramel butterscotch sponge with praline crunch.', oldPrice:1900, price:1600, rating:4.7, reviews:121, stock:true, img:'https://media.istockphoto.com/id/173587796/photo/slice-of-cheesecake-with-caramel-sauce.webp?a=1&b=1&s=612x612&w=0&k=20&c=qrw3GLjSkbS3sislAqMpIDJPc6DzXuh7qWhJRNxiRbg=', tag:null, cat:'cakes' },
    { id:'ck12', name:'Chocolate Fudge Cake', weight:'1 kg', desc:'Dense fudge sponge with a glossy chocolate glaze.', oldPrice:2100, price:1800, rating:4.8, reviews:176, stock:false, img:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=75', tag:null, cat:'cakes' },
  ];

  const SWEETS = [
    { id:'sw1', name:'Gulab Jamun', desc:'Soft milk dumplings soaked in rose-cardamom syrup.', price:450, unit:'/ kg', rating:4.9, img:'https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3VsYWIlMjBqYW11bnxlbnwwfHwwfHx8MA%3D%3D', cat:'sweets' },
    { id:'sw2', name:'Rasgulla', desc:'Spongy cottage cheese balls in light sugar syrup.', price:480, unit:'/ kg', rating:4.7, img:'https://media.istockphoto.com/id/2262441571/photo/delicious-bengali-sweet-dessert-cham-cham.webp?a=1&b=1&s=612x612&w=0&k=20&c=xwxrc9Nr_ICajeG1MbaT-exCGwnQ255jM5eh8utIeNM=', cat:'sweets' },
    { id:'sw3', name:'Barfi', desc:'Classic milk-solid fudge, cut into diamonds.', price:900, unit:'/ kg', rating:4.8, img:'https://media.istockphoto.com/id/1283207246/photo/cashew-katli.webp?a=1&b=1&s=612x612&w=0&k=20&c=SPbtzsljCBOmqd_J8j2-97jAV9uCToa0YpRF5aA1Jbk=', cat:'sweets' },
    { id:'sw4', name:'Kaju Katli', desc:'Silver-leaf topped cashew fudge, our signature mithai.', price:1600, unit:'/ kg', rating:5.0, img:'https://media.istockphoto.com/id/1054227530/photo/diwali-rangoli-made-using-diya-oil-lamp-flowers-and-plate-full-of-gulab-jamun-rasgulla-kaju.webp?a=1&b=1&s=612x612&w=0&k=20&c=f0fkEo-bgbgkyguBdJcOFNt7Ot4GJZlRViGvUwXPT38=', cat:'sweets' },
    { id:'sw5', name:'Milk Barfi', desc:'Dense, grainy khoya barfi with a hint of cardamom.', price:850, unit:'/ kg', rating:4.6, img:'https://media.istockphoto.com/id/506625143/photo/kaju-katli-3.webp?a=1&b=1&s=612x612&w=0&k=20&c=2uH1GHk-uQpvaYFejG_w-I7RFqeJiP6chE4YtIdBEJ8=', cat:'sweets' },
    { id:'sw6', name:'Kalakand', desc:'Grainy milk cake sweet, garnished with pistachio.', price:950, unit:'/ kg', rating:4.7, img:'https://media.istockphoto.com/id/2236071912/photo/delicious-indian-dessert-sweet-mysore-pak-or-kalakand-or-milk-cake.webp?a=1&b=1&s=612x612&w=0&k=20&c=Xgja39B54ts8-4IbSB5VGR6upheWua5pLgcCkuLvl-g=', cat:'sweets' },
    { id:'sw7', name:'Cham Cham', desc:'Oblong cottage cheese sweets rolled in coconut.', price:550, unit:'/ kg', rating:4.6, img:'https://media.istockphoto.com/id/2240514865/photo/dry-cham-cham.webp?a=1&b=1&s=612x612&w=0&k=20&c=qaiDFBjrIv0YC7bzd15AN2GbjMv_o72gkGV84q_N4hU=', cat:'sweets' },
    { id:'sw8', name:'Peda', desc:'Soft khoya rounds with a caramelised finish.', price:800, unit:'/ kg', rating:4.8, img:'https://media.istockphoto.com/id/495022082/photo/indian-sweet-rasgulla-is-a-syrupy-dessert-indian-cottage-cheese.webp?a=1&b=1&s=612x612&w=0&k=20&c=sc-KrQb5Y1rP2PhBGujLOic2bXC9SOmppVzr-SL57CA=', cat:'sweets' },
    { id:'sw9', name:'Laddu', desc:'Besan laddu, rich in ghee and roasted gram flour.', price:700, unit:'/ kg', rating:4.7, img:'https://images.unsplash.com/photo-1635952346904-95f2ccfcd029?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGFkZHUlMjBzd2VldHN8ZW58MHx8MHx8fDA%3D', cat:'sweets' },
    { id:'sw10', name:'Patisa', desc:'Flaky, layered ghee sweet that melts in the mouth.', price:650, unit:'/ kg', rating:4.5, img:'https://media.istockphoto.com/id/2129502145/photo/lebanese-pastry-recipe-oriental-food-halawet-al-jeben-mozarella-ashta-and-fine-semolina.webp?a=1&b=1&s=612x612&w=0&k=20&c=Lis_fLkDxMD8-Ej5NuD2plq01I9ccNOSY3pEmuj0N7E=', cat:'sweets' },
    { id:'sw11', name:'Halwa', desc:'Traditional carrot & semolina halwa, slow-cooked in ghee.', price:600, unit:'/ kg', rating:4.8, img:'https://media.istockphoto.com/id/1208754471/photo/gajar-ka-halwa.webp?a=1&b=1&s=612x612&w=0&k=20&c=BhGgn_2J_VM1pGGbaRnJ7kuI3PB2TPnr6wPAf8xZHdQ=', cat:'sweets' },
    { id:'sw12', name:'Mix Mithai Box', desc:'Assorted best-selling sweets, beautifully boxed.', price:1200, unit:'/ box', rating:4.9, img:'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=500&q=75', cat:'sweets' },
  ];

  const BAKERY = [
    { id:'bk1', name:'Brown Bread', price:180, img:'https://images.unsplash.com/photo-1596662841962-34034e1e6efc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YnJvd24lMjBicmVhZHxlbnwwfHwwfHx8MA%3D%3D', cat:'bakery' },
    { id:'bk2', name:'Burger Bun', price:120, img:'https://plus.unsplash.com/premium_photo-1664472724753-0a4700e4137b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGJ1cmdlciUyMGJ1bnxlbnwwfHwwfHx8MA%3D%3D', cat:'bakery' },
    { id:'bk3', name:'Garlic Bread', price:250, img:'https://images.unsplash.com/photo-1573140401552-3fab0b24306f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2FybGljJTIwYnJlYWR8ZW58MHx8MHx8fDA%3D', cat:'bakery' },
    { id:'bk4', name:'Croissant', price:220, img:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=400&q=70', cat:'bakery' },
    { id:'bk5', name:'Chicken Patties', price:400, img:'https://images.unsplash.com/photo-1736170379419-808d2f05b93c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGNoZWNrZW4lMjBwYXR0aWVzfGVufDB8fDB8fHww', cat:'bakery' },
    { id:'bk6', name:'Vegetable Patties', price:350, img:'https://plus.unsplash.com/premium_photo-1668618296698-a2e8e36eefeb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2hlY2tlbiUyMHBhdHRpZXN8ZW58MHx8MHx8fDA%3D', cat:'bakery' },
    { id:'bk7', name:'Pizza Slice', price:280, img:'https://images.unsplash.com/photo-1601924582970-9238bcb495d9?auto=format&fit=crop&w=400&q=70', cat:'bakery' },
    { id:'bk8', name:'Chicken Roll', price:320, img:'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=400&q=70', cat:'bakery' },
    { id:'bk9', name:'Cheese Roll', price:300, img:'https://plus.unsplash.com/premium_photo-1667545168921-34f756495d7b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2hlZXplJTIwcm9sbHxlbnwwfHwwfHx8MA%3D%3D', cat:'bakery' },
    { id:'bk10', name:'Sandwich', price:260, img:'https://images.unsplash.com/photo-1553909489-cd47e0907980?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2FuZHdpc2h8ZW58MHx8MHx8fDA%3D', cat:'bakery' },
    { id:'bk11', name:'Cupcakes', price:150, img:'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=400&q=70', cat:'bakery' },
    { id:'bk12', name:'Brownies', price:200, img:'https://images.unsplash.com/photo-1607920591413-4ec007e70023?auto=format&fit=crop&w=400&q=70', cat:'bakery' },
    { id:'bk13', name:'Cookies', price:180, img:'https://media.istockphoto.com/id/2217716845/photo/homemade-tahini-chocolate-chip-cookies.webp?a=1&b=1&s=612x612&w=0&k=20&c=viQACEhvGzmUnLtc35D-MdajQCxr9aj3OWMHepN_d0c=', cat:'bakery' },
    { id:'bk14', name:'Donuts', price:150, img:'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=400&q=70', cat:'bakery' },
  ];

  const FASTFOOD = [
    { id:'ff1', name:'Zinger Burger', price:550, img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=70', cat:'fastfood' },
    { id:'ff2', name:'Chicken Burger', price:480, img:'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=70', cat:'fastfood' },
    { id:'ff3', name:'Pizza (Regular)', price:900, img:'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=400&q=70', cat:'fastfood' },
    { id:'ff4', name:'Club Sandwich', price:520, img:'https://plus.unsplash.com/premium_photo-1738802845911-809a01acfa50?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2x1YiUyMHNhbmR3aXNofGVufDB8fDB8fHww', cat:'fastfood' },
    { id:'ff5', name:'Chicken Roll', price:320, img:'https://plus.unsplash.com/premium_photo-1712949140529-203336f93d17?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGNoaWNrZW4lMjByb2xsfGVufDB8fDB8fHww', cat:'fastfood' },
    { id:'ff6', name:'Shawarma', price:380, img:'https://media.istockphoto.com/id/866265004/photo/baked-chicken-enchiladas.webp?a=1&b=1&s=612x612&w=0&k=20&c=_Xu6QpQMxrs6BOkFBLb2qZoOb95iJ3SJVrP-WRD1yL4=', cat:'fastfood' },
    { id:'ff7', name:'Loaded Fries', price:420, img:'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=400&q=70', cat:'fastfood' },
    { id:'ff8', name:'Nuggets (6pc)', price:390, img:'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=400&q=70', cat:'fastfood' },
    { id:'ff9', name:'Hot Wings (6pc)', price:450, img:'https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=400&q=70', cat:'fastfood' },
    { id:'ff10', name:'Chicken Burger Deal', price:750, img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=70', cat:'fastfood' },
  ];

  const VIDEOS = [
    { id:'v1', title:'Cake Decoration Live', desc:'Watch our chefs pipe a three-tier wedding cake.', thumb:'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=600&q=70', src:'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4' },
    { id:'v2', title:'Cake Baking Process', desc:'From batter to bake — see it all come together.', thumb:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=70', src:'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4' },
    { id:'v3', title:'Sweet Preparation', desc:'Traditional Kaju Katli made fresh, by hand.', thumb:'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?auto=format&fit=crop&w=600&q=70', src:'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4' },
    { id:'v4', title:'Bread Making', desc:'Our bakers proofing and shaping fresh loaves.', thumb:'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=70', src:'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4' },
    { id:'v5', title:'Customer Celebration', desc:'A birthday surprise delivered with our signature cake.', thumb:'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=70', src:'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4' },
    { id:'v6', title:'Behind the Counter', desc:'A day in the life at Naveed Bakers & Sweets.', thumb:'https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=600&q=70', src:'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4' },
  ];

  const GALLERY = [
    { img:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=70', label:'Chocolate Truffle Cake', cat:'cakes' },
    { img:'https://images.unsplash.com/photo-1586985289906-406988974504?auto=format&fit=crop&w=500&q=70', label:'Red Velvet Cake', cat:'cakes' },
    { img:'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?auto=format&fit=crop&w=500&q=70', label:'Kaju Katli', cat:'sweets' },
    { img:'https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8R3VsYWIlMjBKYW11bnxlbnwwfHwwfHx8MA%3D%3D', label:'Gulab Jamun', cat:'sweets' },
    { img:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=500&q=70', label:'Fresh Croissants', cat:'bakery' },
    { img:'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=70', label:'Bread Basket', cat:'bakery' },
    { img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=70', label:'Zinger Burger', cat:'fastfood' },
    { img:'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=500&q=70', label:'Wood-fired Pizza', cat:'fastfood' },
    { img:'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=500&q=70', label:'Gift Box Set', cat:'giftboxes' },
    { img:'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=500&q=70', label:'Coffee Cake', cat:'cakes' },
    { img:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=70', label:'Ferrero Rocher Cake', cat:'cakes' },
    { img:'https://images.unsplash.com/photo-1598839950900-cb950a10bc4d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8QXNzb3J0ZWQlMjBjb2traWVzfGVufDB8fDB8fHww', label:'Assorted Cookies', cat:'bakery' },
  ];

  const TESTIMONIALS = [
    { name:'Ayesha Khan', rating:5, img:'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=70', review:'The Ferrero Rocher cake was the highlight of my daughter\u2019s birthday. Rich, fresh, and beautifully finished.' },
    { name:'Bilal Ahmed', rating:5, img:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=70', review:'Their Kaju Katli tastes exactly like my grandmother\u2019s recipe. We now order our Eid mithai only from here.' },
    { name:'Sara Malik', rating:4, img:'https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Z2lybCUyMHBpY3R1cmV8ZW58MHx8MHx8fDA%3D', review:'Ordered a custom wedding cake and it exceeded expectations, both in taste and design. Highly recommend.' },
    { name:'Usman Tariq', rating:5, img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=70', review:'Fast delivery, fresh bread every morning. Their garlic bread has become a weekly staple in our home.' },
  ];

  /* ---------- helper: star rating markup ---------- */
  const stars = (r) => {
    const full = Math.round(r);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  };

  /* =========================================================
     RENDER: FEATURED CAKES
     ========================================================= */
  const cakesGrid = document.getElementById('cakesGrid');
  cakesGrid.innerHTML = CAKES.map(p => `
    <div class="product-card" data-name="${p.name}">
      <div class="product-thumb">
        <img loading="lazy" src="${p.img}" alt="${p.name}">
        ${p.tag ? `<span class="product-badge">${p.tag}</span>` : ''}
        <button class="wishlist-btn" data-wishlist="${p.id}" aria-label="Add to wishlist">♥</button>
      </div>
      <div class="product-info">
        <h4>${p.name}</h4>
        <span class="product-weight">${p.weight}</span>
        <p class="product-desc">${p.desc}</p>
        <div class="product-rating">${stars(p.rating)} <span>(${p.reviews})</span></div>
        <span class="product-availability ${p.stock ? '' : 'out'}">${p.stock ? '✓ In Stock' : 'Out of Stock'}</span>
        <div class="product-footer">
          <div><span class="price-old">Rs. ${p.oldPrice}</span><span class="price-new">Rs. ${p.price}</span></div>
          <button class="add-cart-btn" data-add="${p.id}" data-name="${p.name}" data-price="${p.price}" data-img="${p.img}" ${p.stock ? '' : 'disabled'}>Add</button>
        </div>
      </div>
    </div>
  `).join('');

  /* =========================================================
     RENDER: SWEETS
     ========================================================= */
  const sweetsGrid = document.getElementById('sweetsGrid');
  sweetsGrid.innerHTML = SWEETS.map(s => `
    <div class="sweet-card" data-name="${s.name}">
      <img loading="lazy" src="${s.img}" alt="${s.name}">
      <div class="sweet-info">
        <h4>${s.name}</h4>
        <p>${s.desc}</p>
        <div class="product-rating">${stars(s.rating)}</div>
        <div class="sweet-meta">
          <span class="price-new">Rs. ${s.price} <small style="color:var(--muted);font-size:.7rem;">${s.unit}</small></span>
          <button class="add-cart-btn" data-add="${s.id}" data-name="${s.name}" data-price="${s.price}" data-img="${s.img}">Order</button>
        </div>
      </div>
    </div>
  `).join('');

  /* =========================================================
     RENDER: BAKERY + FAST FOOD (mini cards)
     ========================================================= */
  const renderMini = (arr, el) => {
    el.innerHTML = arr.map(b => `
      <div class="mini-card" data-name="${b.name}">
        <img loading="lazy" src="${b.img}" alt="${b.name}">
        <div class="mini-info">
          <h5>${b.name}</h5>
          <span class="price-new">Rs. ${b.price}</span>
        </div>
      </div>
    `).join('');
  };
  renderMini(BAKERY, document.getElementById('bakeryGrid'));
  renderMini(FASTFOOD, document.getElementById('fastfoodGrid'));

  /* =========================================================
     RENDER: VIDEOS
     ========================================================= */
  const videoGrid = document.getElementById('videoGrid');
  videoGrid.innerHTML = VIDEOS.map(v => `
    <div class="video-card" data-animate="fade-up" data-video="${v.id}" tabindex="0" role="button" aria-label="Play ${v.title}">
      <img loading="lazy" src="${v.thumb}" alt="${v.title}">
      <div class="play-btn"></div>
      <div class="video-caption">
        <h4>${v.title}</h4>
        <p>${v.desc}</p>
      </div>
    </div>
  `).join('');

  /* ---------- Video lightbox: open on click / Enter, close on × / backdrop / Esc ---------- */
  const videoLightboxBackdrop = document.getElementById('videoLightboxBackdrop');
  const videoLightboxPlayer = document.getElementById('videoLightboxPlayer');
  const videoLightboxClose = document.getElementById('videoLightboxClose');

  const openVideoLightbox = (videoId) => {
    const v = VIDEOS.find(item => item.id === videoId);
    if (!v) return;
    videoLightboxPlayer.src = v.src;
    videoLightboxBackdrop.classList.add('active');
    videoLightboxPlayer.play().catch(() => {});
  };
  const closeVideoLightbox = () => {
    videoLightboxBackdrop.classList.remove('active');
    videoLightboxPlayer.pause();
    videoLightboxPlayer.removeAttribute('src');
    videoLightboxPlayer.load();
  };

  videoGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.video-card');
    if (card) openVideoLightbox(card.dataset.video);
  });
  videoGrid.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.video-card');
    if (card) { e.preventDefault(); openVideoLightbox(card.dataset.video); }
  });
  videoLightboxClose.addEventListener('click', closeVideoLightbox);
  videoLightboxBackdrop.addEventListener('click', (e) => {
    if (e.target === videoLightboxBackdrop) closeVideoLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && videoLightboxBackdrop.classList.contains('active')) closeVideoLightbox();
  });

  /* =========================================================
     RENDER: GALLERY (with filters)
     ========================================================= */
  const galleryGrid = document.getElementById('galleryGrid');
  const renderGallery = (filter) => {
    const items = filter === 'all' ? GALLERY : GALLERY.filter(g => g.cat === filter);
    galleryGrid.innerHTML = items.map(g => `
      <div class="gallery-item" data-animate="zoom">
        <img loading="lazy" src="${g.img}" alt="${g.label}">
        <div class="gi-overlay"><span>${g.label}</span></div>
      </div>
    `).join('');
    observeAnimations();
  };
  renderGallery('all');

  document.getElementById('galleryFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderGallery(btn.dataset.filter);
  });

  /* =========================================================
     RENDER: TESTIMONIALS SLIDER
     ========================================================= */
  const testimonialSlider = document.getElementById('testimonialSlider');
  const testimonialDots = document.getElementById('testimonialDots');
  testimonialSlider.innerHTML = TESTIMONIALS.map((t, i) => `
    <div class="testimonial-card ${i === 0 ? 'active' : ''}">
      <img loading="lazy" src="${t.img}" alt="${t.name}">
      <div class="t-rating">${stars(t.rating)}</div>
      <p>&ldquo;${t.review}&rdquo;</p>
      <h5>${t.name}</h5>
      <span>Verified Customer</span>
    </div>
  `).join('');
  testimonialDots.innerHTML = TESTIMONIALS.map((_, i) => `<span class="${i === 0 ? 'active' : ''}" data-i="${i}"></span>`).join('');

  let tIndex = 0;
  const tCards = () => document.querySelectorAll('.testimonial-card');
  const tDots = () => document.querySelectorAll('.testimonial-dots span');
  const showTestimonial = (i) => {
    tCards().forEach(c => c.classList.remove('active'));
    tDots().forEach(d => d.classList.remove('active'));
    tCards()[i].classList.add('active');
    tDots()[i].classList.add('active');
    tIndex = i;
  };
  testimonialDots.addEventListener('click', (e) => {
    if (e.target.dataset.i !== undefined) showTestimonial(Number(e.target.dataset.i));
  });
  setInterval(() => showTestimonial((tIndex + 1) % TESTIMONIALS.length), 5000);

  /* =========================================================
     HERO SLIDER
     ========================================================= */
  const slides = document.querySelectorAll('.hero-slide');
  const heroDots = document.getElementById('heroDots');
  heroDots.innerHTML = Array.from(slides).map((_, i) => `<span class="${i === 0 ? 'active' : ''}" data-i="${i}"></span>`).join('');
  let heroIndex = 0;
  const showSlide = (i) => {
    slides.forEach(s => s.classList.remove('active'));
    heroDots.querySelectorAll('span').forEach(d => d.classList.remove('active'));
    slides[i].classList.add('active');
    heroDots.querySelectorAll('span')[i].classList.add('active');
    heroIndex = i;
  };
  document.getElementById('heroNext').addEventListener('click', () => showSlide((heroIndex + 1) % slides.length));
  document.getElementById('heroPrev').addEventListener('click', () => showSlide((heroIndex - 1 + slides.length) % slides.length));
  heroDots.addEventListener('click', (e) => {
    if (e.target.dataset.i !== undefined) showSlide(Number(e.target.dataset.i));
  });
  let heroTimer = setInterval(() => showSlide((heroIndex + 1) % slides.length), 5500);

  /* =========================================================
     NAVBAR: sticky scroll effect + mobile toggle
     ========================================================= */
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) { navbar.classList.add('scrolled'); } else { navbar.classList.remove('scrolled'); }
    if (window.scrollY > 500) { scrollTopBtn.classList.add('show'); } else { scrollTopBtn.classList.remove('show'); }
  });
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navClose = document.getElementById('navClose');
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    document.body.classList.toggle('menu-open', navLinks.classList.contains('active'));
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
  });
  if (navClose) {
    navClose.addEventListener('click', () => {
      navLinks.classList.remove('active');
      document.body.classList.remove('menu-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  }
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('active');
    document.body.classList.remove('menu-open');
    navLinks.querySelectorAll('a').forEach(l => l.classList.remove('active'));
    a.classList.add('active');
  }));

  /* =========================================================
     SEARCH: overlay + basic live filter across catalogue
     ========================================================= */
  const searchOverlay = document.getElementById('searchOverlay');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const overlayBackdrop = document.getElementById('overlayBackdrop');
  const ALL_ITEMS = [...CAKES, ...SWEETS, ...BAKERY, ...FASTFOOD];

  const openSearch = () => { searchOverlay.classList.add('active'); searchInput.focus(); };
  const closeSearch = () => { searchOverlay.classList.remove('active'); searchInput.value = ''; searchResults.innerHTML = ''; };

  document.getElementById('searchToggle').addEventListener('click', openSearch);
  document.getElementById('searchClose').addEventListener('click', closeSearch);

  const runSearch = (query) => {
    const q = query.trim().toLowerCase();
    if (!q) { searchResults.innerHTML = ''; return; }
    const matches = ALL_ITEMS.filter(i => i.name.toLowerCase().includes(q)).slice(0, 8);
    searchResults.innerHTML = matches.length
      ? matches.map(m => `<div class="result-item" data-result-id="${m.id}"><span>${m.name}</span><span>Rs. ${m.price || ''}</span></div>`).join('')
      : `<p style="color:var(--muted)">No results found for "${query}"</p>`;
  };
  searchInput.addEventListener('input', (e) => runSearch(e.target.value));

  const mainSearch = document.getElementById('mainSearch');
  mainSearch.addEventListener('focus', openSearch);
  mainSearch.addEventListener('input', (e) => { searchInput.value = e.target.value; runSearch(e.target.value); });

  // Clicking a search result: close search, jump to the item's category
  // section, and briefly highlight its product card so it's easy to spot.
  searchResults.addEventListener('click', (e) => {
    const row = e.target.closest('.result-item');
    if (!row) return;
    const item = ALL_ITEMS.find(i => i.id === row.dataset.resultId);
    if (!item) return;

    closeSearch();

    const targetSection = document.getElementById(item.cat);
    const scrollToCard = () => {
      const card = document.querySelector(`[data-name="${CSS.escape(item.name)}"]`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.add('search-highlight');
        setTimeout(() => card.classList.remove('search-highlight'), 1800);
      } else if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    // Let the overlay finish closing before scrolling for a smoother feel.
    setTimeout(scrollToCard, 250);
  });

  /* =========================================================
     CART
     ========================================================= */
  const cartPanel = document.getElementById('cartPanel');
  const cartItemsEl = document.getElementById('cartItems');
  const cartCountEl = document.getElementById('cartCount');
  const cartTotalEl = document.getElementById('cartTotal');
  let cart = [];

  const openCart = () => { cartPanel.classList.add('active'); overlayBackdrop.classList.add('active'); };
  const closeCart = () => { cartPanel.classList.remove('active'); overlayBackdrop.classList.remove('active'); };

  document.getElementById('cartToggle').addEventListener('click', openCart);
  document.getElementById('cartClose').addEventListener('click', closeCart);
  overlayBackdrop.addEventListener('click', () => { closeCart(); closeSearch(); searchOverlay.classList.remove('active'); });

  const cartEmptyNote = document.getElementById('cartEmptyNote');
  const checkoutBtn = document.getElementById('checkoutBtn');

  // Renders the cart list, each row keyed by product id (not array index)
  // so +/- controls always target the correct item even after removals.
  const renderCart = () => {
    if (!cart.length) {
      cartItemsEl.innerHTML = `<p class="cart-empty">Your cart is empty. Add something delicious!</p>`;
    } else {
      cartItemsEl.innerHTML = cart.map((c) => `
        <div class="cart-item" data-cart-row="${c.id}">
          <img src="${c.img}" alt="${c.name}">
          <div class="ci-info">
            <h5>${c.name}</h5>
            <span class="ci-price">Rs. ${(c.price * c.qty).toLocaleString()}</span>
            <div class="qty-controls">
              <button class="qty-btn" data-decr="${c.id}" aria-label="Decrease quantity">&minus;</button>
              <span class="qty-value">${c.qty}</span>
              <button class="qty-btn" data-incr="${c.id}" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <button data-remove="${c.id}" aria-label="Remove item">&times;</button>
        </div>
      `).join('');
    }
    const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
    cartTotalEl.textContent = `Rs. ${total.toLocaleString()}`;
    cartCountEl.textContent = cart.reduce((sum, c) => sum + c.qty, 0);

    // Feature 5: disable checkout / show empty note when cart has nothing in it
    const isEmpty = cart.length === 0;
    checkoutBtn.disabled = isEmpty;
    cartEmptyNote.style.display = isEmpty ? 'block' : 'none';
  };

  document.body.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      const { add, name, price, img } = addBtn.dataset;
      const existing = cart.find(c => c.id === add);
      // Clicking "Add to Cart" again for an existing product increases its
      // quantity instead of creating a duplicate row.
      if (existing) { existing.qty += 1; } else { cart.push({ id: add, name, price: Number(price), img, qty: 1 }); }
      renderCart();
      openCart();
      addBtn.textContent = 'Added ✓';
      setTimeout(() => { addBtn.textContent = addBtn.closest('.sweet-card') ? 'Order' : 'Add'; }, 1200);
    }

    const incrBtn = e.target.closest('[data-incr]');
    if (incrBtn) {
      const item = cart.find(c => c.id === incrBtn.dataset.incr);
      if (item) { item.qty += 1; renderCart(); }
    }

    const decrBtn = e.target.closest('[data-decr]');
    if (decrBtn) {
      const item = cart.find(c => c.id === decrBtn.dataset.decr);
      if (item) {
        item.qty -= 1;
        // If quantity becomes 0, remove the item from the cart entirely.
        if (item.qty <= 0) { cart = cart.filter(c => c.id !== item.id); }
        renderCart();
      }
    }

    const removeBtn = e.target.closest('[data-remove]');
    if (removeBtn) {
      cart = cart.filter(c => c.id !== removeBtn.dataset.remove);
      renderCart();
    }

    const wishBtn = e.target.closest('[data-wishlist]');
    if (wishBtn) { wishBtn.classList.toggle('active'); }
  });

  renderCart(); // set initial disabled/empty state on load

  /* =========================================================
     CHECKOUT MODAL + WHATSAPP ORDER MESSAGE
     (new functionality only — existing cart code above untouched)
     ========================================================= */
  const BAKERY_WHATSAPP_NUMBER = '923001234567';

  const checkoutModalBackdrop = document.getElementById('checkoutModalBackdrop');
  const checkoutOrderList = document.getElementById('checkoutOrderList');
  const checkoutSubtotal = document.getElementById('checkoutSubtotal');
  const checkoutForm = document.getElementById('checkoutForm');
  const checkoutNameInput = document.getElementById('checkoutName');
  const checkoutPhoneInput = document.getElementById('checkoutPhone');
  const checkoutAddressInput = document.getElementById('checkoutAddress');
  const checkoutNotesInput = document.getElementById('checkoutNotes');

  const clearCheckoutErrors = () => {
    ['checkoutName', 'checkoutPhone', 'checkoutAddress'].forEach(id => {
      document.getElementById(id).closest('.checkout-field').classList.remove('has-error');
      document.getElementById(id + 'Error').textContent = '';
    });
  };

  const showCheckoutError = (fieldId, message) => {
    document.getElementById(fieldId).closest('.checkout-field').classList.add('has-error');
    document.getElementById(fieldId + 'Error').textContent = message;
  };

  // Builds the order preview list + subtotal shown inside the modal
  const renderCheckoutPreview = () => {
    checkoutOrderList.innerHTML = cart.map(c => `
      <div class="checkout-order-row">
        <div>
          <span class="co-name">${c.name}</span>
          <span class="co-qty">Qty: ${c.qty}</span>
        </div>
        <span class="co-price">Rs. ${(c.price * c.qty).toLocaleString()}</span>
      </div>
    `).join('');
    const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
    checkoutSubtotal.textContent = `Rs. ${total.toLocaleString()}`;
  };

  const openCheckoutModal = () => {
    if (!cart.length) return; // Feature 5: guarded, button is disabled anyway
    renderCheckoutPreview();
    clearCheckoutErrors();
    checkoutModalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeCheckoutModal = () => {
    checkoutModalBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  };

  checkoutBtn.addEventListener('click', openCheckoutModal);
  document.getElementById('checkoutModalClose').addEventListener('click', closeCheckoutModal);

  // Close on outside click (clicking the backdrop itself, not the modal card)
  checkoutModalBackdrop.addEventListener('click', (e) => {
    if (e.target === checkoutModalBackdrop) closeCheckoutModal();
  });

  // Close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && checkoutModalBackdrop.classList.contains('active')) closeCheckoutModal();
  });

  // Builds the formatted WhatsApp order message
  const buildWhatsappMessage = ({ name, phone, address, notes }) => {
    const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
    let msg = `Hello Naveed Bakers & Sweets,\n\nI would like to place an order.\n\nOrder Details\n`;
    cart.forEach((c, i) => {
      msg += `\n${i + 1}.\n${c.name}\nQuantity: ${c.qty}\nPrice: Rs.${c.price}\nSubtotal: Rs.${c.price * c.qty}\n`;
    });
    msg += `\n--------------------------------\nTotal:\nRs.${total}\n--------------------------------\n`;
    msg += `\nCustomer Name:\n${name}\n\nPhone:\n${phone}\n\nAddress:\n${address}\n\nNotes:\n${notes || '-'}\n`;
    msg += `\nPlease confirm my order.\nThank you.`;
    return msg;
  };

  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearCheckoutErrors();

    const name = checkoutNameInput.value.trim();
    const phone = checkoutPhoneInput.value.trim();
    const address = checkoutAddressInput.value.trim();
    const notes = checkoutNotesInput.value.trim();

    // Feature 7: required-field validation — do not open WhatsApp if invalid
    let valid = true;
    if (!name) { showCheckoutError('checkoutName', 'Please enter your name.'); valid = false; }
    if (!phone) { showCheckoutError('checkoutPhone', 'Please enter your phone number.'); valid = false; }
    if (!address) { showCheckoutError('checkoutAddress', 'Please enter your delivery address.'); valid = false; }
    if (!valid) return;

    const message = buildWhatsappMessage({ name, phone, address, notes });
    const url = `https://wa.me/${BAKERY_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    closeCheckoutModal();
  });

  /* =========================================================
     FAQ ACCORDION
     ========================================================= */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  /* =========================================================
     CONTACT FORM + NEWSLETTER (client-side only, no backend)
     ========================================================= */
  const contactForm = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formNote.textContent = 'Thank you! Your message has been received — our team will contact you shortly.';
    contactForm.reset();
    setTimeout(() => formNote.textContent = '', 5000);
  });

  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input');
    input.value = '';
    input.placeholder = 'Subscribed! ✓';
    setTimeout(() => input.placeholder = 'Your email address', 3000);
  });

  /* =========================================================
     SCROLL REVEAL ANIMATIONS
     ========================================================= */
  function observeAnimations() {
    const els = document.querySelectorAll('[data-animate]:not(.in-view)');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    els.forEach(el => io.observe(el));
  }
  observeAnimations();

  /* ---------- footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});
