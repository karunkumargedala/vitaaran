// Default services and prices. The admin panel can override names and prices.
const servicesData = [
      {
        id: 'plain_blouse',
        category: 'blouse',
        price: 120,
        urgentExtra: 150,
        hasLiningOption: false,
        en: {
          name: 'Plain Blouse',
          desc: 'Comfortable daily-wear cotton or silk-cotton blouse with neat darts, piping, and secure hook finishing.',
          tag: '3 Days • ₹120'
        },
        te: {
          name: 'ప్లెయిన్ బ్లౌజ్ (Plain Blouse)',
          desc: 'రోజువారీ వాడకానికి సౌకర్యవంతమైన ఫిట్టింగ్, పైపింగ్ మరియు నీట్ హుక్స్ ఫినిషింగ్‌తో కుట్టబడును.',
          tag: '3 రోజులు • ₹120'
        }
      },
      {
        id: 'lining_blouse',
        category: 'blouse',
        price: 240,
        urgentExtra: 150,
        hasLiningOption: true,
        defaultLining: true,
        en: {
          name: 'Lining Blouse',
          desc: 'Pre-shrunk lining finish for silk & fancy sarees. Customer provides lining cloth (or +₹80 if provided by Stitch House).',
          tag: '3 Days • ₹240*'
        },
        te: {
          name: 'లైనింగ్ బ్లౌజ్ (Lining Blouse)',
          desc: 'పట్టు & ఫ్యాన్సీ చీరలకు పర్ఫెక్ట్ ఫిట్టింగ్. లైనింగ్ క్లాత్ కస్టమర్ తీసుకురావాలి (లేదా మా వద్ద తీసుకుంటే +₹80 అదనం).',
          tag: '3 రోజులు • ₹240*'
        }
      },
      {
        id: 'bridal_maggam',
        category: 'blouse',
        price: 950,
        urgentExtra: 250,
        hasLiningOption: true,
        defaultLining: false,
        en: {
          name: 'Designer / Maggam / Bridal Blouse',
          desc: 'Heavy bridal Maggam work, princess cut, boat neck, deep back designs, and custom latkans.',
          tag: 'Bridal • From ₹950'
        },
        te: {
          name: 'డిజైనర్ / మగ్గం / బ్రైడల్ బ్లౌజ్',
          desc: 'పెళ్లిళ్ల ప్రత్యేక మగ్గం వర్క్, ప్రిన్సెస్ కట్, బోట్ నెక్ మరియు అందమైన లట్కన్స్‌తో డిజైన్ చేయబడును.',
          tag: 'బ్రైడల్ • ₹950 నుండి'
        }
      },
      {
        id: 'salwar_suit',
        category: 'ethnic',
        price: 250,
        urgentExtra: 150,
        hasLiningOption: true,
        defaultLining: false,
        en: {
          name: 'Punjabi / Salwar Suit',
          desc: 'Custom-fitted kurta top with Patiala, churidar, or straight pant stitching and neck styling.',
          tag: '3 Days • ₹250'
        },
        te: {
          name: 'పంజాబీ / సల్వార్ సూట్',
          desc: 'మీ కొలతలకు తగినట్లుగా కుర్తా టాప్ మరియు పటియాలా, చుడీదార్ లేదా స్ట్రెయిట్ ప్యాంట్ స్టిచింగ్.',
          tag: '3 రోజులు • ₹250'
        }
      },
      {
        id: 'anarkali',
        category: 'ethnic',
        price: 270,
        urgentExtra: 150,
        hasLiningOption: true,
        defaultLining: false,
        en: {
          name: 'Anarkali / Long Frock',
          desc: 'Graceful flared umbrella and kali-cut long frocks crafted from sarees or dress materials.',
          tag: '3 Days • ₹270'
        },
        te: {
          name: 'అనార్కలీ / లాంగ్ ఫ్రాక్',
          desc: 'చీరలు లేదా డ్రెస్ మెటీరియల్స్‌తో అందమైన ఫ్లేర్డ్ అంబ్రెల్లా మరియు లాంగ్ ఫ్రాక్స్ కుట్టబడును.',
          tag: '3 రోజులు • ₹270'
        }
      },
      {
        id: 'lehenga',
        category: 'ethnic',
        price: 230,
        urgentExtra: 150,
        hasLiningOption: true,
        defaultLining: false,
        en: {
          name: 'Lehenga / Half-Saree (Langa Voni)',
          desc: 'Traditional Pattu Langa Voni & festive lehenga skirts with structured waistband and zip closure.',
          tag: '3 Days • ₹230'
        },
        te: {
          name: 'లెహంగా / హాఫ్-శారీ (లంగా ఓణీ)',
          desc: 'పట్టు లంగా ఓణీలు మరియు పండుగ లెహంగాలు చక్కటి ఫినిషింగ్‌తో కుట్టబడును.',
          tag: '3 రోజులు • ₹230'
        }
      },
      {
        id: 'saree_fall',
        category: 'saree',
        price: 100,
        urgentExtra: 50,
        hasLiningOption: false,
        en: {
          name: 'Saree Fall & Pico',
          desc: 'Invisible hand-stitched saree fall attachment and neat edge pico finishing for silk & cotton sarees.',
          tag: 'Quick • ₹100'
        },
        te: {
          name: 'శారీ ఫాల్ & పీకో (Saree Fall & Pico)',
          desc: 'పట్టు మరియు కాటన్ చీరలకు కుట్టు బయటకు కనిపించకుండా నీట్‌గా ఫాల్ మరియు పీకో వేయబడును.',
          tag: 'త్వరితగతిన • ₹100'
        }
      },
      {
        id: 'kids_ethnic',
        category: 'saree',
        price: 200,
        urgentExtra: 150,
        hasLiningOption: true,
        defaultLining: false,
        en: {
          name: 'Kids Ethnic / Pattu Frocks',
          desc: 'Soft-lined kids pattu pavadai, birthday frocks, and festive outfits tailored for comfort.',
          tag: '3 Days • ₹200'
        },
        te: {
          name: 'పిల్లల పట్టు ఫ్రాక్స్ & ఎత్నిక్ వేర్',
          desc: 'చిన్నారులకు మెత్తని లైనింగ్‌తో కూడిన పట్టు పావడాలు మరియు ఫ్రాక్స్ సౌకర్యవంతంగా కుట్టబడును.',
          tag: '3 రోజులు • ₹200'
        }
      },
      {
        id: 'alterations',
        category: 'saree',
        price: 50,
        urgentExtra: 50,
        hasLiningOption: false,
        en: {
          name: 'Alterations & Restyling',
          desc: 'Blouse tightening/loosening, sleeve additions, kurta length adjustment, and zip replacement.',
          tag: 'From ₹50'
        },
        te: {
          name: 'ఆల్టరేషన్స్ (Alterations)',
          desc: 'బ్లౌజ్ టైట్/లూజ్ చేయడం, హ్యాండ్స్ జతచేయడం మరియు డ్రెస్ పొడవు సర్దుబాటు చేయబడును.',
          tag: '₹50 నుండి'
        }
      }
    ];
