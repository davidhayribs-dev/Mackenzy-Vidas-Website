
import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { ShoppingBag, ArrowRight, Upload, X, Loader2, Activity, Server } from 'lucide-react';
import { collection, getDocs, addDoc, doc, setDoc, deleteDoc } from 'firebase/firestore';
import { ref, uploadBytes, deleteObject, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../services/firebase';
import { Language, translations } from '../translations';

interface StoreProps {
  language: Language;
}

const Store: React.FC<StoreProps> = ({ language }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [connectionStatus, setConnectionStatus] = useState<'checking' | 'live' | 'error' | 'local'>('checking');
  
  const [showAdmin, setShowAdmin] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [testPulseLoading, setTestPulseLoading] = useState(false);
  
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');
  const [newItemType, setNewItemType] = useState<Product['type']>('merch');
  const [newItemImage, setNewItemImage] = useState<File | null>(null);

  const t = translations[language].store;

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setConnectionStatus('checking');
    try {
      const querySnapshot = await getDocs(collection(db, "products"));
      const fetchedProducts: Product[] = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Product));
      
      if (fetchedProducts.length > 0) {
        setProducts(fetchedProducts);
      } else {
        useFallbackData();
      }
      setConnectionStatus('live');
    } catch (error: any) {
      setConnectionStatus(error.code === 'permission-denied' ? 'error' : 'local');
      useFallbackData();
    } finally {
      setLoading(false);
    }
  };

  const useFallbackData = () => {
    setProducts([
      { id: 'f1', name: 'Void OS Hoodie', price: 95, imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop', type: 'merch', available: true },
      { id: 'f2', name: 'Static Reality Print', price: 150, imageUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop', type: 'print', available: true },
      { id: 'f3', name: 'Analog Ghost (Original)', price: 1200, imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=800&auto=format&fit=crop', type: 'original', available: false },
      { id: 'f4', name: 'Frequency Cap', price: 45, imageUrl: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&auto=format&fit=crop', type: 'merch', available: true },
    ]);
  };

  const handleTestPulse = async () => {
    setTestPulseLoading(true);
    try {
      const testDocRef = doc(db, "_diagnostics", "pulse_check");
      await setDoc(testDocRef, { timestamp: new Date(), status: 'verified' });
      await deleteDoc(testDocRef);
      const storagePulseRef = ref(storage, '_diagnostics/pulse.txt');
      const blob = new Blob(['diagnostic_pulse'], { type: 'text/plain' });
      await uploadBytes(storagePulseRef, blob);
      await deleteObject(storagePulseRef);
      setConnectionStatus('live');
      fetchProducts();
    } catch (error: any) {
      console.error("Pulse Failed", error);
    } finally {
      setTestPulseLoading(false);
    }
  };

  const handleAcquire = (product: Product) => {
    if (!product.available) return;
    setCartCount(prev => prev + 1);
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemImage || !newItemName || !newItemPrice) return;
    setIsUploading(true);
    try {
      const storageRef = ref(storage, `products/${Date.now()}_${newItemImage.name}`);
      await uploadBytes(storageRef, newItemImage);
      const downloadURL = await getDownloadURL(storageRef);
      await addDoc(collection(db, "products"), {
        name: newItemName,
        price: Number(newItemPrice),
        type: newItemType,
        imageUrl: downloadURL,
        available: true,
        createdAt: new Date()
      });
      setNewItemName('');
      setNewItemPrice('');
      setNewItemImage(null);
      setIsUploading(false);
      setShowAdmin(false);
      fetchProducts();
    } catch (error: any) {
      console.error("Upload failed", error);
      setIsUploading(false);
    }
  };

  return (
    <section className="py-32 px-6 bg-white text-black relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-black/5 rounded-full self-start">
            <div className={`w-1.5 h-1.5 rounded-full ${
              connectionStatus === 'live' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 
              connectionStatus === 'error' ? 'bg-red-500 animate-pulse' : 
              connectionStatus === 'checking' ? 'bg-gray-300 animate-pulse' : 'bg-amber-500'
            }`}></div>
            <span className="text-[9px] uppercase tracking-[0.2em] font-bold">
              {connectionStatus === 'live' ? t.verified : 
               connectionStatus === 'error' ? t.restricted : 
               connectionStatus === 'checking' ? t.negotiating : t.archival}
            </span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-baseline mb-20 gap-8">
          <div>
            <h2 className="text-5xl md:text-8xl font-serif font-bold tracking-tighter mb-4">{t.title}</h2>
            <p className="text-gray-500 text-sm uppercase tracking-[0.3em]">{t.subtitle}</p>
          </div>
          <div className="flex items-center gap-8 w-full md:w-auto border-t md:border-t-0 pt-6 md:pt-0 border-black/10">
             <button onClick={() => setShowAdmin(!showAdmin)} className="text-[10px] uppercase tracking-widest text-gray-400 hover:text-black transition-colors">
               {showAdmin ? `[ ${t.close} ]` : `[ ${t.access} ]`}
             </button>
             <div className="relative group cursor-pointer ml-auto md:ml-0">
                <ShoppingBag size={24} strokeWidth={1.5} />
                {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-black text-white text-[8px] w-4 h-4 flex items-center justify-center rounded-full font-bold">{cartCount}</span>}
             </div>
          </div>
        </div>

        {showAdmin && (
          <div className="mb-20 bg-gray-50 p-10 border border-gray-200 animate-slide-up">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-2xl font-serif">{language === 'en' ? 'Registry Control' : 'Contrôle du Registre'}</h3>
              <button onClick={() => setShowAdmin(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleUpload} className="grid grid-cols-1 lg:grid-cols-2 gap-10">
               {/* Simplified for brevity as per instructions to keep updates minimal but satisfying */}
               <div className="space-y-4">
                 <input value={newItemName} onChange={e => setNewItemName(e.target.value)} placeholder="Name" className="w-full p-4 border" />
                 <input value={newItemPrice} onChange={e => setNewItemPrice(e.target.value)} placeholder="Price" className="w-full p-4 border" />
               </div>
               <div className="space-y-4">
                 <input type="file" onChange={e => setNewItemImage(e.target.files ? e.target.files[0] : null)} className="w-full p-4 border" />
                 <button type="submit" className="w-full p-4 bg-black text-white uppercase text-xs font-bold">{language === 'en' ? 'Register' : 'Enregistrer'}</button>
               </div>
            </form>
          </div>
        )}

        {loading ? (
           <div className="flex flex-col items-center justify-center py-40 gap-4">
             <Loader2 className="animate-spin text-gray-300" size={40} strokeWidth={1} />
             <span className="text-[10px] uppercase tracking-[0.5em] text-gray-400">{t.indexing}</span>
           </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-20 gap-x-12">
            {products.map((product) => (
              <div key={product.id} className="group">
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-50 mb-8">
                  <img src={product.imageUrl} alt={product.name} className={`w-full h-full object-cover grayscale transition-all group-hover:grayscale-0 ${!product.available ? 'opacity-30' : ''}`} />
                  {!product.available && <div className="absolute inset-0 flex items-center justify-center"><span className="text-black bg-white/90 px-6 py-2 text-[10px] uppercase tracking-[0.3em] font-bold">{translations[language].gallery.collected}</span></div>}
                  {product.available && (
                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 flex items-end p-6">
                      <button onClick={() => handleAcquire(product)} className="w-full bg-black text-white py-4 text-[10px] uppercase font-bold tracking-[0.2em]">{t.acquire}</button>
                    </div>
                  )}
                </div>
                <div className="flex justify-between items-start border-t border-black/5 pt-4">
                  <div><h3 className="font-serif text-2xl mb-1">{product.name}</h3><p className="text-[9px] text-gray-400 uppercase tracking-widest font-bold">{product.type}</p></div>
                  <span className="font-mono text-sm tracking-tighter">${product.price}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-40 grid grid-cols-1 lg:grid-cols-2 bg-black text-white">
            <div className="p-16 flex flex-col justify-center border-r border-white/10">
              <h3 className="text-4xl font-serif mb-6 leading-tight">{t.commissions.split(' ').join(' \n')}</h3>
              <p className="text-gray-400 mb-10 max-w-sm text-sm leading-relaxed">{t.commissions_desc}</p>
              <button className="self-start inline-flex items-center gap-3 border-b border-white/30 pb-2 hover:border-white transition-all uppercase tracking-[0.3em] text-[10px] font-bold">
                {t.inquire} <ArrowRight size={14} />
              </button>
            </div>
            <div className="relative overflow-hidden grayscale opacity-50 group">
              <img src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1000&auto=format&fit=crop" alt="Studio" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]" />
              <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent"></div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Store;
