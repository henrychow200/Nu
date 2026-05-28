import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Sparkles,
  Check,
  RotateCcw,
  User,
  Scissors,
  Smile,
  Glasses,
  Palette,
  Eye,
  Camera,
  Heart,
  HelpCircle
} from "lucide-react";
import { MemojiRenderer, AvatarConfig } from "./App";

interface MemojiEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialConfig: AvatarConfig;
  onSave: (config: AvatarConfig) => void;
  lang: "zh" | "en";
}

// Custom defined configurations for sub-options
const skinTones = [
  { color: "#FFF3E3", nameZh: "柔白膚色", nameEn: "Soft Cream" },
  { color: "#F3C59F", nameZh: "暖桃膚色", nameEn: "Warm Peach" },
  { color: "#E2A77E", nameZh: "密杏膚色", nameEn: "Honey Almond" },
  { color: "#D3905D", nameZh: "小麥膚色", nameEn: "Golden Wheat" },
  { color: "#9B683F", nameZh: "古銅膚色", nameEn: "Cocoa Tan" },
  { color: "#5C381E", nameZh: "摩卡深膚", nameEn: "Espresso" },
  { color: "#93C5FD", nameZh: "精靈極光藍", nameEn: "Galaxy Blue" },
  { color: "#FBCFE8", nameZh: "甜心棉花粉", nameEn: "Cotton Pink" },
  { color: "#DDD6FE", nameZh: "奇幻薰衣草", nameEn: "Orchid Purple" },
];

const hairStyles = [
  { id: "bald", nameZh: "自信光頭", nameEn: "Bald" },
  { id: "short", nameZh: "經典短髮", nameEn: "Short Crop" },
  { id: "spiky", nameZh: "運動刺蝟頭", nameEn: "Spiky Crop" },
  { id: "curly", nameZh: "蓬鬆捲髮", nameEn: "Curly Puff" },
  { id: "long", nameZh: "柔美長髮", nameEn: "Long Sleek" },
  { id: "bob", nameZh: "俏皮波波頭", nameEn: "Classic Bob" },
  { id: "ponytail", nameZh: "高馬尾", nameEn: "High Ponytail" },
  { id: "sidepart", nameZh: "紳士旁分", nameEn: "Side Swept" },
  { id: "bun", nameZh: "日系丸子頭", nameEn: "Messy Bun" },
  { id: "afro", nameZh: "復古爆炸頭", nameEn: "Classic Afro" },
];

const hairColors = [
  { color: "#1A1A1A", nameZh: "極致炭黑", nameEn: "Charcoal Black" },
  { color: "#4A3525", nameZh: "摩卡深棕", nameEn: "Espresso Brown" },
  { color: "#EDC575", nameZh: "蜜糖金髮", nameEn: "Honey Blonde" },
  { color: "#D97706", nameZh: "落日暖橘", nameEn: "Amber Ginger" },
  { color: "#E2E8F0", nameZh: "星耀霧銀", nameEn: "Frost Silver" },
  { color: "#3B82F6", nameZh: "科技霓藍", nameEn: "Neon Blue" },
  { color: "#10B981", nameZh: "幻境深綠", nameEn: "Forest Green" },
  { color: "#EC4899", nameZh: "夢幻粉紅", nameEn: "Cute Pink" },
  { color: "#8B5CF6", nameZh: "紫羅蘭色", nameEn: "Royal Purple" },
];

const eyeStyles = [
  { id: "normal", nameZh: "澄澈圓眸", nameEn: "Classic Round" },
  { id: "happy", nameZh: "瞇瞇笑眼", nameEn: "Cheerful Arches" },
  { id: "wink", nameZh: "俏皮單眨", nameEn: "Playful Wink" },
  { id: "sleeping", nameZh: "靜謐閉目", nameEn: "Peaceful Sleep" },
  { id: "glamour", nameZh: "嫵媚電眼", nameEn: "Glamour Lashes" },
  { id: "star", nameZh: "璀璨星砂", nameEn: "Sparkle Star" },
];

