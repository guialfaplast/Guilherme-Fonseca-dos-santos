
import React, { useState, useMemo } from 'react';
import { SPEC_DATA } from './data';
import { SpecItem } from './types';

const Logo = () => (
  <div className="relative flex flex-col items-center justify-center bg-blue-700 w-16 h-16 shrink-0 shadow-2xl overflow-hidden font-sans italic border-2 border-white rounded-xl">
    <div className="flex flex-col items-center justify-center leading-[0.8] text-white font-black mt-1">
      <span className="text-[11px] tracking-tight">FLEXOS</span>
      <span className="text-[14px] tracking-tighter">SPEC</span>
      <span className="text-[18px] text-blue-200 mt-1">PRO</span>
    </div>
    <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none"></div>
  </div>
);

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCompany, setSelectedCompany] = useState<string | null>("MAKPLAST");
  const [selectedMachine, setSelectedMachine] = useState<string | null>(null);

  const companies = useMemo(() => {
    return Array.from(new Set(SPEC_DATA.map(item => item.empresa))).sort();
  }, []);

  const machines = useMemo(() => {
    if (!selectedCompany) return [];
    const filtered = SPEC_DATA.filter(item => item.empresa === selectedCompany);
    return Array.from(new Set(filtered.map(item => item.impressora))).sort();
  }, [selectedCompany]);

  const filteredData = useMemo(() => {
    return SPEC_DATA.filter(item => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = 
        item.passoNominal.toLowerCase().includes(searchLower) ||
        item.engrenagem.toLowerCase().includes(searchLower) ||
        item.impressora.toLowerCase().includes(searchLower) ||
        item.empresa.toLowerCase().includes(searchLower);
      
      const matchesCompany = selectedCompany ? item.empresa === selectedCompany : true;
      const matchesMachine = selectedMachine ? item.impressora === selectedMachine : true;
      
      return matchesSearch && matchesCompany && matchesMachine;
    });
  }, [searchTerm, selectedCompany, selectedMachine]);

  const handleCompanyChange = (company: string | null) => {
    setSelectedCompany(company);
    setSelectedMachine(null);
  };

  return (
    <div className="flex flex-col min-h-screen pb-16 bg-[#f0f4f8]">
      <header className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white p-4 sticky top-0 z-50 shadow-xl border-b border-blue-400/20">
        <div className="max-w-4xl mx-auto flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <Logo />
            <div className="flex-1">
              <h1 className="text-2xl font-black tracking-tighter leading-none italic uppercase">FlexoSpec <span className="text-blue-200">Pro</span></h1>
              <p className="text-[10px] text-blue-100 font-bold uppercase tracking-[0.2em] mt-1 opacity-70">Suporte Técnico Industrial</p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <SearchIcon />
            </div>
            <input
              type="text"
              className="block w-full pl-12 pr-4 py-3.5 border-none rounded-2xl bg-white/10 backdrop-blur-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white focus:text-slate-900 transition-all shadow-inner"
              placeholder="Busca rápida por Passo ou Z..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>

      <div className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-[158px] z-40 py-2.5 shadow-sm overflow-hidden">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Selecione a Empresa</div>
          <div className="flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-hide pb-1">
            <FilterButton active={selectedCompany === null} onClick={() => handleCompanyChange(null)} label="Todas" variant="company" />
            {companies.map(c => (
              <FilterButton key={c} active={selectedCompany === c} onClick={() => handleCompanyChange(c)} label={c} variant="company" />
            ))}
          </div>
        </div>
      </div>

      {selectedCompany && machines.length > 0 && (
        <div className="bg-slate-50/90 backdrop-blur-md border-b border-slate-200 sticky top-[228px] z-30 py-2.5 shadow-inner overflow-hidden">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-[9px] font-black text-blue-500 uppercase tracking-widest mb-2 px-1">Máquinas {selectedCompany}</div>
            <div className="flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-hide pb-1">
              <FilterButton active={selectedMachine === null} onClick={() => setSelectedMachine(null)} label="Todas as Máquinas" variant="machine" />
              {machines.map(m => (
                <FilterButton key={m} active={selectedMachine === m} onClick={() => setSelectedMachine(m)} label={m} variant="machine" />
              ))}
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 max-w-4xl w-full mx-auto p-4 space-y-4">
        {filteredData.length > 0 ? (
          filteredData.map((item, idx) => (
            <SpecCard key={`${item.empresa}-${item.impressora}-${idx}`} item={item} />
          ))
        ) : (
          <div className="text-center py-24 flex flex-col items-center gap-4 text-slate-400 font-bold">
            <div className="bg-white p-8 rounded-full shadow-inner border border-slate-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <p className="text-lg">Nenhum cilindro encontrado</p>
          </div>
        )}
      </main>

      <footer className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-blue-900 text-white px-8 py-2.5 rounded-full shadow-2xl z-50 text-[11px] font-black border border-white/20 flex items-center gap-3 tracking-widest backdrop-blur-md">
        <span className="w-2.5 h-2.5 rounded-full bg-blue-300 animate-pulse"></span>
        {filteredData.length} ITENS ENCONTRADOS
      </footer>
    </div>
  );
};

const FilterButton: React.FC<{ 
  active: boolean; 
  onClick: () => void; 
  label: string; 
  variant: 'company' | 'machine'; 
}> = ({ active, onClick, label, variant }) => {
  const base = "px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase transition-all border shrink-0 select-none shadow-sm";
  const colors = active 
    ? (variant === 'company' ? "bg-blue-800 text-white border-blue-900 scale-105" : "bg-blue-600 text-white border-blue-700 scale-105")
    : "bg-white text-slate-500 border-slate-200 hover:border-blue-400 active:bg-slate-100";
  return <button onClick={onClick} className={`${base} ${colors}`}>{label}</button>;
};

const SpecCard: React.FC<{ item: SpecItem }> = ({ item }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent, value: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isReducedCompany = item.empresa === 'MP EMBALAGENS' || item.empresa === 'MAKPLAST';
  const isSpecialArtColors = item.empresa === "ART COLORS" && item.impressora === "TABELA REFLEXO" && item.passoNominal === "227.90 mm";

  return (
    <div className={`bg-white rounded-[32px] border-2 transition-all duration-300 ${isExpanded ? 'border-blue-500 shadow-2xl scale-[1.01]' : 'border-slate-100 shadow-md'}`}>
      <div className="p-6 flex items-center justify-between cursor-pointer select-none" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="bg-slate-100 text-slate-600 text-[9px] font-black px-2.5 py-1 rounded-lg uppercase border border-slate-200">{item.empresa}</span>
            <span className="bg-blue-50 text-blue-700 text-[9px] font-black px-2.5 py-1 rounded-lg uppercase border border-blue-100">{item.impressora}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-4xl font-black text-slate-900 tracking-tighter leading-none italic">
              {item.passoNominal}
            </span>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-2">
              Passo Nominal
            </span>
          </div>
        </div>
        <div className="flex items-center gap-6 mr-1">
          <div className="text-right group cursor-copy active:scale-95 transition-transform" onClick={(e) => handleCopy(e, item.distorcaoMm)}>
            <div className="text-[10px] text-blue-600 font-black uppercase leading-none mb-1.5 tracking-tighter flex items-center justify-end gap-1.5">
              {copied ? 'Copiado!' : (isReducedCompany ? 'Reduzido' : 'Distorção')}
              {copied && <span className="text-green-500">✓</span>}
            </div>
            <div className={`text-2xl font-black tabular-nums leading-none tracking-tighter italic transition-colors ${copied ? 'text-green-600' : 'text-blue-700'}`}>
              {item.distorcaoMm}
            </div>
          </div>
          <div className={`transition-all duration-500 rounded-full p-1.5 ${isExpanded ? 'bg-blue-100 rotate-180 text-blue-600' : 'bg-slate-50 text-slate-300'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
          </div>
        </div>
      </div>
      {isExpanded && (
        <div className="px-6 pb-7 pt-2 border-t border-slate-50 bg-slate-50/50 space-y-4">
          <div className="grid grid-cols-2 gap-3.5">
            <DetailItem label="Z / Dentes" value={item.engrenagem} />
            {item.perimetroUtil !== "-" && <DetailItem label="Perímetro Útil" value={item.perimetroUtil} />}
            {item.larguraMaximaFilme !== "-" && <DetailItem label="Larg. Filme Máx" value={item.larguraMaximaFilme} />}
            {item.areaMaximaImpressa !== "-" && <DetailItem label="Área Imp. Máx" value={item.areaMaximaImpressa} />}
            {item.qtdPecas !== "-" && <DetailItem label="Qtd. Peças" value={item.qtdPecas} valueClassName={isSpecialArtColors ? "text-red-600 font-bold" : ""} />}
            {item.diametroNominal !== "-" && <DetailItem label="Diâmetro Nom." value={item.diametroNominal} />}
            <div className="col-span-2">
               <DetailItem label={isReducedCompany ? "Valor Reduzido Final" : "Distorção Recomendada"} value={item.distorcaoMm} highlighted copyable onCopy={(val) => navigator.clipboard.writeText(val)} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const DetailItem: React.FC<{ label: string; value: string; highlighted?: boolean; copyable?: boolean; onCopy?: (val: string) => void; valueClassName?: string }> = ({ label, value, highlighted, copyable, onCopy, valueClassName }) => {
  const [justCopied, setJustCopied] = useState(false);
  const handleClick = () => { if (copyable && onCopy) { onCopy(value); setJustCopied(true); setTimeout(() => setJustCopied(false), 2000); } };
  return (
    <div onClick={handleClick} className={`p-4 rounded-3xl flex flex-col justify-center border shadow-sm transition-all ${highlighted ? 'bg-blue-700 border-blue-800' : 'bg-white border-slate-100'} ${copyable ? 'cursor-copy active:scale-95' : ''}`}>
      <div className={`text-[9px] font-black uppercase tracking-widest mb-1.5 flex items-center justify-between ${highlighted ? 'text-blue-200' : 'text-slate-400'}`}>
        {label}
        {justCopied && <span className="text-[8px] text-white bg-green-500 px-2 py-0.5 rounded-full">COPIADO</span>}
      </div>
      <div className={`text-base font-black ${highlighted ? 'text-white' : (valueClassName ? valueClassName : 'text-slate-900')}`}>{value}</div>
    </div>
  );
};

export default App;
