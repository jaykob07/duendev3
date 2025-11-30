import React, { useState, useEffect } from 'react';
import { 
  Lock, 
  LogOut, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Twitter, 
  Search, 
  Filter, 
  Check, 
  Loader2, 
  ShoppingBag, 
  MessageCircle, 
  Edit2, 
  Trash2, 
  Plus, 
  X, 
  Zap,
  Camera
} from 'lucide-react';
import { Product, ViewState } from './types';
import { INITIAL_PRODUCTS, MOCK_ADMIN_CREDS } from './constants';
import { Button } from './components/Button';
import { Input } from './components/Input';

// Helper for formatting currency
const formatPrice = (price: number) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0
  }).format(price);
};

const App: React.FC = () => {
  // State
  const [view, setView] = useState<ViewState>('gallery');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [isLoading, setIsLoading] = useState(false);
  
  // Auth State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Gallery State
  const [search, setSearch] = useState('');
  const [viewingImage, setViewingImage] = useState<string | null>(null);

  // Admin Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  // Modal Form State
  const [formData, setFormData] = useState<Partial<Product>>({});

  // Derived state
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.reference.toLowerCase().includes(search.toLowerCase()) ||
    p.features.toLowerCase().includes(search.toLowerCase())
  );

  // Handlers
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === MOCK_ADMIN_CREDS.username && password === MOCK_ADMIN_CREDS.password) {
      setView('admin');
      setAuthError('');
      setUsername('');
      setPassword('');
    } else {
      setAuthError('Credenciales inválidas');
    }
  };

  const handleLogout = () => {
    setView('gallery');
  };

  const openWhatsApp = (product: Product) => {
    const message = `Hola El Duende, estoy interesado en el producto ${product.name} (Ref: ${product.reference}).`;
    window.open(`https://wa.me/573001234567?text=${encodeURIComponent(message)}`, '_blank');
  };

  // CRUD Handlers
  const handleDeleteProduct = (id: string) => {
    if (window.confirm('¿Estás seguro de eliminar este tesoro?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const openCreateModal = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      reference: '',
      price: 0,
      features: '',
      imageUrl: `https://picsum.photos/id/${Math.floor(Math.random() * 200)}/800/800`
    });
    setIsModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormData({ ...product });
    setIsModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      if (editingProduct) {
        // Update
        setProducts(prev => prev.map(p => 
          p.id === editingProduct.id ? { ...p, ...formData } as Product : p
        ));
      } else {
        // Create
        const newProduct: Product = {
          id: Date.now().toString(),
          ...formData as Product
        };
        setProducts(prev => [newProduct, ...prev]);
      }
      setIsModalOpen(false);
      setIsLoading(false);
    }, 600);
  };

  // --- RENDERERS ---

  /* 
   * NAVBAR: Grid Layout 
   * grid-cols-[1fr_auto_1fr] creates three equal sections for alignment
   */
  const renderNavbar = () => (
    <nav className="sticky top-0 z-40 bg-duende-green/95 backdrop-blur-md text-white shadow-xl border-b border-duende-gold/30 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center h-20 sm:h-24">
          
          {/* LEFT: Spacer */}
          <div className="justify-self-start"></div>

          {/* CENTER: Logo */}
          <div 
            className="grid place-items-center cursor-pointer group gap-1" 
            onClick={() => setView('gallery')}
          >
            <div className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-duende-gold bg-duende-dark p-0.5 overflow-hidden shadow-[0_0_20px_rgba(212,175,55,0.5)] group-hover:scale-110 transition-transform duration-500 ease-out">
              <img 
                src="public/images/logoduende81.png" 
                alt="Logo" 
                className="w-full h-full object-cover rounded-full"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://picsum.photos/id/1062/200/200";
                }}
              />
            </div>
            <h1 className="text-lg sm:text-xl font-serif font-bold text-duende-gold tracking-widest drop-shadow-md text-center leading-none whitespace-nowrap">
              EL DUENDE
            </h1>
          </div>
          
          {/* RIGHT: Actions */}
          <div className="justify-self-end grid grid-flow-col gap-3 items-center">
            {view === 'admin' ? (
              <div className="grid grid-flow-col gap-2 sm:gap-4 items-center">
                <span className="text-xs text-duende-goldLight hidden md:block border border-duende-gold/30 px-3 py-1 rounded-full bg-black/20">
                  Modo Admin
                </span>
                <Button 
                  variant="ghost" 
                  className="text-white hover:bg-duende-gold/20 hover:text-duende-gold px-2 sm:px-4" 
                  onClick={handleLogout} 
                  icon={<LogOut size={18} />}
                >
                  <span className="hidden sm:inline ml-2">Salir</span>
                </Button>
              </div>
            ) : (
              <Button 
                variant="primary" 
                className="bg-duende-gold text-duende-dark hover:bg-white hover:text-duende-dark font-bold text-xs sm:text-sm px-3 py-1.5 sm:px-4 sm:py-2" 
                onClick={() => setView('login')} 
                icon={<Lock size={16} />}
              >
                <span className="hidden sm:inline ml-2">Dueños</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );

  /* 
   * FOOTER: Grid Layout
   */
  const renderFooter = () => (
    <footer className="bg-duende-dark text-white border-t-4 border-duende-gold mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          
          {/* QUIENES SOMOS */}
          <div className="grid gap-4 content-start">
            <h3 className="text-xl md:text-2xl font-serif font-bold text-duende-gold text-center md:text-left">Quiénes Somos</h3>
            <p className="text-gray-300 leading-relaxed font-light text-sm text-justify">
              En Accesorios El Duende, fusionamos la magia de la tradición con la elegancia moderna. 
              Somos una empresa dedicada a curar y crear joyería y accesorios tecnológicos exclusivos, 
              diseñados para aquellos que buscan destacar con piezas únicas y llenas de personalidad.
            </p>
          </div>

          {/* CONTACTANOS */}
          <div className="grid gap-4 content-start text-center justify-items-center">
            <h3 className="text-xl md:text-2xl font-serif font-bold text-duende-gold">Contáctanos</h3>
            <ul className="grid gap-3 text-gray-300 text-sm justify-items-start text-left">
              <li className="grid grid-flow-col gap-3 items-center justify-start">
                <MapPin className="text-duende-green min-w-[18px]" size={18} />
                <span>Calle Mágica 123, Ciudad Esmeralda</span>
              </li>
              <li className="grid grid-flow-col gap-3 items-center justify-start">
                <Phone className="text-duende-green min-w-[18px]" size={18} />
                <span>+57 300 123 4567</span>
              </li>
              <li className="grid grid-flow-col gap-3 items-center justify-start">
                <Mail className="text-duende-green min-w-[18px]" size={18} />
                <span>contacto@elduende.com</span>
              </li>
            </ul>
          </div>

          {/* REDES SOCIALES */}
          <div className="grid gap-4 content-start text-center md:text-right">
            <h3 className="text-xl md:text-2xl font-serif font-bold text-duende-gold">Síguenos</h3>
            <p className="text-gray-400 text-sm">Descubre nuestras novedades diarias.</p>
            <div className="grid grid-flow-col gap-4 justify-center md:justify-end">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 grid place-items-center hover:bg-duende-gold hover:text-duende-dark transition-all duration-300">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 grid place-items-center hover:bg-duende-gold hover:text-duende-dark transition-all duration-300">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 grid place-items-center hover:bg-duende-gold hover:text-duende-dark transition-all duration-300">
                <Twitter size={20} />
              </a>
            </div>
          </div>

        </div>
        
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Accesorios El Duende. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );

  /*
   * LOGIN: Grid Centering
   */
  const renderLogin = () => (
    <div className="min-h-[calc(100vh-80px)] grid place-items-center p-4 bg-duende-cream relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-5">
         <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-duende-green rounded-full blur-3xl"></div>
         <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] bg-duende-gold rounded-full blur-3xl"></div>
      </div>

      <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl w-full max-w-md border border-duende-gold/20 relative z-10 animate-slide-up">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-duende-dark rounded-full grid place-items-center text-duende-gold mx-auto mb-6 shadow-lg border-2 border-duende-gold">
            <Lock size={32} />
          </div>
          <h2 className="text-3xl font-serif font-bold text-duende-dark">Portal Dueños</h2>
          <p className="text-gray-500 text-sm mt-3">Ingresa tus credenciales para gestionar el catálogo</p>
        </div>
        
        <form onSubmit={handleLogin} className="grid gap-5">
          <Input 
            label="Usuario" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)}
            className="bg-white"
          />
          <Input 
            label="Contraseña" 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            className="bg-white"
          />
          
          <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg text-xs text-blue-700 grid grid-cols-[auto_1fr] gap-2 items-start">
            <Zap size={14} className="mt-0.5" />
            <p><strong>Demo Login:</strong> Usuario: <code>admin</code> / Contraseña: <code>admin</code></p>
          </div>

          {authError && (
            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 grid grid-cols-[auto_1fr] gap-2 items-center animate-pulse">
              <span className="font-bold">Error:</span> {authError}
            </div>
          )}
          
          <Button type="submit" className="w-full text-lg py-3 shadow-duende-green/30">Entrar</Button>
        </form>
        
        <div className="mt-8 text-center border-t border-gray-100 pt-4">
          <button onClick={() => setView('gallery')} className="text-sm text-duende-dark hover:text-duende-green font-medium transition-colors">
            ← Volver a la tienda
          </button>
        </div>
      </div>
    </div>
  );

  /*
   * GALLERY: Main Grid Layout
   */
  const renderGallery = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 min-h-screen">
      {/* Header Section */}
      <div className="text-center mb-8 animate-fade-in">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-duende-dark leading-tight">
          Catálogo Exclusivo
        </h2>
        <div className="grid grid-flow-col gap-2 justify-center items-center my-4">
           <div className="h-[1px] w-8 md:w-12 bg-duende-gold/50"></div>
           <div className="text-duende-gold text-sm md:text-base">✧</div>
           <div className="h-[1px] w-8 md:w-12 bg-duende-gold/50"></div>
        </div>
        <p className="text-gray-600 max-w-2xl mx-auto font-light text-base md:text-lg px-4">
          Tecnología y estilo fusionados en piezas únicas.
        </p>
      </div>

      {/* Centered Search & Filter Area */}
      <div className="max-w-4xl mx-auto w-full mb-12 grid gap-6">
        
        {/* Search Bar */}
        <div className="relative group shadow-lg rounded-xl">
          <div className="absolute inset-y-0 left-4 grid place-items-center pointer-events-none text-duende-gold">
            <Search size={20} />
          </div>
          <input 
            type="text" 
            placeholder="Buscar por nombre, referencia o tecnología..." 
            className="w-full pl-12 pr-4 py-3 md:py-4 rounded-xl bg-white border border-duende-gold/30 focus:ring-2 focus:ring-duende-gold focus:border-transparent outline-none transition-all placeholder-gray-400 text-gray-700"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Filter Tags */}
        {products.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 animate-slide-up">
            <button 
              onClick={() => setSearch('')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 grid grid-flow-col gap-2 items-center shadow-sm border ${
                search === '' 
                ? 'bg-duende-dark text-white border-duende-dark shadow-duende-dark/30 transform scale-105' 
                : 'bg-white text-gray-600 border-gray-200 hover:border-duende-gold hover:text-duende-dark hover:shadow-md'
              }`}
            >
              {search === '' && <Filter size={14} />}
              Ver Todo
            </button>
            
            {products.map((p) => (
              <button
                key={p.id}
                onClick={() => setSearch(p.reference)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 grid grid-flow-col gap-2 items-center border shadow-sm ${
                  search === p.reference
                  ? 'bg-duende-green text-white border-duende-green shadow-duende-green/30 transform scale-105'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-duende-gold hover:text-duende-dark hover:shadow-md'
                }`}
              >
                {search === p.reference && <Check size={14} />}
                {p.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Grid */}
      {isLoading ? (
        <div className="grid place-items-center py-20">
          <Loader2 className="w-12 h-12 text-duende-gold animate-spin" />
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-20 text-gray-400 bg-white rounded-3xl border border-gray-100 shadow-sm max-w-2xl mx-auto">
          <ShoppingBag size={64} className="mx-auto mb-6 text-gray-200" />
          <p className="text-xl font-serif">No se encontraron productos.</p>
          <p className="text-sm mt-2">Intenta limpiar los filtros de búsqueda.</p>
          <Button variant="ghost" onClick={() => setSearch('')} className="mt-4 text-duende-green">
            Ver todo el inventario
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 pb-20">
          {filteredProducts.map((product, index) => (
            <div 
              key={product.id} 
              // Card: Uses Grid Rows [Image, Content, Footer]
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-duende-gold grid grid-rows-[auto_1fr] h-full animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div 
                className="relative h-64 overflow-hidden bg-gray-100 cursor-zoom-in"
                onClick={() => setViewingImage(product.imageUrl)}
              >
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                />
                <div className="absolute top-0 left-0 w-full h-full bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                <div className="absolute top-4 right-4 bg-duende-dark/90 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs font-bold text-duende-gold shadow-lg border border-duende-gold/30">
                  {product.reference}
                </div>
              </div>
              
              <div className="p-5 grid grid-rows-[auto_auto_1fr_auto] gap-2 relative">
                <h3 className="text-lg font-serif font-bold text-duende-dark group-hover:text-duende-green transition-colors">{product.name}</h3>
                
                <div className="mb-2 h-0.5 w-10 bg-duende-gold/30 group-hover:w-20 transition-all duration-500"></div>
                
                <p className="text-sm text-gray-500 mb-6 italic line-clamp-3 leading-relaxed">
                  {product.features}
                </p>
                
                <div className="pt-4 border-t border-gray-100 grid gap-4 self-end">
                  <div className="grid grid-flow-col justify-between items-end">
                    <span className="text-xl font-bold text-duende-dark tracking-tight">{formatPrice(product.price)}</span>
                  </div>
                  
                  <button 
                    onClick={() => openWhatsApp(product)}
                    className="w-full bg-duende-green hover:bg-green-600 text-white py-3 px-4 rounded-xl grid grid-flow-col gap-2 items-center justify-center font-medium transition-all duration-300 shadow-lg shadow-green-500/20 hover:shadow-green-500/40 transform active:scale-95"
                  >
                    <MessageCircle size={20} className="fill-current" />
                    Consultar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  /*
   * ADMIN: Grid Layout for Table and Header
   */
  const renderAdmin = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 min-h-screen">
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-4 items-center mb-8 md:mb-10 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-duende-dark">Panel de Control</h2>
          <p className="text-gray-500 mt-1 text-sm md:text-base">Administra el inventario de la tienda.</p>
        </div>
        <Button onClick={openCreateModal} icon={<Plus size={20} />} className="shadow-lg shadow-duende-gold/20 bg-duende-dark text-white border-none hover:bg-black w-full sm:w-auto">
          Nuevo Producto
        </Button>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead className="bg-duende-dark text-white">
              <tr>
                <th className="px-6 py-5 text-left text-xs font-bold uppercase tracking-wider">Producto</th>
                <th className="px-6 py-5 text-left text-xs font-bold uppercase tracking-wider">Ref</th>
                <th className="px-6 py-5 text-left text-xs font-bold uppercase tracking-wider">Precio</th>
                <th className="px-6 py-5 text-right text-xs font-bold uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {isLoading ? (
                <tr>
                   <td colSpan={4} className="px-6 py-20 text-center">
                     <Loader2 className="w-8 h-8 text-duende-gold animate-spin mx-auto" />
                   </td>
                </tr>
              ) : products.map((product) => (
                <tr key={product.id} className="hover:bg-duende-cream/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="grid grid-cols-[auto_1fr] gap-4 items-center">
                      <div className="h-12 w-12 md:h-16 md:w-16 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0 border border-gray-200 group-hover:border-duende-gold transition-colors">
                         <img src={product.imageUrl} alt="" className="h-full w-full object-cover" />
                      </div>
                      <div>
                        <div className="text-sm md:text-base font-bold text-gray-900 font-serif">{product.name}</div>
                        <div className="text-xs text-gray-500 max-w-[150px] md:max-w-[200px] truncate">{product.features}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-duende-dark font-mono font-medium">
                     <span className="bg-gray-50 px-2 py-1 rounded-md">{product.reference}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-duende-dark">
                    {formatPrice(product.price)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="grid grid-flow-col gap-2 justify-end">
                      <button 
                        onClick={() => openEditModal(product)}
                        className="p-2 text-duende-dark hover:bg-duende-gold/20 rounded-lg transition-colors border border-transparent hover:border-duende-gold/30"
                        title="Editar"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => handleDeleteProduct(product.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-200"
                        title="Eliminar"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!isLoading && products.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-20 text-center text-gray-400">
                    <div className="grid place-items-center">
                      <Search size={40} className="mb-2 opacity-20" />
                      <p>No hay productos. ¡Agrega el primero!</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-duende-cream font-sans selection:bg-duende-gold selection:text-white grid grid-rows-[auto_1fr_auto]">
      {renderNavbar()}
      
      <main className="w-full">
        {view === 'gallery' && renderGallery()}
        {view === 'login' && renderLogin()}
        {view === 'admin' && renderAdmin()}
      </main>

      {view === 'gallery' && renderFooter()}

      {/* Lightbox Modal */}
      {viewingImage && (
        <div 
          className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md grid place-items-center p-4 animate-fade-in cursor-pointer"
          onClick={() => setViewingImage(null)}
        >
          <button 
            className="absolute top-4 right-4 md:top-6 md:right-6 text-white/50 hover:text-white transition-colors p-2"
            onClick={() => setViewingImage(null)}
          >
            <X className="w-8 h-8 md:w-10 md:h-10" />
          </button>
          <img 
            src={viewingImage} 
            alt="Full view" 
            className="max-w-full max-h-[80vh] md:max-h-[90vh] rounded-lg shadow-2xl object-contain animate-slide-up"
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}

      {/* Admin Edit/Create Modal */}
      {isModalOpen && (
         <div className="fixed inset-0 z-50 grid place-items-center p-4 bg-duende-dark/60 backdrop-blur-sm animate-fade-in">
           <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-slide-up">
              <div className="bg-duende-dark px-6 py-4 grid grid-cols-[1fr_auto] items-center">
                 <h3 className="text-white font-serif font-bold text-xl">
                   {editingProduct ? 'Editar Tesoro' : 'Nuevo Tesoro'}
                 </h3>
                 <button onClick={() => setIsModalOpen(false)} className="text-white/60 hover:text-white justify-self-end">
                   <X size={24} />
                 </button>
              </div>
              <form onSubmit={handleSaveProduct} className="p-6 grid gap-4">
                 <Input 
                    label="Nombre del Producto" 
                    value={formData.name || ''} 
                    onChange={e => setFormData({...formData, name: e.target.value})} 
                    required 
                 />
                 <div className="grid grid-cols-2 gap-4">
                   <Input 
                      label="Referencia" 
                      value={formData.reference || ''} 
                      onChange={e => setFormData({...formData, reference: e.target.value})} 
                      required 
                   />
                   <Input 
                      label="Precio (COP)" 
                      type="number"
                      value={formData.price || 0} 
                      onChange={e => setFormData({...formData, price: Number(e.target.value)})} 
                      required 
                   />
                 </div>
                 <div className="grid gap-1.5">
                    <label className="text-sm font-semibold text-duende-dark font-serif ml-1">Descripción</label>
                    <textarea 
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-duende-gold focus:border-transparent outline-none transition-all"
                      rows={3}
                      value={formData.features || ''}
                      onChange={e => setFormData({...formData, features: e.target.value})}
                    />
                 </div>
                 <div className="grid gap-1.5">
                    <label className="text-sm font-semibold text-duende-dark font-serif ml-1">URL Imagen</label>
                    <div className="grid grid-cols-[1fr_auto] gap-2">
                      <Input 
                        value={formData.imageUrl || ''} 
                        onChange={e => setFormData({...formData, imageUrl: e.target.value})} 
                        placeholder="https://..."
                        className="w-full"
                      />
                      <button 
                        type="button" 
                        onClick={() => setFormData({...formData, imageUrl: `https://picsum.photos/id/${Math.floor(Math.random() * 200)}/800/800`})}
                        className="bg-gray-100 p-2 rounded-xl hover:bg-gray-200"
                        title="Random Image"
                      >
                        <Camera size={20} className="text-gray-600" />
                      </button>
                    </div>
                 </div>
                 
                 <div className="pt-4 grid grid-cols-2 gap-4">
                    <Button type="button" variant="ghost" className="border border-gray-200" onClick={() => setIsModalOpen(false)}>
                      Cancelar
                    </Button>
                    <Button type="submit">
                      {isLoading ? 'Guardando...' : 'Guardar Cambios'}
                    </Button>
                 </div>
              </form>
           </div>
         </div>
      )}
    </div>
  );
};

export default App;