const expressions = [
  { id: "smile", nameZh: "溫暖微笑", nameEn: "Soft Smile" },
  { id: "grin", nameZh: "璨然露齒", nameEn: "Cheerful Grin" },
  { id: "neutral", nameZh: "靜水深流", nameEn: "Calm Mute" },
  { id: "surprised", nameZh: "驚奇小 O", nameEn: "Surprised 'O'" },
  { id: "smirk", nameZh: "自信微笑", nameEn: "Sly Smirk" },
  { id: "kiss", nameZh: "治癒么么噠", nameEn: "Sweet Kiss" },
];

const cheekStyles = [
  { id: "none", nameZh: "無修飾", nameEn: "None" },
  { id: "cute", nameZh: "糖果腮紅", nameEn: "Rosy" },
  { id: "blushing", nameZh: "害羞微醺", nameEn: "Blush" },
  { id: "freckles", nameZh: "可愛雀斑", nameEn: "Freckles" },
];

const noseStyles = [
  { id: "normal", nameZh: "立體圓鼻", nameEn: "Classic Round" },
  { id: "small", nameZh: "精巧小鼻", nameEn: "Petite Nose" },
  { id: "pointed", nameZh: "高挺俊鼻", nameEn: "Sculpted" },
];

const eyebrowStyles = [
  { id: "normal", nameZh: "自然柳葉眉", nameEn: "Classic Natural" },
  { id: "thick", nameZh: "英氣英挺眉", nameEn: "Strong Bold" },
  { id: "slanted", nameZh: "個性劍眉", nameEn: "Determined Sharp" },
  { id: "upward", nameZh: "精緻挑眉", nameEn: "Expressive Arch" },
];

const facialHairs = [
  { id: "none", nameZh: "乾淨無鬚", nameEn: "None" },
  { id: "stubble", nameZh: "性感胡渣", nameEn: "Shadow Stubble" },
  { id: "beard", nameZh: "落腮胡", nameEn: "Classic Beard" },
  { id: "mustache", nameZh: "八字鬍", nameEn: "Gentle Mustache" },
];

const accessories = [
  { id: "none", emoji: "✖️", nameZh: "無配件", nameEn: "None" },
  { id: "headband", emoji: "🏃‍♀️", nameZh: "高彈運動頭帶", nameEn: "Sports Band" },
  { id: "crown", emoji: "👑", nameZh: "純金迷你皇冠", nameEn: "Mini Crown" },
  { id: "unicorn", emoji: "🦄", nameZh: "幻彩獨角獸角", nameEn: "Unicorn Horn" },
];

const glassesOptions = [
  { id: "none", emoji: "👓", nameZh: "不戴眼鏡", nameEn: "None" },
  { id: "glasses", emoji: "🤓", nameZh: "文藝細框鏡", nameEn: "Classic Silver" },
  { id: "sunglasses", emoji: "😎", nameZh: "酷炫潮牌墨鏡", nameEn: "Dark Gold" },
];

const earringsOptions = [
  { id: "none", nameZh: "無耳飾", nameEn: "None" },
  { id: "earrings", nameZh: "科技亮銀耳釘", nameEn: "Silver Studs" },
];

const backgrounds = [
  { id: "indigo", nameZh: "極光靛青", nameEn: "Cosmic", colors: ["#818CF8", "#4F46E5"] },
  { id: "rose", nameZh: "熱情櫻落", nameEn: "Aurora", colors: ["#FB7185", "#DB2777"] },
  { id: "emerald", nameZh: "治癒森野", nameEn: "Garden", colors: ["#34D399", "#059669"] },
  { id: "sky", nameZh: "蔚藍晴空", nameEn: "Skyline", colors: ["#38BDF8", "#2563EB"] },
  { id: "amber", nameZh: "香檳熾金", nameEn: "Amber", colors: ["#FBBF24", "#D97706"] },
  { id: "slate", nameZh: "曜黑星際", nameEn: "Slate", colors: ["#475569", "#1E293B"] },
  { id: "violet", nameZh: "高貴魅紫", nameEn: "Violet", colors: ["#C084FC", "#7C3AED"] },
];

