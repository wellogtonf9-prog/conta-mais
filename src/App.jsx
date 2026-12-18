import React, { useState, useEffect, useRef } from 'react';
import { 
  Globe, 
  Palette, 
  Newspaper, 
  ShoppingBag, 
  Link as LinkIcon, 
  Rocket, 
  Settings, 
  Wrench, 
  CheckCircle2, 
  Menu, 
  X, 
  ArrowRight, 
  MessageCircle,
  Search,
  ShoppingCart,
  Instagram,
  Calendar,
  Calculator,
  User,
  Package,
  LogOut,
  CreditCard,
  Filter,
  Trash2,
  Lock,
  Mail,
  UserPlus,
  Check,
  FileText,
  Barcode,
  Copy,
  Download,
  Truck,
  AlertCircle,
  Clock,
  Send,
  MoreVertical,
  Paperclip,
  Smile
} from 'lucide-react';

// Selo de preço (fora do componente principal para não ser recriado a cada render)
const PriceBadge = ({ label, price, icon: Icon, dark = false }) => (
  <div className={`inline-flex items-center gap-2 ${dark ? 'bg-white text-slate-900 border-white/20' : 'bg-slate-900 text-[#FCB70A] border-[#FCB70A]/20'} px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-6 shadow-md border`}>
    {Icon && <Icon size={14} />}
    <span>{label}</span>
    <span className={`w-px h-3 ${dark ? 'bg-slate-900/20' : 'bg-[#FCB70A]/40'} mx-1`}></span>
    <span>{price}</span>
  </div>
);

// --- MODAL: CHAT WIDGET ---

