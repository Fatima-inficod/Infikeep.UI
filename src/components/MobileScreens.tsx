import { LayoutDashboard, Car, ShoppingCart, DollarSign, Wallet, ArrowUp, ArrowDown, Building2, Calendar, MoreVertical } from "lucide-react";

export const OnboardingScreen = () => (
  <img
    src="/images/onboarding.jpg"
    alt="Onboarding Screenshot"
    className="w-full h-full object-cover bg-[#0b1b36] block"
  />
);

export const DashboardScreen = () => (
  <div className="bg-[#0b1b36] h-full flex flex-col w-full relative">
    <div className="p-6 pt-12 pb-4 text-white flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <LayoutDashboard size={20} />
          <span className="font-bold text-lg">Business</span>
        </div>
        <span className="text-xl font-light">+</span>
      </div>
      <div>
        <span className="text-[10px] text-white/70 block mb-1">Total Net Worth</span>
        <span className="text-2xl font-bold tracking-tight">₹ 82,40,000</span>
      </div>
    </div>
    <div className="flex-1 bg-zinc-50 rounded-t-3xl p-4 flex flex-col gap-4">
      {/* Active Business Card */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-zinc-100 flex flex-col mt-2 relative">
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-1">
            <span className="font-bold text-zinc-900 text-sm">Fatima business testing</span>
            <span className="text-[9px] text-zinc-500 font-medium">📞 +91 9601394898</span>
            <span className="text-[9px] text-zinc-500 font-medium">✉ fatima@gmail.com</span>
          </div>
          <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-500"><Building2 size={16} /></div>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-zinc-50">
          <div className="flex flex-col items-center gap-1">
            <span className="text-[8px] font-bold text-zinc-400">SALES</span>
            <span className="text-[11px] font-bold text-zinc-800">₹ 58,000</span>
          </div>
          <div className="flex flex-col items-center gap-1 border-x border-zinc-50">
            <span className="text-[8px] font-bold text-green-500">PROFIT</span>
            <span className="text-[11px] font-bold text-green-600">₹ 25,800</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-[8px] font-bold text-zinc-400">STOCK</span>
            <span className="text-[11px] font-bold text-zinc-800">7</span>
          </div>
        </div>
        <div className="absolute bottom-4 left-4 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-[8px] font-bold">PRIMARY</div>
      </div>
      {/* Add New */}
      <div className="mt-8 flex flex-col items-center gap-2">
        <span className="text-xs font-bold text-zinc-500">All Business loaded</span>
        <button className="bg-orange-500 text-white px-8 py-2.5 rounded-lg text-[10px] font-bold mt-2 shadow-lg shadow-orange-500/20 w-3/4">
          + Add New Business
        </button>
      </div>
    </div>
  </div>
);

export const PurchasesScreen = () => (
  <div className="bg-[#0b1b36] h-full flex flex-col w-full">
    <div className="p-6 pt-12 pb-4 text-white flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Car size={20} />
          <span className="font-bold text-lg">Purchases</span>
        </div>
        <Calendar size={18} />
      </div>
      <div>
        <span className="text-[10px] text-white/70 block mb-1">Total Stock Value</span>
        <span className="text-2xl font-bold tracking-tight">₹ 14,50,000</span>
      </div>
    </div>
    <div className="flex-1 bg-zinc-50 rounded-t-3xl p-4 flex flex-col gap-3 overflow-y-auto pb-8">
      {[{ id: 'RC-001', car: 'Tata Safari', price: '₹4,50,000', party: 'Ajay Motors' },
      { id: 'RC-002', car: 'Hyundai Creta', price: '₹6,00,000', party: 'RTO Broker' }
      ].map((p, i) => (
        <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-zinc-100 flex flex-col gap-3">
          <div className="flex justify-between items-start">
            <div className="flex flex-col">
              <span className="text-[8px] text-zinc-400">Receipt {p.id}</span>
              <span className="font-bold text-zinc-800 text-xs mt-1">{p.car}</span>
              <span className="text-[9px] text-zinc-500 mt-0.5">Supplier: {p.party}</span>
            </div>
            <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-[8px] font-bold">In Stock</span>
          </div>
          <div className="pt-3 border-t border-zinc-50 flex justify-between items-center">
            <span className="text-[10px] font-bold text-zinc-800">Purchase Price:</span>
            <span className="text-[12px] font-bold text-red-500">{p.price}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const SalesScreen = () => (
  <div className="bg-[#0b1b36] h-full flex flex-col w-full">
    <div className="p-6 pt-12 pb-4 text-white flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <LayoutDashboard size={20} />
          <span className="font-bold text-lg">Sales</span>
        </div>
      </div>
      <div>
        <span className="text-[10px] text-white/70 block mb-1">Recent Sales in Amount</span>
        <span className="text-2xl font-bold tracking-tight">₹ 62,000.00</span>
      </div>
    </div>
    <div className="flex-1 bg-zinc-50 rounded-t-3xl p-4 flex flex-col gap-3 overflow-y-auto pb-8">
      {[1, 2].map((i) => (
        <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-zinc-100 flex flex-col gap-3">
          <div className="flex justify-between items-start">
            <div className="flex flex-col">
              <span className="text-[8px] text-zinc-400">Receipt -000{i}</span>
              <span className="font-bold text-zinc-800 text-sm mt-1">GJ23R{i}314</span>
              <span className="text-[9px] text-zinc-500 mt-0.5">Tata Sierra Smart</span>
            </div>
            <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded-full text-[8px] font-bold">Balance Due</span>
          </div>
          <div className="flex flex-col gap-1 mt-2">
            <span className="text-[8px] font-bold text-zinc-400">Payment Progress</span>
            <div className="w-full h-1.5 bg-zinc-100 rounded-full overflow-hidden">
              <div className="w-[40%] h-full bg-orange-500 rounded-full" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-zinc-50 text-center">
            <div className="flex flex-col">
              <span className="text-[8px] text-zinc-500">Given Price</span>
              <span className="text-[10px] font-bold text-zinc-800">₹58,000</span>
            </div>
            <div className="flex flex-col border-x border-zinc-50">
              <span className="text-[8px] text-zinc-500">Received</span>
              <span className="text-[10px] font-bold text-green-500">₹23,000</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[8px] text-zinc-500">Balance</span>
              <span className="text-[10px] font-bold text-red-500">₹35,000</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const ExpensesScreen = () => (
  <div className="bg-[#0b1b36] h-full flex flex-col w-full">
    <div className="p-6 pt-12 pb-4 text-white flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <LayoutDashboard size={20} />
          <span className="font-bold text-lg">Expense</span>
        </div>
      </div>
      <div>
        <span className="text-[10px] text-white/70 block mb-1">Recent Expenses in Amount</span>
        <span className="text-2xl font-bold tracking-tight">₹ 8,100.00</span>
      </div>
    </div>
    <div className="flex-1 bg-zinc-50 rounded-t-3xl p-4 flex flex-col gap-3 overflow-y-auto pb-8">
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-zinc-100 flex flex-col gap-3">
        <div className="flex justify-between items-start">
          <div className="flex flex-col">
            <span className="text-[8px] text-zinc-400">Receipt -E001</span>
            <span className="font-bold text-zinc-800 text-sm mt-1">Office Maintenance</span>
            <span className="text-[9px] text-zinc-500 mt-0.5">Repair & Fixes</span>
          </div>
          <span className="bg-red-50 text-red-600 px-2 py-1 rounded-full text-[8px] font-bold">Paid</span>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-zinc-50">
          <div className="flex flex-col">
            <span className="text-[8px] text-zinc-500">Total</span>
            <span className="text-[12px] font-bold text-zinc-800">₹5,000</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[8px] text-zinc-500">Paid Amount</span>
            <span className="text-[12px] font-bold text-red-500">₹5,000</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const DaybookScreen = () => (
  <div className="bg-[#0b1b36] h-full flex flex-col w-full">
    <div className="p-6 pt-12 pb-4 text-white flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <LayoutDashboard size={20} />
          <span className="font-bold text-lg">DayBook</span>
        </div>
      </div>
      <div>
        <span className="text-[10px] text-white/70 block mb-1">Closing Cash Balance</span>
        <span className="text-2xl font-bold tracking-tight">₹ 73,100</span>
      </div>
    </div>
    <div className="flex-1 bg-zinc-50 rounded-t-3xl p-4 flex flex-col gap-3 overflow-y-auto pb-8">
      <div className="bg-white shadow-sm rounded-2xl p-4 border border-zinc-100 -mt-8 relative z-10 flex flex-col items-center">
        <div className="bg-green-100/50 text-green-700 px-4 py-1.5 rounded-full text-[10px] font-bold flex items-center gap-1 mb-4">
          <ArrowUp size={10} /> NET SURPLUS: ₹ 73,100
        </div>
        <div className="flex w-full justify-between items-center text-center">
          <div className="flex gap-2 items-center flex-1 justify-center border-r border-zinc-100">
            <div className="bg-green-100 p-1.5 rounded-full text-green-600"><ArrowDown size={12} /></div>
            <div className="flex flex-col items-start"><span className="text-[7px] text-zinc-400 font-bold uppercase">Total In</span><span className="text-[11px] font-bold">₹ 80,000</span></div>
          </div>
          <div className="flex gap-2 items-center flex-1 justify-center">
            <div className="bg-red-100 p-1.5 rounded-full text-red-600"><ArrowUp size={12} /></div>
            <div className="flex flex-col items-start"><span className="text-[7px] text-zinc-400 font-bold uppercase">Total Out</span><span className="text-[11px] font-bold">₹ 6,900</span></div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm border border-zinc-100 border-l-2 border-l-red-500 flex flex-col gap-1 mt-2">
        <div className="flex justify-between items-center">
          <span className="bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded-full text-[7px] font-bold">SALE RETURN</span>
          <span className="bg-red-50 text-red-600 px-2 py-0.5 rounded-md text-[7px] font-bold flex gap-1"><ArrowUp size={8} /> DEBIT</span>
        </div>
        <div className="flex justify-between items-end mt-2">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-zinc-900">Customer Party</span>
            <span className="text-[8px] text-zinc-400">Sale Return • Customer party</span>
          </div>
          <span className="text-sm font-bold text-red-600">- ₹500</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm border border-zinc-100 border-l-2 border-l-green-500 flex flex-col gap-1">
        <div className="flex justify-between items-center">
          <span className="bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded-full text-[7px] font-bold">PURCHASE RETURN</span>
          <span className="bg-green-50 text-green-600 px-2 py-0.5 rounded-md text-[7px] font-bold flex gap-1"><ArrowDown size={8} /> CREDIT</span>
        </div>
        <div className="flex justify-between items-end mt-2">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-zinc-900">Test New Party</span>
            <span className="text-[8px] text-zinc-400">Purchase Return • Test new</span>
          </div>
          <span className="text-sm font-bold text-green-600">+ ₹5,000</span>
        </div>
      </div>
    </div>
  </div>
);