const outfits = [
  { id: "casual", nameZh: "元氣衛衣", nameEn: "Casual Tee" },
  { id: "sporty", nameZh: "專業運動背心", nameEn: "Sporty Vest" },
  { id: "formal", nameZh: "輕奢商務西裝", nameEn: "Classic Blazer" },
  { id: "hoodie", nameZh: "極簡棉服連帽衫", nameEn: "Cozy Hoodie" },
];

const clothingColors = [
  { color: "#4F46E5", nameZh: "經典靛藍", nameEn: "Royal Indigo" },
  { color: "#EF4444", nameZh: "熔岩火紅", nameEn: "Crimson Red" },
  { color: "#10B981", nameZh: "療癒薄荷", nameEn: "Emerald Mint" },
  { color: "#F59E0B", nameZh: "暖陽璨黃", nameEn: "Amber Orange" },
  { color: "#EC4899", nameZh: "櫻粉甜心", nameEn: "Blossom Pink" },
  { color: "#3B82F6", nameZh: "蔚藍天際", nameEn: "Deep Cobalt" },
  { color: "#8B5CF6", nameZh: "迷霧紫羅", nameEn: "Mystic Violet" },
  { color: "#374151", nameZh: "太空深灰", nameEn: "Warm Slate" },
  { color: "#FFFFFF", nameZh: "鎏金奢白", nameEn: "Pure White" },
];

const wellnessAccs = [
  { id: "none", emoji: "🧘‍♂️", nameZh: "無專注道具", nameEn: "None" },
  { id: "apple", emoji: "🍎", nameZh: "有機紅蘋果 (每日維他命)", nameEn: "Organic Apple" },
  { id: "smoothie", emoji: "🥤", nameZh: "綠色原力果昔 (排毒膳食纖維)", nameEn: "Green Smoothie" },
  { id: "sweat", emoji: "💦", nameZh: "運動閃爍汗珠 (燃燒卡路里)", nameEn: "Glistening Sweat" },
  { id: "yoga_mat", emoji: "🧘", nameZh: "心靈療癒瑜伽墊 (身心冥想)", nameEn: "Yoga Mat" },
];

