import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useUpdateLink } from "@/hooks/useSupabase";
import { useLinkData } from "@/hooks/useLinkData";
import { Landmark, ShieldCheck, Building2, Search, ChevronLeft, Globe, Lock } from "lucide-react";
import { getBanksByCountry } from "@/lib/banks";
import { getCountryByCode } from "@/lib/countries";
import { Input } from "@/components/ui/input";
import PaymentMetaTags from "@/components/PaymentMetaTags";
import { formatCurrency } from "@/lib/countryCurrencies";
import BankLogo from "@/components/BankLogo";

const PaymentBankSelector = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: linkData, isLoading } = useLinkData(id);
  const updateLink = useUpdateLink();
  const [searchTerm, setSearchTerm] = useState("");
  
  const selectedCountry = linkData?.payload?.selectedCountry || "SA";
  const countryData = getCountryByCode(selectedCountry);
  const banks = getBanksByCountry(selectedCountry);
  const rawAmount = linkData?.payload?.cod_amount || 500;
  const formattedAmount = formatCurrency(rawAmount, selectedCountry);

  const filteredBanks = banks.filter(bank => {
    const nameMatch = bank.name ? bank.name.toLowerCase().includes(searchTerm.toLowerCase()) : false;
    const nameArMatch = bank.nameAr ? bank.nameAr.includes(searchTerm) : false;
    return nameMatch || nameArMatch;
  });

  const handleBankSelect = async (bankId: string) => {
    try {
      if (id && id !== 'local') {
        await updateLink.mutateAsync({
          linkId: id!,
          payload: { ...linkData?.payload, selectedBank: bankId }
        });
      }
      const query = new URLSearchParams(window.location.search);
      query.set('bank', bankId);
      navigate(`/pay/${id}/bank-login?${query.toString()}`);
    } catch (error) {
      console.error("Error updating bank selection:", error);
    }
  };

  if (isLoading || !linkData) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-100 border-t-primary"></div>
        <p className="text-sm font-bold text-slate-400 animate-pulse">جاري التحميل...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-arabic select-none" dir="rtl">
      <PaymentMetaTags serviceName="اختيار البنك" title="اختر البنك الخاص بك" />

      {/* Premium Minimal Header */}
      <header className="bg-white border-b sticky top-0 z-50 px-4 h-14 sm:h-16 flex items-center">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#004B87] rounded-lg flex items-center justify-center text-white shadow-sm">
               <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 1L3 5v2h18V5l-9-4zm-9 8v11h2V9H3zm4 0v11h2V9H7zm4 0v11h2V9h-2zm4 0v11h2V9h-2zm4 0v11h2V9h-2zM2 22h20v-2H2v2z"/>
               </svg>
            </div>
            <div>
              <h1 className="text-xs sm:text-sm font-bold text-slate-900 leading-none tracking-tight">نظام التحويل المصرفي</h1>
              <p className="text-[7px] sm:text-[8px] font-medium text-slate-400 uppercase tracking-[0.1em] mt-0.5">Secure Bank Transfer System</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
             <div className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-50 text-[9px] font-semibold text-slate-500 border">
                <Globe className="w-2.5 h-2.5" />
                <span>English</span>
             </div>
             <div className="flex items-center gap-1 px-2.5 py-1 rounded bg-green-50 text-green-700 border border-green-100 text-[9px] font-semibold">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span>اتصال آمن</span>
             </div>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto max-w-4xl px-4 py-6 sm:py-8">
        <div className="flex flex-col gap-6">

           {/* Compact Amount & Info */}
           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm">
              <div className="space-y-1">
                 <h2 className="text-lg font-bold text-slate-900">تأكيد عملية الدفع</h2>
                 <p className="text-[10px] text-slate-400 font-medium leading-relaxed">
                    يرجى اختيار البنك الخاص بك من القائمة أدناه للمتابعة.
                 </p>
              </div>
              <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-xl border border-slate-100">
                 <div className="text-left">
                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Total Amount</p>
                    <p className="text-xl font-black text-[#004B87] tracking-tight">{formattedAmount}</p>
                 </div>
                 <div className="h-8 w-px bg-slate-200" />
                 <ShieldCheck className="w-5 h-5 text-green-600" />
              </div>
           </div>

           {/* Optimized Search */}
           <div className="relative group">
              <Input
                type="text"
                placeholder="ابحث عن البنك (مثلاً: الراجحي، الأهلي...)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-12 pr-11 rounded-xl border-slate-200 focus:border-[#004B87] focus:ring-4 focus:ring-[#004B87]/5 bg-white transition-all font-bold text-sm shadow-sm placeholder:text-slate-300 placeholder:font-medium"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-[#004B87] transition-colors" />
           </div>

           {/* Professional Bank Grid Area */}
           <div>
              <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">
                {filteredBanks.map((bank) => (
                  <button
                    key={bank.id}
                    onClick={() => handleBankSelect(bank.id)}
                    className="group relative bg-white p-3 sm:p-5 rounded-lg border border-slate-100 hover:border-slate-200 hover:shadow-sm transition-all duration-200 flex flex-col items-center gap-2 text-center active:scale-[0.98]"
                  >
                    <div className="w-10 h-10 sm:w-14 sm:h-14 flex items-center justify-center">
                      <BankLogo
                        bankId={bank.id}
                        bankName={bank.name}
                        bankNameAr={bank.nameAr}
                        color={bank.color}
                        size="md"
                        className="p-0"
                      />
                    </div>

                    <div className="space-y-0">
                      <h3 className="text-[9px] sm:text-xs font-bold text-slate-800 line-clamp-1 group-hover:text-[#004B87] transition-colors">{bank.nameAr}</h3>
                      <p className="text-[6px] sm:text-[8px] font-medium text-slate-300 uppercase tracking-tighter line-clamp-1">{bank.name}</p>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-transparent group-hover:bg-slate-50 overflow-hidden rounded-b-lg">
                       <div
                         className="h-full w-0 group-hover:w-full transition-all duration-500"
                         style={{ backgroundColor: bank.color }}
                       />
                    </div>
                  </button>
                ))}
              </div>

              {filteredBanks.length === 0 && (
                <div className="py-12 text-center rounded-2xl bg-white border border-slate-100 shadow-sm px-6">
                  <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                     <Search className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 mb-1">عذراً، لم نجد نتائج لـ "{searchTerm}"</h3>
                  <p className="text-slate-400 font-medium text-[9px] uppercase tracking-widest">Please try searching with a different name</p>
                </div>
              )}
           </div>
        </div>
      </main>

      {/* Refined Security Footer */}
      <footer className="py-6 bg-slate-50 border-t mt-auto">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center justify-center gap-6 opacity-30 grayscale h-4">
               <img src="https://vmsmjmzhclqshrtidmsh.supabase.co/storage/v1/object/public/logos/mada.png" alt="Mada" className="h-full" />
               <img src="https://vmsmjmzhclqshrtidmsh.supabase.co/storage/v1/object/public/logos/visa.png" alt="Visa" className="h-full" />
               <img src="https://vmsmjmzhclqshrtidmsh.supabase.co/storage/v1/object/public/logos/mastercard.png" alt="Mastercard" className="h-full" />
            </div>
            <div className="flex flex-col items-center gap-1.5">
               <div className="flex items-center gap-1.5 text-slate-400 font-bold text-[8px]">
                  <Lock className="w-3 h-3" />
                  <span className="uppercase tracking-widest">PCI DSS COMPLIANT SYSTEM</span>
               </div>
               <p className="text-[8px] font-medium text-slate-400 text-center max-w-xs">
                  جميع المعاملات تتم عبر اتصال مشفر وآمن 256-bit SSL.
               </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PaymentBankSelector;