const WebsitePresentation = () => {
  // --- ESTADOS (State Management) ---
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Estados da Área do Cliente
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [userName, setUserName] = useState("João Silva");
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'orders', 'finance'
  
  // Estados de Simulação (Financeiro/Pedidos)
  const [openInvoiceId, setOpenInvoiceId] = useState(null); // ID da fatura sendo paga
  const [boletoGenerated, setBoletoGenerated] = useState(false);

  // Estados da Loja
  const [cartItems, setCartItems] = useState([]);
  const [showCheckoutSuccess, setShowCheckoutSuccess] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Todos');
  
  // Estado da Calculadora
  const [calculatorValue, setCalculatorValue] = useState(1000);

  // --- ESTADOS DO CHAT (NOVO) ---
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, type: 'agent', text: 'Olá! 👋 Sou o especialista da Conta+. Como posso ajudar você a alavancar seu negócio hoje?', time: 'Agora' }
  ]);
  const messagesEndRef = useRef(null);

  // Scroll automático para última mensagem
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // --- DADOS (Data) ---
  
  const products = [
    { 
      id: 1, 
      name: "Consultoria Estratégica", 
      category: "Serviços", 
      price: 199.90, 
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80", 
      stock: 5 
    },
    { 
      id: 2, 
      name: "E-book: Marketing Digital", 
      category: "E-books", 
      price: 49.90, 
      image: "https://i.imgur.com/PSEqSlL.jpeg", 
      stock: 100 
    },
    { 
      id: 3, 
      name: "Kit Identidade Visual", 
      category: "Design", 
      price: 890.00, 
      image: "https://i.imgur.com/6vSGSIk.png", 
      stock: 2 
    },
    { 
      id: 4, 
      name: "Mentoria VIP (1h)", 
      category: "Serviços", 
      price: 450.00, 
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80", 
      stock: 0 
    }, 
  ];

  const posts = [
    { 
      title: "Como alavancar suas vendas online em 2026", 
      date: "06 Jan 2026", 
      cat: "Dicas",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80"
    },
    { 
      title: "A importância do SEO para negócios locais", 
      date: "05 Jan 2026", 
      cat: "Tecnologia",
      image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=600&q=80"
    },
    { 
      title: "Tendências de Design que convertem mais", 
      date: "03 Jan 2026", 
      cat: "Design",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80"
    }
  ];

  // Dados Mockados para Área do Cliente
  const mockOrders = [
    { id: '#4829', date: 'Hoje', status: 'Entregue', items: 'Kit Identidade Visual', total: 'R$ 890,00', step: 4 },
    { id: '#4830', date: 'Ontem', status: 'Em Trânsito', items: 'E-book Marketing', total: 'R$ 49,90', step: 2 },
  ];

  const mockInvoices = [
    { id: 'FAT-2026/01', due: '10/01/2026', value: 'R$ 150,00', status: 'Em Aberto', desc: 'Manutenção Mensal' },
    { id: 'FAT-2025/12', due: '10/12/2025', value: 'R$ 150,00', status: 'Pago', desc: 'Manutenção Mensal' },
  ];

  // --- LÓGICA DO CHAT ---
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    // Adiciona mensagem do usuário
    const newMessage = { id: Date.now(), type: 'user', text: chatMessage, time: 'Agora' };
    setMessages(prev => [...prev, newMessage]);
    setChatMessage("");
    setIsTyping(true);

    // Simula resposta do bot
    setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, { 
            id: Date.now() + 1, 
            type: 'agent', 
            text: 'Obrigado pelo contato! Um de nossos consultores humanos analisará sua solicitação e responderá em instantes. Enquanto isso, gostaria de ver nosso portfólio?', 
            time: 'Agora' 
        }]);
    }, 2500);
  };

  // --- LÓGICA DA LOJA ---

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
    setShowCheckoutSuccess(false);
  };

  const updateQuantity = (id, delta) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const filteredProducts = activeCategory === 'Todos' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleCheckout = () => {
    setShowCheckoutSuccess(true);
    setTimeout(() => {
        setCartItems([]);
    }, 5000); 
  };

  // --- LÓGICA DE USUÁRIO E BOLETO ---
  
  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
    setActiveTab('dashboard');
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setUserName("Novo Usuário"); 
    setIsLoggedIn(true);
    setIsRegistering(false);
    setActiveTab('dashboard');
  };

  const handleGenerateBoleto = (invoiceId) => {
    setOpenInvoiceId(invoiceId);
    setBoletoGenerated(false);
    // Simula delay de geração
    setTimeout(() => {
        setBoletoGenerated(true);
    }, 1500);
  };

  // --- COMPONENTES AUXILIARES ---

  const ChatWidget = () => (
      <div className={`fixed bottom-6 right-6 z-[80] flex flex-col items-end`}>
          {/* Botão Flutuante (FAB) para abrir o chat se estiver fechado */}
          {!isChatOpen && (
              <button 
                  onClick={() => setIsChatOpen(true)}
                  className="bg-[#FCB70A] text-slate-900 p-4 rounded-full shadow-2xl hover:bg-yellow-400 hover:scale-110 transition duration-300 group flex items-center justify-center relative"
              >
                  <MessageCircle size={28} fill="currentColor" className="text-slate-900" />
                  <span className="absolute -top-1 -right-1 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[10px] text-white font-bold items-center justify-center">1</span>
                  </span>
                  <span className="absolute right-full mr-4 bg-slate-900 text-white text-sm px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                      Fale Conosco
                  </span>
              </button>
          )}

          {/* Janela do Chat */}
          {isChatOpen && (
              <div className="bg-white w-[350px] md:w-[380px] h-[500px] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 fade-in border border-slate-200">
                  {/* Header Chat */}
                  <div className="bg-slate-900 p-4 flex justify-between items-center text-white">
                      <div className="flex items-center gap-3">
                          <div className="relative">
                              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center overflow-hidden border-2 border-[#FCB70A]">
                                 <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&q=80" alt="Support" />
                              </div>
                              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-slate-900 rounded-full"></span>
                          </div>
                          <div>
                              <h4 className="font-bold text-sm">Carlos | Suporte</h4>
                              <p className="text-xs text-slate-300">Online agora</p>
                          </div>
                      </div>
                      <div className="flex gap-2">
                          <button className="text-slate-300 hover:text-white"><MoreVertical size={18} /></button>
                          <button onClick={() => setIsChatOpen(false)} className="text-slate-300 hover:text-white"><X size={18} /></button>
                      </div>
                  </div>

                  {/* Body Chat */}
                  <div className="flex-1 bg-slate-50 p-4 overflow-y-auto space-y-4">
                      {messages.map((msg) => (
                          <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                              <div className={`max-w-[80%] rounded-2xl p-3 text-sm shadow-sm ${
                                  msg.type === 'user' 
                                  ? 'bg-[#FCB70A] text-slate-900 rounded-br-none' 
                                  : 'bg-white text-slate-700 border border-slate-200 rounded-bl-none'
                              }`}>
                                  <p>{msg.text}</p>
                                  <span className={`text-[10px] block text-right mt-1 ${msg.type === 'user' ? 'text-slate-800/60' : 'text-slate-400'}`}>
                                      {msg.time}
                                  </span>
                              </div>
                          </div>
                      ))}
                      {isTyping && (
                          <div className="flex justify-start">
                              <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-none p-3 shadow-sm flex gap-1">
                                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-100"></span>
                                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200"></span>
                              </div>
                          </div>
                      )}
                      <div ref={messagesEndRef} />
                  </div>

                  {/* Footer Input */}
                  <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-slate-100 flex gap-2 items-center">
                      <button type="button" className="text-slate-400 hover:text-slate-600 p-2"><Paperclip size={20} /></button>
                      <input 
                          type="text" 
                          placeholder="Digite sua mensagem..." 
                          className="flex-1 bg-slate-100 border-none rounded-full px-4 py-2 text-sm focus:ring-1 focus:ring-[#FCB70A] outline-none"
                          value={chatMessage}
                          onChange={(e) => setChatMessage(e.target.value)}
                      />
                      <button 
                        type="submit" 
                        className={`p-2 rounded-full transition ${chatMessage.trim() ? 'bg-[#FCB70A] text-slate-900 hover:scale-110' : 'bg-slate-200 text-slate-400'}`}
                        disabled={!chatMessage.trim()}
                      >
                          <Send size={18} />
                      </button>
                  </form>
              </div>
          )}
      </div>
  );

  // --- MODAL: CARRINHO LATERAL ---
  const CartSidebar = () => (
    <div className={`fixed inset-y-0 right-0 w-full md:w-96 bg-white shadow-2xl z-[60] transform transition-transform duration-300 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      <div className="h-full flex flex-col">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <ShoppingBag className="text-[#FCB70A]" /> Seu Carrinho
          </h2>
          <button onClick={() => setIsCartOpen(false)} className="text-slate-400 hover:text-slate-600">
            <X size={24} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6">
          {showCheckoutSuccess ? (
            <div className="h-full flex flex-col items-center justify-center text-center animate-in fade-in zoom-in">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Check className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Compra Realizada!</h3>
              <p className="text-slate-500 mb-6">Obrigado pela preferência. Você receberá um e-mail com os detalhes.</p>
              <button onClick={() => { setShowCheckoutSuccess(false); setIsCartOpen(false); }} className="text-[#FCB70A] font-bold hover:underline">
                Continuar Comprando
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-400">
              <ShoppingBag size={48} className="mb-4 opacity-20" />
              <p>Seu carrinho está vazio.</p>
              <button onClick={() => setIsCartOpen(false)} className="mt-4 text-[#FCB70A] font-bold hover:underline">
                Ir para a Loja
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 group">
                  <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover shrink-0 shadow-sm" />
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-900 text-sm leading-tight mb-1">{item.name}</h4>
                    <p className="text-xs text-slate-500 mb-2">{item.category}</p>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-[#eab308]">R$ {item.price.toFixed(2)}</span>
                      <div className="flex items-center gap-2 border border-slate-200 rounded px-1 py-0.5 bg-white">
                        <button onClick={() => updateQuantity(item.id, -1)} className="px-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded">-</button>
                        <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="px-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded">+</button>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-slate-300 hover:text-red-500 h-fit transition p-1">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {!showCheckoutSuccess && cartItems.length > 0 && (
          <div className="p-6 border-t border-slate-100 bg-slate-50">
            <div className="flex justify-between items-center mb-4 text-lg font-bold text-slate-900">
              <span>Total</span>
              <span>R$ {cartTotal.toFixed(2)}</span>
            </div>
            <button 
              onClick={handleCheckout}
              className="w-full bg-[#FCB70A] hover:bg-yellow-400 text-slate-900 py-4 rounded-xl font-bold shadow-lg shadow-yellow-500/20 transition flex justify-center items-center gap-2 active:scale-95"
            >
              Finalizar Compra <ArrowRight size={18} />
            </button>
            <p className="text-center text-xs text-slate-400 mt-3 flex justify-center gap-2">
              <Lock size={12} /> Pagamento 100% Seguro
            </p>
          </div>
        )}
      </div>
    </div>
  );

  // --- MODAL: ÁREA DO CLIENTE (Login/Cadastro + Dashboard Interativo) ---
  const ClientAreaModal = () => (
    isClientModalOpen && (
      <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-[70] flex items-center justify-center p-4 animate-in fade-in duration-200">
        <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[600px] max-h-[90vh]">
          
          {/* Lado Esquerdo (Sidebar/Menu) */}
          <div className={`bg-slate-900 text-white p-6 md:w-1/4 flex flex-col relative overflow-hidden transition-all duration-500 ${isLoggedIn ? 'md:w-1/5' : 'md:w-5/12'}`}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FCB70A] rounded-full blur-[80px] opacity-10"></div>
            
            {!isLoggedIn ? (
               // Conteúdo Promo (Login)
               <div className="flex flex-col h-full justify-between relative z-10">
                 <div>
                    <div className="w-10 h-10 bg-[#FCB70A] rounded-lg flex items-center justify-center text-slate-900 font-bold mb-6">C+</div>
                    <h3 className="text-3xl font-bold mb-3">Portal do Cliente</h3>
                    <p className="text-slate-400 text-sm">Gerencie tudo em um só lugar.</p>
                 </div>
                 <div className="space-y-4">
                    <div className="flex items-center gap-3 text-sm text-slate-300"><CheckCircle2 className="text-[#FCB70A]" size={16} /> Suporte 24/7</div>
                    <div className="flex items-center gap-3 text-sm text-slate-300"><CheckCircle2 className="text-[#FCB70A]" size={16} /> 2ª Via de Boletos</div>
                    <div className="flex items-center gap-3 text-sm text-slate-300"><CheckCircle2 className="text-[#FCB70A]" size={16} /> Histórico Completo</div>
                 </div>
               </div>
            ) : (
               // Menu Logado
               <div className="flex flex-col h-full relative z-10">
                 <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#FCB70A] to-yellow-600 rounded-full flex items-center justify-center font-bold text-slate-900 shadow-md">
                      {userName.charAt(0)}
                    </div>
                    <div className="overflow-hidden">
                       <p className="font-bold truncate text-sm">{userName}</p>
                       <p className="text-[10px] text-green-400 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span> Online</p>
                    </div>
                 </div>

                 <nav className="space-y-2 flex-1">
                    <button 
                      onClick={() => setActiveTab('dashboard')} 
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${activeTab === 'dashboard' ? 'bg-[#FCB70A] text-slate-900 font-bold' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
                    >
                      <Package size={18} /> Resumo
                    </button>
                    <button 
                      onClick={() => setActiveTab('finance')} 
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${activeTab === 'finance' ? 'bg-[#FCB70A] text-slate-900 font-bold' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
                    >
                      <FileText size={18} /> Financeiro
                    </button>
                    <button 
                      onClick={() => setActiveTab('orders')} 
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${activeTab === 'orders' ? 'bg-[#FCB70A] text-slate-900 font-bold' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
                    >
                      <Truck size={18} /> Meus Pedidos
                    </button>
                 </nav>

                 <button onClick={() => { setIsLoggedIn(false); setOpenInvoiceId(null); }} className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-400 text-sm transition mt-auto">
                    <LogOut size={18} /> Sair do Portal
                 </button>
               </div>
            )}
          </div>

          {/* Lado Direito (Conteúdo Dinâmico) */}
          <div className={`bg-slate-50 relative flex flex-col transition-all duration-500 ${isLoggedIn ? 'md:w-4/5' : 'md:w-7/12'}`}>
            <button onClick={() => { setIsClientModalOpen(false); setOpenInvoiceId(null); }} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-200 rounded-full z-50">
              <X size={24} />
            </button>

            {!isLoggedIn ? (
              // TELA DE LOGIN/CADASTRO
              <div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full p-8 animate-in slide-in-from-right-8 duration-300">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-slate-900">{isRegistering ? 'Criar Conta' : 'Acesse sua Conta'}</h2>
                  <p className="text-slate-500 text-sm mt-1">Digite seus dados para entrar no portal.</p>
                </div>

                <form onSubmit={isRegistering ? handleRegister : handleLogin} className="space-y-4">
                  {isRegistering && (
                    <div className="space-y-1 animate-in slide-in-from-top-4">
                      <label className="text-xs font-bold text-slate-700 uppercase">Nome</label>
                      <input required type="text" className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:border-[#FCB70A] outline-none" placeholder="Seu nome" />
                    </div>
                  )}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 uppercase">E-mail</label>
                    <input required type="email" className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:border-[#FCB70A] outline-none" placeholder="email@exemplo.com" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 uppercase">Senha</label>
                    <input required type="password" className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:border-[#FCB70A] outline-none" placeholder="••••••••" />
                  </div>

                  <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-lg shadow-lg flex items-center justify-center gap-2 transition">
                    {isRegistering ? 'Cadastrar' : 'Entrar'} <ArrowRight size={18} />
                  </button>
                </form>
                <div className="mt-6 text-center pt-6 border-t border-slate-200">
                  <button onClick={() => setIsRegistering(!isRegistering)} className="text-[#FCB70A] font-bold text-sm hover:underline">
                    {isRegistering ? 'Já tenho conta' : 'Não tenho cadastro'}
                  </button>
                </div>
              </div>
            ) : (
              // DASHBOARD LOGADO (Com Abas)
              <div className="flex-1 overflow-y-auto p-8 animate-in fade-in zoom-in-95 duration-300">
                
                {/* --- ABA DASHBOARD (RESUMO) --- */}
                {activeTab === 'dashboard' && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">Visão Geral</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                       <div onClick={() => setActiveTab('finance')} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:border-[#FCB70A] cursor-pointer transition group">
                          <div className="flex justify-between items-start mb-2">
                             <div className="p-2 bg-red-50 text-red-600 rounded-lg group-hover:bg-red-100"><AlertCircle size={20} /></div>
                             <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded font-bold">Vence Hoje</span>
                          </div>
                          <p className="text-slate-500 text-xs font-bold uppercase">Faturas em Aberto</p>
                          <p className="text-2xl font-bold text-slate-900">R$ 150,00</p>
                       </div>
                       
                       <div onClick={() => setActiveTab('orders')} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:border-[#FCB70A] cursor-pointer transition group">
                          <div className="flex justify-between items-start mb-2">
                             <div className="p-2 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-100"><Truck size={20} /></div>
                             <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-bold">Em Trânsito</span>
                          </div>
                          <p className="text-slate-500 text-xs font-bold uppercase">Pedidos Recentes</p>
                          <p className="text-2xl font-bold text-slate-900">2</p>
                       </div>

                       <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
                          <div className="flex justify-between items-start mb-2">
                             <div className="p-2 bg-green-50 text-green-600 rounded-lg"><CheckCircle2 size={20} /></div>
                          </div>
                          <p className="text-slate-500 text-xs font-bold uppercase">Projetos Concluídos</p>
                          <p className="text-2xl font-bold text-slate-900">1</p>
                       </div>
                    </div>

                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                       <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                          <h3 className="font-bold text-slate-800">Últimas Notificações</h3>
                          <button className="text-xs text-[#FCB70A] font-bold">Limpar</button>
                       </div>
                       <div className="divide-y divide-slate-50">
                          <div className="p-4 flex gap-4 hover:bg-slate-50 transition">
                             <div className="w-2 h-2 mt-2 rounded-full bg-red-500 shrink-0"></div>
                             <div>
                                <p className="text-sm font-bold text-slate-800">Fatura de Janeiro disponível</p>
                                <p className="text-xs text-slate-500">Sua fatura vence dia 10/01. Evite juros.</p>
                             </div>
                          </div>
                          <div className="p-4 flex gap-4 hover:bg-slate-50 transition">
                             <div className="w-2 h-2 mt-2 rounded-full bg-blue-500 shrink-0"></div>
                             <div>
                                <p className="text-sm font-bold text-slate-800">Pedido #4830 enviado</p>
                                <p className="text-xs text-slate-500">Seu e-book já foi enviado para seu e-mail.</p>
                             </div>
                          </div>
                       </div>
                    </div>
                  </div>
                )}

                {/* --- ABA FINANCEIRO (FATURAS E BOLETO) --- */}
                {activeTab === 'finance' && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                       <FileText className="text-[#FCB70A]" /> Minhas Faturas
                    </h2>
                    
                    {/* Lista de Faturas */}
                    <div className="space-y-4">
                      {mockInvoices.map((inv) => (
                        <div key={inv.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">
                           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                              <div>
                                 <div className="flex items-center gap-2 mb-1">
                                    <span className="font-bold text-slate-900">{inv.desc}</span>
                                    {inv.status === 'Em Aberto' 
                                      ? <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Em Aberto</span>
                                      : <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Pago</span>
                                    }
                                 </div>
                                 <p className="text-xs text-slate-500">Vencimento: {inv.due} • Ref: {inv.id}</p>
                              </div>
                              
                              <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                                 <span className="font-bold text-lg text-slate-900">{inv.value}</span>
                                 {inv.status === 'Em Aberto' ? (
                                    <button 
                                      onClick={() => handleGenerateBoleto(inv.id)}
                                      className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold px-4 py-2 rounded-lg flex items-center gap-2 transition"
                                    >
                                      <Barcode size={16} /> Pagar
                                    </button>
                                 ) : (
                                    <button className="text-slate-400 text-sm font-bold px-4 py-2 flex items-center gap-2 cursor-default">
                                      <CheckCircle2 size={16} /> Baixado
                                    </button>
                                 )}
                              </div>
                           </div>

                           {/* Área de Geração de Boleto (Expansível) */}
                           {openInvoiceId === inv.id && (
                             <div className="mt-4 pt-4 border-t border-slate-100 animate-in slide-in-from-top-2">
                               {!boletoGenerated ? (
                                 <div className="flex items-center gap-3 text-slate-500 py-4 justify-center">
                                    <div className="w-5 h-5 border-2 border-[#FCB70A] border-t-transparent rounded-full animate-spin"></div>
                                    <span className="text-sm font-medium">Gerando boleto bancário...</span>
                                 </div>
                               ) : (
                                 <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                                    <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-4">
                                       <div className="flex items-center gap-3">
                                          <div className="bg-white p-2 rounded border border-slate-200">
                                             <Barcode className="text-slate-800 w-8 h-8" />
                                          </div>
                                          <div>
                                             <p className="text-sm font-bold text-slate-900">Boleto Gerado com Sucesso</p>
                                             <p className="text-xs text-slate-500">Válido até 10/01/2026</p>
                                          </div>
                                       </div>
                                       <div className="flex gap-2">
                                          <button className="text-xs font-bold bg-white border border-slate-300 px-3 py-2 rounded-lg flex items-center gap-2 hover:bg-slate-50">
                                             <Copy size={14} /> Copiar Código
                                          </button>
                                          <button className="text-xs font-bold bg-[#FCB70A] text-slate-900 px-3 py-2 rounded-lg flex items-center gap-2 hover:bg-yellow-400">
                                             <Download size={14} /> Baixar PDF
                                          </button>
                                       </div>
                                    </div>
                                    <div className="text-[10px] font-mono text-slate-400 break-all bg-white p-2 rounded border border-slate-100 text-center">
                                       34191.79001 01043.510047 91020.150008 5 83520000015000
                                    </div>
                                 </div>
                               )}
                             </div>
                           )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* --- ABA PEDIDOS (TRACKING) --- */}
                {activeTab === 'orders' && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                       <Truck className="text-[#FCB70A]" /> Meus Pedidos
                    </h2>
                    
                    <div className="space-y-6">
                       {mockOrders.map((order) => (
                          <div key={order.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                             <div className="flex justify-between items-start mb-6">
                                <div>
                                   <div className="flex items-center gap-2">
                                      <h3 className="font-bold text-slate-900 text-lg">Pedido {order.id}</h3>
                                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${order.status === 'Entregue' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                                         {order.status}
                                      </span>
                                   </div>
                                   <p className="text-sm text-slate-500 mt-1">{order.items}</p>
                                </div>
                                <div className="text-right">
                                   <p className="font-bold text-slate-900">{order.total}</p>
                                   <p className="text-xs text-slate-400">{order.date}</p>
                                </div>
                             </div>

                             {/* Barra de Progresso do Pedido */}
                             <div className="relative">
                                <div className="h-2 bg-slate-100 rounded-full w-full absolute top-1/2 -translate-y-1/2"></div>
                                <div className="h-2 bg-[#FCB70A] rounded-full absolute top-1/2 -translate-y-1/2 transition-all duration-1000" style={{ width: `${(order.step / 4) * 100}%` }}></div>
                                
                                <div className="relative flex justify-between">
                                   {[
                                      { l: 'Aprovado', i: FileText }, 
                                      { l: 'Produção', i: Settings }, 
                                      { l: 'Enviado', i: Truck }, 
                                      { l: 'Entregue', i: CheckCircle2 }
                                   ].map((step, idx) => {
                                      const active = idx + 1 <= order.step;
                                      return (
                                         <div key={idx} className="flex flex-col items-center gap-2 group">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 z-10 transition ${active ? 'bg-[#FCB70A] border-[#FCB70A] text-slate-900' : 'bg-white border-slate-200 text-slate-300'}`}>
                                               <step.i size={14} />
                                            </div>
                                            <span className={`text-[10px] font-bold uppercase transition ${active ? 'text-slate-800' : 'text-slate-300'}`}>{step.l}</span>
                                         </div>
                                      )
                                   })}
                                </div>
                             </div>
                          </div>
                       ))}
                    </div>
                  </div>
                )}
                
              </div>
            )}
          </div>
        </div>
      </div>
    )
  );

  return (
    <div className="font-sans text-slate-800 bg-white min-h-screen relative selection:bg-[#FCB70A] selection:text-slate-900">
      
      {/* Componentes Flutuantes */}
      {ChatWidget()}
      {CartSidebar()}
      {ClientAreaModal()}
      
      {/* Overlay do Carrinho/Menu */}
      {(isCartOpen || isMenuOpen) && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[50] transition-opacity" 
          onClick={() => { setIsCartOpen(false); setIsMenuOpen(false); }}
        ></div>
      )}

      {/* --- HEADER --- */}
      <nav className="sticky top-0 w-full bg-white/95 backdrop-blur-md shadow-sm z-40 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
              <div className="bg-[#FCB70A] text-slate-900 p-2 rounded-lg font-bold text-xl shadow-sm">C+</div>
              <span className="font-bold text-xl tracking-tight text-slate-900">Conta+ <span className="text-slate-400 font-normal">Demo</span></span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#inicio" className="text-slate-600 hover:text-[#FCB70A] font-medium transition hover:-translate-y-0.5">Início</a>
              <a href="#servicos" className="text-slate-600 hover:text-[#FCB70A] font-medium transition hover:-translate-y-0.5">Serviços</a>
              <a href="#loja" className="text-slate-600 hover:text-[#FCB70A] font-medium transition hover:-translate-y-0.5">Loja</a>
              <a href="#blog" className="text-slate-600 hover:text-[#FCB70A] font-medium transition hover:-translate-y-0.5">Blog</a>
              
              <div className="flex items-center gap-4 border-l border-slate-200 pl-6">
                 {/* Carrinho Icon */}
                 <div 
                  className="relative cursor-pointer hover:scale-110 transition text-slate-700 p-2 hover:bg-slate-50 rounded-full"
                  onClick={() => setIsCartOpen(true)}
                 >
                    <ShoppingCart size={24} />
                    {cartCount > 0 && (
                      <span className="absolute top-0 right-0 bg-[#FCB70A] text-slate-900 text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full animate-in zoom-in">
                        {cartCount}
                      </span>
                    )}
                 </div>

                 {/* Botão Área Cliente */}
                 <button 
                  onClick={() => setIsClientModalOpen(true)}
                  className={`px-5 py-2.5 rounded-full font-bold transition shadow-md flex items-center gap-2 ${isLoggedIn ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-[#FCB70A] hover:bg-yellow-400 text-slate-900 shadow-yellow-500/20'}`}
                 >
                   {isLoggedIn ? (
                     <><User size={18} /> Painel</>
                   ) : (
                     "Área do Cliente"
                   )}
                 </button>
              </div>
            </div>

            {/* Mobile Toggle */}
            <div className="md:hidden flex items-center gap-4">
              <div onClick={() => setIsCartOpen(true)} className="relative p-2">
                <ShoppingCart size={24} className="text-slate-700" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-[#FCB70A] text-slate-900 text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </div>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600 p-2">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="inicio" className="relative pt-20 pb-32 bg-slate-900 overflow-hidden">
        {/* Background Image com Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80" 
            alt="Office Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/60"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-8 animate-in slide-in-from-left duration-700">
            <PriceBadge label="Design Personalizado" price="R$ 1.200" icon={Palette} />
            
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
              Sua Marca Merece <br/>
              <span className="text-[#FCB70A]">Destaque Absoluto</span>
            </h1>
            <p className="text-slate-300 text-lg max-w-xl leading-relaxed">
              Desenvolvemos layouts exclusivos alinhados à identidade da sua marca. Atraia clientes com um visual profissional que transmite confiança e autoridade.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#loja" className="bg-[#FCB70A] hover:bg-yellow-400 text-slate-900 px-8 py-4 rounded-lg font-bold text-lg transition shadow-lg shadow-[#FCB70A]/20 flex items-center justify-center gap-2 hover:translate-y-1">
                Ver Loja Demo <ArrowRight size={20} />
              </a>
              <button 
                onClick={() => setIsChatOpen(true)}
                className="border border-slate-600 text-white hover:bg-white/10 px-8 py-4 rounded-lg font-bold text-lg transition flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} /> Falar com Especialista
              </button>
            </div>
          </div>
          
          {/* Visual Hero Mockup */}
          <div className="flex-1 relative animate-in slide-in-from-right duration-700 delay-200 hidden md:block">
             <div className="relative transform rotate-3 hover:rotate-0 transition duration-500">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#FCB70A] to-purple-600 rounded-2xl blur opacity-30"></div>
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80" 
                  className="relative rounded-2xl shadow-2xl border border-slate-700 w-full object-cover h-[400px]"
                  alt="Dashboard Preview"
                />
                
                {/* Float Card */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-4 animate-bounce duration-[3000ms]">
                   <div className="bg-green-100 p-3 rounded-full text-green-600"><Rocket size={24} /></div>
                   <div>
                     <p className="text-xs text-slate-500 font-bold uppercase">Resultado</p>
                     <p className="text-xl font-bold text-slate-900">+145% Leads</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* --- SITE BÁSICO --- */}
      <section id="servicos" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <PriceBadge label="Site Básico (Institucional)" price="R$ 800" icon={Globe} />
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Essencial para Começar</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              Um site rápido e objetivo com as 4 páginas fundamentais para garantir sua presença digital profissional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group p-8 border border-slate-100 rounded-3xl hover:border-[#FCB70A] transition hover:shadow-xl bg-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-[#FCB70A]/5 rounded-bl-full -mr-16 -mt-16 group-hover:scale-150 transition duration-500"></div>
               <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#FCB70A] transition duration-300">
                  <User className="w-7 h-7 text-blue-600 group-hover:text-slate-900" />
               </div>
               <h3 className="text-xl font-bold mb-3">Página Sobre</h3>
               <p className="text-slate-500 leading-relaxed">
                 Conte sua história, missão e valores. Gere conexão imediata com quem visita seu site pela primeira vez.
               </p>
            </div>

            <div className="group p-8 border border-slate-100 rounded-3xl hover:border-[#FCB70A] transition hover:shadow-xl bg-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-[#FCB70A]/5 rounded-bl-full -mr-16 -mt-16 group-hover:scale-150 transition duration-500"></div>
               <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#FCB70A] transition duration-300">
                  <Package className="w-7 h-7 text-green-600 group-hover:text-slate-900" />
               </div>
               <h3 className="text-xl font-bold mb-3">Seus Serviços</h3>
               <p className="text-slate-500 leading-relaxed">
                 Apresente o que você vende de forma clara. Listas organizadas, fotos e descrições persuasivas.
               </p>
            </div>

            <div className="group p-8 border border-slate-100 rounded-3xl hover:border-[#FCB70A] transition hover:shadow-xl bg-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-[#FCB70A]/5 rounded-bl-full -mr-16 -mt-16 group-hover:scale-150 transition duration-500"></div>
               <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#FCB70A] transition duration-300">
                  <MessageCircle className="w-7 h-7 text-purple-600 group-hover:text-slate-900" />
               </div>
               <h3 className="text-xl font-bold mb-3">Contato Fácil</h3>
               <p className="text-slate-500 leading-relaxed">
                 Formulários, mapas e botões de WhatsApp integrados para que o cliente fale com você em um clique.
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- LOJA VIRTUAL --- */}
      <section id="loja" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
            <div>
               <PriceBadge label="Módulo Loja Virtual" price="R$ 2.400" icon={ShoppingBag} />
               <h2 className="text-4xl font-bold text-slate-900">Sua Vitrine 24 Horas</h2>
               <p className="text-slate-500 mt-2 text-lg">Gestão de estoque, carrinho inteligente e vendas automáticas.</p>
            </div>
            
            <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
              {['Todos', 'Serviços', 'E-books', 'Design'].map((filter, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setActiveCategory(filter)}
                  className={`px-5 py-2 rounded-full font-bold text-sm whitespace-nowrap transition ${activeCategory === filter ? 'bg-[#FCB70A] text-slate-900' : 'bg-white border border-slate-200 text-slate-600 hover:border-[#FCB70A]'}`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((prod) => (
              <div key={prod.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden border border-transparent hover:border-[#FCB70A]/30 flex flex-col animate-in fade-in zoom-in duration-500">
                <div className="relative h-64 overflow-hidden">
                  <img src={prod.image} alt={prod.name} className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />
                  
                  {/* Overlay Gradiente */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition duration-300"></div>

                  {/* Badges de Estoque */}
                  {prod.stock === 0 ? (
                    <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur text-white text-[10px] px-3 py-1.5 rounded-full font-bold uppercase tracking-wide">
                      Esgotado
                    </div>
                  ) : prod.stock < 5 && (
                    <div className="absolute top-3 left-3 bg-red-500 text-white text-[10px] px-3 py-1.5 rounded-full font-bold uppercase tracking-wide animate-pulse">
                      Só mais {prod.stock}
                    </div>
                  )}

                  {/* Botão Adicionar (Só aparece no hover se tiver estoque) */}
                  {prod.stock > 0 && (
                    <div className="absolute bottom-4 inset-x-4 translate-y-full group-hover:translate-y-0 transition duration-300">
                      <button 
                        onClick={() => addToCart(prod)}
                        className="w-full bg-[#FCB70A] hover:bg-yellow-400 text-slate-900 font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg"
                      >
                        <ShoppingBag size={18} /> Adicionar
                      </button>
                    </div>
                  )}
                </div>
                
                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">{prod.category}</div>
                  <h4 className="font-bold text-slate-900 text-lg mb-2 leading-tight">{prod.name}</h4>
                  <div className="mt-auto pt-4 border-t border-slate-50 flex justify-between items-center">
                    <span className="text-[#eab308] font-bold text-xl">R$ {prod.price.toFixed(2)}</span>
                    <CreditCard size={18} className="text-slate-300" title="Aceita Cartão" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          {filteredProducts.length === 0 && (
             <div className="text-center py-20 text-slate-400 bg-slate-100 rounded-3xl border-dashed border-2 border-slate-200">
                <p>Nenhum produto encontrado nesta categoria.</p>
             </div>
          )}
        </div>
      </section>

      {/* --- FERRAMENTAS EXTRAS --- */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        {/* Background Patterns */}
        <div className="absolute top-0 right-0 p-12 opacity-5"><Settings size={200} /></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            
            {/* Calculadora Interativa */}
            <div>
              <PriceBadge label="Funcionalidades Personalizadas" price="+ R$ 250" icon={Settings} />
              <h3 className="text-3xl font-bold mb-6">Ferramentas que Retêm</h3>
              <p className="text-slate-300 mb-8 text-lg">
                Não faça apenas um site informativo. Crie ferramentas úteis como calculadoras, agendas e simuladores que fazem o cliente voltar.
              </p>
              
              <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl">
                <div className="flex items-center gap-3 mb-6 text-[#FCB70A]">
                  <Calculator size={32} />
                  <span className="font-bold text-xl">Simulador de ROI</span>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm mb-2 text-slate-400">
                      <span>Investimento Mensal</span>
                      <span className="text-white font-bold">R$ {calculatorValue}</span>
                    </div>
                    <input 
                      type="range" 
                      min="100" 
                      max="10000" 
                      step="100"
                      value={calculatorValue} 
                      onChange={(e) => setCalculatorValue(Number(e.target.value))}
                      className="w-full accent-[#FCB70A] h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                  
                  <div className="bg-slate-900 rounded-2xl p-6 border border-slate-700 flex justify-between items-center">
                    <div>
                       <span className="block text-slate-400 text-xs uppercase font-bold mb-1">Retorno Estimado</span>
                       <span className="text-3xl font-bold text-[#FCB70A]">R$ {(calculatorValue * 4.2).toLocaleString('pt-BR')}</span>
                    </div>
                    <div className="text-right">
                       <span className="block text-green-400 font-bold text-sm bg-green-400/10 px-2 py-1 rounded">+320%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Instagram Feed Mockup */}
            <div>
              <PriceBadge label="Integração Redes Sociais" price="+ R$ 200" icon={Instagram} />
              <h3 className="text-3xl font-bold mb-6">Site Vivo e Atualizado</h3>
              <p className="text-slate-300 mb-8 text-lg">
                Seu site nunca fica velho. Mostre automaticamente suas últimas postagens do Instagram e ganhe seguidores.
              </p>
              
              <div className="grid grid-cols-3 gap-4">
                 {[
                    "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=300&q=80",
                    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=300&q=80",
                    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=300&q=80",
                    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=300&q=80",
                    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=300&q=80",
                    "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=300&q=80"
                 ].map((img, i) => (
                   <div key={i} className="aspect-square rounded-xl overflow-hidden relative group cursor-pointer border-2 border-slate-700 hover:border-[#FCB70A] transition">
                      <img src={img} className="w-full h-full object-cover group-hover:scale-110 transition duration-500 opacity-80 group-hover:opacity-100" />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center text-white">
                        <Instagram size={24} />
                        <span className="text-xs font-bold mt-2">Ver Post</span>
                      </div>
                   </div>
                 ))}
              </div>
              <div className="mt-8 text-center">
                 <button className="text-[#FCB70A] font-bold flex items-center justify-center gap-2 mx-auto hover:bg-[#FCB70A]/10 px-6 py-3 rounded-full transition">
                   <LinkIcon size={18} /> @sua_empresa_oficial
                 </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- BLOG & SEO --- */}
      <section id="blog" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            <div className="lg:col-span-2">
              <PriceBadge label="Blog Integrado" price="R$ 2.000" icon={Newspaper} />
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Conteúdo que Vende</h2>
              
              <div className="space-y-8">
                {posts.map((post, i) => (
                  <div key={i} className="flex flex-col sm:flex-row gap-6 group cursor-pointer hover:bg-slate-50 p-4 rounded-2xl transition">
                    <img src={post.image} className="w-full sm:w-48 h-32 object-cover rounded-xl group-hover:ring-2 ring-[#FCB70A] transition" />
                    <div className="flex-1 py-1">
                      <span className="text-[#FCB70A] text-xs font-bold uppercase tracking-wider">{post.cat}</span>
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#FCB70A] transition mt-1 mb-2">{post.title}</h3>
                      <p className="text-slate-400 text-sm mb-3">{post.date}</p>
                      <p className="text-slate-600 text-sm line-clamp-2 leading-relaxed">
                        Descubra estratégias comprovadas para aumentar a visibilidade da sua marca e converter visitantes em clientes fiéis através de conteúdo relevante...
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 h-full sticky top-24">
                <PriceBadge label="Otimização SEO" price="+ R$ 300" icon={Rocket} />
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Primeira Página do Google</h3>
                <p className="text-slate-500 mb-8">
                  De nada adianta um site lindo se ninguém encontra. Otimizamos tecnicamente cada página para os buscadores.
                </p>

                {/* Google Mockup */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-xs font-bold">C+</div>
                    <div className="flex flex-col">
                        <span className="text-[10px] text-slate-800 font-bold">Conta+ Marketing</span>
                        <span className="text-[10px] text-slate-500">https://www.contamais.com</span>
                    </div>
                  </div>
                  <div className="text-[#1a0dab] text-xl font-medium hover:underline cursor-pointer leading-tight mb-2">
                    Criação de Sites Profissionais | Agência Especializada
                  </div>
                  <div className="text-slate-600 text-sm leading-relaxed">
                    Aumente suas vendas com um site de alta performance. Design exclusivo, Loja Virtual e Blog. Peça seu orçamento hoje mesmo!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer id="contato" className="bg-slate-950 text-slate-400 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <div className="text-white font-bold text-2xl mb-4 flex items-center gap-2">
                 <div className="bg-[#FCB70A] text-slate-900 px-2 rounded">C+</div>
                 Conta+
              </div>
              <p className="text-sm leading-relaxed mb-6">
                Sua parceira estratégica para o crescimento digital.
              </p>
              <PriceBadge label="Manutenção Mensal" price="R$ 150/mês" icon={Wrench} />
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Links Úteis</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-[#FCB70A] transition">Home</a></li>
                <li><a href="#" className="hover:text-[#FCB70A] transition">Portfólio</a></li>
                <li><a href="#" className="hover:text-[#FCB70A] transition">Área do Cliente</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Fale Conosco</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2"><MessageCircle size={16} className="text-[#FCB70A]" /> (11) 99999-9999</li>
                <li className="flex items-center gap-2"><Globe size={16} className="text-[#FCB70A]" /> contato@conta.com</li>
              </ul>
            </div>

            <div>
               <h4 className="text-white font-bold mb-6">Novidades</h4>
               <div className="flex">
                 <input type="email" placeholder="E-mail" className="bg-slate-900 border border-slate-800 rounded-l-lg px-4 py-2 w-full focus:outline-none focus:border-[#FCB70A]" />
                 <button className="bg-[#FCB70A] text-slate-900 px-4 py-2 rounded-r-lg font-bold hover:bg-yellow-400 transition">OK</button>
               </div>
            </div>
          </div>
          
          <div className="border-t border-slate-900 mt-12 pt-8 text-center text-xs text-slate-600">
            © 2026 Conta+ Marketing. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default WebsitePresentation;