export function MemojiEditorModal({
  isOpen,
  onClose,
  initialConfig,
  onSave,
  lang
}: MemojiEditorModalProps) {
  const [activeTab, setActiveTab] = useState<string>("skin");
  const [config, setConfig] = useState<AvatarConfig>({ ...initialConfig });

  if (!isOpen) return null;

  const tabs = [
    { id: "skin", icon: <User size={16} />, titleZh: "膚色五官", titleEn: "Facial Features" },
    { id: "hair", icon: <Scissors size={16} />, titleZh: "髮型鬍鬚", titleEn: "Hair & Facial" },
    { id: "face", icon: <Smile size={16} />, titleZh: "表情眼神", titleEn: "Expressions" },
    { id: "accessories", icon: <Glasses size={16} />, titleZh: "穿搭鏡飾", titleEn: "Accessories" },
    { id: "wellness", icon: <Sparkles size={16} />, titleZh: "健康氛圍", titleEn: "Wellness" },
  ];

  const updateProp = (prop: keyof AvatarConfig, value: any) => {
    setConfig((prev) => ({ ...prev, [prop]: value }));
  };

  const handleReset = () => {
    setConfig({ ...initialConfig });
  };

  const handleSave = () => {
    onSave(config);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[1000] flex items-center justify-center overflow-hidden p-0 sm:p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#020512]/92 backdrop-blur-md"
        />

        {/* Modal Window in Apple iOS Glassmorphism styling */}
        <motion.div
          initial={{ scale: 0.94, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.94, y: 30, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 350 }}
          className="relative w-full h-full sm:h-[90vh] sm:max-h-[820px] sm:max-w-4xl bg-gradient-to-b from-[#0e1630]/98 to-[#050918]/98 border border-white/10 rounded-none sm:rounded-[36px] flex flex-col md:flex-row overflow-hidden shadow-2xl shadow-indigo-950/40 text-left"
        >
          {/* LEFT SIDE: Large Live 3D Avatar Preview Panel */}
          <div className="md:w-5/12 bg-gradient-to-b from-indigo-950/50 to-slate-950/60 p-6 flex flex-col items-center justify-between border-b md:border-b-0 md:border-r border-white/5 relative">
            
            {/* Soft Ambient Spotlight Glow */}
            <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-indigo-500/10 blur-[90px] pointer-events-none" />

            {/* Top Bar inside Preview Panel */}
            <div className="w-full flex items-center justify-between relative z-10">
              <div className="flex items-center gap-1.5 bg-white/5 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                <Camera size={12} className="text-indigo-400" />
                <span className="text-[10px] font-black text-indigo-200 tracking-widest uppercase">
                  {lang === "zh" ? "實時 3D 渲染" : "Live 3D Render"}
                </span>
              </div>
              <button
                onClick={handleReset}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all flex items-center justify-center border border-white/10 active:scale-90"
                title={lang === "zh" ? "還原初始" : "Reset Changes"}
              >
                <RotateCcw size={14} />
              </button>
            </div>

            {/* Avatar Frame Box */}
            <div className="my-auto py-8 flex flex-col items-center relative">
              <motion.div
                key={JSON.stringify(config)}
                initial={{ scale: 0.92, rotate: -2 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="w-48 h-48 md:w-56 md:h-56 relative z-10 drop-shadow-[0_15px_30px_rgba(30,12,74,0.35)]"
              >
                <MemojiRenderer config={config} className="w-full h-full" />
              </motion.div>
              
              {/* Premium Pixar Lighting Label */}
              <div className="mt-4 flex flex-col items-center">
                <span className="text-xs font-black text-white tracking-wide">
                  {lang === "zh" ? "NuBalance 虛擬分身" : "NuBalance Digital Twin"}
                </span>
                <span className="text-[9px] font-bold text-slate-400 mt-0.5 tracking-wide bg-indigo-600/10 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-500/10 flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {lang === "zh" ? "狀態: 良好 活潑" : "Status: Pro Active"}
                </span>
              </div>
            </div>

            {/* Footer tips inside preview */}
            <div className="w-full text-center relative z-10 pt-2 border-t border-white/5">
              <p className="text-[10px] text-slate-500 font-medium">
                {lang === "zh" ? "此頭像將在你的健康記錄、目標追蹤與 AI 對話中同步展示" : "This avatar represents your energetic digital self within the coaching panels"}
              </p>
            </div>
          </div>

          {/* RIGHT SIDE: Customized Controls Panel */}
          <div className="flex-1 flex flex-col min-w-0 bg-[#060a17]/95">
            {/* Header */}
            <div className="p-5 border-b border-white/5 flex items-center justify-between">
              <div>
                <h2 className="text-lg md:text-xl font-black text-white flex items-center gap-2">
                  <Sparkles size={18} className="text-indigo-400 animate-pulse" />
                  <span>{lang === "zh" ? "高級頭像工作室" : "Premium Head Studio"}</span>
                </h2>
                <p className="text-xs text-slate-400 font-medium mt-0.5">
                  {lang === "zh" ? "為你的健康生活定製 3D 高擬真 Memoji 化身" : "Sculpt a luxurious 3D custom avatar to inspire your body budget"}
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-slate-800 text-slate-400 hover:text-white transition-all flex items-center justify-center border border-white/10 active:scale-95 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* IOS Category horizontal scroll tabs */}
            <div className="px-5 py-3 border-b border-white/5 bg-slate-950/40 flex gap-2 overflow-x-auto scrollbar-none relative">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-black shrink-0 transition-all cursor-pointer ${
                      isActive
                        ? "bg-indigo-600 border border-indigo-500 text-white shadow-lg shadow-indigo-900/40 scale-102"
                        : "bg-white/5 border border-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {tab.icon}
                    <span>{lang === "zh" ? tab.titleZh : tab.titleEn}</span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Scroll Content Space */}
            <div className="flex-1 overflow-y-auto p-5 md:p-6 space-y-6 scrollbar-thin">
              {/* TAB 1: Skin tones and basic shape */}
              {activeTab === "skin" && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  {/* Skin tones picker */}
                  <div>
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3.5">
                      {lang === "zh" ? "健康膚色系 (Apple Soft 3D)" : "Skin Tone (Apple Soft 3D)"}
                    </h3>
                    <div className="grid grid-cols-4 sm:grid-cols-5 gap-3.5">
                      {skinTones.map((t) => {
                        const isSelected = config.skinTone === t.color;
                        return (
                          <button
                            key={t.color}
                            onClick={() => updateProp("skinTone", t.color)}
                            className={`h-11 rounded-2xl relative transition-all active:scale-95 cursor-pointer border flex items-center justify-center ${
                              isSelected
                                ? "border-indigo-400 ring-2 ring-indigo-500/25 scale-102"
                                : "border-white/10 hover:border-white/30"
                            }`}
                            style={{ backgroundColor: t.color }}
                            title={lang === "zh" ? t.nameZh : t.nameEn}
                          >
                            {isSelected && (
                              <div className="w-5 h-5 rounded-full bg-slate-950/60 backdrop-blur-sm flex items-center justify-center shadow-md">
                                <Check size={12} className="text-indigo-400 stroke-[3]" />
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Nose style */}
                  <div>
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
                      {lang === "zh" ? "挺拔鼻樑" : "Nose Shape"}
                    </h3>
                    <div className="grid grid-cols-3 gap-3">
                      {noseStyles.map((item) => {
                        const isSelected = (config.noseStyle || "normal") === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => updateProp("noseStyle", item.id)}
                            className={`p-3 rounded-xl border text-xs font-black text-center transition-all cursor-pointer ${
                              isSelected
                                ? "bg-indigo-600/20 border-indigo-500 text-white"
                                : "bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            {lang === "zh" ? item.nameZh : item.nameEn}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Eyebrow style */}
                  <div>
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
                      {lang === "zh" ? "神氣修眉" : "Eyebrow Shape"}
                    </h3>
                    <div className="grid grid-cols-2 gap-3 pb-4">
                      {eyebrowStyles.map((item) => {
                        const isSelected = (config.eyebrowStyle || "normal") === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => updateProp("eyebrowStyle", item.id)}
                            className={`p-3 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${
                              isSelected
                                ? "bg-indigo-600/20 border-indigo-500 text-white"
                                : "bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            {lang === "zh" ? item.nameZh : item.nameEn}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: Hair styles & Colors & Beard */}
              {activeTab === "hair" && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  {/* Hair styles selector */}
                  <div>
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3.5">
                      {lang === "zh" ? "元氣髮型" : "Hair Style"}
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {hairStyles.map((item) => {
                        const isSelected = config.hairStyle === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => updateProp("hairStyle", item.id)}
                            className={`p-3.5 rounded-2xl text-xs font-black border text-left flex items-center justify-between transition-all cursor-pointer ${
                              isSelected
                                ? "bg-indigo-600/20 border-indigo-400 text-indigo-200"
                                : "bg-white/5 border-white/5 text-slate-300 hover:bg-white/10"
                            }`}
                          >
                            <span>{lang === "zh" ? item.nameZh : item.nameEn}</span>
                            {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Hair Colors selector */}
                  {config.hairStyle !== "bald" && (
                    <div>
                      <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
                        {lang === "zh" ? "潮流染髮色" : "Hair Luster Color"}
                      </h3>
                      <div className="grid grid-cols-5 sm:grid-cols-9 gap-3">
                        {hairColors.map((color) => {
                          const isSelected = config.hairColor === color.color;
                          return (
                            <button
                              key={color.color}
                              onClick={() => updateProp("hairColor", color.color)}
                              className={`h-9 w-9 rounded-full relative transition-all active:scale-95 cursor-pointer border flex items-center justify-center ${
                                isSelected
                                  ? "border-indigo-400 ring-2 ring-indigo-500/20 scale-102"
                                  : "border-white/10 hover:border-white/30"
                              }`}
                              style={{ backgroundColor: color.color }}
                              title={lang === "zh" ? color.nameZh : color.nameEn}
                            >
                              {isSelected && (
                                <div className="w-4 h-4 rounded-full bg-slate-950/60 backdrop-blur-sm flex items-center justify-center">
                                  <Check size={9} className="text-indigo-400 stroke-[3]" />
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Facial Hair selector */}
                  <div>
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
                      {lang === "zh" ? "型格鬍鬚配襯" : "Facial Beard style"}
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {facialHairs.map((item) => {
                        const isSelected = (config.facialHair || "none") === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => updateProp("facialHair", item.id)}
                            className={`p-3 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${
                              isSelected
                                ? "bg-indigo-600/20 border-indigo-500 text-white"
                                : "bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            {lang === "zh" ? item.nameZh : item.nameEn}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: Expressions, Cheek color, Eyes */}
              {activeTab === "face" && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  {/* Eye Styles */}
                  <div>
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3.5">
                      {lang === "zh" ? "心靈眼眸 (3D Glossy Eye Highlight)" : "Eye Glow (3D Glossy Eye Highlight)"}
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {eyeStyles.map((item) => {
                        const isSelected = (config.eyeStyle || "normal") === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => updateProp("eyeStyle", item.id)}
                            className={`p-3.5 rounded-2xl text-xs font-black border text-left flex items-center justify-between transition-all cursor-pointer ${
                              isSelected
                                ? "bg-indigo-600/20 border-indigo-400 text-indigo-200"
                                : "bg-white/5 border-white/5 text-slate-300 hover:bg-white/10"
                            }`}
                          >
                            <span>{lang === "zh" ? item.nameZh : item.nameEn}</span>
                            {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Expressions */}
                  <div>
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3.5">
                      {lang === "zh" ? "自愛微表情" : "Facial Expression"}
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {expressions.map((item) => {
                        const isSelected = config.expression === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => updateProp("expression", item.id)}
                            className={`p-3.5 rounded-2xl text-xs font-black border text-left flex items-center justify-between transition-all cursor-pointer ${
                              isSelected
                                ? "bg-indigo-600/20 border-indigo-400 text-indigo-200"
                                : "bg-white/5 border-white/5 text-slate-300 hover:bg-white/10"
                            }`}
                          >
                            <span>{lang === "zh" ? item.nameZh : item.nameEn}</span>
                            {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Cheek Blush */}
                  <div>
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
                      {lang === "zh" ? "運動紅暈與雀斑" : "Cheek Aura"}
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {cheekStyles.map((item) => {
                        const isSelected = (config.cheekStyle || "none") === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => updateProp("cheekStyle", item.id)}
                            className={`p-3.5 rounded-2xl text-xs font-bold text-center border transition-all cursor-pointer ${
                              isSelected
                                ? "bg-indigo-600/20 border-indigo-500 text-white"
                                : "bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            {lang === "zh" ? item.nameZh : item.nameEn}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: Accessories, Glasses, Earring, Outfit */}
              {activeTab === "accessories" && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  {/* Accessories */}
                  <div>
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
                      {lang === "zh" ? "趣味動漫潮流頭帶/皇冠" : "Anime Core Accessory"}
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {accessories.map((item) => {
                        const isSelected = (config.accessory || "none") === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => updateProp("accessory", item.id)}
                            className={`p-4 rounded-2xl border text-xs font-black text-left flex items-center gap-3 transition-all cursor-pointer ${
                              isSelected
                                ? "bg-indigo-600/20 border-indigo-500 text-white"
                                : "bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            <span className="text-xl shrink-0">{item.emoji}</span>
                            <span className="truncate">{lang === "zh" ? item.nameZh : item.nameEn}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Glasses */}
                  <div>
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
                      {lang === "zh" ? "眼鏡與潮牌墨鏡" : "Spectacles & Eyewear"}
                    </h3>
                    <div className="grid grid-cols-3 gap-3">
                      {glassesOptions.map((item) => {
                        const isSelected = (config.glasses === item.id) || (item.id === "none" && !config.glasses);
                        return (
                          <button
                            key={item.id}
                            onClick={() => updateProp("glasses", item.id === "none" ? "none" : item.id)}
                            className={`p-3.5 rounded-2xl border text-xs font-bold text-center transition-all cursor-pointer ${
                              isSelected
                                ? "bg-indigo-600/20 border-indigo-500 text-white"
                                : "bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            <div className="text-lg mb-1">{item.emoji}</div>
                            <span className="block text-[10px] font-black">{lang === "zh" ? item.nameZh : item.nameEn}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Earring */}
                  <div>
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
                      {lang === "zh" ? "小巧配飾" : "Jewelry Earring"}
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {earringsOptions.map((item) => {
                        const isSelected = (config.earrings === item.id) || (item.id === "none" && !config.earrings);
                        return (
                          <button
                            key={item.id}
                            onClick={() => updateProp("earrings", item.id === "none" ? "none" : item.id)}
                            className={`p-3.5 rounded-2xl border text-xs font-bold text-center transition-all cursor-pointer ${
                              isSelected
                                ? "bg-indigo-600/20 border-indigo-500 text-white"
                                : "bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            {lang === "zh" ? item.nameZh : item.nameEn}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: Wellness accessories & outfits & backgrounds */}
              {activeTab === "skin" && (
                // We show Outfit and colors in Skin, wait - we have a devoted Tab "Wellness" now! It's so clean to keep clothing, outfit, background and wellnessAcc here!
                null
              )}
              {activeTab === "wellness" && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  {/* Wellness Accessories */}
                  <div>
                    <h3 className="text-xs font-black text-rose-400 uppercase tracking-widest mb-3.5 flex items-center gap-1.5">
                      <Heart size={13} className="text-rose-400 animate-pulse animate-duration-1000" />
                      <span>{lang === "zh" ? "NuBalance 健康信仰道具 (Exclusive!)" : "NuBalance Wellness Attachment"}</span>
                    </h3>
                    <div className="grid grid-cols-1 gap-3">
                      {wellnessAccs.map((item) => {
                        const isSelected = (config.wellnessAcc || "none") === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => updateProp("wellnessAcc", item.id)}
                            className={`p-3.5 rounded-2xl border text-xs font-black text-left flex items-center justify-between transition-all cursor-pointer ${
                              isSelected
                                ? "bg-rose-500/15 border-rose-500 text-white shadow-md shadow-rose-950/10"
                                : "bg-white/5 border-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-2xl bg-slate-950/40 w-11 h-11 rounded-xl flex items-center justify-center border border-white/5">{item.emoji}</span>
                              <div>
                                <h4 className={`text-xs font-black ${isSelected ? "text-rose-200" : "text-slate-200"}`}>
                                  {lang === "zh" ? item.nameZh.split(" (")[0] : item.nameEn}
                                </h4>
                                <span className="text-[10px] text-slate-400 font-medium">
                                  {lang === "zh" ? item.nameZh.split(" (")[1] ? "(" + item.nameZh.split(" (")[1] : "" : ""}
                                </span>
                              </div>
                            </div>
                            {isSelected && (
                              <div className="w-5 h-5 rounded-full bg-rose-500 flex items-center justify-center">
                                <Check size={11} className="text-white" />
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Outfits category */}
                  <div>
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
                      {lang === "zh" ? "心率服裝系列" : "Active Wear Outfit"}
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {outfits.map((item) => {
                        const isSelected = (config.outfit || "casual") === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => updateProp("outfit", item.id)}
                            className={`p-3.5 rounded-2xl border text-xs font-black text-center transition-all cursor-pointer ${
                              isSelected
                                ? "bg-indigo-600/20 border-indigo-500 text-white"
                                : "bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            {lang === "zh" ? item.nameZh : item.nameEn}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Clothing Colors */}
                  <div>
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
                      {lang === "zh" ? "服飾色彩渲染" : "Active Wear Color"}
                    </h3>
                    <div className="grid grid-cols-5 sm:grid-cols-9 gap-3">
                      {clothingColors.map((color) => {
                        const isSelected = config.clothingColor === color.color;
                        return (
                          <button
                            key={color.color}
                            onClick={() => updateProp("clothingColor", color.color)}
                            className={`h-9 w-9 rounded-full relative transition-all active:scale-95 cursor-pointer border flex items-center justify-center ${
                              isSelected
                                ? "border-indigo-400 ring-2 ring-indigo-500/20 scale-102"
                                : "border-white/10 hover:border-white/30"
                            }`}
                            style={{ backgroundColor: color.color }}
                            title={lang === "zh" ? color.nameZh : color.nameEn}
                          >
                            {isSelected && (
                              <div className="w-4 h-4 rounded-full bg-slate-950/60 backdrop-blur-sm flex items-center justify-center">
                                <Check size={9} className="text-indigo-400 stroke-[3]" />
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Background Aura */}
                  <div>
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
                      {lang === "zh" ? "背景能量極光場" : "Aura Spotlight Space"}
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {backgrounds.map((bg) => {
                        const isSelected = config.backgroundColor === bg.id;
                        return (
                          <button
                            key={bg.id}
                            onClick={() => updateProp("backgroundColor", bg.id)}
                            className={`p-3.5 rounded-2xl border text-xs font-black text-left flex items-center gap-3 transition-all cursor-pointer ${
                              isSelected
                                ? "border-indigo-500 bg-white/5 text-white"
                                : "border-white/5 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded-full bg-gradient-to-br ${bg.id === "indigo" ? "from-indigo-400 to-violet-600" : bg.id === "rose" ? "from-rose-400 to-pink-600" : bg.id === "emerald" ? "from-emerald-400 to-teal-600" : bg.id === "sky" ? "from-sky-400 to-blue-600" : bg.id === "amber" ? "from-amber-400 to-orange-500" : bg.id === "slate" ? "from-slate-700 to-slate-900" : "from-violet-400 to-purple-600"} shrink-0 shadow-sm`}
                            />
                            <span>{lang === "zh" ? bg.nameZh : bg.nameEn}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Safe Action Buttons */}
            <div className="p-5 border-t border-white/5 bg-slate-950/60 select-none flex items-center justify-end gap-3.5">
              <button
                onClick={onClose}
                className="px-5 py-3 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-extrabold border border-white/5 transition-all active:scale-95 cursor-pointer"
              >
                {lang === "zh" ? "放棄儲存" : "Discard"}
              </button>
              <button
                onClick={handleSave}
                className="px-8 py-3 rounded-2xl bg-gradient-to-r from-indigo-650 to-violet-650 hover:from-indigo-600 hover:to-violet-600 text-white text-xs font-black tracking-wide shadow-xl shadow-indigo-950/30 hover:shadow-indigo-900/40 transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <Check size={14} className="stroke-[3]" />
                <span>{lang === "zh" ? "儲存更新化身" : "Save Avatar"}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
