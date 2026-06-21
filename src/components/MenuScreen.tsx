import React, { useState, useMemo } from 'react';
import { Search, Plus, Sparkles, Filter, Check } from 'lucide-react';
import { Language } from '../translations';

export interface MenuItem {
  id: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
  price: number;
  category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Coffee' | 'Tea' | 'Juice';
  icon: string; // Emoji representing the dish
  color: string; // Tailwind gradient classes
}

interface MenuScreenProps {
  language: Language;
  onAddToCart: (item: MenuItem) => void;
  cartCount: Record<string, number>;
}

export const MenuScreen: React.FC<MenuScreenProps> = ({
  language,
  onAddToCart,
  cartCount
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'Breakfast' | 'Lunch' | 'Dinner' | 'Coffee' | 'Tea' | 'Juice'>('Lunch');
  const [searchTerm, setSearchTerm] = useState('');

  // Static highly customized Ethiopian menu data
  const menuItems: MenuItem[] = [
    {
      id: "BT-101",
      name: { en: "Special Firfir", am: "ልዩ ፍርፍር", om: "Special Firfir" },
      description: { 
        en: "Hand-shredded fresh beef firfir stew infused with spices and fresh chili peppers.", 
        am: "በመካከለኛ ቅመም የተሰራ ልዩ የበሬ ስጋ ፍርፍር ከቃሪያ ጋር።", 
        om: "Firfir foon loonii kan qorichaan midhaagfame." 
      },
      price: 120,
      category: "Breakfast",
      icon: "🥘",
      color: "from-amber-500 to-orange-600"
    },
    {
      id: "BT-102",
      name: { en: "Chechebsa & Honey", am: "ጨጨብሳ በንብ ማር", om: "Caccabsaa fi Damma" },
      description: { 
        en: "Fine traditional flatbread shredded and pan-fried with direct clarified kibe-butter and raw organic honey.", 
        am: "በባህል ቂቤ የተጨፈለቀ ጨጨብሳ ከጥሩ ንብ ማር ጋር።", 
        om: "Caccabsaa qoricha qulqulluun mi'aaye damma waliin." 
      },
      price: 110,
      category: "Breakfast",
      icon: "🥞",
      color: "from-amber-400 to-yellow-600"
    },
    {
      id: "BT-103",
      name: { en: "Shahan Ful", am: "ሻሃን ፉል", om: "Fuuli" },
      description: { 
        en: "Hot fava bean purée loaded with organic chopped onions, green peppers, tomatoes, and dynamic sesame glaze.", 
        am: "ባቄላ፣ ሽንኩርትና ቲማቲም በባለሙያ የተደቆሰ ፉል ከዘይት ጋር።", 
        om: "Fuulii dhangala'aa gaarii foonii fi bilbila waliin." 
      },
      price: 100,
      category: "Breakfast",
      icon: "🥣",
      color: "from-yellow-400 to-amber-500"
    },
    {
      id: "LH-201",
      name: { en: "Beyaynetu Platter", am: "ቅልቅል በያይነቱ", om: "Beyaynetu Platter" },
      description: { 
        en: "An assortment of colorful, flavor-packed vegan stews layered gracefully onto a giant, fresh teff single injera.", 
        am: "የምስር፣ የአተር እሸትና የተለያዩ የአትክልት ወጦች ጥምረት በንጹህ የመሶብ እንጀራ።", 
        om: "Gosa tajaajila nyaata Beyaaynetuu adda addaa." 
      },
      price: 180,
      category: "Lunch",
      icon: "🥗",
      color: "from-emerald-500 to-teal-600"
    },
    {
      id: "LH-202",
      name: { en: "Sizzling Tibs Injera", am: "የበሬ ስጋ ጥብስ", om: "Tibs Injera" },
      description: { 
        en: "Prime lean beef cubes seared perfectly with sliced purple onions, hot green peppers, and aromatic field rosemary.", 
        am: "መካከለኛ የበሬ ስጋ ጥብስ በነጭ ሽንኩርትና ቃሪያ ተቁላልቶ የቀረበ።", 
        om: "Foorii foon loonii madaalawaa fi sassaasii ta'e." 
      },
      price: 220,
      category: "Lunch",
      icon: "🥩",
      color: "from-red-500 to-rose-600"
    },
    {
      id: "LH-203",
      name: { en: "Shiro Tegabino", am: "ሽሮ ተጋቢኖ", om: "Shiro Tegabino" },
      description: { 
        en: "Flavorsome ground chickpea flour cooked bubbling hot and seasoned in an authentic organic clay pot table-side.", 
        am: "በባህል ድስት ተንተክትኮ የሚበስል ጣፋጭ የሽሮ ወጥ።", 
        om: "Shifoo Tegabinoo gaarii kan teessuma dhoqqeetiin bilcheeffame." 
      },
      price: 150,
      category: "Lunch",
      icon: "🍲",
      color: "from-amber-600 to-red-650"
    },
    {
      id: "DR-301",
      name: { en: "Doro Wat", am: "ልዩ ዶሮ ወጥ", om: "Doro Wat" },
      description: { 
        en: "Slow-simmered rich chicken stew, spiced with authentic local berbere, boiled egg, and prime chicken drumsticks.", 
        am: "በባህል ቅመም የተሰራ ምርጥ ዶሮ ወጥ ከአንድ ሙሉ እንቁላል ጋር።", 
        om: "Doro Wat qoricha gaariin bilcheeffame killee waliin." 
      },
      price: 260,
      category: "Dinner",
      icon: "🍗",
      color: "from-red-700 to-orange-800"
    },
    {
      id: "DR-302",
      name: { en: "Beef Goulash", am: "የበሬ ጉላሽ", om: "Beef Goulash" },
      description: { 
        en: "Classic savory tender beef stew coated in organic glazed red tomato sauce, served on baked rosemary potato slices.", 
        am: "ለስላሳ የበሬ ስጋ ወጥ በቲማቲም መረቅ ከተጠበሰ ድንች ጋር።", 
        om: "Gulaashii foon loonii kormaa dhangala'aa gaarii." 
      },
      price: 200,
      category: "Dinner",
      icon: "🍜",
      color: "from-amber-700 to-yellow-800"
    },
    {
      id: "CF-401",
      name: { en: "Traditional Buna", am: "በባህል ጀበና ቡና", om: "Buna Jebena" },
      description: { 
        en: "Pure fresh beans roasted active wood-side and served smoking hot in a traditional clay Jebena.", 
        am: "በጣፋጭ የከሰል ፍም ተቆልቶ በጀበና የቀረበ አማላይ ቡና።", 
        om: "Buna jabeenaan dhihaate kan ijaa ho'u." 
      },
      price: 30,
      category: "Coffee",
      icon: "☕",
      color: "from-neutral-700 to-neutral-900"
    },
    {
      id: "CF-402",
      name: { en: "Double Macchiato", am: "ማኪያቶ", om: "Machiato" },
      description: { 
        en: "Intelligent layered espresso with micro-foam steamed dairy, finished with rich gold cocoa dust spray.", 
        am: "ደማቅ ማኪያቶ በተንተከተከ ወተት አረፋ አጌጦ የቀረበ።", 
        om: "Maakiyaatoo dhangala'aa aannaniin hojjetame." 
      },
      price: 45,
      category: "Coffee",
      icon: "🥛",
      color: "from-amber-800 to-neutral-800"
    },
    {
      id: "TE-501",
      name: { en: "Spiced Chai", am: "የቅመም ሻይ", om: "Shayi Qimami" },
      description: { 
        en: "Organic Ceylon steep spiced with hot whole ginger roots, crushed green cardamom pods, cloves, and sugar cane.", 
        am: "በባህል ቅመም የተዘጋጀ ምርጥ የቅመም ሻይ ከቀረፋ ጋር።", 
        om: "Shaayii qimamii adda addaa mi'aaye." 
      },
      price: 25,
      category: "Tea",
      icon: "🍵",
      color: "from-teal-600 to-emerald-700"
    },
    {
      id: "JC-601",
      name: { en: "Avocado Mango Mix", am: "አቮካዶ ማንጎ ጭማቂ", om: "Avocado Mango Mix" },
      description: { 
        en: "Layered thick purée of rich avocados and honey-sweet organic mango chunks, fresh lime juice squeeze.", 
        am: "ደማቅና ለስላሳ አቮካዶ ከማር ማንጎ ጭማቂ ጋር በንብርብር የተዘጋጀ።", 
        om: "Kuusaa dhangala'aa avokaadoo mango waliin qophaa'e." 
      },
      price: 60,
      category: "Juice",
      icon: "🍹",
      color: "from-lime-500 to-orange-500"
    }
  ];

  const categories = [
    { key: 'Breakfast', label: { en: 'Breakfast', am: 'ቁርስ', om: 'Ciree' }, emoji: '🍳' },
    { key: 'Lunch', label: { en: 'Lunch', am: 'ምሳ', om: 'Dihata' }, emoji: '🥗' },
    { key: 'Dinner', label: { en: 'Dinner', am: 'እራት', om: 'Iraata' }, emoji: '🍱' },
    { key: 'Coffee', label: { en: 'Coffee', am: 'ቡና', om: 'Buna' }, emoji: '☕' },
    { key: 'Tea', label: { en: 'Tea', am: 'ሻይ', om: 'Shayi' }, emoji: '🍵' },
    { key: 'Juice', label: { en: 'Juice', am: 'ጭማቂ', om: 'Cuunfaa' }, emoji: '🍹' },
  ] as const;

  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      const matchCategory = item.category === selectedCategory;
      const matchSearch = searchTerm === '' || 
        item.name[language].toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description[language].toLowerCase().includes(searchTerm.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [selectedCategory, searchTerm, language]);

  return (
    <div className="space-y-5">
      {/* Category header */}
      <div className="text-left">
        <h2 className="text-xl font-extrabold text-slate-800 tracking-tight font-sans">
          Federal Diners Buffet
        </h2>
        <p className="text-xs text-slate-500 font-medium">
          Deduct subsidies automatically through secure biometric cafeteria terminals.
        </p>
      </div>

      {/* Modern High-contrast search box */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
        <input
          type="text"
          placeholder={language === 'am' ? "ጣፋጭ ምግብ ይፈልጉ..." : language === 'om' ? "Nyaata barbaadi..." : "Search delicious meals..."}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-white border border-slate-200 rounded-2xl pl-11 pr-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#134074] focus:border-[#134074] transition"
        />
      </div>

      {/* Styled quick category switcher with smooth scrolling */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none -mx-1 px-1">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => {
              setSelectedCategory(cat.key);
              setSearchTerm('');
            }}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 whitespace-nowrap cursor-pointer flex items-center gap-1.5 border-2 ${
              selectedCategory === cat.key
                ? "bg-[#134074] text-white border-[#134074] shadow-md scale-102"
                : "bg-white border-slate-205 text-slate-650 hover:bg-slate-50"
            }`}
          >
            <span className="text-sm shrink-0">{cat.emoji}</span>
            <span>{cat.label[language]}</span>
          </button>
        ))}
      </div>

      {/* Dynamic menu items listing */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredItems.map((item) => {
          const count = cartCount[item.id] || 0;
          return (
            <div 
              key={item.id} 
              className="bg-white border border-slate-200 rounded-3xl p-4 flex gap-4 text-left shadow-xs hover:shadow-md transition active:scale-[0.99] duration-250 relative overflow-hidden"
            >
              {/* Gold light overlay for high-polished look */}
              <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-tr ${item.color} opacity-5 rounded-bl-full pointer-events-none`} />

              {/* High contrast food icon widget */}
              <div className="w-20 h-20 shrink-0 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-4xl font-semibold select-none relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-tr ${item.color} opacity-10`} />
                <span>{item.icon}</span>
              </div>

              {/* Informative block */}
              <div className="flex-grow min-w-0 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start gap-1">
                    <h3 className="text-xs font-bold text-slate-800 tracking-tight truncate">
                      {item.name[language]}
                    </h3>
                    <span className="text-xs font-bold text-[#134074] font-mono shrink-0 whitespace-nowrap bg-blue-50 px-2 py-0.5 rounded-lg border border-blue-100">
                      {item.price} ETB
                    </span>
                  </div>
                  <p className="text-[10.5px] text-slate-400 font-medium leading-relaxed mt-1 line-clamp-2">
                    {item.description[language]}
                  </p>
                </div>

                {/* Tactile Big Touch target Add Button */}
                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => onAddToCart(item)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all duration-200 cursor-pointer flex items-center gap-1 min-h-[38px] ${
                      count > 0 
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100" 
                        : "bg-blue-50/70 hover:bg-[#134074] text-[#134074] hover:text-white border border-blue-100"
                    }`}
                  >
                    {count > 0 ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Added ({count})</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {filteredItems.length === 0 && (
          <div className="col-span-full py-16 text-center text-slate-400 text-xs bg-white border border-slate-205 rounded-3xl p-6">
            No dynamic menu dishes match your active category input filters.
          </div>
        )}
      </div>
    </div>
  );
};
