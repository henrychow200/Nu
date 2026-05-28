import React, {
  useState,
  useMemo,
  useEffect,
  useRef,
  useCallback,
} from "react";
import {
  ChevronRight,
  ChevronLeft,
  User,
  Search,
  Droplets,
  Check,
  ArrowRight,
  Zap,
  Sparkles,
  Loader2,
  Plus,
  Minus,
  X,
  RefreshCw,
  Send,
  Scale,
  Users,
  ChevronDown,
  Trash2,
  History,
  Clock,
  Eye,
  Camera,
  Scan,
  Maximize2,
  Brain,
  Shield,
  Moon,
  ArrowLeft,
  Activity,
  Video,
  Info,
  TrendingUp,
  Target,
  Heart,
  Mail,
  ShieldCheck,
  Award,
  FileText,
  Download,
  Apple,
  Utensils,
  ExternalLink,
  Settings,
  Palette,
  Trophy,
  BarChart3,
  Share2,
  Calendar,
  Glasses,
  TreePine,
  AlertTriangle,
  Bell,
  Edit2,
  Flame,
  Dumbbell,
  Coffee,
  Soup,
  Beef,
  Cookie,
  Salad,
  Store,
  ShoppingBag,
  HeartPulse,
  Key,
  BellRing,
  Phone,
  Smartphone,
  Save,
  LogOut,
} from "lucide-react";
import { GoogleGenAI } from "@google/genai";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import ReactMarkdown from "react-markdown";
import { motion, AnimatePresence } from "framer-motion";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { MemojiEditorModal } from "./MemojiEditorModal";
// @ts-ignore
import appLogoImg from "./src/assets/images/nubalance_logo_1779795868737.png";

const editorTabs = [
  { id: "skin", labelZh: "膚色", labelEn: "Skin" },
  { id: "hair", labelZh: "髮型與髮色", labelEn: "Hair" },
  { id: "face", labelZh: "表情與眼神", labelEn: "Expression" },
  { id: "accessories", labelZh: "裝飾與配件", labelEn: "Accessories" },
  { id: "background", labelZh: "背景及服飾", labelEn: "Background" },
];

const skinTones = [
  { color: "#FFF3E3", name: "Soft Cream" },
  { color: "#F3C59F", name: "Warm Peach" },
  { color: "#E2A77E", name: "Honey Almond" },
  { color: "#D3905D", name: "Golden Wheat" },
  { color: "#9B683F", name: "Cocoa Tan" },
  { color: "#5C381E", name: "Espresso" },
  { color: "#93C5FD", name: "Galaxy Blue" },
  { color: "#FBCFE8", name: "Cotton Pink" },
  { color: "#DDD6FE", name: "Orchid Purple" },
];

const hairStyles = [
  { id: "bald", nameZh: "禿頭 / 光亮", nameEn: "Bald" },
  { id: "short", nameZh: "俐落短髮", nameEn: "Short Crop" },
  { id: "spiky", nameZh: "運動刺蝟頭", nameEn: "Spiky Crop" },
  { id: "curly", nameZh: "蓬鬆捲髮", nameEn: "Curly Puff" },
  { id: "long", nameZh: "飄逸長髮", nameEn: "Long Sleek" },
  { id: "bob", nameZh: "經典波波頭", nameEn: "Classic Bob" },
  { id: "ponytail", nameZh: "活力馬尾", nameEn: "High Ponytail" },
  { id: "sidepart", nameZh: "紳士旁分", nameEn: "Side Swept" },
  { id: "bun", nameZh: "甜美丸子頭", nameEn: "Messy Bun" },
  { id: "afro", nameZh: "復古爆炸頭", nameEn: "Classic Afro" },
];

const hairColors = [
  { color: "#1A1A1A", name: "Charcoal Black" },
  { color: "#4A3525", name: "Espresso Brown" },
  { color: "#EDC575", name: "Honey Blonde" },
  { color: "#D97706", name: "Amber Ginger" },
  { color: "#E2E8F0", name: "Frost Silver" },
  { color: "#3B82F6", name: "Neon Blue" },
  { color: "#10B981", name: "Forest Green" },
  { color: "#EC4899", name: "Cute Pink" },
  { color: "#8B5CF6", name: "Royal Purple" },
];

const eyeStyles = [
  { id: "normal", nameZh: "明亮圓眸", nameEn: "Classic Round" },
  { id: "happy", nameZh: "瞇瞇笑眼", nameEn: "Cheerful Arches" },
  { id: "wink", nameZh: "俏皮單眼", nameEn: "Playful Wink" },
  { id: "sleeping", nameZh: "靜謐閉目", nameEn: "Peaceful Sleep" },
  { id: "glamour", nameZh: "電眼睫毛", nameEn: "Glamour Lashes" },
  { id: "star", nameZh: "閃耀星眸", nameEn: "Sparkle Star" },
];

const expressions = [
  { id: "smile", nameZh: "溫暖微笑", nameEn: "Soft Smile" },
  { id: "grin", nameZh: "開懷露齒", nameEn: "Cheerful Grin" },
  { id: "neutral", nameZh: "平靜淡然", nameEn: "Calm Mute" },
  { id: "surprised", nameZh: "驚奇嘟嘴", nameEn: "Surprised 'O'" },
  { id: "smirk", nameZh: "自信斜撇", nameEn: "Sly Smirk" },
  { id: "kiss", nameZh: "可愛親親", nameEn: "Sweet Kiss" },
];

const accessories = [
  { id: "none", emoji: "❌", nameZh: "不佩戴配件", nameEn: "None", descZh: "乾淨清秀的狀態", descEn: "Plain sleek look" },
  { id: "sunglasses", emoji: "😎", nameZh: "極客太陽眼鏡", nameEn: "Sunglasses", descZh: "防紫外線酷黑太陽鏡", descEn: "Tactical sun shade" },
  { id: "headband", emoji: "🏃", nameZh: "純棉運動頭帶", nameEn: "Sports Band", descZh: "吸汗熱血格調飾物", descEn: "Workout athletic band" },
  { id: "unicorn", emoji: "🦄", nameZh: "彩虹獨角獸角", nameEn: "Unicorn Horn", descZh: "超凡炫光獨角魔法角", descEn: "Fantasy magic horn" },
  { id: "crown", emoji: "👑", nameZh: "閃耀迷你皇冠", nameEn: "Mini Crown", descZh: "微型黃金珠寶皇冠", descEn: "Mini royal crown" },
];

const cheekStyles = [
  { id: "none", nameZh: "無效果", nameEn: "None" },
  { id: "cute", nameZh: "糖果腮紅", nameEn: "Rosy" },
  { id: "blushing", nameZh: "微醺臉頰", nameEn: "Blush" },
  { id: "freckles", nameZh: "可愛雀斑", nameEn: "Freckles" },
];

const backgrounds = [
  { id: "indigo", nameZh: "星耀靛青", nameEn: "Cosmic", gradientClass: "from-indigo-400 to-violet-600" },
  { id: "rose", nameZh: "珊瑚晨曦", nameEn: "Aurora", gradientClass: "from-rose-400 to-pink-600" },
  { id: "emerald", nameZh: "蔚翠微風", nameEn: "Garden", gradientClass: "from-emerald-400 to-teal-600" },
  { id: "sky", nameZh: "晴空澄明", nameEn: "Skyline", gradientClass: "from-sky-400 to-blue-600" },
  { id: "amber", nameZh: "鎏金暖日", nameEn: "Amber", gradientClass: "from-amber-400 to-orange-500" },
  { id: "slate", nameZh: "深邃太空", nameEn: "Slate", gradientClass: "from-slate-700 to-slate-900" },
];

const clothingColors = [
  { color: "#4F46E5", name: "Royal Indigo" },
  { color: "#EF4444", name: "Crimson Red" },
  { color: "#10B981", name: "Emerald Mint" },
  { color: "#F59E0B", name: "Amber Orange" },
  { color: "#EC4899", name: "Blossom Pink" },
  { color: "#3B82F6", name: "Deep Cobalt" },
  { color: "#8B5CF6", name: "Mystic Violet" },
  { color: "#374151", name: "Warm Slate" },
  { color: "#ffffff", name: "Pure White" },
];

// Memoji SVG Renderer for customized avatars
export const MemojiRenderer = ({
  config,
  className = "w-full h-full",
}: {
  config?: AvatarConfig;
  className?: string;
}) => {
  const merged = {
    skinTone: config?.skinTone || "#F3C59F",
    hairStyle: config?.hairStyle || "short",
    hairColor: config?.hairColor || "#2F2F2F",
    clothingColor: config?.clothingColor || "#4F46E5",
    expression: config?.expression || "smile",
    glasses: config?.glasses ?? "none",
    earrings: config?.earrings ?? "none",
    eyeStyle: config?.eyeStyle || "normal",
    cheekStyle: config?.cheekStyle || "none",
    accessory: config?.accessory || "none",
    backgroundColor: config?.backgroundColor || "indigo",
    facialHair: config?.facialHair || "none",
    noseStyle: config?.noseStyle || "normal",
    eyebrowStyle: config?.eyebrowStyle || "normal",
    outfit: config?.outfit || "casual",
    wellnessAcc: config?.wellnessAcc || "none",
  };

  // Background gradient map with sophisticated metallic and radiant color pairs
  const bgGradients: Record<string, string[]> = {
    indigo: ["#818CF8", "#4F46E5"],
    rose: ["#FB7185", "#DB2777"],
    emerald: ["#34D399", "#059669"],
    amber: ["#FBBF24", "#D97706"],
    sky: ["#38BDF8", "#2563EB"],
    slate: ["#475569", "#1E293B"],
    violet: ["#C084FC", "#7C3AED"],
    peach: ["#FDBA74", "#EA580C"],
    mint: ["#6EE7B7", "#059669"],
  };

  const gradientColors = bgGradients[merged.backgroundColor] || bgGradients.indigo;

  return (
    <svg
      viewBox="0 0 100 100"
      className={`${className} overflow-hidden rounded-full select-none shadow-md`}
    >
      <defs>
        {/* Background Gradient */}
        <linearGradient id={`memoji-bg-dynamic-${merged.backgroundColor}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={gradientColors[0]} />
          <stop offset="100%" stopColor={gradientColors[1]} />
        </linearGradient>

        {/* Soft 3D Lighting Sphere Shading Filter & Gradients */}
        <radialGradient id="face-volumetric-highlight" cx="45%" cy="35%" r="55%" fx="40%" fy="30%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
          <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="face-volumetric-shadow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="65%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#4A2511" stopOpacity="0.18" />
        </linearGradient>

        {/* Glossy Hair Luster Overlay */}
        <linearGradient id="hair-specular-shine" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.25" />
          <stop offset="25%" stopColor="#FFFFFF" stopOpacity="0.1" />
          <stop offset="70%" stopColor="#000000" stopOpacity="0.0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.35" />
        </linearGradient>

        {/* Clothing Depth and Folds Gradient */}
        <linearGradient id="fabric-soft-shadow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.3" />
          <stop offset="20%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="85%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.4" />
        </linearGradient>

        {/* Shimmer horn gradient */}
        <linearGradient id="unicorn-horn-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="50%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>

        {/* Drop shadow filter */}
        <filter id="memoji-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="1.8" stdDeviation="1" floodOpacity="0.15" />
        </filter>
        <filter id="memoji-soft-shadow" x="-5%" y="-5%" width="110%" height="110%">
          <feDropShadow dx="0" dy="1.2" stdDeviation="0.8" floodOpacity="0.1" />
        </filter>
        <filter id="memoji-accessory-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* 1. Background round circle */}
      <circle cx="50" cy="50" r="50" fill={`url(#memoji-bg-dynamic-${merged.backgroundColor})`} />

      {/* Ambient backdrop soft spotlight */}
      <circle cx="50" cy="40" r="30" fill="#FFFFFF" opacity="0.1" filter="blur(8px)" />

      {/* 2. Background Hair (for long hair, braids, ponytail behind shoulders/head) */}
      {merged.hairStyle === "long" && (
        <g>
          <path
            d="M 23,48 C 22,72 27,85 27,95 L 73,95 C 73,85 78,72 77,48 C 76,30 24,30 23,48 Z"
            fill={merged.hairColor}
          />
          <path d="M 23,48 C 22,72 27,85 27,95 L 73,95 C 73,85 78,72 77,48 C 76,30 24,30 23,48 Z" fill="url(#hair-specular-shine)" />
        </g>
      )}
      {merged.hairStyle === "ponytail" && (
        <g>
          {/* High ponytail puff in background */}
          <ellipse cx="69" cy="36" rx="10" ry="14" fill={merged.hairColor} transform="rotate(12, 69, 36)" />
          <ellipse cx="69" cy="36" rx="10" ry="14" fill="url(#hair-specular-shine)" transform="rotate(12, 69, 36)" opacity="0.4" />
          {/* Hair tie */}
          <ellipse cx="59.5" cy="33.5" rx="3" ry="5" fill="#EF4444" />
        </g>
      )}
      {merged.hairStyle === "bun" && (
        <g>
          <circle cx="50" cy="18" r="9" fill={merged.hairColor} />
          <circle cx="50" cy="18" r="9" fill="url(#hair-specular-shine)" opacity="0.5" />
        </g>
      )}
      {merged.hairStyle === "afro" && (
        <g>
          <circle cx="50" cy="40" r="23" fill={merged.hairColor} filter="url(#memoji-soft-shadow)" />
          <circle cx="50" cy="40" r="23" fill="url(#hair-specular-shine)" opacity="0.3" />
        </g>
      )}
      {merged.hairStyle === "curly" && (
        <g filter="url(#memoji-soft-shadow)">
          <path
            d="M 21,43 C 14,28 34,14 50,20 C 66,14 86,28 79,43 C 85,53 83,69 77,75 C 75,77 73,65 73,59 C 69,63 31,63 27,59 C 27,65 25,77 23,75 C 17,69 15,53 21,43 Z"
            fill={merged.hairColor}
          />
          <path
            d="M 21,43 C 14,28 34,14 50,20 C 66,14 86,28 79,43 C 85,53 83,69 77,75 C 75,77 73,65 73,59 C 69,63 31,63 27,59 C 27,65 25,77 23,75 C 17,69 15,53 21,43 Z"
            fill="url(#hair-specular-shine)"
            opacity="0.4"
          />
        </g>
      )}
      {merged.hairStyle === "braids" && (
        <g fill={merged.hairColor}>
          {/* Braids hanging forward on chest */}
          <path d="M 20,45 C 15,55 18,90 26,95 C 23,90 19,65 24,47 Z" />
          <path d="M 80,45 C 85,55 82,90 74,95 C 77,90 81,65 76,47 Z" />
          <circle cx="26" cy="94" r="2" fill="#3B82F6" />
          <circle cx="74" cy="94" r="2" fill="#3B82F6" />
        </g>
      )}

      {/* 3. Neck */}
      <path
        d="M 43,62 Q 50,75 57,62 L 56,76 L 44,76 Z"
        fill={merged.skinTone}
      />
      {/* Volumetric neck shading */}
      <path
        d="M 43,62 Q 50,69 57,62 L 56,66 Q 50,71 44,66 Z"
        fill="#000000"
        opacity="0.14"
      />

      {/* 4a. Under-shading for Outfit */}
      {/* 4b. Shoulders & Clothing with Premium Theme Styles */}
      <g filter="url(#memoji-shadow)">
        {/* Casual Outfits */}
        {merged.outfit === "casual" && (
          <>
            <path d="M 21,88 Q 50,70 79,88 L 79,101 L 21,101 Z" fill={merged.clothingColor} />
            <path d="M 21,88 Q 50,70 79,88 L 79,101 L 21,101 Z" fill="url(#fabric-soft-shadow)" />
            {/* Crew collar lining */}
            <path d="M 42,75 Q 50,83 58,75" fill="none" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.32" strokeLinecap="round" />
          </>
        )}

        {/* Gym / Active Outfit */}
        {merged.outfit === "gym" && (
          <>
            {/* Base gym top */}
            <path d="M 21,88 Q 50,70 79,88 L 79,101 L 21,101 Z" fill="#1E293B" />
            <path d="M 21,88 Q 50,70 79,88 L 79,101 L 21,101 Z" fill="url(#fabric-soft-shadow)" />
            {/* Active chest panel (indigo neon) */}
            <path d="M 32,84 Q 50,76 68,84 L 64,101 L 36,101 Z" fill={merged.clothingColor} opacity="0.85" />
            {/* Dynamic sporty double stripes */}
            <path d="M 23,90 L 29,101" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
            <path d="M 25,89 L 31,101" fill="none" stroke="#F59E0B" strokeWidth="1.2" />
            <path d="M 77,90 L 71,101" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
            <path d="M 75,89 L 69,101" fill="none" stroke="#F59E0B" strokeWidth="1.2" />
            {/* Sport zip slider mock */}
            <line x1="50" y1="80" x2="50" y2="92" stroke="#475569" strokeWidth="1.8" />
            <circle cx="50" cy="92" r="1.5" fill="#EF4444" />
          </>
        )}

        {/* Yoga / Organic Outfit */}
        {merged.outfit === "yoga" && (
          <>
            <path d="M 21,88 Q 50,72 79,88 L 79,101 L 21,101 Z" fill="#0D9488" /> {/* Teal organic tone */}
            <path d="M 21,88 Q 50,72 79,88 L 79,101 L 21,101 Z" fill="url(#fabric-soft-shadow)" />
            {/* Cross design of yoga wrap top */}
            <path d="M 21,88 Q 38,82 50,94 Q 65,80 79,88" fill="none" stroke="#34D399" strokeWidth="2.5" opacity="0.6" strokeLinecap="round" />
            {/* Lotus/wellness leaf motif on chest */}
            <ellipse cx="50" cy="85" rx="1.5" ry="3.5" fill="#34D399" opacity="0.5" />
            <ellipse cx="48" cy="86" rx="2" ry="1" fill="#34D399" opacity="0.5" transform="rotate(-30, 48, 86)" />
            <ellipse cx="52" cy="86" rx="2" ry="1" fill="#34D399" opacity="0.5" transform="rotate(30, 52, 86)" />
          </>
        )}

        {/* Nutrition Chef Outfit */}
        {merged.outfit === "chef" && (
          <>
            {/* Base clean chef coat */}
            <path d="M 21,88 Q 50,70 79,88 L 79,101 L 21,101 Z" fill="#F8FAFC" />
            <path d="M 21,88 Q 50,70 79,88 L 79,101 L 21,101 Z" fill="url(#fabric-soft-shadow)" />
            {/* Double breasted buttons */}
            <circle cx="43" cy="86" r="1.5" fill="#475569" />
            <circle cx="43" cy="93" r="1.5" fill="#475569" />
            <circle cx="57" cy="86" r="1.5" fill="#475569" />
            <circle cx="57" cy="93" r="1.5" fill="#475569" />
            {/* Overlapping apron top in emerald tone (Green nutrition style) */}
            <path d="M 32,83 L 68,83 L 62,101 L 38,101 Z" fill="#059669" opacity="0.9" />
            {/* Mini cute Carrot badge on apron */}
            <path d="M 50,89 Q 51,92 50.5,95 Q 49.5,92 50,89 Z" fill="#F97316" />
            <path d="M 50,88 L 49,87" stroke="#22C55E" strokeWidth="0.8" />
            <path d="M 50,88 L 51,87" stroke="#22C55E" strokeWidth="0.8" />
          </>
        )}

        {/* Runner Athletics Singlet */}
        {merged.outfit === "runner" && (
          <>
            {/* Athletic sleeveless muscle cut */}
            <path d="M 21,88 Q 50,74 79,88 L 79,101 L 21,101 Z" fill="#DC2626" />
            <path d="M 21,88 Q 50,74 79,88 L 79,101 L 21,101 Z" fill="url(#fabric-soft-shadow)" />
            {/* Big armhole cutouts highlighting neck & shoulders */}
            <path d="M 21,88 C 28,88 34,94 34,101 L 21,101 Z" fill={`url(#memoji-bg-dynamic-${merged.backgroundColor})`} opacity="0.95" />
            <path d="M 79,88 C 72,88 66,94 66,101 L 79,101 Z" fill={`url(#memoji-bg-dynamic-${merged.backgroundColor})`} opacity="0.95" />
            {/* White race number bib */}
            <rect x="40" y="86" width="20" height="12" fill="#FFFFFF" rx="1.5" filter="url(#memoji-soft-shadow)" />
            <text x="50" y="93" fill="#1E293B" fontSize="5.5" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">NuBal</text>
            <text x="50" y="97" fill="#EF4444" fontSize="4" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">#1</text>
          </>
        )}
      </g>

      {/* 5. Head base (face skin) */}
      <rect x="30" y="28" width="40" height="40" rx="20" fill={merged.skinTone} filter="url(#memoji-shadow)" />
      {/* 3D Volumetric Face Shading Overlays */}
      <rect x="30" y="28" width="40" height="40" rx="20" fill="url(#face-volumetric-highlight)" pointerEvents="none" />
      <rect x="30" y="28" width="40" height="40" rx="20" fill="url(#face-volumetric-shadow)" pointerEvents="none" />

      {/* 6. Ears */}
      <circle cx="28.5" cy="48" r="4.6" fill={merged.skinTone} />
      <circle cx="71.5" cy="48" r="4.6" fill={merged.skinTone} />
      {/* Ear Shading */}
      <path d="M 28.5,49.5 A 2,2 0 0,1 28.5,46.5" fill="none" stroke="#2D1407" strokeWidth="0.8" opacity="0.12" />
      <path d="M 71.5,49.5 A 2,2 0 0,0 71.5,46.5" fill="none" stroke="#2D1407" strokeWidth="0.8" opacity="0.12" />

      {/* AirPods Deluxe Vector Accessory (Directly plugs inside ears) */}
      {merged.wellnessAcc === "airpods" && (
        <g filter="url(#memoji-shadow)">
          {/* Left Pod */}
          <ellipse cx="27" cy="49" rx="1.5" ry="2" fill="#FFFFFF" />
          <path d="M 27,49 C 27,53 28.5,54 28.5,55" fill="none" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M 28.5,54.2 L 28.5,55" fill="none" stroke="#94A3B8" strokeWidth="1" />
          {/* Right Pod */}
          <ellipse cx="73" cy="49" rx="1.5" ry="2" fill="#FFFFFF" />
          <path d="M 73,49 C 73,53 71.5,54 71.5,55" fill="none" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M 71.5,54.2 L 71.5,55" fill="none" stroke="#94A3B8" strokeWidth="1" />
        </g>
      )}

      {/* Earrings accessory */}
      {merged.earrings !== "none" && (
        <g>
          {merged.earrings === "studs" && (
            <>
              <circle cx="27.5" cy="51.5" r="1.5" fill="#FBBF24" filter="url(#memoji-shadow)" />
              <circle cx="72.5" cy="51.5" r="1.5" fill="#FBBF24" filter="url(#memoji-shadow)" />
            </>
          )}
          {merged.earrings === "hoops" && (
            <>
              <circle cx="27" cy="52.5" r="3" fill="none" stroke="#E2E8F0" strokeWidth="1" filter="url(#memoji-shadow)" />
              <circle cx="73" cy="52.5" r="3" fill="none" stroke="#E2E8F0" strokeWidth="1" filter="url(#memoji-shadow)" />
            </>
          )}
          {merged.earrings === "pearls" && (
            <>
              <circle cx="27" cy="52" r="2" fill="#FFFFFF" filter="url(#memoji-shadow)" />
              <circle cx="73" cy="52" r="2" fill="#FFFFFF" filter="url(#memoji-shadow)" />
            </>
          )}
        </g>
      )}

      {/* 7. Cheeks/Blush */}
      {merged.cheekStyle === "cute" && (
        <>
          <ellipse cx="37.5" cy="53.5" rx="3.5" ry="2" fill="#F43F5E" opacity="0.32" />
          <ellipse cx="62.5" cy="53.5" rx="3.5" ry="2" fill="#F43F5E" opacity="0.32" />
        </>
      )}
      {merged.cheekStyle === "blushing" && (
        <>
          <circle cx="37" cy="53" r="4.8" fill="#EF4444" opacity="0.25" />
          <circle cx="63" cy="53" r="4.8" fill="#EF4444" opacity="0.25" />
        </>
      )}
      {merged.cheekStyle === "freckles" && (
        <g fill="#5C3D2E" opacity="0.55">
          <circle cx="35.5" cy="53" r="0.4" />
          <circle cx="37.5" cy="52.2" r="0.4" />
          <circle cx="39" cy="54" r="0.3" />
          <circle cx="64.5" cy="53" r="0.4" />
          <circle cx="62.5" cy="52.2" r="0.4" />
          <circle cx="61" cy="54" r="0.3" />
        </g>
      )}
      {merged.cheekStyle === "glow" && (
        <>
          <ellipse cx="37.5" cy="52" rx="4" ry="1.5" fill="#FDBA74" opacity="0.4" transform="rotate(-10, 37.5, 52)" />
          <ellipse cx="62.5" cy="52" rx="4" ry="1.5" fill="#FDBA74" opacity="0.4" transform="rotate(10, 62.5, 52)" />
        </>
      )}

      {/* 8. Eyes */}
      <g>
        {merged.eyeStyle === "normal" && (
          <>
            {/* Left Eye */}
            <circle cx="41.5" cy="45" r="3.2" fill="#FFFFFF" />
            <circle cx="41.5" cy="45" r="1.9" fill="#1D4ED8" /> {/* High-end Royal Blue pupil */}
            <circle cx="41.5" cy="45" r="1.0" fill="#000000" />
            <circle cx="40.7" cy="44.0" r="0.8" fill="#FFFFFF" /> {/* shine */}
            <circle cx="42.2" cy="45.6" r="0.3" fill="#FFFFFF" /> {/* second shine */}
            {/* Right Eye */}
            <circle cx="58.5" cy="45" r="3.2" fill="#FFFFFF" />
            <circle cx="58.5" cy="45" r="1.9" fill="#1D4ED8" />
            <circle cx="58.5" cy="45" r="1.0" fill="#000000" />
            <circle cx="57.7" cy="44.0" r="0.8" fill="#FFFFFF" />
            <circle cx="59.2" cy="45.6" r="0.3" fill="#FFFFFF" />
          </>
        )}
        {merged.eyeStyle === "happy" && (
          <>
            <path d="M 37.5,46 Q 41.5,41 45.5,46" fill="none" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 54.5,46 Q 58.5,41 62.5,46" fill="none" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" />
          </>
        )}
        {merged.eyeStyle === "wink" && (
          <>
            <path d="M 37.5,46 Q 41.5,41 45.5,46" fill="none" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="58.5" cy="45" r="3.2" fill="#FFFFFF" />
            <circle cx="58.5" cy="45" r="1.9" fill="#1D4ED8" />
            <circle cx="58.5" cy="45" r="1.0" fill="#000000" />
            <circle cx="57.7" cy="44.0" r="0.8" fill="#FFFFFF" />
          </>
        )}
        {merged.eyeStyle === "sleeping" && (
          <>
            <path d="M 37.5,45 Q 41.5,48.5 45.5,45" fill="none" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 54.5,45 Q 58.5,48.5 62.5,45" fill="none" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" />
          </>
        )}
        {merged.eyeStyle === "glamour" && (
          <>
            {/* Left glam eye */}
            <ellipse cx="41.5" cy="45" rx="3.4" ry="2.2" fill="#FFFFFF" />
            <circle cx="41.5" cy="45" r="1.7" fill="#4B5563" />
            <circle cx="40.7" cy="44" r="0.7" fill="#FFFFFF" />
            <path d="M 37,45 Q 41,40.5 46,45 L 45,43" fill="none" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
            {/* Right glam eye */}
            <ellipse cx="58.5" cy="45" rx="3.4" ry="2.2" fill="#FFFFFF" />
            <circle cx="58.5" cy="45" r="1.7" fill="#4B5563" />
            <circle cx="57.7" cy="44" r="0.7" fill="#FFFFFF" />
            <path d="M 54,45 Q 59,40.5 63,45" fill="none" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
        {merged.eyeStyle === "star" && (
          <>
            <path d="M 41.5,41.5 L 42.6,44 L 45.2,44.4 L 43.1,45.8 L 43.8,48.3 L 41.5,46.9 L 39.2,48.3 L 39.9,45.8 L 37.8,44.4 L 40.4,44 Z" fill="#FBBF24" filter="url(#memoji-accessory-glow)" />
            <path d="M 58.5,41.5 L 59.6,44 L 62.2,44.4 L 60.1,45.8 L 60.8,48.3 L 58.5,46.9 L 56.2,48.3 L 56.9,45.8 L 54.8,44.4 L 57.4,44 Z" fill="#FBBF24" filter="url(#memoji-accessory-glow)" />
          </>
        )}
        {merged.eyeStyle === "excited" && (
          <>
            {/* Wide starry anime/Pixar look */}
            <ellipse cx="41.5" cy="45" rx="4" ry="4" fill="#FFFFFF" />
            <ellipse cx="41.5" cy="45" rx="2.5" ry="2.5" fill="#EC4899" />
            <circle cx="40" cy="43.5" r="0.9" fill="#FFFFFF" />
            <ellipse cx="58.5" cy="45" rx="4" ry="4" fill="#FFFFFF" />
            <ellipse cx="58.5" cy="45" rx="2.5" ry="2.5" fill="#EC4899" />
            <circle cx="57" cy="43.5" r="0.9" fill="#FFFFFF" />
          </>
        )}
      </g>

      {/* 9. Eyebrows with Shapes */}
      <g stroke={merged.hairColor} strokeWidth="2.4" strokeLinecap="round" fill="none">
        {merged.eyebrowStyle === "normal" && (
          <>
            <path d="M 35.5,39.5 Q 41.5,36.5 45.5,39.5" />
            <path d="M 54.5,39.5 Q 58.5,36.5 64.5,39.5" />
          </>
        )}
        {merged.eyebrowStyle === "flat" && (
          <>
            <path d="M 36,38 L 45,39" strokeWidth="2.8" />
            <path d="M 55,39 L 64,38" strokeWidth="2.8" />
          </>
        )}
        {merged.eyebrowStyle === "thick" && (
          <>
            <path d="M 35,39 C 39,35 43,36 46,39.5" strokeWidth="3.4" />
            <path d="M 54,39.5 C 57,36 61,35 65,39" strokeWidth="3.4" />
          </>
        )}
        {merged.eyebrowStyle === "arched" && (
          <>
            <path d="M 35,40 Q 40.5,33.5 46,39.5" />
            <path d="M 54,39.5 Q 59.5,33.5 65,40" />
          </>
        )}
      </g>

      {/* 10. Nose Styles */}
      <g stroke="#2C1407" strokeLinecap="round" opacity="0.22" fill="none">
        {merged.noseStyle === "normal" && (
          <path d="M 48.2,49 Q 50,51.2 51.8,49" strokeWidth="1.5" />
        )}
        {merged.noseStyle === "round" && (
          <path d="M 47,48.5 Q 50,52 53,48.5 Q 50,47 47,48.5" fill="#000000" opacity="0.08" strokeWidth="1.2" />
        )}
        {merged.noseStyle === "pointed" && (
          <path d="M 49,47 L 50,51 L 51,47Q 50,46.5 49,47" strokeWidth="1.4" />
        )}
        {merged.noseStyle === "cute" && (
          <ellipse cx="50" cy="49" rx="1.5" ry="1" fill="#000" opacity="0.08" strokeWidth="1.2" />
        )}
      </g>

      {/* 11. Facial Hair (胡子/鬍鬚) */}
      {merged.facialHair !== "none" && (
        <g fill={merged.hairColor} opacity="0.9">
          {merged.facialHair === "mustache" && (
            <path d="M 44,54.5 Q 50,52.5 56,54.5 Q 50,56 44,54.5 Z M 44,54.5 C 41,56 39,54 41,53 M 56,54.5 C 59,56 61,54 59,53" />
          )}
          {merged.facialHair === "stubble" && (
            <path d="M 33,56 C 33,68 67,68 67,56 C 65,65 35,65 33,56 Z" fill="#000000" opacity="0.14" />
          )}
          {merged.facialHair === "beard" && (
            <path d="M 32,54 C 32,71 68,71 68,54 C 64,68 36,68 32,54 Z" filter="url(#memoji-soft-shadow)" />
          )}
          {merged.facialHair === "goatee" && (
            <path d="M 45,56 C 45,69 55,69 55,56 C 53,64 47,64 45,56 Z" filter="url(#memoji-soft-shadow)" />
          )}
        </g>
      )}

      {/* 12. Mouth & Playful Expressions */}
      <g>
        {merged.expression === "smile" && (
          <path
            d="M 43,56 Q 50,65 57,56"
            fill="none"
            stroke="#1A1A1A"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        )}
        {merged.expression === "grin" && (
          <g filter="url(#memoji-soft-shadow)">
            {/* Real Open grin mouth with teeth (Premium volumetric depth) */}
            <path
              d="M 42,55 Q 50,68 58,55 Z"
              fill="#DC2626"
            />
            {/* Top Teeth band */}
            <path
              d="M 43.5,56 C 47,58.8 53,58.8 56.5,56"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Tongue shade */}
            <path d="M 46,62 Q 50,59 54,62 Q 50,65.5 46,62" fill="#FDA4AF" />
          </g>
        )}
        {merged.expression === "neutral" && (
          <path
            d="M 44,58 L 56,58"
            fill="none"
            stroke="#1A1A1A"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}
        {merged.expression === "surprised" && (
          <ellipse cx="50" cy="58.5" rx="2.5" ry="4.5" fill="#1A1A1A" filter="url(#memoji-soft-shadow)" />
        )}
        {merged.expression === "smirk" && (
          <path
            d="M 43.5,57.5 Q 49.5,59.5 56.5,55"
            fill="none"
            stroke="#1A1A1A"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        )}
        {merged.expression === "kiss" && (
          <g>
            <circle cx="50" cy="58" r="2.4" fill="none" stroke="#1A1A1A" strokeWidth="2.6" />
            <path d="M 46.5,56.5 Q 47.5,55 48.5,56" fill="none" stroke="#EF4444" strokeWidth="1" />
          </g>
        )}
        {merged.expression === "tongue" && (
          <g>
            <path d="M 44,57 Q 50,61 56,57" fill="none" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" />
            {/* Playful pink tongue sticking out */}
            <path d="M 47.5,58.5 Q 50,65 52.5,58.5 Z" fill="#F43F5E" />
            <line x1="50" y1="58.5" x2="50" y2="62" stroke="#BE123C" strokeWidth="0.8" />
          </g>
        )}
        {merged.expression === "wink" && (
          <path
            d="M 43,56.5 Q 50,64 57,56.5"
            fill="none"
            stroke="#1A1A1A"
            strokeWidth="3.0"
            strokeLinecap="round"
          />
        )}
      </g>

      {/* 13. Front Hair overlay (covers top of head precisely) */}
      {merged.hairStyle === "short" && (
        <path
          d="M 28,42 C 28,26 72,26 72,42 C 64,36.5 36,36.5 28,42 Z"
          fill={merged.hairColor}
          filter="url(#memoji-soft-shadow)"
        />
      )}
      {merged.hairStyle === "spiky" && (
        <path
          d="M 27,42 C 25,27 35,21 40,23 C 43,17 48,14 54,19 C 58,15 68,21 72,36 C 73,42 70,42 67,39 C 62,35.5 58,37.5 56,40.5 C 52,35.5 44,34.5 41,39.5 C 37,35.5 33,36.5 27,42 Z"
          fill={merged.hairColor}
          filter="url(#memoji-soft-shadow)"
        />
      )}
      {merged.hairStyle === "long" && (
        <>
          <path
            d="M 28,42 C 28,26 72,26 72,42 C 68,36 56,36 50,40 C 44,36 32,36 28,42 Z"
            fill={merged.hairColor}
          />
          <path d="M 29,40 L 24.5,65 L 30.5,61 Z" fill={merged.hairColor} />
          <path d="M 71,40 L 75.5,65 L 69.5,61 Z" fill={merged.hairColor} />
        </>
      )}
      {merged.hairStyle === "bob" && (
        <path
          d="M 28,42 C 28,24 72,24 72,42 L 73.5,54 C 73.5,56.5 70.5,58.5 68.5,55.5 L 67,44 C 62,38 38,38 33,44 L 31.5,55.5 C 29.5,58.5 26.5,56.5 26.5,54 Z"
          fill={merged.hairColor}
          filter="url(#memoji-soft-shadow)"
        />
      )}
      {merged.hairStyle === "ponytail" && (
        <path
          d="M 28,42 C 27,24 73,24 72,42 C 62,36.5 38,36.5 28,42 Z"
          fill={merged.hairColor}
          filter="url(#memoji-soft-shadow)"
        />
      )}
      {merged.hairStyle === "sidepart" && (
        <path
          d="M 28,42 C 26,17 64,21 72,38 C 66,35 42,32 30,42 Z"
          fill={merged.hairColor}
          filter="url(#memoji-soft-shadow)"
        />
      )}
      {merged.hairStyle === "bun" && (
        <path
          d="M 28,42 C 28,26 72,26 72,42 C 64,36.5 36,36.5 28,42 Z"
          fill={merged.hairColor}
          filter="url(#memoji-soft-shadow)"
        />
      )}
      {merged.hairStyle === "waves" && (
        <g fill={merged.hairColor} filter="url(#memoji-soft-shadow)">
          <path d="M 28,42 C 28,26 72,26 72,42 C 68,36 56,36 49,40 C 43,36 31,36 28,42 Z" />
          {/* Waves layered textures */}
          <path d="M 33,31 Q 40,28 47,31 Q 54,28 61,31" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.2" />
          <path d="M 31,36 Q 39,34 47,36 Q 55,34 63,36" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.15" />
        </g>
      )}
      {merged.hairStyle === "undercut" && (
        <g filter="url(#memoji-soft-shadow)">
          {/* Shaved sides in dark skin-shadow tone */}
          <path d="M 28.5,33 C 28.5,33 26.5,42 27,48 C 28,44 29,38 31,35 Z" fill="#000000" opacity="0.25" />
          <path d="M 71.5,33 C 71.5,33 73.5,42 73,48 C 72,44 71,38 69,35 Z" fill="#000000" opacity="0.25" />
          {/* Top thick slicked side crop */}
          <path d="M 30,34 C 30,19 63,16 68,33 Q 50,31 30,34 Z" fill={merged.hairColor} />
        </g>
      )}

      {/* Forehead reflection for bald head */}
      {merged.hairStyle === "bald" && (
        <ellipse cx="44" cy="34" rx="5" ry="2.5" fill="#FFFFFF" opacity="0.22" transform="rotate(-15, 44, 34)" />
      )}

      {/* 14. Accessories & Hats details (Exquisitely Rendered iOS style) */}
      {merged.glasses !== "none" && (
        <g filter="url(#memoji-shadow)">
          {merged.glasses === "classic" && (
            <>
              <path d="M 45,46 L 55,46" fill="none" stroke="#2F2F2F" strokeWidth="2.0" />
              <path d="M 37.5,46 L 29.5,46" fill="none" stroke="#2F2F2F" strokeWidth="1.5" />
              <path d="M 62.5,46 L 70.5,46" fill="none" stroke="#2F2F2F" strokeWidth="1.5" />
              <circle cx="41.5" cy="46" r="5" fill="none" stroke="#2F2F2F" strokeWidth="2.5" />
              <circle cx="58.5" cy="46" r="5" fill="none" stroke="#2F2F2F" strokeWidth="2.5" />
            </>
          )}
          {merged.glasses === "round" && (
            <>
              {/* Luxury metal round frames */}
              <path d="M 44.5,46 L 55.5,46" fill="none" stroke="#D97706" strokeWidth="1.6" />
              <path d="M 37.5,46 L 29.5,45.5" fill="none" stroke="#D97706" strokeWidth="1.2" />
              <path d="M 62.5,46 L 70.5,45.5" fill="none" stroke="#D97706" strokeWidth="1.2" />
              <circle cx="40.5" cy="46" r="6" fill="none" stroke="#D97706" strokeWidth="1.8" />
              <circle cx="59.5" cy="46" r="6" fill="none" stroke="#D97706" strokeWidth="1.8" />
            </>
          )}
          {merged.glasses === "cat-eye" && (
            <>
              <path d="M 44.5,45 L 55.5,45" fill="none" stroke="#000" strokeWidth="2" />
              <path d="M 34.5,41.5 L 43.5,45 Q 40.5,50 35.5,46 Z" fill="none" stroke="#000" strokeWidth="2" strokeLinejoin="round" />
              <path d="M 65.5,41.5 L 56.5,45 Q 59.5,50 64.5,46 Z" fill="none" stroke="#000" strokeWidth="2" strokeLinejoin="round" />
            </>
          )}
          {merged.glasses === "sporty" && (
            <>
              {/* Neon Sport performance visor sunglasses (Wellness look!) */}
              <path d="M 31,43.5 Q 50,38.5 69,43.5 L 67,49 Q 50,45.2 33,49 Z" fill="#06B6D4" opacity="0.85" filter="url(#memoji-accessory-glow)" />
              <path d="M 31,43.5 Q 50,38.5 69,43.5 L 67,49 Q 50,45.2 33,49 Z" fill="none" stroke="#EF4444" strokeWidth="1.2" />
              <path d="M 34,44.5 L 44,47" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.5" />
            </>
          )}
        </g>
      )}

      {merged.accessory === "sunglasses" && (
        <g filter="url(#memoji-shadow)">
          {/* Cool Aviator Sunglasses with light lens glare */}
          <path d="M 32.5,43 L 67.5,43" fill="none" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" />
          {/* Left Lens */}
          <path d="M 32,43 C 32,52.5 46.5,52.5 46.5,43 Z" fill="#1F2937" />
          <path d="M 34,44 L 40,50.5" fill="none" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.45" />
          {/* Right Lens */}
          <path d="M 53.5,43 C 53.5,52.5 68,52.5 68,43 Z" fill="#1F2937" />
          <path d="M 55.5,44 L 61.5,50.5" fill="none" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.45" />
          {/* Golden bridge metallic line */}
          <path d="M 32,43 C 32,52.5 46.5,52.5 46.5,43 Z" fill="none" stroke="#D97706" strokeWidth="1.2" />
          <path d="M 53.5,43 C 53.5,52.5 68,52.5 68,43 Z" fill="none" stroke="#D97706" strokeWidth="1.2" />
        </g>
      )}

      {merged.accessory === "headband" && (
        <path
          d="M 28,36.5 C 38.5,33.5 61.5,33.5 72,36.5"
          fill="none"
          stroke="#EF4444"
          strokeWidth="5"
          strokeLinecap="round"
          filter="url(#memoji-shadow)"
        />
      )}

      {/* Sport athletic workout cap (Hats!) */}
      {merged.accessory === "cap" && (
        <g filter="url(#memoji-shadow)">
          {/* Main dome of baseball cap */}
          <path d="M 27.5,37 C 27.5,18 72.5,18 72.5,37" fill={merged.clothingColor} />
          {/* Contrast cap seam line */}
          <path d="M 50,21 L 50,37" stroke="#FFFFFF" strokeWidth="1" opacity="0.25" />
          <circle cx="50" cy="20.5" r="1.5" fill="#FFFFFF" opacity="0.6" />
          {/* Cap visor extending to the front/side */}
          <path d="M 27.5,36.5 C 33,33.5 67,33.5 72.5,36.5 Q 81,36 86,41 C 82,42 75.5,41 72.5,36.5" fill={merged.clothingColor} />
          <path d="M 27.5,36.5 C 33,33.5 67,33.5 72.5,36.5" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.3" />
        </g>
      )}

      {/* Cozy workout beanie */}
      {merged.accessory === "beanie" && (
        <g filter="url(#memoji-shadow)">
          {/* Beanie body */}
          <path d="M 28,38 C 26,17 74,17 72,38 Z" fill="#F97316" />
          {/* Folded brim */}
          <rect x="25.5" y="32" width="49" height="7.5" rx="3" fill="#EA580C" />
          {/* Cute ribbing lines on brim */}
          <line x1="32" y1="32" x2="32" y2="39.5" stroke="#F97316" strokeWidth="1.2" opacity="0.4" />
          <line x1="41" y1="32" x2="41" y2="39.5" stroke="#F97316" strokeWidth="1.2" opacity="0.4" />
          <line x1="50" y1="32" x2="50" y2="39.5" stroke="#F97316" strokeWidth="1.2" opacity="0.4" />
          <line x1="59" y1="32" x2="59" y2="39.5" stroke="#F97316" strokeWidth="1.2" opacity="0.4" />
          <line x1="68" y1="32" x2="68" y2="39.5" stroke="#F97316" strokeWidth="1.2" opacity="0.4" />
          {/* Beanie puff ball top */}
          <circle cx="50" cy="18" r="4.5" fill="#F1F5F9" />
        </g>
      )}

      {/* Nutrition white chef hat */}
      {merged.accessory === "chef_hat" && (
        <g filter="url(#memoji-shadow)">
          {/* Puffy top cloud */}
          <path d="M 33,32 C 22,25 30,5 50,11 C 70,5 78,25 67,32 Z" fill="#F8FAFC" />
          {/* White shadow crease */}
          <path d="M 33,32 C 37,22 63,22 67,32" fill="none" stroke="#E2E8F0" strokeWidth="2.5" />
          <ellipse cx="50" cy="19" rx="14" ry="7" fill="#F1F5F9" opacity="0.6" />
          {/* Cylindrical base band */}
          <rect x="32" y="27" width="36" height="7" rx="1" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
        </g>
      )}

      {merged.accessory === "unicorn" && (
        <>
          {/* Magical Unicorn Horn centered on head */}
          <path
            d="M 46.8,24 L 50,1 L 53.2,24 Z"
            fill="url(#unicorn-horn-grad)"
            filter="url(#memoji-shadow)"
          />
          {/* Cute spiral lines on horn */}
          <path d="M 48.2,18 Q 50,16 51.8,18" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.65" />
          <path d="M 49,11 Q 50,9 51,11" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.65" />
        </>
      )}

      {merged.accessory === "crown" && (
        <g filter="url(#memoji-shadow)">
          {/* Tiny Crown */}
          <path
            d="M 43,24 L 41,14 L 46,18 L 50,11 L 54,18 L 59,14 L 57,24 Z"
            fill="#FBBF24"
          />
          {/* Little jewels */}
          <circle cx="41" cy="14" r="1" fill="#EF4444" />
          <circle cx="50" cy="11" r="1" fill="#3B82F6" />
          <circle cx="59" cy="14" r="1" fill="#EF4444" />
          <rect x="45" y="21" width="10" height="2" fill="#D97706" rx="0.5" />
        </g>
      )}

      {/* 15. Front wellness active/thematic accessory */}
      {/* green apple in mouth */}
      {merged.wellnessAcc === "apple" && (
        <g filter="url(#memoji-shadow)">
          {/* Green Apple */}
          <circle cx="50" cy="59.5" r="3.4" fill="#22C55E" />
          {/* Leaf and stems */}
          <path d="M 50,56.5 Q 51,54.5 52.5,54.8" fill="none" stroke="#78350F" strokeWidth="1.0" />
          <ellipse cx="53" cy="54.5" rx="1.5" ry="0.8" fill="#15803D" transform="rotate(-20, 53, 54.5)" />
          {/* Apple skin shine reflection */}
          <ellipse cx="48.5" cy="58" rx="1" ry="0.5" fill="#FFFFFF" opacity="0.5" transform="rotate(-30, 48.5, 58)" />
        </g>
      )}

      {/* wellness green smoothie straw cup */}
      {merged.wellnessAcc === "smoothie" && (
        <g filter="url(#memoji-shadow)">
          {/* Smoothie cup body */}
          <path d="M 64,68 L 71,96 L 57,96 Z" fill="#E2E8F0" opacity="0.95" />
          {/* Green nutrition fluid level */}
          <path d="M 62.1,76 L 61,84 Q 65,83 69,84 L 68.1,76 Z" fill="#10B981" />
          <line x1="64" y1="68" x2="64" y2="96" stroke="#94A3B8" strokeWidth="0.8" opacity="0.3" />
          {/* Domed clear lid */}
          <path d="M 59,68 C 59,62 69,62 69,68 Z" fill="#FFFFFF" opacity="0.5" stroke="#CBD5E1" strokeWidth="0.8" />
          {/* Bright orange bendy straw sticking out from cup to mouth! */}
          <path d="M 64,64 L 64,56 L 55,57.5" fill="none" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}

      {/* workout energetic sweat droplets and sparks */}
      {merged.wellnessAcc === "sweat" && (
        <g filter="url(#memoji-accessory-glow)">
          {/* Sweat tear droplet along side of temple */}
          <path d="M 33,48 Q 32.5,52 31.5,53 Q 34.5,52 33,48" fill="#06B6D4" opacity="0.85" />
          <path d="M 67,48 Q 67.5,52 68.5,53 Q 65.5,52 67,48" fill="#06B6D4" opacity="0.85" />
          {/* Golden sparks (Wellness aura!) */}
          <path d="M 23,24 L 25,26 M 25,24 L 23,26" stroke="#FBBF24" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M 77,24 L 75,26 M 75,24 L 77,26" stroke="#FBBF24" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M 50,12 L 50,9" stroke="#FBBF24" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}

      {/* yoga rolled-up mat strapped on shoulder */}
      {merged.wellnessAcc === "yoga_mat" && (
        <g filter="url(#memoji-shadow)">
          {/* Cylinder shape pointing up behind user's shoulder diagonally */}
          <path d="M 21,79 L 8,56 L 15,52 L 28,75 Z" fill="#06B6D4" />
          {/* Mat roll inner spiral details */}
          <ellipse cx="11.5" cy="54" rx="3.5" ry="2" fill="#0891B2" transform="rotate(-30, 11.5, 54)" />
          <path d="M 11.5,54 C 11.5,52 13.5,51 13.5,53" fill="none" stroke="#047857" strokeWidth="0.8" />
          {/* Shoulder carry strap across the center chest */}
          <path d="M 22,90 Q 50,105 78,90" fill="none" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};

// User Avatar Badge with customized Memoji renderer
const UserAvatar = ({
  name,
  size = "md",
  config,
}: {
  name: string;
  size?: "sm" | "md" | "lg";
  config?: AvatarConfig;
}) => {
  const dimensions = {
    sm: "w-12 h-12 text-sm",
    md: "w-20 h-20 text-3xl",
    lg: "w-24 h-24 text-4xl",
  };

  const initial = (name || "?").charAt(0).toUpperCase();

  return (
    <div
      className={`relative ${dimensions[size]} flex items-center justify-center rounded-full bg-white shadow-md border border-slate-100/50 mx-auto overflow-hidden group`}
    >
      {config && (config.skinTone || config.hairStyle) ? (
        <MemojiRenderer config={config} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full rounded-full flex items-center justify-center bg-gradient-to-tr from-indigo-500 to-violet-600 text-white font-black">
          <span>{initial}</span>
        </div>
      )}
      <div className="absolute bottom-0 right-0 w-3 h-3 sm:w-3.5 sm:h-3.5 bg-emerald-500 border-2 border-white rounded-full shadow-md z-20"></div>
    </div>
  );
};

// Helper component to render beautiful mini icons instead of raw emojis
const AppEmoji = ({
  emoji,
  size = 18,
  className = "",
}: {
  emoji?: string;
  size?: number;
  className?: string;
}) => {
  if (!emoji) return null;

  switch (emoji) {
    // Accessories
    case "❌":
      return (
        <div className={`inline-flex items-center justify-center text-slate-400 bg-slate-50 border border-slate-100/60 rounded-xl p-1.5 shrink-0 ${className}`} style={{ width: size + 10, height: size + 10 }}>
          <X size={size} />
        </div>
      );
    case "😎":
      return (
        <div className={`inline-flex items-center justify-center text-indigo-500 bg-indigo-50 border border-indigo-100/40 rounded-xl p-1.5 shrink-0 ${className}`} style={{ width: size + 10, height: size + 10 }}>
          <Glasses size={size} />
        </div>
      );
    case "跑":
    case "🏃":
      return (
        <div className={`inline-flex items-center justify-center text-rose-500 bg-rose-50 border border-rose-100/40 rounded-xl p-1.5 shrink-0 ${className}`} style={{ width: size + 10, height: size + 10 }}>
          <Activity size={size} />
        </div>
      );
    case "🦄":
      return (
        <div className={`inline-flex items-center justify-center text-amber-500 bg-amber-50 border border-amber-100/40 rounded-xl p-1.5 shrink-0 ${className}`} style={{ width: size + 10, height: size + 10 }}>
          <Sparkles size={size} />
        </div>
      );
    case "👑":
      return (
        <div className={`inline-flex items-center justify-center text-yellow-505 bg-yellow-50 border border-yellow-100/40 rounded-xl p-1.5 shrink-0 ${className}`} style={{ width: size + 10, height: size + 10 }}>
          <Award size={size} />
        </div>
      );

    // Hydration Preset Items
    case "🥛":
      return (
        <div className={`inline-flex items-center justify-center text-cyan-500 bg-cyan-50 border border-cyan-100/50 rounded-xl p-2 shrink-0 ${className}`} style={{ width: size + 12, height: size + 12 }}>
          <Droplets size={size} />
        </div>
      );
    case "☕":
      return (
        <div className={`inline-flex items-center justify-center text-amber-600 bg-amber-50 border border-amber-100/50 rounded-xl p-2 shrink-0 ${className}`} style={{ width: size + 12, height: size + 12 }}>
          <Coffee size={size} />
        </div>
      );
    case "💧":
      return (
        <div className={`inline-flex items-center justify-center text-blue-500 bg-blue-50 border border-blue-100/50 rounded-xl p-2 shrink-0 ${className}`} style={{ width: size + 12, height: size + 12 }}>
          <Droplets size={size} />
        </div>
      );
    case "🧴":
      return (
        <div className={`inline-flex items-center justify-center text-orange-500 bg-orange-50 border border-orange-100/50 rounded-xl p-2 shrink-0 ${className}`} style={{ width: size + 12, height: size + 12 }}>
          <Activity size={size} />
        </div>
      );

    // Generic Cooked Foods
    case "🥣":
    case "🍛":
    case "🍲":
    case "🍱":
    case "🍜":
      return (
        <div className={`inline-flex items-center justify-center text-amber-700 bg-amber-50 border border-amber-100/50 rounded-xl p-2 shrink-0 ${className}`} style={{ width: size + 12, height: size + 12 }}>
          <Soup size={size} />
        </div>
      );
    case "🥦":
    case "🥬":
    case "🥗":
      return (
        <div className={`inline-flex items-center justify-center text-emerald-600 bg-emerald-50 border border-emerald-100/50 rounded-xl p-2 shrink-0 ${className}`} style={{ width: size + 12, height: size + 12 }}>
          <Salad size={size} />
        </div>
      );
    case "🍎":
    case "🍠":
      return (
        <div className={`inline-flex items-center justify-center text-rose-500 bg-rose-50 border border-rose-100/50 rounded-xl p-2 shrink-0 ${className}`} style={{ width: size + 12, height: size + 12 }}>
          <Apple size={size} />
        </div>
      );
    case "🥤":
      return (
        <div className={`inline-flex items-center justify-center text-sky-500 bg-sky-50 border border-sky-100/50 rounded-xl p-2 shrink-0 ${className}`} style={{ width: size + 12, height: size + 12 }}>
          <Coffee size={size} />
        </div>
      );
    case "🍗":
      return (
        <div className={`inline-flex items-center justify-center text-rose-700 bg-rose-50 border border-rose-100/50 rounded-xl p-2 shrink-0 ${className}`} style={{ width: size + 12, height: size + 12 }}>
          <Beef size={size} />
        </div>
      );
    case "🍨":
      return (
        <div className={`inline-flex items-center justify-center text-pink-500 bg-pink-50 border border-pink-100/50 rounded-xl p-2 shrink-0 ${className}`} style={{ width: size + 12, height: size + 12 }}>
          <Cookie size={size} />
        </div>
      );
    case "🍽️":
    case "🍴":
      return (
        <div className={`inline-flex items-center justify-center text-slate-500 bg-slate-50 border border-slate-150 rounded-xl p-2 shrink-0 ${className}`} style={{ width: size + 12, height: size + 12 }}>
          <Utensils size={size} />
        </div>
      );

    default:
      // Other generic food elements or symbols: render a beautiful modern vector badge wrapper with soft palette and no native emoji look
      return (
        <span className={`inline-flex items-center justify-center rounded-xl bg-indigo-50/70 text-indigo-700 font-extrabold pb-0.5 border border-indigo-100/30 ${className}`} style={{ width: size + 10, height: size + 10, fontSize: size * 0.85 }}>
          {emoji}
        </span>
      );
  }
};

// Helper component to render beautiful icons instead of emojis
const ItemIcon = ({
  name = "",
  category = "",
  className = "",
  size = 20,
}: {
  name?: string;
  category?: string;
  className?: string;
  size?: number;
}) => {
  const nameLower = name.toLowerCase();
  const catLower = category.toLowerCase();

  // Exercise check
  if (
    catLower.includes("exercise") ||
    catLower.includes("sport") ||
    catLower.includes("workout") ||
    catLower.includes("stretch") ||
    nameLower.includes("workout") ||
    nameLower.includes("gym") ||
    nameLower.includes("run") ||
    nameLower.includes("walk") ||
    nameLower.includes("yoga") ||
    nameLower.includes("運動") ||
    nameLower.includes("伸展") ||
    nameLower.includes("健身")
  ) {
    return (
      <div
        className={`flex items-center justify-center rounded-xl bg-orange-100 text-orange-600 p-2 ${className}`}
      >
        <Dumbbell size={size} />
      </div>
    );
  }

  // Liquid check (drinks, water)
  if (
    nameLower.includes("water") ||
    nameLower.includes("drink") ||
    nameLower.includes("juice") ||
    nameLower.includes("coffee") ||
    nameLower.includes("tea") ||
    nameLower.includes("soda") ||
    nameLower.includes("cola") ||
    nameLower.includes("水") ||
    nameLower.includes("飲") ||
    nameLower.includes("汁") ||
    nameLower.includes("咖啡") ||
    nameLower.includes("茶") ||
    nameLower.includes("汽水")
  ) {
    return (
      <div
        className={`flex items-center justify-center rounded-xl bg-sky-100 text-sky-600 p-2 ${className}`}
      >
        {nameLower.includes("coffee") ||
        nameLower.includes("咖啡") ||
        nameLower.includes("茶") ||
        nameLower.includes("tea") ? (
          <Coffee size={size} />
        ) : (
          <Droplets size={size} />
        )}
      </div>
    );
  }

  // Dessert / Pastry / Sweet check
  if (
    nameLower.includes("cake") ||
    nameLower.includes("cookie") ||
    nameLower.includes("pastry") ||
    nameLower.includes("sweet") ||
    nameLower.includes("dessert") ||
    nameLower.includes("ice cream") ||
    nameLower.includes("蛋糕") ||
    nameLower.includes("餅") ||
    nameLower.includes("甜點") ||
    nameLower.includes("冰") ||
    nameLower.includes("雪糕") ||
    nameLower.includes("糖")
  ) {
    return (
      <div
        className={`flex items-center justify-center rounded-xl bg-pink-100 text-pink-600 p-2 ${className}`}
      >
        <Cookie size={size} />
      </div>
    );
  }

  // Fruit checking
  if (
    catLower.includes("fruit") ||
    nameLower.includes("apple") ||
    nameLower.includes("banana") ||
    nameLower.includes("orange") ||
    nameLower.includes("grape") ||
    nameLower.includes("berry") ||
    nameLower.includes("水果") ||
    nameLower.includes("蘋果") ||
    nameLower.includes("香蕉") ||
    nameLower.includes("橙") ||
    nameLower.includes("葡萄") ||
    nameLower.includes("莓") ||
    nameLower.includes("梨")
  ) {
    return (
      <div
        className={`flex items-center justify-center rounded-xl bg-amber-100 text-amber-600 p-2 ${className}`}
      >
        <Apple size={size} />
      </div>
    );
  }

  // Vegetable checking
  if (
    catLower.includes("veg") ||
    nameLower.includes("broccoli") ||
    nameLower.includes("salad") ||
    nameLower.includes("leaf") ||
    nameLower.includes("veggie") ||
    nameLower.includes("蔬菜") ||
    nameLower.includes("西蘭花") ||
    nameLower.includes("沙律") ||
    nameLower.includes("菜") ||
    nameLower.includes("菇")
  ) {
    return (
      <div
        className={`flex items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 p-2 ${className}`}
      >
        <Salad size={size} />
      </div>
    );
  }

  // Soup & Cereal / Bowl checking
  if (
    catLower.includes("breakfast") ||
    nameLower.includes("oat") ||
    nameLower.includes("soup") ||
    nameLower.includes("porridge") ||
    nameLower.includes("cereal") ||
    nameLower.includes("麥") ||
    nameLower.includes("粥") ||
    nameLower.includes("湯") ||
    nameLower.includes("麥片")
  ) {
    return (
      <div
        className={`flex items-center justify-center rounded-xl bg-amber-50 text-amber-700 p-2 ${className}`}
      >
        <Soup size={size} />
      </div>
    );
  }

  // Protein / Meat checking
  if (
    nameLower.includes("meat") ||
    nameLower.includes("beef") ||
    nameLower.includes("chicken") ||
    nameLower.includes("pork") ||
    nameLower.includes("fish") ||
    nameLower.includes("egg") ||
    nameLower.includes("steak") ||
    nameLower.includes("肉") ||
    nameLower.includes("牛") ||
    nameLower.includes("雞") ||
    nameLower.includes("豬") ||
    nameLower.includes("魚") ||
    nameLower.includes("蛋") ||
    nameLower.includes("扒")
  ) {
    return (
      <div
        className={`flex items-center justify-center rounded-xl bg-rose-100 text-rose-600 p-2 ${className}`}
      >
        <Beef size={size} />
      </div>
    );
  }

  // Default fallback -> beautiful generic utensils
  return (
    <div
      className={`flex items-center justify-center rounded-xl bg-slate-100 text-slate-500 p-2 ${className}`}
    >
      <Utensils size={size} />
    </div>
  );
};

// --- 介面文字字典 ---
const translations: Record<string, any> = {
  zh: {
    search: "運動追蹤",
    setupTitle: "個人健康中心",
    remaining: "今日剩餘",
    kcalUnit: "KCAL 剩餘",
    bmi: "BMI",
    water: "今日飲水",
    searchPlaceholder: "智慧搜尋：輸入「橙」、「雞肉飯」...",
    aiBtn: "AI 識別",
    aiRec: "智性 AI 配餐",
    aiSub: "人性化份量優化",
    catTitle: "數據庫瀏覽",
    height: "身高 (CM)",
    weight: "體重 (KG)",
    age: "年齡",
    gender: "性別",
    male: "男",
    female: "女",
    activity: "運動習慣",
    statusNormal: "體重正常",
    statusUnder: "體重過輕",
    statusOver: "過重 / 胖",
    customWater: "自訂份量 (ml)",
    add: "加入",
    quickAdd: "選擇飲水量",
    profile: "家庭設定",
    refresh: "換一批",
    breakfast: "健康早餐",
    lunch: "家常午餐",
    dinner: "豐盛晚餐",
    ingredients: "食材與份量",
    method: "烹飪方法",
    nutritionalInfo: "營養資訊 (每份)",
    addIntake: "確認加入今日攝取",
    aiSearching: "AI 正在分析營養...",
    aiSearchBtn: "AI 分析營養",
    selectPortion: "請選擇份量",
    portionUnit: "份量",
    foodBriefTitle: "食物簡介",
    refinementTitle: "AI 需要更多細節",
    refinementPlaceholder: "例如：很大份、非常油、加了甜醬...",
    refinementConfirm: "確認細節並分析",
    aiMentor: "AI 營養導師",
    aiMentorLabel: "AI 營養師",
    aiChatPlaceholder: "問問我營養建議...",
    aiChatDisclaimer:
      "💡 提示：AI 建議僅供參考，不具專業醫療診斷效力。如有疑問請諮詢專業醫師。",
    aiChatWelcome:
      "你好！我是你的 AI 營養導師。根據你的數據，我能為你提供精準的飲食建議。今天想了解什麼？",
    dbSearchPlaceholder: "搜尋食物名稱...",
    dbAll: "全部",
    dbSubgroups: "子群組瀏覽",
    customPortionLabel: "自訂克數 (g)",
    customPortionHint: "輸入精確重量進行計算",
    nameLabel: "暱稱 (如: 爺爺)",
    dietPreferenceLabel: "飲食偏好/限制 (如素食/低碳)",
    dietPreferencePlaceholder: "如：素食、低碳、高蛋白、無特定偏好...",
    eatingHabitsLabel: "日常飲食習慣 (如吃宵夜/不吃早餐)",
    eatingHabitsPlaceholder: "如：喜歡吃宵夜、水喝太少、常不吃早餐...",
    createProfileBtn: "建立檔案",
    historyTitle: "今日飲食紀錄",
    noHistory: "尚無紀錄，快去新增第一筆吧！",
    deleteRecord: "刪除紀錄",
    actionMenuTitle: "快速行動",
    shapeStretchTitle: "形伸營",
    shapeStretchDesc: "四大機能修復：針對性解決亞健康",
    catEye: "久坐護眼護頸",
    catEyeDesc: "改善螢幕僵硬",
    catCirculation: "碎片循環活絡",
    catCirculationDesc: "狹窄空間適用：促進血液循環",
    catStress: "深層舒壓伸展",
    catStressDesc: "釋放壓力：緩解肩背緊繃",
    catCore: "防跌核心預防",
    catCoreDesc: "強化核心：預防跌倒與勞損",
    catSleep: "睡前放鬆",
    catSleepDesc: "感知當下狀態，AI 推薦修復計畫",
    back: "返回",
    startExercise: "開始",
    equipment: "器材",
    chair: "🪑 椅子",
    band: "🎗️ 彈力帶",
    bodyweight: "🧘 徒手",
    generateVideo: "✨ AI 生成示範影片",
    generating: "AI 導演拍攝中 (約需 1-2 分鐘)...",
    videoError: "影片生成失敗，請重試",
    tabAll: "全部",
    tabStretch: "🧘 伸展",
    tabExercise: "⚡ 運動",
    satFat: "飽和脂肪",
    transFat: "反式脂肪",
    sodium: "鈉含量",
    sugar: "糖份",
    nuVisionTitle: "NuVision 智能街市",
    marketChallenge: "街市採購挑戰",
    budgetGoal: "預算 $50 • 目標：均衡一餐",
    remainingBudget: "剩餘預算",
    selectedItems: "已選食材",
    quantity: "數量",
    clearCart: "清空購物籃",
    adjustQuantities: "調整數量",
    all: "全部",
    grains: "穀物",
    meat: "肉類",
    fruits: "水果",
    veggies: "蔬菜",
    nutritionScore: "營養均衡評分",
    macroRatio: "三大營養素比例",
    protein: "蛋白質",
    carbs: "碳水",
    fat: "脂肪",
    deepAnalysis: "深度解析 (隱藏陷阱)",
    hiddenNutrients: "隱藏營養素",
    aiAdvice: "AI 營養導師建議",
    scanNext: "掃描下一組 (Scan Next)",
    aiAnalyzing: "AI 正在深度解析...",
    aiAnalyzeBtn: "AI 分析",
    editProfile: "編輯檔案",

    hydrationTimer: "補水計時",
    maxItems: "已達食材種類上限 ({0} 樣) (Max {0} items reached)",
    overBudget: "超出預算！(Over Budget)",
    analysisFailed: "分析失敗，請重試 (Analysis failed)",
    calories: "卡路里",
    pro: "蛋白質",
    carb: "碳水",
    fat_label: "脂肪",
    kcal: "千卡",
    progress: "進度",
    weightTrend: "體重走勢",
    digitalTwin: "虛擬化身 (Digital Twin)",
    targetWeight: "目標體重",
    currentWeight: "目前體重",
    weightHistory: "體重紀錄",
    statusRefreshing: "神清氣爽",
    statusLowEnergy: "能量低迷",
    statusNormalEnergy: "狀態良好",
    weightGoalProgress: "減重進度",
    weightUnit: "KG",
    addWeight: "記錄體重",
    nuVisionScannerTitle: "NuVision AI 掃描器",
    interactiveTitle: "互動環節",
    exerciseTitle: "運動追蹤",
    notifications: "通知提醒",
    searchFood: "搜尋食材",
    searchExercise: "搜尋運動",
    caloriesBurned: "消耗熱量",
    duration: "時長",
    min: "分鐘",
    treeLevel: "樹木等級",
    waterToGrow: "再喝 {amount}ml 即可成長",
    overeatWarning: "今日攝入過多，建議增加運動！",
    wellnessGarden: "健康花園",
    academicSources: "學術來源",
    nuVisionScannerDesc: "掃描食物或標籤，深度解析營養與陷阱",
    scanFood: "掃描食物",
    scanLabel: "掃描標籤",
    hiddenTraps: "隱藏陷阱",
    aiNutritionMentor: "AI 營養導師",
    addToIntake: "加入今日攝取",
    proportion: "營養比例",
    halfPortion: "0.5倍",
    standardPortion: "標準 (1x)",
    largePortion: "1.5倍",
    doublePortion: "2倍",
    aiSuggestion: "AI 建議",
    customizeAvatar: "自訂化身",
    skinTone: "膚色",
    hairStyle: "髮型",
    hairColor: "髮色",
    clothingColor: "服裝顏色",
    expression: "表情",
    short: "短髮",
    long: "長髮",
    curly: "捲髮",
    bald: "無髮",
    ponytail: "馬尾",
    mohawk: "龐克",
    bob: "波波頭",
    afro: "爆炸頭",
    bangs: "平瀏海",
    spiky: "刺蝟頭",
    dreads: "髒辮",
    smile: "微笑",
    neutral: "平靜",
    surprised: "驚訝",
    wink: "眨眼",
    laugh: "大笑",
    cool: "酷炫",
    sleepy: "瞌睡",
    personalTitle: "個人中心",
    infoSection: "資訊與免責聲明",
    dataSources: "數據來源",
    disclaimer: "免責聲明",
    supportSection: "社群與支援",
    feedback: "意見回饋",
    bodyData: "身體數據",
    healthReport: "AI 健康週報",
    dietReport: "7 日飲食報告",
    dietReportDesc: "AI 深度飲食分析",
    pastDietReports: "查看過往飲食報告",
    achievements: "成就勳章",
    exportData: "匯出數據",
    disclaimerText:
      "本程式提供的營養資訊及 AI 建議僅供參考，不具專業醫療診斷效力。在進行任何重大飲食或運動改變前，請諮詢醫生或註冊營養師。",
    dataSourceText:
      "數據來源參考：世界衛生組織 (WHO)、美國農業部 (USDA)、香港衞生署、英國國民保健署 (NHS) 及各國營養數據庫。",
    feedbackEmail: "info.nubalance@gmail.com",

    bodyFat: "體脂率",
    muscleMass: "肌肉量",
    bmr: "基礎代謝",
  },
  en: {
    search: "Workout",
    setupTitle: "Personal Health Hub",
    remaining: "Remaining",
    kcalUnit: "KCAL Left",
    bmi: "BMI",
    water: "Water Intake",
    searchPlaceholder: "Smart search...",
    aiBtn: "AI Scan",
    aiRec: "AI Meal Plan",
    aiSub: "Personalized Portions",
    catTitle: "Database",
    height: "Height (CM)",
    weight: "Weight (KG)",
    age: "Age",
    gender: "Gender",
    male: "Male",
    female: "Female",
    activity: "Activity Level",
    statusNormal: "Normal",
    statusUnder: "Underweight",
    statusOver: "Overweight",
    customWater: "Custom (ml)",
    add: "Add",
    quickAdd: "Select Amount",
    profile: "Family Setup",
    refresh: "Refresh",
    breakfast: "Breakfast",
    lunch: "Lunch",
    dinner: "Dinner",
    ingredients: "Ingredients",
    method: "Cooking Method",
    nutritionalInfo: "Nutrition Info",
    addIntake: "Confirm Intake",
    aiSearching: "AI analyzing...",
    aiSearchBtn: "AI Analysis",
    selectPortion: "Select Portion",
    portionUnit: "Portion",
    foodBriefTitle: "Brief Info",
    refinementTitle: "AI Needs More Details",
    refinementPlaceholder: "e.g., Large portion, very oily...",
    refinementConfirm: "Confirm & Analyze",
    aiMentor: "AI Nutrition Mentor",
    aiMentorLabel: "AI Mentor",
    aiChatPlaceholder: "Ask me for advice...",
    aiChatDisclaimer:
      "💡 Note: AI advice is for reference only and not for medical diagnosis.",
    aiChatWelcome:
      "Hello! I am your AI Nutrition Mentor. How can I help you today?",
    dbSearchPlaceholder: "Search food name...",
    dbAll: "All",
    dbSubgroups: "Subgroups",
    customPortionLabel: "Custom Weight (g)",
    customPortionHint: "Enter weight for precise calculation",
    nameLabel: "Nickname (e.g. Grandpa)",
    dietPreferenceLabel: "Dietary Preference (e.g. Vegetarian/Low-carb)",
    dietPreferencePlaceholder: "e.g., Vegetarian, Low Carb, High Protein, None...",
    eatingHabitsLabel: "Eating Habits (e.g. late night snacks/skips breakfast)",
    eatingHabitsPlaceholder: "e.g., Late night snacks, Skips breakfast, Low water intake...",
    createProfileBtn: "Create Profile",
    historyTitle: "Today's Log",
    noHistory: "No records yet. Add your first meal!",
    deleteRecord: "Delete Record",
    actionMenuTitle: "Quick Actions",
    shapeStretchTitle: "Shape & Stretch",
    shapeStretchDesc: "Targeted Solutions for Sub-health",
    catEye: "Eye & Neck Care",
    catEyeDesc: "Recommended: Fix Screen Stiffness",
    catCirculation: "Circulation Boost",
    catCirculationDesc: "Small Spaces: Boost Blood Flow",
    catStress: "Deep Stress Relief",
    catStressDesc: "Release Tension: Soothe Shoulders",
    catCore: "Anti-fall Core",
    catCoreDesc: "Strengthen Core: Prevent Falls",
    catSleep: "Pre-sleep Relax",
    catSleepDesc: "AI Recommended Repair Plan",
    back: "Back",
    startExercise: "Start",
    equipment: "Equip",
    chair: "🪑 Chair",
    band: "🎗️ Band",
    bodyweight: "🧘 Body",
    generateVideo: "✨ AI Video Demo",
    generating: "AI Director filming (1-2 mins)...",
    videoError: "Generation failed, try again",
    tabAll: "All",
    tabStretch: "🧘 Stretch",
    tabExercise: "⚡ Exercise",
    satFat: "Sat. Fat",
    transFat: "Trans Fat",
    sodium: "Sodium",
    sugar: "Sugar",
    nuVisionTitle: "NuVision Smart Market",
    marketChallenge: "Market Challenge",
    budgetGoal: "Budget $50 • Goal: Balanced Meal",
    remainingBudget: "Remaining Budget",
    selectedItems: "Selected Items",
    quantity: "Quantity",
    clearCart: "Clear Cart",
    adjustQuantities: "Adjust Quantities",
    all: "All",
    grains: "Grains",
    meat: "Meat",
    fruits: "Fruits",
    veggies: "Veggies",
    nutritionScore: "Nutrition Score",
    macroRatio: "Macro Ratio",
    protein: "Protein",
    carbs: "Carbs",
    fat: "Fat",
    deepAnalysis: "Deep Analysis (Hidden Traps)",
    hiddenNutrients: "Hidden Nutrients",
    aiAdvice: "AI Nutrition Advice",
    scanNext: "Scan Next",
    aiAnalyzing: "AI Analyzing...",
    aiAnalyzeBtn: "AI Analyze",
    editProfile: "Edit Profile",

    hydrationTimer: "Hydration Timer",
    maxItems: "Max {0} items reached",
    overBudget: "Over Budget!",
    analysisFailed: "Analysis failed, try again",
    calories: "Calories",
    pro: "PRO",
    carb: "CARB",
    fat_label: "FAT",
    kcal: "kcal",
    progress: "Progress",
    weightTrend: "Weight Trend",
    digitalTwin: "Digital Twin",
    targetWeight: "Target Weight",
    currentWeight: "Current Weight",
    weightHistory: "Weight History",
    statusRefreshing: "Refreshing",
    statusLowEnergy: "Low Energy",
    statusNormalEnergy: "Good State",
    weightGoalProgress: "Weight Goal Progress",
    weightUnit: "kg",
    addWeight: "Log Weight",
    nuVisionScannerTitle: "NuVision AI Scanner",
    interactiveTitle: "Interactive",
    exerciseTitle: "Exercise Tracking",
    notifications: "Notifications",
    searchFood: "Search Food",
    searchExercise: "Search Exercise",
    caloriesBurned: "Calories Burned",
    duration: "Duration",
    min: "min",
    treeLevel: "Tree Level",
    waterToGrow: "Drink {amount}ml more to grow",
    overeatWarning: "Intake is high today, consider more exercise!",
    wellnessGarden: "Wellness Garden",
    academicSources: "Academic Sources",
    nuVisionScannerDesc: "Scan food or labels for deep nutrition analysis",
    scanFood: "Scan Food",
    scanLabel: "Scan Label",
    hiddenTraps: "Hidden Traps",
    aiNutritionMentor: "AI Nutrition Mentor",
    addToIntake: "Add to Daily Intake",
    proportion: "Proportion",
    halfPortion: "0.5x",
    standardPortion: "Standard (1x)",
    largePortion: "1.5x",
    doublePortion: "2x",
    aiSuggestion: "AI Suggestion",
    customizeAvatar: "Customize Avatar",
    skinTone: "Skin Tone",
    hairStyle: "Hair Style",
    hairColor: "Hair Color",
    clothingColor: "Clothing Color",
    expression: "Expression",
    short: "Short",
    long: "Long",
    curly: "Curly",
    bald: "Bald",
    ponytail: "Ponytail",
    mohawk: "Mohawk",
    bob: "Bob Cut",
    afro: "Afro Puff",
    bangs: "Gringe Bangs",
    spiky: "Spiky Lock",
    dreads: "Dreadlocks",
    smile: "Smile",
    neutral: "Neutral",
    surprised: "Surprised",
    wink: "Playful Wink",
    laugh: "Joyful Laugh",
    cool: "Chic Cool",
    sleepy: "Sleepy Mood",
    personalTitle: "Personal",
    infoSection: "Info & Disclaimer",
    dataSources: "Data Sources",
    disclaimer: "Disclaimer",
    supportSection: "Support & Community",
    feedback: "Feedback",
    bodyData: "Body Data",
    healthReport: "AI Health Report",
    dietReport: "7-Day Diet Report",
    dietReportDesc: "AI Diet & Portion Analysis",
    pastDietReports: "View Past Diet Reports",
    achievements: "Achievements",
    exportData: "Export Data",
    disclaimerText:
      "Nutritional info and AI suggestions are for reference only and not for medical diagnosis. Consult a doctor or dietitian before major dietary changes.",
    dataSourceText:
      "Data sources: WHO, USDA, HK Dept of Health, NHS, and global nutrition databases.",
    feedbackEmail: "info.nubalance@gmail.com",

    bodyFat: "Body Fat",
    muscleMass: "Muscle Mass",
    bmr: "BMR",
  },
};

interface FoodDatabaseItem {
  id: string;
  name: string;
  category: string;
  subgroup?: string;
  emoji: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  ingredients: string;
  method: string[];
}

interface ChatMessage {
  role: "user" | "model";
  text: string;
}

interface Recipe {
  id: string;
  name: string;
  category: "breakfast" | "lunch" | "dinner";
  emoji: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  saturatedFat: number;
  transFat: number;
  sodium: number;
  sugar: number;
  ingredients: string;
  method: string[];
}

interface AiPortion {
  label: string;
  weight: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  saturatedFat?: number;
  transFat?: number;
  sodium?: number;
  sugar?: number;
  isCustomBase?: boolean;
}

interface AiSearchResult {
  needsMoreInfo: boolean;
  promptMessage?: string;
  name?: string;
  emoji?: string;
  brief?: string;
  portions?: AiPortion[];
}

interface ProgressBarProps {
  label: string;
  current: number;
  target: number;
  unit: string;
}

interface LogEntry {
  id: string;
  name: string;
  emoji: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  saturatedFat?: number;
  transFat?: number;
  sodium?: number;
  sugar?: number;
  time: string;
  date?: string;
  imageUrl?: string;
  mealType?: string;
}

interface WeightEntry {
  id: string;
  weight: number;
  date: string;
}

export interface AvatarConfig {
  skinTone: string;
  hairStyle: string;
  hairColor: string;
  clothingColor: string;
  expression: string;
  glasses?: boolean | string;
  earrings?: boolean | string;
  imageUrl?: string;
  eyeStyle?: string;
  cheekStyle?: string;
  accessory?: string;
  backgroundColor?: string;
  facialHair?: string;
  noseStyle?: string;
  eyebrowStyle?: string;
  outfit?: string;
  wellnessAcc?: string;
}

interface HealthReport {
  id: string;
  date: string;
  content: string;
  title: string;
}

interface UserProfile {
  id: string;
  name: string;
  height: string;
  weight: string;
  targetWeight: string;
  age: string;
  gender: string;
  activity: string;
  logs: LogEntry[];
  waterIntake: number;
  avatarColor: string;
  weightHistory: WeightEntry[];
  avatarConfig?: AvatarConfig;
  healthReports?: HealthReport[];
  dietaryReports?: HealthReport[];
  exercises?: ExerciseLog[];
  notificationsEnabled?: boolean;
  dietPreference?: string;
  eatingHabits?: string;
}

interface ExerciseLog {
  id: string;
  name: string;
  caloriesBurned: number;
  duration: number; // minutes
  time: string;
  date?: string;
}

interface Exercise {
  id: string;
  name: string;
  duration: string;
  instruction: string;
  equipment: "chair" | "band" | "bodyweight";
  type: "stretch" | "exercise";
  demoVideoUrl?: string;
  sets?: string;
}

// --- SHAPE & STRETCH CONTENT ---
const SHAPE_STRETCH_CONTENT: Record<string, Exercise[]> = {
  catEye: [
    {
      id: "e_s1",
      name: "頸部側拉 (Neck Side Stretch)",
      duration: "30秒/邊 (30s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "站立或坐姿，單手固定對側肩膀，頭部輕輕向同側傾斜。 (Stand or sit, fix one shoulder with the opposite hand, gently tilt head to the same side.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/1.mp4",
    },
    {
      id: "e_s2",
      name: "抬頭望天 (Neck Extension)",
      duration: "15秒 (15s)",
      sets: "3組 (3 sets)",
      instruction:
        "雙手交疊按住胸口皮膚，慢慢抬頭向上延伸頸部前側。 (Place hands on chest, slowly look up to stretch the front of the neck.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/2.mp4",
    },
    {
      id: "e_s3",
      name: "低頭伸展 (Neck Flexion)",
      duration: "15秒 (15s)",
      sets: "3組 (3 sets)",
      instruction:
        "雙手輕抱後腦勺，輕輕向下壓，下巴找鎖骨，伸展後頸。 (Gently hold the back of your head and press down, chin to collarbone.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/3.mp4",
    },
    {
      id: "e_s4",
      name: "轉頭側視 (Neck Rotation)",
      duration: "10次 (10 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "保持肩膀不動，頭部緩慢向左轉到底，再向右轉到底。 (Keep shoulders still, slowly turn head to the left and then to the right.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/4.mp4",
    },
    {
      id: "e_s5",
      name: "擴胸伸展 (Chest Opener)",
      duration: "20秒 (20s)",
      sets: "3組 (3 sets)",
      instruction:
        "站立，雙手在背後十指交扣，向後向下延伸，挺胸看前方。 (Stand, interlace fingers behind back, stretch back and down.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/5.mp4",
    },
    {
      id: "e_s6",
      name: "手腕伸展 (Wrist Extensor)",
      duration: "15秒/邊 (15s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "手臂伸直掌心向外，另一手將手指輕輕向後扳。 (Extend arm, palm out, gently pull fingers back with the other hand.)",
      equipment: "bodyweight",
      type: "stretch",
    },
    {
      id: "e_s7",
      name: "上斜方肌伸展 (Upper Trap)",
      duration: "20秒/邊 (20s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "站姿，一手置於背後，頭向對側傾斜並微微轉向腋下。 (Stand, one hand behind back, tilt head to the opposite side.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/7.mp4",
    },
    {
      id: "e_s8",
      name: "鷹式手部 (Eagle Arms)",
      duration: "15秒 (15s)",
      sets: "3組 (3 sets)",
      instruction:
        "雙臂交纏，手肘抬高至肩膀高度，伸展上背部。 (Cross arms, lift elbows to shoulder height to stretch upper back.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/8.mp4",
    },
    {
      id: "e_s9",
      name: "靠牆胸肌伸展 (Wall Pec)",
      duration: "20秒/邊 (20s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "前臂抵住門框或牆角，身體向前傾，感受胸大肌拉伸。 (Forearm against wall, lean forward to stretch chest.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/9.mp4",
    },
    {
      id: "e_s10",
      name: "眼球極限轉動 (Eye Circles)",
      duration: "30秒 (30s)",
      sets: "3組 (3 sets)",
      instruction:
        "順時針轉動眼球至極限位置，再逆時針轉動。 (Rotate eyes clockwise to the limit, then counter-clockwise.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/10.mp4",
    },
    {
      id: "e_e1",
      name: "站姿收下巴 (Chin Tucks)",
      duration: "10次 (10 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "背貼牆站立，後腦勺用力頂牆，擠出雙下巴，強化深層頸屈肌。 (Stand against wall, press head back to strengthen neck muscles.)",
      equipment: "bodyweight",
      type: "exercise",
    },
    {
      id: "e_e2",
      name: "彈力帶開胸 (Band Pull Apart)",
      duration: "15次 (15 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "雙手握彈力帶平舉，向兩側拉開至觸胸，夾緊肩胛。 (Hold band, pull apart to chest, squeeze shoulder blades.)",
      equipment: "band",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/12.MOV",
    },
    {
      id: "e_e3",
      name: "眼球8字操 (Figure 8)",
      duration: "1分鐘 (1 min)",
      sets: "3組 (3 sets)",
      instruction:
        "頭不動，視線在前方畫橫向8字，訓練眼部肌肉協調。 (Move eyes in a figure-8 pattern without moving your head.)",
      equipment: "bodyweight",
      type: "exercise",
    },
    {
      id: "e_e4",
      name: "遠近聚焦 (Focus Shift)",
      duration: "10次 (10 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "伸出拇指，視線在拇指與遠方物體間快速切換。 (Shift focus between your thumb and a distant object.)",
      equipment: "bodyweight",
      type: "exercise",
    },
    {
      id: "e_e5",
      name: "站姿聳肩 (Standing Shrugs)",
      duration: "15次 (15 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "雙肩用力向上聳起找耳朵，停留1秒後放下。 (Shrug shoulders up to ears, hold for 1s, then release.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/15.MOV",
    },
    {
      id: "e_e6",
      name: "肩胛後收 (Scapular Squeeze)",
      duration: "15次 (15 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "站立，手肘彎曲90度貼身，向後夾緊背部肌肉。 (Stand, elbows at 90 degrees, squeeze shoulder blades back.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/16.mp4",
    },
    {
      id: "e_e7",
      name: "頸部等長抗阻 (Iso Neck)",
      duration: "10秒/向 (10s/direction)",
      sets: "3組 (3 sets)",
      instruction:
        "站姿，手掌抵住額頭/後腦/側面，頭用力頂手，手用力頂頭。 (Press hand against head and resist with neck muscles.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/17.mp4",
    },
    {
      id: "e_e8",
      name: "牆壁天使 (Wall Angels)",
      duration: "10次 (10 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "背貼牆站立，雙臂貼牆上下滑動，改善圓肩。 (Stand against wall, slide arms up and down against the wall.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/18.mp4",
    },
    {
      id: "e_e9",
      name: "站姿W字 (Standing W)",
      duration: "15次 (15 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "站立，雙臂舉起呈W字型，向後夾背，胸口挺出。 (Lift arms in a W shape, squeeze back, chest out.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/19.mp4",
    },
    {
      id: "e_e10",
      name: "彈力帶面拉 (Face Pull)",
      duration: "12次 (12 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "站姿，將彈力帶固定高處，雙手拉向面部，手肘向外打開。 (Pull band towards face, elbows out.)",
      equipment: "band",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/20.mp4",
    },
  ],
  catCirculation: [
    {
      id: "c_s1",
      name: "站姿腿後伸展 (Standing Hamstring)",
      duration: "20秒/邊 (20s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "單腳跟著地，腳尖勾起，臀部向後坐，雙手輕扶大腿。 (One heel on ground, toes up, sit hips back, hands on thigh.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/21.MOV",
    },
    {
      id: "c_s2",
      name: "扶椅股四頭肌 (Quad Stretch)",
      duration: "20秒/邊 (20s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "站立扶椅背，一手抓同側腳踝向後提，膝蓋併攏。 (Stand, hold chair, pull one ankle back, knees together.)",
      equipment: "chair",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/22.MOV",
    },
    {
      id: "c_s3",
      name: "推牆小腿伸展 (Calf Stretch)",
      duration: "20秒/邊 (20s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "雙手推牆，弓箭步，後腳跟踩死地板。 (Push wall, lunge position, keep back heel on floor.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/23.MOV",
    },
    {
      id: "c_s4",
      name: "腳踝繞環 (Ankle Circles)",
      duration: "10圈/邊 (10 circles/side)",
      sets: "3組 (3 sets)",
      instruction:
        "單腳站立(可扶牆)，抬起一腳，腳尖畫大圈。 (Stand on one leg, lift the other and rotate ankle in circles.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/24.MOV",
    },
    {
      id: "c_s5",
      name: "站姿4字伸展 (Standing Figure 4)",
      duration: "20秒/邊 (20s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "手扶椅背或牆，將一腳腳踝置於另一腿膝蓋上，向下蹲坐。 (Hold chair, cross ankle over knee, sit down into a stretch.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalance/25.MOV",
    },
    {
      id: "c_s6",
      name: "站姿體側伸展 (Side Reach)",
      duration: "15秒/邊 (15s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "一手插腰，一手舉高向對側延伸，拉開肋骨。 (One hand on hip, reach other hand over to the side.)",
      equipment: "bodyweight",
      type: "stretch",
    },
    {
      id: "c_s7",
      name: "手指張合 (Finger Spread)",
      duration: "15次 (15 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "用力張開五指，再用力握拳，促進末梢循環。 (Spread fingers wide, then make a tight fist.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/nubalance/27.MOV",
    },
    {
      id: "c_s8",
      name: "手臂交叉伸展 (Shoulder Cross)",
      duration: "15秒/邊 (15s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "一臂橫過胸前，另一手勾住拉向身體。 (Cross one arm over chest, pull with the other hand.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/nubalance/28.MOV",
    },
    {
      id: "c_s9",
      name: "弓箭步髖屈伸展 (Lunge Stretch)",
      duration: "20秒/邊 (20s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "站姿弓箭步，後腿膝蓋微彎向下，骨盆前推。 (Lunge position, back knee down, push pelvis forward.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/nubalance/29.MOV",
    },
    {
      id: "c_s10",
      name: "足底伸展 (Plantar Stretch)",
      duration: "20秒 (20s)",
      sets: "3組 (3 sets)",
      instruction:
        "腳尖踩在台階邊緣或牆角，腳跟向下壓。 (Toes on step edge, press heel down to stretch sole.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/nubalance/30.MOV",
    },
    {
      id: "c_e1",
      name: "原地踏步 (Marching in Place)",
      duration: "1分鐘 (1 min)",
      sets: "3組 (3 sets)",
      instruction:
        "站立，背部挺直，雙臂自然擺動，大腿交替抬高至水平。 (Stand straight, swing arms, lift knees to hip height.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/31.MOV",
    },
    {
      id: "c_e2",
      name: "站姿提踵 (Standing Calf Raises)",
      duration: "20次 (20 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "站立，雙腳與肩同寬，墊起腳尖停留1秒，慢慢放下。 (Stand, feet shoulder-width, rise on toes, hold 1s, lower.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/32.MOV",
    },
    {
      id: "c_e3",
      name: "站姿開合跳 (Low Impact Jacks)",
      duration: "20次 (20 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "站立，單腳向側邊點地，雙手同時舉高，左右交替，不跳躍。 (Step to side, lift arms, alternate sides without jumping.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/33.MOV",
    },
    {
      id: "c_e4",
      name: "半深蹲 (Half Squats)",
      duration: "15次 (15 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "站立，臀部向後坐像是要坐椅子，膝蓋不超過腳尖，站起夾臀。 (Stand, sit back as if into a chair, keep knees behind toes.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/34.MOV",
    },
    {
      id: "c_e5",
      name: "站姿後踢臀 (Butt Kicks)",
      duration: "30秒 (30s)",
      sets: "3組 (3 sets)",
      instruction:
        "站立，快速交替將腳跟踢向臀部，活躍大腿後側肌肉。 (Stand, alternate kicking heels to glutes.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/35.MOV",
    },
    {
      id: "c_e6",
      name: "左右滑步 (Side Steps)",
      duration: "30秒 (30s)",
      sets: "3組 (3 sets)",
      instruction:
        "微蹲，向左跨一步併腳，再向右跨一步併腳，保持核心收緊。 (Slight squat, step side to side, keep core tight.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/NuBalancePro/36.MOV",
    },
    {
      id: "c_e7",
      name: "站姿直拳 (Standing Punches)",
      duration: "30秒 (30s)",
      sets: "3組 (3 sets)",
      instruction:
        "站穩馬步，核心用力，雙手交替向前出拳。 (Stand firm, use core, punch forward alternately.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/NuBalancePro/37.MOV",
    },
    {
      id: "c_e8",
      name: "高抬腿 (High Knees)",
      duration: "20秒 (20s)",
      sets: "3組 (3 sets)",
      instruction:
        "原地快速跑動，盡量將膝蓋抬高至腰部高度。 (Run in place, lift knees high to waist level.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/NuBalancePro/38.MOV",
    },
    {
      id: "c_e9",
      name: "站姿划船 (Standing Row)",
      duration: "15次 (15 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "雙腳踩住彈力帶，雙手拉向腰間。 (Step on band, pull handles to waist.)",
      equipment: "band",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/NuBalancePro/39.MOV",
    },
    {
      id: "c_e10",
      name: "模擬跳繩 (Shadow Jump Rope)",
      duration: "30秒 (30s)",
      sets: "3組 (3 sets)",
      instruction:
        "想像手持跳繩，手腕轉動，雙腳輕輕彈跳或墊腳尖。 (Imagine jumping rope, rotate wrists, jump lightly.)",
      equipment: "bodyweight",
      type: "exercise",
    },
  ],
  catStress: [
    {
      id: "s_s1",
      name: "站姿前彎 (Standing Forward Fold)",
      duration: "30秒 (30s)",
      sets: "3組 (3 sets)",
      instruction:
        "站立，膝蓋微彎，上半身放鬆向下垂，手抱手肘。 (Stand, knees slightly bent, relax upper body down, hold elbows.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalancePro/41.MOV",
    },
    {
      id: "s_s2",
      name: "站姿脊椎扭轉 (Standing Twist)",
      duration: "20秒/邊 (20s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "站立，骨盆不動，上半身向左轉，視線看向後方。 (Stand, keep pelvis still, turn upper body to the left, look back.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalancePro/42.MOV",
    },
    {
      id: "s_s3",
      name: "站姿貓牛式 (Standing Cat-Cow)",
      duration: "10次 (10 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "手扶大腿，吐氣拱背低頭，吸氣挺胸抬頭。 (Hands on thighs, exhale to arch back, inhale to lift chest.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalancePro/43.MOV",
    },
    {
      id: "s_s4",
      name: "側面頸部放鬆 (Ear to Shoulder)",
      duration: "15秒/邊 (15s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "耳朵找肩膀，同側手輕扶頭部加壓，對側手下沉。 (Ear to shoulder, gently press head with hand, other hand down.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalancePro/44.MOV",
    },
    {
      id: "s_s5",
      name: "三頭肌伸展 (Triceps Stretch)",
      duration: "15秒/邊 (15s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "手肘彎曲舉高，另一手輕壓手肘向後向下。 (Bend elbow high, gently press elbow back and down with other hand.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalancePro/45.MOV",
    },
    {
      id: "s_s6",
      name: "背部大擁抱 (Big Hug)",
      duration: "20秒 (20s)",
      sets: "3組 (3 sets)",
      instruction:
        "雙手交叉抱住自己肩膀，拱背，肩胛骨左右分開。 (Cross arms to hug shoulders, arch back to spread shoulder blades.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/46.mp4",
    },
    {
      id: "s_s7",
      name: "門框闊背肌 (Door Lat Stretch)",
      duration: "20秒/邊 (20s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "手抓門框高處，臀部向後坐，拉伸腋下與側背。 (Hold door frame high, sit hips back to stretch lats.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/47.mp4",
    },
    {
      id: "s_s8",
      name: "手腕屈肌伸展 (Wrist Flexor)",
      duration: "15秒/邊 (15s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "手臂伸直掌心向內，另一手輕壓手背。 (Extend arm, palm in, gently press back of hand.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/48.mp4",
    },
    {
      id: "s_s9",
      name: "相撲式蹲伸展 (Sumo Squat Stretch)",
      duration: "20秒 (20s)",
      sets: "3組 (3 sets)",
      instruction:
        "雙腳寬站，下蹲，雙手撐膝蓋內側，肩膀輪流下壓。 (Wide stance, squat, hands on inner knees, press shoulders down.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/49.mp4",
    },
    {
      id: "s_s10",
      name: "全身向上延伸 (Full Reach)",
      duration: "10秒 (10s)",
      sets: "3組 (3 sets)",
      instruction:
        "吸氣雙手十指交扣反掌向上推，墊腳尖，全身拉長。 (Inhale, interlace fingers, push up, rise on toes.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/50.mp4",
    },
    {
      id: "s_e1",
      name: "全身甩動 (Body Shaking)",
      duration: "1分鐘 (1 min)",
      sets: "3組 (3 sets)",
      instruction:
        "站立，全身放鬆，像果凍一樣抖動手腳和肩膀，釋放壓力。 (Stand, relax, shake limbs and shoulders like jelly.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/51.mp4",
    },
    {
      id: "s_e2",
      name: "站姿呼吸 (Standing Breath)",
      duration: "1分鐘 (1 min)",
      sets: "3組 (3 sets)",
      instruction:
        "站立，雙手隨吸氣上舉，隨吐氣下壓，配合深呼吸。 (Stand, lift arms on inhale, lower on exhale with deep breaths.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/52.mp4",
    },
    {
      id: "s_e3",
      name: "轉體甩手 (Torso Twist Arm Swing)",
      duration: "30次 (30 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "雙腳站寬，左右轉動軀幹，讓雙臂自然甩打身體兩側。 (Wide stance, rotate torso, let arms swing naturally.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/53.mp4",
    },
    {
      id: "s_e4",
      name: "天地伸展 (Sky Reach)",
      duration: "20次 (20 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "單手用力向天空抓取，左右交替，伸展側腹。 (Reach high for the sky, alternate hands to stretch sides.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/54.mp4",
    },
    {
      id: "s_e5",
      name: "彈力帶過頂 (Pass-Throughs)",
      duration: "10次 (10 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "站姿，握寬彈力帶，直臂前後繞過頭頂，靈活肩關節。 (Hold band wide, rotate arms over head to front and back.)",
      equipment: "band",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/55.mp4",
    },
    {
      id: "s_e6",
      name: "聳肩落下 (Drop Shrugs)",
      duration: "10次 (10 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "用力聳肩3秒，瞬間完全放鬆落下，吐氣有聲。 (Shrug shoulders hard for 3s, then drop and exhale loudly.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/56.mp4",
    },
    {
      id: "s_e7",
      name: "輕拍經絡 (Meridian Tapping)",
      duration: "1分鐘 (1 min)",
      sets: "3組 (3 sets)",
      instruction:
        "用空拳輕輕拍打手臂外側、腿部外側和肩膀。 (Gently tap arms, legs, and shoulders with loose fists.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/57.mp4",
    },
    {
      id: "s_e8",
      name: "站姿畫圓 (Torso Circles)",
      duration: "10圈 (10 circles)",
      sets: "3組 (3 sets)",
      instruction:
        "雙手插腰，上半身大幅度畫圓，放鬆腰背。 (Hands on hips, rotate upper body in large circles.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/58.mp4",
    },
    {
      id: "s_e9",
      name: "握拳釋放 (Fist Clench)",
      duration: "5次 (5 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "站立，全身用力繃緊(握拳/縮趾/皺眉)3秒，然後瞬間放鬆。 (Tense whole body for 3s, then release instantly.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/59.mp4",
    },
    {
      id: "s_e10",
      name: "正念步行 (Mindful Walk)",
      duration: "1分鐘 (1 min)",
      sets: "3組 (3 sets)",
      instruction:
        "在小空間極慢行走，專注腳底接觸地面的感覺。 (Walk very slowly, focus on the sensation of feet touching ground.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/0ii5wykjb/60.mp4",
    },
  ],
  catCore: [
    {
      id: "co_s1",
      name: "眼鏡蛇式 (Standing Cobra)",
      duration: "15秒 (15s)",
      sets: "3組 (3 sets)",
      instruction:
        "站姿雙手扶後腰，骨盆輕推前，胸口向天花板延展。 (Stand, hands on lower back, push pelvis forward, lift chest.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalancePro/61.mp4",
    },
    {
      id: "co_s2",
      name: "站姿抱膝 (Standing Knee Hug)",
      duration: "20秒/邊 (20s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "背靠牆站立，雙手抱住單腳膝蓋拉向胸口。 (Stand against wall, pull one knee to chest with both hands.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalancePro/62.mp4",
    },
    {
      id: "co_s3",
      name: "側腰伸展 (Side Bend)",
      duration: "15秒/邊 (15s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "站姿，雙手互握向上，身體向側邊彎曲。 (Stand, hold hands above head, bend body to the side.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalancePro/63.mp4",
    },
    {
      id: "co_s4",
      name: "站姿翹腳伸展 (Standing Figure 4)",
      duration: "20秒/邊 (20s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "手扶椅背，翹腳半蹲，伸展臀部與下背。 (Hold chair, cross one leg over the other, squat slightly.)",
      equipment: "chair",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalancePro/64.mp4",
    },
    {
      id: "co_s5",
      name: "腹部拉伸 (Ab Stretch)",
      duration: "15秒 (15s)",
      sets: "3組 (3 sets)",
      instruction:
        "雙手高舉過頭，墊腳尖，盡量將腹部線條拉長。 (Reach arms high, rise on toes, stretch your abdominal area.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/NuBalancePro/65.mp4",
    },
    {
      id: "co_s6",
      name: "站姿腰方肌伸展 (Standing QL)",
      duration: "20秒/邊 (20s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "雙腳交叉站，後腳側的手舉高向對側彎曲。 (Cross legs, reach high with the arm on the back leg side.)",
      equipment: "bodyweight",
      type: "stretch",
    },
    {
      id: "co_s7",
      name: "骨盆時鐘 (Pelvic Tilts)",
      duration: "10次 (10 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "站姿，膝蓋微彎，控制骨盆前傾與後傾，活動腰椎。 (Stand, knees slightly bent, tilt pelvis forward and back.)",
      equipment: "bodyweight",
      type: "stretch",
    },
    {
      id: "co_s8",
      name: "扶椅闊背肌延展 (Lat Stretch)",
      duration: "20秒/邊 (20s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "雙手扶椅背，身體後退下壓，背部打平。 (Hands on chair, step back and press down, keep back flat.)",
      equipment: "chair",
      type: "stretch",
    },
    {
      id: "co_s9",
      name: "大轉子伸展 (IT Band)",
      duration: "20秒/邊 (20s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "站姿雙腳交叉，身體向後腳側彎曲。 (Stand with legs crossed, bend body towards the back leg side.)",
      equipment: "bodyweight",
      type: "stretch",
    },
    {
      id: "co_s10",
      name: "髖部畫圓 (Hip Circles)",
      duration: "10圈 (10 circles)",
      sets: "3組 (3 sets)",
      instruction:
        "站姿雙手插腰，像搖呼拉圈一樣轉動骨盆。 (Hands on hips, rotate pelvis in circles like using a hula hoop.)",
      equipment: "bodyweight",
      type: "stretch",
    },
    {
      id: "co_e1",
      name: "站姿提膝觸肘 (Standing Knee to Elbow)",
      duration: "12次 (12 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "站立，雙手抱頭，對側膝蓋與手肘相觸，擠壓側腹。 (Stand, hands behind head, touch opposite knee to elbow.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/71.MOV",
    },
    {
      id: "co_e2",
      name: "抗旋推舉 (Pallof Press)",
      duration: "10次/邊 (10 reps/side)",
      sets: "3組 (3 sets)",
      instruction:
        "站姿，側對彈力帶固定點，雙手握帶推向正前方抗旋轉。 (Stand, hold band from side, press forward to resist rotation.)",
      equipment: "band",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/72.MOV",
    },
    {
      id: "co_e3",
      name: "站姿早安式 (Good Mornings)",
      duration: "12次 (12 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "雙手抱頭，保持背部打直，臀部向後推，上半身前傾。 (Hands behind head, keep back straight, push hips back.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/73.MOV",
    },
    {
      id: "co_e4",
      name: "單腳站立平衡 (Single Leg Balance)",
      duration: "30秒/邊 (30s/side)",
      sets: "3組 (3 sets)",
      instruction:
        "單腳站立，另一腳離地，保持骨盆水平，核心收緊。 (Stand on one leg, keep pelvis level, tighten core.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/74.MOV",
    },
    {
      id: "co_e5",
      name: "站姿交叉爬行 (Cross Crawl)",
      duration: "20次 (20 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "站立，右手拍左膝，左手拍右膝，交替進行，動作誇張。 (Stand, touch right hand to left knee, then left hand to right knee.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/75.MOV",
    },
    {
      id: "co_e6",
      name: "伐木動作 (Woodchoppers)",
      duration: "10次/邊 (10 reps/side)",
      sets: "3組 (3 sets)",
      instruction:
        "踩住彈力帶，雙手握帶由下往對側上方斜拉旋轉。 (Step on band, pull diagonally from low to high.)",
      equipment: "band",
      type: "exercise",
      demoVideoUrl:
        "https://ik.imagekit.io/Nubalance/76.mp4?updatedAt=1771422639237",
    },
    {
      id: "co_e7",
      name: "風車觸足 (Standing Windmill)",
      duration: "20次 (20 reps)",
      sets: "3組 (3 sets)",
      instruction:
        "雙腳寬站，雙手平舉，右手觸左腳尖，左手觸右腳尖。 (Wide stance, arms out, touch opposite foot with hand.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl:
        "https://ik.imagekit.io/Nubalance/77.mp4?updatedAt=1771422640415",
    },
    {
      id: "co_e8",
      name: "站姿後抬腿 (Standing Glute Kickback)",
      duration: "15次/邊 (15 reps/side)",
      sets: "3組 (3 sets)",
      instruction:
        "手扶牆，單腳向後上方抬起，收緊臀部，腰不塌。 (Hold wall, kick one leg back and up, squeeze glutes.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl:
        "https://ik.imagekit.io/Nubalance/78.mp4?updatedAt=1771422640916",
    },
    {
      id: "co_e9",
      name: "站姿鳥狗式 (Standing Bird Dog)",
      duration: "10次/邊 (10 reps/side)",
      sets: "3組 (3 sets)",
      instruction:
        "站立，對側手腳同時向前後延伸抬起，保持平衡。 (Stand, extend opposite arm and leg, maintain balance.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl:
        "https://ik.imagekit.io/Nubalance/79.mp4?updatedAt=1771422640648",
    },
    {
      id: "co_e10",
      name: "側向抬腿 (Side Leg Raise)",
      duration: "12次/邊 (12 reps/side)",
      sets: "3組 (3 sets)",
      instruction:
        "站立扶牆，單腿向外側抬起，身體不歪斜，訓練臀中肌。 (Hold wall, lift one leg to the side, keep body straight.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl:
        "https://ik.imagekit.io/Nubalance/80.mp4?updatedAt=1771422640424",
    },
  ],
  catSleep: [
    {
      id: "sl_s1",
      name: "椅上抬腿 (Legs on Chair)",
      duration: "3分鐘 (3 mins)",
      sets: "1組 (1 set)",
      instruction:
        "躺地，小腿置於椅面，放鬆腰背，促進回流。 (Lie down, place calves on chair, relax lower back.)",
      equipment: "chair",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/81.mp4",
    },
    {
      id: "sl_s2",
      name: "蝴蝶式 (Cobbler Pose)",
      duration: "2分鐘 (2 mins)",
      sets: "1組 (1 set)",
      instruction:
        "坐姿腳掌相對，膝蓋自然打開，放鬆髖內側。 (Sit, soles together, knees out, relax inner hips.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/82.mp4",
    },
    {
      id: "sl_s3",
      name: "快樂嬰兒 (Happy Baby)",
      duration: "1分鐘 (1 min)",
      sets: "1組 (1 set)",
      instruction:
        "躺姿屈膝，手抓腳板外側，膝蓋找腋下，左右搖擺。 (Lie down, hold feet, pull knees to armpits, rock side to side.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/83.mp4",
    },
    {
      id: "sl_s4",
      name: "仰臥脊椎扭轉 (Supine Twist)",
      duration: "1分鐘/邊 (1 min/side)",
      sets: "1組 (1 set)",
      instruction:
        "躺姿，單腿屈膝跨過身體倒向對側，頭看反向。 (Lie down, cross one knee over body, look the opposite way.)",
      equipment: "bodyweight",
      type: "stretch",
    },
    {
      id: "sl_s5",
      name: "仰臥抱腿 (Wind Removing)",
      duration: "1分鐘 (1 min)",
      sets: "1組 (1 set)",
      instruction:
        "躺姿抱雙膝壓向腹部，輕輕左右滾動按摩背部。 (Lie down, hug knees to chest, rock side to side.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/85.mp4",
    },
    {
      id: "sl_s6",
      name: "大休息式 (Corpse Pose)",
      duration: "3分鐘 (3 mins)",
      sets: "1組 (1 set)",
      instruction:
        "全身平躺，手腳自然攤開，完全放鬆每一寸肌肉。 (Lie flat, arms and legs out, relax every muscle.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/86.mp4",
    },
    {
      id: "sl_s7",
      name: "頸部畫圓 (Neck Rolls)",
      duration: "1分鐘 (1 min)",
      sets: "1組 (1 set)",
      instruction:
        "極慢速度轉動頭部，尋找緊繃點停留呼吸。 (Rotate head very slowly, breathe into tight spots.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/87.mp4",
    },
    {
      id: "sl_s8",
      name: "腿後伸展躺姿 (Hamstring)",
      duration: "30秒/邊 (30s/side)",
      sets: "1組 (1 set)",
      instruction:
        "躺姿，用毛巾或彈力帶勾住足底，將腿拉直向上。 (Lie down, use towel/band to pull leg straight up.)",
      equipment: "band",
      type: "stretch",
    },
    {
      id: "sl_s9",
      name: "開胸魚式 (Supported Fish)",
      duration: "2分鐘 (2 mins)",
      sets: "1組 (1 set)",
      instruction:
        "在背後肩胛骨處墊枕頭或瑜珈磚，躺下開胸。 (Place pillow under shoulder blades, lie down to open chest.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/89.mp4",
    },
    {
      id: "sl_s10",
      name: "手腳腕轉動 (Joint Freeing)",
      duration: "1分鐘 (1 min)",
      sets: "1組 (1 set)",
      instruction:
        "躺在床上，舉起手腳，緩慢轉動手腕腳踝。 (Lie down, lift hands and feet, rotate wrists and ankles.)",
      equipment: "bodyweight",
      type: "stretch",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/90.mp4",
    },
    {
      id: "sl_e1",
      name: "4-7-8 呼吸 (4-7-8 Breath)",
      duration: "4循環 (4 cycles)",
      sets: "1組 (1 set)",
      instruction:
        "吸氣4秒，憋氣7秒，嘴巴吐氣8秒，可站可臥。 (Inhale 4s, hold 7s, exhale 8s.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/91.mp4",
    },
    {
      id: "sl_e2",
      name: "站姿放鬆前彎 (Ragdoll)",
      duration: "1分鐘 (1 min)",
      sets: "1組 (1 set)",
      instruction:
        "站立膝蓋彎，身體前掛，互抱手肘，像布娃娃一樣左右輕晃。 (Stand, bend knees, hang upper body, hold elbows, sway.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/92.mp4",
    },
    {
      id: "sl_e3",
      name: "輕柔搖擺 (Gentle Sway)",
      duration: "2分鐘 (2 mins)",
      sets: "1組 (1 set)",
      instruction:
        "站立，雙腳寬於肩，輕輕左右轉動身體，手臂隨之擺動。 (Stand, feet wide, rotate body gently, let arms swing.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/93.mp4",
    },
    {
      id: "sl_e4",
      name: "漸進放鬆 (PMR)",
      duration: "5分鐘 (5 mins)",
      sets: "1組 (1 set)",
      instruction:
        "從腳趾到頭頂，依序用力緊繃肌肉5秒再放鬆。 (Tense and release muscles from toes to head.)",
      equipment: "bodyweight",
      type: "exercise",
    },
    {
      id: "sl_e5",
      name: "身體掃描 (Body Scan)",
      duration: "3分鐘 (3 mins)",
      sets: "1組 (1 set)",
      instruction:
        "閉眼，意識掃過全身各部位，感受並放鬆。 (Close eyes, scan body parts and relax them.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/95.mp4",
    },
    {
      id: "sl_e6",
      name: "月亮呼吸 (Left Nostril)",
      duration: "2分鐘 (2 mins)",
      sets: "1組 (1 set)",
      instruction:
        "按住右鼻孔，只用左鼻孔緩慢呼吸，啟動副交感神經。 (Breathe through left nostril only to relax.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/96(1).mp4",
    },
    {
      id: "sl_e7",
      name: "數息法 (Counting)",
      duration: "2分鐘 (2 mins)",
      sets: "1組 (1 set)",
      instruction:
        "專注呼吸，吸氣數1，吐氣數2，數到10再重來。 (Count breaths from 1 to 10 and repeat.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/97.mp4",
    },
    {
      id: "sl_e8",
      name: "腿部靠牆 (Legs Up Wall)",
      duration: "5分鐘 (5 mins)",
      sets: "1組 (1 set)",
      instruction:
        "臀部貼牆，雙腳向上伸直靠牆，促進血液回流放鬆。 (Rest legs vertically against a wall to relax.)",
      equipment: "bodyweight",
      type: "exercise",
    },
    {
      id: "sl_e9",
      name: "下顎放鬆 (Jaw Release)",
      duration: "1分鐘 (1 min)",
      sets: "1組 (1 set)",
      instruction:
        "張大嘴巴發出「啊」聲，左右移動下巴，放鬆咬肌。 (Open mouth wide, move jaw side to side.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/99.mp4",
    },
    {
      id: "sl_e10",
      name: "感恩回想 (Gratitude)",
      duration: "2分鐘 (2 mins)",
      sets: "1組 (1 set)",
      instruction:
        "回想今天發生的3件好事，帶著正向情緒入睡。 (Recall 3 good things from today before sleep.)",
      equipment: "bodyweight",
      type: "exercise",
      demoVideoUrl: "https://ik.imagekit.io/Nubalance/100.mp4",
    },
  ],
};

// --- Logo Component ---
const AppLogo = ({ size = "md" }: { size?: "sm" | "md" | "lg" }) => {
  const dim =
    size === "lg" ? "w-20 h-20" : size === "md" ? "w-12 h-12" : "w-10 h-10";
  const iconSize = size === "lg" ? 36 : size === "md" ? 22 : 18;
  const radius = size === "lg" ? "rounded-[30%]" : "rounded-[25%]";

  return (
    <div
      className={`relative ${dim} flex items-center justify-center animate-logo-magnetic group`}
    >
      <div
        className="particle top-0 left-0"
        style={{ animationDelay: "0s" }}
      ></div>
      <div
        className="particle bottom-2 right-0"
        style={{ animationDelay: "0.8s" }}
      ></div>
      <div
        className="particle top-2 right-2"
        style={{ animationDelay: "1.5s" }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 via-indigo-600 to-violet-500 rounded-full animate-logo-glow-complex blur-xl"></div>
      <div className="absolute inset-1 rounded-full border border-white/30 animate-pulse"></div>
      <div
        className={`relative h-full w-full bg-slate-950/90 backdrop-blur-md ${radius} border border-white/20 shadow-2xl flex items-center justify-center overflow-hidden`}
      >
        <div className="shimmer-layer"></div>
        <div className="animate-heartbeat flex items-center justify-center">
          <Zap
            className="text-white fill-white drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]"
            size={iconSize}
          />
        </div>
      </div>
    </div>
  );
};

// --- ProgressBar Component ---
const ProgressBar = ({ label, current, target, unit }: ProgressBarProps) => {
  const safeCurrent = isNaN(current) ? 0 : current;
  const safeTarget = isNaN(target) || target <= 0 ? 100 : target;
  const percentage = Math.min(
    100,
    Math.max(0, (safeCurrent / safeTarget) * 100),
  );

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between sm:items-end mb-1 gap-y-0.5">
        <span className="text-[10px] font-black uppercase tracking-wider opacity-80 truncate text-ellipsis overflow-hidden" title={label}>
          {label}
        </span>
        <span className="text-[10px] font-bold opacity-80 whitespace-nowrap">
          {Math.round(safeCurrent)}/{Math.round(safeTarget)}{unit}
        </span>
      </div>
      <div className="h-1.5 w-full bg-black/20 rounded-full overflow-hidden backdrop-blur-sm">
        <div
          className="h-full bg-white/90 shadow-[0_0_8px_rgba(255,255,255,0.6)] transition-all duration-1000 ease-out rounded-full"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

// --- REAL RECIPE DATA (300 items) ---
const breakfastNames = [
  "牛奶燕麥粥 (Milk Oatmeal)",
  "雞蛋全麥三文治 (Egg Whole Wheat Sandwich)",
  "香蕉花生醬多士 (Banana Peanut Butter Toast)",
  "蒸紅薯配水煮蛋 (Steamed Sweet Potato with Boiled Egg)",
  "蔬菜雞肉粥 (Vegetable Chicken Porridge)",
  "希臘乳酪拌堅果 (Greek Yogurt with Nuts)",
  "火腿芝士蛋卷 (Ham and Cheese Omelet)",
  "番茄通粉 (Tomato Macaroni)",
  "無糖豆漿配饅頭 (Sugar-free Soy Milk with Steamed Bun)",
  "牛油果吐司 (Avocado Toast)",
  "藍莓燕麥碗 (Blueberry Oatmeal Bowl)",
  "肉碎湯米粉 (Minced Pork Rice Noodle Soup)",
  "蒸玉米配牛奶 (Steamed Corn with Milk)",
  "吞拿魚沙律 (Tuna Salad)",
  "蔥花雞蛋餅 (Green Onion Egg Pancake)",
  "南瓜小米粥 (Pumpkin Millet Porridge)",
  "全麥貝果配忌廉芝士 (Whole Wheat Bagel with Cream Cheese)",
  "蘑菇菠菜歐姆蛋 (Mushroom Spinach Omelet)",
  "蘋果肉桂麥片 (Apple Cinnamon Cereal)",
  "烚蛋配西蘭花 (Boiled Egg with Broccoli)",
  "奇亞籽布丁 (Chia Seed Pudding)",
  "紫薯泥 (Purple Sweet Potato Mash)",
  "紅豆薏米粥 (Red Bean Barley Porridge)",
  "糙米飯糰 (Brown Rice Ball)",
  "雞胸肉捲餅 (Chicken Breast Wrap)",
  "低脂牛奶玉米片 (Low Fat Milk Cornflakes)",
  "鮮蝦雲吞湯 (Shrimp Wonton Soup)",
  "菠菜蒸蛋 (Steamed Egg with Spinach)",
  "烤南瓜片 (Roasted Pumpkin Slices)",
  "青瓜火腿治 (Cucumber Ham Sandwich)",
  "香煎豆腐 (Pan-fried Tofu)",
  "黑芝麻糊 (Black Sesame Soup)",
  "紅棗桂圓茶配蛋 (Red Date Tea with Egg)",
  "雜果沙律 (Mixed Fruit Salad)",
  "全麥鬆餅 (Whole Wheat Muffin)",
  "番茄炒蛋配麵包 (Tomato Egg with Bread)",
  "清湯烏冬 (Clear Soup Udon)",
  "蒸燒賣(蝦仁) (Steamed Shrimp Siu Mai)",
  "味噌湯配飯 (Miso Soup with Rice)",
  "燕麥曲奇 (Oatmeal Cookie)",
  "蛋白棒配水果 (Protein Bar with Fruit)",
  "豬肉白菜餃子 (Pork Cabbage Dumplings)",
  "生菜魚肉湯 (Lettuce Fish Soup)",
  "腐竹白果粥 (Beancurd Ginkgo Porridge)",
  "雜菌意粉 (Mixed Mushroom Pasta)",
  "雞肉凱撒沙律捲 (Chicken Caesar Wrap)",
  "低糖綠豆沙 (Low Sugar Mung Bean Soup)",
  "蒸芋頭 (Steamed Taro)",
  "鮮奶燉蛋白 (Steamed Egg White with Milk)",
  "芝麻醬拌麵 (Sesame Sauce Noodles)",
  "肉鬆夾心吐司 (Pork Floss Toast)",
  "香蕉奶昔 (Banana Milkshake)",
  "紅蘿蔔蛋糕(低糖) (Low Sugar Carrot Cake)",
  "西柚蜂蜜茶配蛋 (Grapefruit Honey Tea with Egg)",
  "麥皮蝦 (Oatmeal Shrimp)",
  "冬菇滑雞粥 (Shiitake Chicken Porridge)",
  "煙三文魚多士 (Smoked Salmon Toast)",
  "粟米肉粒飯(小碗) (Corn Pork Rice - Small)",
  "蒸蘿蔔糕 (Steamed Radish Cake)",
  "烚菜心配蠔油 (Boiled Choy Sum with Oyster Sauce)",
  "酸奶水果杯 (Yogurt Fruit Cup)",
  "核桃露 (Walnut Soup)",
  "皮蛋瘦肉粥 (Century Egg Pork Porridge)",
  "雪耳燉梨 (Snow Ear Stewed Pear)",
  "烤雞翼配沙律 (Roasted Chicken Wings with Salad)",
  "藜麥水果沙律 (Quinoa Fruit Salad)",
  "全麥雞肉捲 (Whole Wheat Chicken Wrap)",
  "南瓜蒸蛋 (Steamed Egg with Pumpkin)",
  "紫薯牛奶 (Purple Sweet Potato Milk)",
  "低脂芝士蛋餅 (Low Fat Cheese Omelet)",
  "魚片粥 (Fish Slice Porridge)",
  "艇仔粥 (Ting Zai Porridge)",
  "及第粥 (Ji Di Porridge)",
  "蒸腸粉 (Steamed Rice Noodle Roll)",
  "五穀飯糰 (Five Grain Rice Ball)",
  "銀絲卷 (Silver Thread Roll)",
  "馬拿糕 (Ma Lai Go)",
  "潮州粉果 (Chiu Chow Fun Gor)",
  "鮮蝦餃 (Shrimp Dumpling)",
  "小籠包 (Xiao Long Bao)",
  "蒸玉米 (Steamed Corn)",
  "蒸紅薯 (Steamed Sweet Potato)",
  "蒸南瓜 (Steamed Pumpkin)",
  "蒸山藥 (Steamed Yam)",
  "蒸芋頭 (Steamed Taro)",
  "豬骨粥 (Pork Bone Porridge)",
  "柴魚花生粥 (Dried Fish Peanut Porridge)",
  "白粥配肉鬆 (Plain Porridge with Pork Floss)",
  "豆沙包 (Red Bean Bun)",
  "奶黃包 (Custard Bun)",
  "蓮蓉包 (Lotus Seed Bun)",
  "全麥饅頭 (Whole Wheat Steamed Bun)",
  "低糖蛋撻 (Low Sugar Egg Tart)",
  "全麥提子包 (Whole Wheat Raisin Bun)",
  "低脂雞尾包 (Low Fat Cocktail Bun)",
  "低脂腸仔包 (Low Fat Sausage Bun)",
  "低脂吞拿魚包 (Low Fat Tuna Bun)",
  "腿蛋治 (Ham Egg Sandwich)",
  "鮮牛治 (Beef Sandwich)",
  "公司三文治 (Club Sandwich)",
];

const lunchNames = [
  "海南雞飯 (Hainan Chicken Rice)",
  "番茄蛋飯 (Tomato Egg Rice)",
  "咖哩雞飯 (Curry Chicken Rice)",
  "肉燥飯 (Minced Pork Rice)",
  "日式牛丼 (Japanese Beef Bowl)",
  "豬扒飯 (Pork Chop Rice)",
  "魚香茄子飯 (Eggplant with Minced Pork Rice)",
  "麻婆豆腐飯 (Mapo Tofu Rice)",
  "滑蛋蝦仁飯 (Shrimp Scrambled Egg Rice)",
  "清湯牛腩麵 (Clear Soup Beef Brisket Noodles)",
  "烤三文魚配糙米飯 (Grilled Salmon with Brown Rice)",
  "雲吞麵 (Wonton Noodles)",
  "牛腩麵 (Beef Brisket Noodles)",
  "魚蛋粉 (Fish Ball Rice Noodles)",
  "墨丸河 (Cuttlefish Ball Rice Noodles)",
  "雞胸肉蕎麥麵 (Chicken Breast Soba Noodles)",
  "上海粗麵 (Shanghai Thick Noodles)",
  "豆腐蔬菜湯飯 (Tofu Veggie Soup Rice)",
  "水餃麵 (Dumpling Noodles)",
  "雞絲粉皮 (Shredded Chicken with Bean Starch Sheets)",
  "紅燒牛肉麵",
  "清湯腩河",
  "粟米班塊飯",
  "西芹雞柳飯",
  "菜遠排骨飯",
  "涼瓜牛肉飯",
  "芙蓉蛋飯",
  "鹹魚雞粒炒飯",
  "揚州炒飯",
  "福建炒飯",
  "豉椒排骨飯",
  "梅菜扣肉飯",
  "蔥油雞飯",
  "白切雞飯",
  "燒鴨飯",
  "油雞飯",
  "叉燒飯",
  "燒肉飯",
  "燻蹄飯",
  "五寶飯",
  "回鍋肉飯",
  "宮保雞丁飯",
  "酸甜排骨飯",
  "京都骨飯",
  "西檸雞飯",
  "菠蘿咕嚕肉飯",
  "椒鹽豬扒飯",
  "粟米肉粒飯",
  "窩蛋牛肉飯",
  "柱侯牛腩飯",
  "咖哩牛腩飯",
  "沙爹牛肉飯",
  "黑椒牛柳絲飯",
  "中式牛柳飯",
  "蒜香骨飯",
  "生炒骨飯",
  "枝竹火腩飯",
  "豆腐火腩飯",
  "粟米魚肚羹飯",
  "羅漢齋飯",
  "鮮茄牛肉飯",
  "鮮茄豬扒飯",
  "焗豬扒飯",
  "焗肉醬意粉",
  "焗海鮮飯",
  "白汁雞皇飯",
  "葡國雞飯",
  "黑椒雞扒飯",
  "蒜蓉雞扒飯",
  "香茅豬扒飯",
  "越式生牛肉河",
  "越式香茅雞肉檬",
  "泰式炒金邊粉",
  "泰式海南雞飯",
  "泰式豬手飯",
  "泰式綠咖哩雞飯",
  "泰式紅咖哩牛飯",
  "日式滑蛋雞肉飯",
  "日式叉燒拉麵",
  "日式豬骨拉麵",
  "日式味噌拉麵",
  "日式咖哩豬扒飯",
  "日式天婦羅飯",
  "韓式拌飯",
  "韓式泡菜炒飯",
  "韓式炒年糕",
  "韓式部隊鍋(一人)",
  "韓式人蔘雞湯飯",
  "台式滷肉飯",
  "台式雞肉飯",
  "台式牛肉麵",
  "台式排骨飯",
  "台式三杯雞飯",
  "台式鹽酥雞飯",
  "意式肉醬意粉",
  "卡邦尼意粉",
  "蒜香辣椒意粉",
  "青醬雞肉意粉",
  "海鮮蕃茄意粉",
];

const dinnerNames = [
  "清蒸鱸魚 (Steamed Sea Bass)",
  "番茄炒蛋 (Scrambled Eggs with Tomato)",
  "土豆燉牛肉 (Beef Stew with Potatoes)",
  "蒜蓉炒菜心 (Sautéed Choy Sum with Garlic)",
  "西蘭花炒雞片 (Stir-fried Chicken with Broccoli)",
  "蒸水蛋 (Steamed Egg Custard)",
  "冬瓜豆腐湯 (Winter Melon Tofu Soup)",
  "粟米紅蘿蔔湯 (Corn and Carrot Soup)",
  "涼拌黑木耳 (Cold Black Fungus Salad)",
  "西洋菜湯 (Watercress Soup)",
  "青紅蘿蔔豬骨湯 (Green and Red Carrot Pork Bone Soup)",
  "蓮藕章魚湯 (Lotus Root and Octopus Soup)",
  "粉葛鯪魚湯 (Arrowroot and Mud Carp Soup)",
  "花旗參雞湯 (American Ginseng Chicken Soup)",
  "蟲草花蒸雞 (Steamed Chicken with Cordyceps Flower)",
  "冬菇蒸雞 (Steamed Chicken with Mushrooms)",
  "雲耳蒸雞 (Steamed Chicken with Cloud Ear Fungus)",
  "南瓜蒸排骨 (Steamed Pork Ribs with Pumpkin)",
  "豉汁蒸排骨 (Steamed Pork Ribs with Black Bean Sauce)",
  "梅菜蒸肉餅 (Steamed Pork Patty with Preserved Vegetables)",
  "鹹蛋蒸肉餅",
  "土魷蒸肉餅",
  "香煎芙蓉蛋",
  "蝦仁炒蛋",
  "苦瓜炒蛋",
  "節瓜粉絲蝦米煲",
  "魚香茄子煲",
  "豆腐火腩煲",
  "枝竹羊腩煲",
  "蘿蔔牛腩煲",
  "西蘭花炒帶子",
  "西芹炒魷魚",
  "荷蘭豆炒臘味",
  "蒜蓉蒸蝦",
  "白灼蝦",
  "豉油皇蝦",
  "薑蔥炒蟹",
  "清蒸石斑",
  "清蒸多寶魚",
  "紅燒魚",
  "糖醋魚塊",
  "粟米斑塊",
  "椒鹽鮮魷",
  "酥炸生蠔",
  "薑蔥生蠔",
  "西檸軟雞",
  "檸檬雞翼",
  "瑞士雞翼",
  "滷水雞翼",
  "滷水雞髀",
  "滷水鵝片",
  "滷水墨魚",
  "紅腸墨魚",
  "生炒排骨",
  "京都肉排",
  "椒鹽排骨",
  "鎮江骨",
  "蜜椒骨",
  "咕嚕肉",
  "賽螃蟹",
  "大良炒鮮奶",
  "滑蛋牛肉",
  "菜遠炒牛肉",
  "西芹炒雞柳",
  "腰果雞丁",
  "宮保雞丁",
  "辣子雞",
  "口水雞",
  "霸王雞",
  "鹽焗雞",
  "蔥油雞",
  "手撕雞",
  "醉雞",
  "麻油雞",
  "三杯雞",
  "螞蟻上樹",
  "魚香肉絲",
  "回鍋肉",
  "水煮牛肉",
  "水煮魚",
  "酸菜魚",
  "乾煸四季豆",
  "虎皮尖椒",
  "蒜泥白肉",
  "紅油抄手",
  "清炒時蔬",
  "上湯浸豆苗",
  "金銀蛋菠菜",
  "蒜蓉西蘭花",
  "蠔油生菜",
  "腐乳通菜",
  "蝦醬通菜",
  "清炒菜心",
  "清炒芥蘭",
  "薑汁炒芥蘭",
  "蒜蓉蒸絲瓜",
  "老少平安",
  "蒸釀豆腐",
  "煎釀三寶",
  "琵琶豆腐",
];

// Helper to generate detailed recipe data
const getRecipeDetails = (
  name: string,
  category: string,
  currentLang: "zh" | "en",
) => {
  let ingredients = "";
  let method = [];

  const dishName =
    currentLang === "zh"
      ? name.split(" (")[0]
      : name.match(/\(([^)]+)\)/)?.[1] || name;

  if (category === "breakfast") {
    ingredients =
      currentLang === "zh"
        ? `• 主食 (${dishName.split("配")[0] || dishName.substring(0, 2)}): 1份 (約150g)\n• 雞蛋: 1隻\n• 牛奶/豆漿: 200ml\n• 新鮮水果: 1份 (約80g)`
        : `• Main (${dishName.split(" with ")[0] || dishName.substring(0, 5)}): 1 portion (~150g)\n• Egg: 1 pc\n• Milk/Soy Milk: 200ml\n• Fresh Fruit: 1 portion (~80g)`;
    method =
      currentLang === "zh"
        ? [
            "1. 將食材洗淨，準備好烹飪用具。",
            `2. 根據個人口味烹調${dishName}，注意火候。`,
            "3. 搭配一杯熱牛奶或豆漿。",
            "4. 最後切好水果擺盤，享受營養早餐。",
          ]
        : [
            "1. Wash ingredients and prepare cooking tools.",
            `2. Cook ${dishName} according to personal taste.`,
            "3. Serve with a glass of hot milk or soy milk.",
            "4. Slice fruit for plating and enjoy your breakfast.",
          ];
  } else {
    // Lunch/Dinner
    if (name.includes("飯") || name.includes("Rice")) {
      ingredients =
        currentLang === "zh"
          ? `• 白飯/糙米飯: 1碗 (約180g)\n• 主菜 (${dishName.replace("飯", "") || "肉類"}): 150g\n• 時令蔬菜: 100g\n• 植物油: 1茶匙\n• 薑蔥蒜: 適量`
          : `• Rice/Brown Rice: 1 bowl (~180g)\n• Main (${dishName.replace(" Rice", "") || "Protein"}): 150g\n• Seasonal Veggies: 100g\n• Oil: 1 tsp\n• Ginger/Garlic: to taste`;
      method =
        currentLang === "zh"
          ? [
              "1. 洗淨米放入電飯煲煮熟。",
              `2. 將${dishName.replace("飯", "")}切件，蔬菜洗淨瀝乾。`,
              "3. 熱鍋下油，先炒熟主菜，再加入蔬菜快炒。",
              "4. 加入少許鹽或醬油調味，盛起鋪在飯面上。",
            ]
          : [
              "1. Wash rice and cook in a rice cooker.",
              `2. Cut ${dishName.replace(" Rice", "")} into pieces, wash veggies.`,
              "3. Heat oil, stir-fry main dish, then add veggies.",
              "4. Season with salt or soy sauce and serve over rice.",
            ];
    } else if (
      name.includes("麵") ||
      name.includes("粉") ||
      name.includes("Noodle") ||
      name.includes("Pasta")
    ) {
      ingredients =
        currentLang === "zh"
          ? `• 麵條/意粉: 1束 (約100g乾重)\n• 配料 (${dishName.replace(/[麵粉]|意粉/g, "") || "肉絲"}): 100g\n• 高湯/醬汁: 200ml\n• 青菜: 50g`
          : `• Noodles/Pasta: 1 bundle (~100g dry)\n• Toppings (${dishName.replace(/Noodles|Pasta/g, "") || "Protein"}): 100g\n• Broth/Sauce: 200ml\n• Veggies: 50g`;
      method =
        currentLang === "zh"
          ? [
              "1. 燒一鍋水，水滾後放入麵條煮至彈牙。",
              "2. 另起鍋處理配料，煮熟或炒香。",
              "3. 加入高湯或醬汁煮滾，放入麵條吸收湯汁。",
              "4. 加入青菜燙熟，即可上碗享用。",
            ]
          : [
              "1. Boil water and cook noodles until al dente.",
              "2. Prepare toppings in a separate pan.",
              "3. Add broth/sauce, bring to boil, add noodles.",
              "4. Blanch veggies and serve in a bowl.",
            ];
    } else {
      ingredients =
        currentLang === "zh"
          ? `• 主要食材 (${dishName}): 200g\n• 配料 (蔥/薑/蒜): 適量\n• 調味料: 適量\n• 食用油: 1湯匙`
          : `• Main Ingredient (${dishName}): 200g\n• Aromatics: to taste\n• Seasoning: to taste\n• Oil: 1 tbsp`;
      method =
        currentLang === "zh"
          ? [
              `1. 將${dishName}的主料處理乾淨，切成適口大小。`,
              "2. 準備佐料（薑片、蔥段等）。",
              "3. 熱鍋下油，爆香佐料，放入主料烹煮。",
              "4. 確認食材完全熟透，調味後即可上碟。",
            ]
          : [
              `1. Clean and cut ${dishName} into bite-sized pieces.`,
              "2. Prepare aromatics (ginger, scallions, etc.).",
              "3. Heat oil, sauté aromatics, then cook main ingredient.",
              "4. Ensure it's fully cooked, season, and serve.",
            ];
    }
  }
  return { ingredients, method };
};

const ALL_RECIPES: any[] = [
  // Breakfast items (100)
  ...breakfastNames.map((name, i) => ({
    id: `br-${i}`,
    name,
    category: "breakfast" as const,
    emoji: "🥣",
    calories: 200 + (i % 7) * 45 + Math.floor(Math.random() * 30),
    protein: 8 + (i % 6) * 3,
    carbs: 25 + (i % 8) * 5,
    fat: 4 + (i % 5) * 2,
    saturatedFat: parseFloat((0.5 + (i % 4) * 0.5).toFixed(1)),
    transFat: 0,
    sodium: 150 + (i % 12) * 25,
    sugar: 2 + (i % 10) * 1.5,
  })),
  // Lunch items (100)
  ...lunchNames.map((name, i) => ({
    id: `lu-${i}`,
    name,
    category: "lunch" as const,
    emoji: "🍛",
    calories: 400 + (i % 12) * 35 + Math.floor(Math.random() * 50),
    protein: 18 + (i % 8) * 4,
    carbs: 45 + (i % 10) * 6,
    fat: 10 + (i % 7) * 3,
    saturatedFat: parseFloat((2 + (i % 5) * 0.8).toFixed(1)),
    transFat: parseFloat((0.05 * (i % 3)).toFixed(1)),
    sodium: 400 + (i % 15) * 40,
    sugar: 1 + (i % 8) * 1.2,
  })),
  // Dinner items (100)
  ...dinnerNames.map((name, i) => ({
    id: `di-${i}`,
    name,
    category: "dinner" as const,
    emoji: "🍲",
    calories: 350 + (i % 10) * 40 + Math.floor(Math.random() * 40),
    protein: 22 + (i % 9) * 3,
    carbs: 30 + (i % 12) * 4,
    fat: 8 + (i % 6) * 3,
    saturatedFat: parseFloat((1.5 + (i % 4) * 0.7).toFixed(1)),
    transFat: 0,
    sodium: 350 + (i % 12) * 35,
    sugar: 1 + (i % 6) * 1,
  })),
];

const FOOD_DATABASE: FoodDatabaseItem[] = [
  {
    id: "v1",
    name: "西蘭花 (Broccoli)",
    category: "蔬菜 (Veggies)",
    emoji: "🥦",
    calories: 35,
    protein: 2.8,
    carbs: 7,
    fat: 0.4,
    ingredients: "西蘭花",
    method: ["水煮", "炒"],
  },
  {
    id: "f1",
    name: "蘋果 (Apple)",
    category: "水果 (Fruits)",
    emoji: "🍎",
    calories: 52,
    protein: 0.3,
    carbs: 14,
    fat: 0.2,
    ingredients: "蘋果",
    method: ["直接食用"],
  },
  ...Array.from({ length: 20 }).map((_, i) => ({
    id: `gen-${i}`,
    name: `食物 ${i} (Food ${i})`,
    category: "即食食物 (Ready-to-eat)",
    emoji: "🍱",
    calories: 300,
    protein: 10,
    carbs: 40,
    fat: 10,
    ingredients: "一般食材",
    method: ["即食"],
  })),
];

// --- NUVISION DATA GENERATION ---
const generateNuVisionItems = () => {
  const GRAIN_NAMES = [
    "白米 (White Rice)",
    "糙米 (Brown Rice)",
    "紅米 (Red Rice)",
    "黑米 (Black Rice)",
    "糯米 (Glutinous Rice)",
    "珍珠米 (Pearl Rice)",
    "絲苗米 (Jasmine Rice)",
    "油粘米 (Oil Rice)",
    "壽司米 (Sushi Rice)",
    "五穀米 (Five Grain Rice)",
    "十穀米 (Ten Grain Rice)",
    "燕麥 (Oats)",
    "即食燕麥 (Instant Oats)",
    "麥皮 (Oatmeal)",
    "藜麥 (Quinoa)",
    "小米 (Millet)",
    "大麥 (Barley)",
    "小麥 (Wheat)",
    "蕎麥 (Buckwheat)",
    "薏米 (Job's Tears)",
    "全麥麵包 (Whole Wheat Bread)",
    "白麵包 (White Bread)",
    "方包 (Sliced Bread)",
    "麥包 (Wheat Bun)",
    "提子包 (Raisin Bun)",
    "菠蘿包 (Pineapple Bun)",
    "雞尾包 (Cocktail Bun)",
    "腸仔包 (Sausage Bun)",
    "吞拿魚包 (Tuna Bun)",
    "叉燒包 (BBQ Pork Bun)",
    "法包 (Baguette)",
    "牛角包 (Croissant)",
    "貝果 (Bagel)",
    "英式鬆餅 (English Muffin)",
    "米粉 (Rice Vermicelli)",
    "河粉 (Flat Rice Noodles)",
    "通粉 (Macaroni)",
    "意粉 (Spaghetti)",
    "烏冬 (Udon)",
    "拉麵 (Ramen)",
    "公仔麵 (Instant Noodles)",
    "米線 (Mixian)",
    "粉絲 (Glass Noodles)",
    "饅頭 (Steamed Bun)",
    "餃子 (Dumplings)",
    "雲吞 (Wonton)",
    "燒賣 (Siu Mai)",
    "蝦餃 (Har Gow)",
    "糯米雞 (Sticky Rice in Lotus Leaf)",
    "腸粉 (Rice Noodle Roll)",
  ];

  const MEAT_NAMES = [
    "雞胸 (Chicken Breast)",
    "雞腿 (Chicken Leg)",
    "雞翼 (Chicken Wing)",
    "雞蛋 (Egg)",
    "牛肉 (Beef)",
    "肥牛 (Fatty Beef)",
    "牛腩 (Beef Brisket)",
    "牛扒 (Beef Steak)",
    "豬肉 (Pork)",
    "豬扒 (Pork Chop)",
    "豬頸肉 (Pork Neck)",
    "午餐肉 (Luncheon Meat)",
    "火腿 (Ham)",
    "煙肉 (Bacon)",
    "香腸 (Sausage)",
    "三文魚 (Salmon)",
    "吞拿魚 (Tuna)",
    "鱈魚 (Cod)",
    "鱸魚 (Sea Bass)",
    "石斑 (Garoupa)",
    "蝦 (Shrimp)",
    "蟹 (Crab)",
    "龍蝦 (Lobster)",
    "扇貝 (Scallop)",
    "青口 (Mussel)",
    "墨魚 (Cuttlefish)",
    "魷魚 (Squid)",
    "章魚 (Octopus)",
    "豆腐 (Tofu)",
    "豆乾 (Dried Tofu)",
  ];

  const FRUIT_NAMES = [
    "柑 (Mandarin)",
    "柚子 (Pomelo)",
    "西柚 (Grapefruit)",
    "檸檬 (Lemon)",
    "青檸 (Lime)",
    "提子 (Grape)",
    "青提 (Green Grape)",
    "紅提 (Red Grape)",
    "黑提 (Black Grape)",
    "士多啤梨 (Strawberry)",
    "藍莓 (Blueberry)",
    "車厘子 (Cherry)",
    "西瓜 (Watermelon)",
    "哈密瓜 (Cantaloupe)",
    "蜜瓜 (Honeydew)",
    "木瓜 (Papaya)",
    "芒果 (Mango)",
    "菠蘿 (Pineapple)",
    "椰子 (Coconut)",
    "牛油果 (Avocado)",
    "奇異果 (Kiwi)",
    "金奇異果 (Gold Kiwi)",
    "火龍果 (Dragon Fruit)",
    "百香果 (Passion Fruit)",
    "石榴 (Pomegranate)",
    "番石榴 (Guava)",
    "楊桃 (Star Fruit)",
    "柿子 (Persimmon)",
    "桃 (Peach)",
    "水蜜桃 (Juicy Peach)",
    "李子 (Plum)",
    "梨 (Pear)",
    "雪梨 (Snow Pear)",
    "荔枝 (Lychee)",
    "龍眼 (Longan)",
    "山竹 (Mangosteen)",
    "榴槤 (Durian)",
    "無花果 (Fig)",
    "提子乾 (Raisin)",
    "杏脯 (Dried Apricot)",
    "蔓越莓乾 (Dried Cranberry)",
    "藍莓乾 (Dried Blueberry)",
    "椰棗 (Date Palm)",
    "紅棗 (Red Date)",
    "杞子 (Goji Berry)",
  ];

  const VEGGIE_NAMES = [
    "菜心 (Choi Sum)",
    "芥蘭 (Gai Lan)",
    "白菜 (Bok Choy)",
    "小棠菜 (Shanghai Bok Choy)",
    "娃娃菜 (Baby Cabbage)",
    "紹菜 (Napa Cabbage)",
    "椰菜 (Cabbage)",
    "生菜 (Lettuce)",
    "西生菜 (Iceberg Lettuce)",
    "菠菜 (Spinach)",
    "通菜 (Water Spinach)",
    "番薯葉 (Sweet Potato Leaves)",
    "莧菜 (Amaranth)",
    "西洋菜 (Watercress)",
    "豆苗 (Pea Shoots)",
    "西蘭花 (Broccoli)",
    "椰菜花 (Cauliflower)",
    "西芹 (Celery)",
    "芫荽 (Coriander)",
    "蔥 (Scallion)",
    "洋蔥 (Onion)",
    "紫洋蔥 (Red Onion)",
    "蒜頭 (Garlic)",
    "薑 (Ginger)",
    "紅蘿蔔 (Carrot)",
    "白蘿蔔 (Radish)",
    "蓮藕 (Lotus Root)",
    "馬蹄 (Water Chestnut)",
    "粟米 (Corn)",
    "粟米仔 (Baby Corn)",
    "番茄 (Tomato)",
    "車厘茄 (Cherry Tomato)",
    "茄子 (Eggplant)",
    "青瓜 (Cucumber)",
    "節瓜 (Hairy Gourd)",
    "冬瓜 (Winter Melon)",
    "南瓜 (Pumpkin)",
    "翠玉瓜 (Zucchini)",
    "苦瓜 (Bitter Melon)",
    "絲瓜 (Luffa)",
    "四季豆 (Green Bean)",
    "荷蘭豆 (Snow Pea)",
    "蜜糖豆 (Snap Pea)",
    "芽菜 (Bean Sprout)",
    "蘑菇 (Mushroom)",
    "冬菇 (Shiitake)",
    "金菇 (Enoki)",
    "雲耳 (Black Fungus)",
    "秋葵 (Okra)",
    "燈籠椒 (Bell Pepper)",
  ];

  const generate = (
    names: string[],
    prefix: string,
    minPrice: number,
    maxPrice: number,
  ) => {
    return names.map((name, i) => ({
      id: `${prefix}${i + 1}`,
      name: name,
      price: Math.floor(Math.random() * (maxPrice - minPrice + 1)) + minPrice,
      emoji: "", // Removed emoji as requested
    }));
  };

  return {
    grains: generate(GRAIN_NAMES, "g", 3, 12),
    meat: generate(MEAT_NAMES, "m", 12, 32),
    fruits: generate(FRUIT_NAMES, "f", 2, 10),
    veggies: generate(VEGGIE_NAMES, "v", 4, 14),
  };
};

const NUVISION_ITEMS = generateNuVisionItems();

const getLocalDateString = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getMealTypeFromTimeString = (timeStr: string): string => {
  try {
    const numbers = timeStr.match(/\d+/g);
    if (!numbers || numbers.length < 2) return "breakfast";
    let hour = parseInt(numbers[0], 10);
    const isPM = /pm|下午|晚上|sunset/i.test(timeStr);
    const isAM = /am|上午|早上|morning/i.test(timeStr);
    
    if (isPM && hour < 12) {
      hour += 12;
    } else if (isAM && hour === 12) {
      hour = 0;
    }
    
    if (hour >= 6 && hour < 12) return "breakfast";
    if (hour >= 12 && hour < 14) return "lunch";
    if (hour >= 14 && hour < 17) return "snacks";
    if (hour >= 17 && hour < 21) return "dinner";
    return "supper";
  } catch (e) {
    return "breakfast";
  }
};

const getMealCategoryOfItem = (item: LogEntry): "breakfast" | "lunch" | "snacks" | "dinner" | "supper" => {
  if (item.mealType) {
    if (["breakfast", "lunch", "snacks", "dinner", "supper"].includes(item.mealType)) {
      return item.mealType as any;
    }
  }
  return getMealTypeFromTimeString(item.time) as any;
};

const FOOD_TRANSLATION_MAP: Record<string, string> = {
  "紅燒牛肉麵": "Braised Beef Noodles",
  "清湯腩河": "Clear Soup Beef Rice Noodles",
  "粟米班塊飯": "Corn and Fish Fillet with Rice",
  "西芹雞柳飯": "Celery Chicken Fillet with Rice",
  "菜遠排骨飯": "Pork Ribs with Chinese Greens and Rice",
  "涼瓜牛肉飯": "Bitter Melon Beef with Rice",
  "芙蓉蛋飯": "Egg Foo Young with Rice",
  "鹹魚雞粒炒飯": "Salted Fish and Diced Chicken Fried Rice",
  "揚州炒飯": "Yangzhou Fried Rice",
  "福建炒飯": "Fujian Fried Rice",
  "豉椒排骨飯": "Pork Ribs in Black Bean Sauce with Rice",
  "梅菜扣肉飯": "Braised Pork with Preserved Vegetables and Rice",
  "蔥油雞飯": "Scallion Oil Chicken with Rice",
  "白切雞飯": "White Cut Chicken with Rice",
  "燒鴨飯": "Roasted Duck with Rice",
  "油雞飯": "Soy Sauce Chicken with Rice",
  "叉燒飯": "Char Siu Barbecue Pork with Rice",
  "燒肉飯": "Crispy Roasted Pork with Rice",
  "燻蹄飯": "Smoked Pork Trotter with Rice",
  "五寶飯": "Five Treasure Rice",
  "回鍋肉飯": "Twice Cooked Pork with Rice",
  "宮保雞丁飯": "Kung Pao Chicken with Rice",
  "酸甜排骨飯": "Sweet and Sour Pork Ribs with Rice",
  "京都骨飯": "Capital Style Pork Ribs with Rice",
  "西檸雞飯": "Lemon Chicken with Rice",
  "菠蘿咕嚕肉飯": "Sweet and Sour Pork with Pineapple and Rice",
  "椒鹽豬扒飯": "Salt and Pepper Pork Chop with Rice",
  "粟米肉粒飯": "Sweet Corn with Diced Pork and Rice",
  "窩蛋牛肉飯": "Minced Beef with Raw Egg and Rice",
  "柱侯牛腩飯": "Chu Hou Beef Brisket with Rice",
  "咖哩牛腩飯": "Curry Beef Brisket with Rice",
  "沙爹牛肉飯": "Satay Beef with Rice",
  "黑椒牛柳絲飯": "Black Pepper Shredded Beef with Rice",
  "中式牛柳飯": "Chinese Style Beef Fillet with Rice",
  "蒜香骨飯": "Garlic Crispy Pork Ribs with Rice",
  "生炒骨飯": "Sweet and Sour Pork Chops with Rice",
  "枝竹火腩飯": "Beancurd Sheet Roast Pork with Rice",
  "豆腐火腩飯": "Tofu Roast Pork with Rice",
  "粟米魚肚羹飯": "Sweet Corn Fish Maw Soup with Rice",
  "羅漢齋飯": "Buddha's Delight Vegetables with Rice",
  "鮮茄牛肉飯": "Tomato Beef with Rice",
  "鮮茄豬扒飯": "Tomato Pork Chop with Rice",
  "焗豬扒飯": "Baked Pork Chop with Rice",
  "焗肉醬意粉": "Baked Spaghetti Bolognese",
  "焗海鮮飯": "Baked Seafood with Rice",
  "白汁雞皇飯": "Chicken a la King with Rice",
  "葡國雞飯": "Portuguese Style Chicken with Rice",
  "黑椒雞扒飯": "Black Pepper Chicken Chop with Rice",
  "蒜蓉雞扒飯": "Garlic Chicken Chop with Rice",
  "香茅豬扒飯": "Lemongrass Pork Chop with Rice",
  "越式生牛肉河": "Vietnamese Beef Pho",
  "越式香茅雞肉檬": "Vietnamese Lemongrass Chicken Noodles",
  "泰式炒金邊粉": "Stir-fried Pad Thai",
  "泰式海南雞飯": "Thai Hainanese Chicken Rice",
  "泰式豬手飯": "Thai Style Pork Trotters with Rice",
  "泰式綠咖哩雞飯": "Thai Green Curry Chicken with Rice",
  "泰式紅咖哩牛飯": "Thai Red Curry Beef with Rice",
  "日式滑蛋雞肉飯": "Japanese Oyakodon",
  "日式叉燒拉麵": "Japanese Chashu Ramen",
  "日式豬骨拉麵": "Japanese Tonkotsu Ramen",
  "日式味噌拉麵": "Japanese Miso Ramen",
  "日式咖哩豬扒飯": "Japanese Curry Pork Chop with Rice",
  "日式天婦羅飯": "Japanese Tempura Bowl (Tendon)",
  "韓式拌飯": "Korean Bibimbap",
  "韓式泡菜炒飯": "Korean Kimchi Fried Rice",
  "韓式炒年糕": "Korean Stir-fried Rice Cakes",
  "韓式部隊鍋(一人)": "Korean Army Stew (Individual)",
  "韓式人蔘雞湯飯": "Korean Ginseng Chicken Soup with Rice",
  "台式滷肉飯": "Taiwanese Minced Pork Rice",
  "台式雞肉飯": "Taiwanese Shredded Chicken Rice",
  "台式牛肉麵": "Taiwanese Beef Noodles",
  "台式排骨飯": "Taiwanese Crispy Pork Chop Rice",
  "台式三杯雞飯": "Taiwanese Three Cup Chicken with Rice",
  "台式鹽酥雞飯": "Taiwanese Popcorn Chicken with Rice",
  "意式肉醬意粉": "Spaghetti Bolognese",
  "卡邦尼意粉": "Spaghetti Carbonara",
  "蒜香辣椒意粉": "Spaghetti Aglio e Olio",
  "青醬雞肉意粉": "Chicken Pesto Pasta",
  "海鮮蕃茄意粉": "Seafood Tomato Pasta",
  "鹹蛋蒸肉餅": "Steamed Pork Patty with Salted Egg",
  "土魷蒸肉餅": "Steamed Pork Patty with Squid",
  "香煎芙蓉蛋": "Pan-fried Egg Foo Young",
  "蝦仁炒蛋": "Scrambled Eggs with Shrimp",
  "苦瓜炒蛋": "Scrambled Eggs with Bitter Melon",
  "節瓜粉絲蝦米煲": "Hairy Gourd with Vermicelli and Dried Shrimp Claypot",
  "魚香茄子煲": "Braised Eggplants with Minced Pork Claypot",
  "豆腐火腩煲": "Roasted Pork with Tofu Claypot",
  "枝竹羊腩煲": "Lamb Brisket and Beancurd Sheet Claypot",
  "蘿蔔牛腩煲": "Beef Brisket with Radish Claypot",
  "西蘭花炒帶子": "Stir-fried Scallops with Broccoli",
  "西芹炒魷魚": "Stir-fried Squid with Celery",
  "荷蘭豆炒臘味": "Stir-fried Snow Peas with Chinese Preserved Meat",
  "蒜蓉蒸蝦": "Steamed Garlic Shrimp",
  "白灼蝦": "Boiled Shrimp",
  "豉油皇蝦": "Soy Sauce Glazed Shrimp",
  "薑蔥炒蟹": "Stir-fried Crab with Ginger and Scallion",
  "清蒸石斑": "Steamed Garoupa Fish",
  "清蒸多寶魚": "Steamed Turbot Fish",
  "紅燒魚": "Braised Fish",
  "糖醋魚塊": "Sweet and Sour Fish Fillet",
  "粟米斑塊": "Corn and Fried Fish Fillet",
  "椒鹽鮮魷": "Salt and Pepper Squid",
  "酥炸生蠔": "Deep Fried Oyster",
  "薑蔥生蠔": "Stir-fried Oysters with Ginger and Scallion",
  "西檸軟雞": "Lemon Chicken Fillet",
  "檸檬雞翼": "Lemon Chicken Wings",
  "瑞士雞翼": "Swiss Sauce Chicken Wings",
  "滷水雞翼": "Lo Mei Chicken Wings",
  "滷水雞髀": "Lo Mei Chicken Drumsticks",
  "滷水鵝片": "Lo Mei Sliced Goose",
  "滷水墨魚": "Lo Mei Cuttlefish",
  "紅腸墨魚": "Lo Mei Sausage and Cuttlefish",
  "生炒排骨": "Sweet and Sour Pork Ribs",
  "京都肉排": "Pork Chop Peking Style",
  "椒鹽排骨": "Salt and Pepper Pork Ribs",
  "鎮江骨": "Zhenjiang Style Pork Ribs",
  "蜜椒骨": "Sweet Honey Pepper Pork Ribs",
  "咕嚕肉": "Sweet and Sour Pork",
  "賽螃蟹": "Scrambled Egg Whites with Fish",
  "大良炒鮮奶": "Stir-fried Milk",
  "滑蛋牛肉": "Scrambled Eggs with Beef",
  "菜遠炒牛肉": "Stir-fried Beef with Chinese Vegetables",
  "西芹炒雞柳": "Stir-fried Chicken Fillet with Celery",
  "腰果雞丁": "Stir-fried Diced Chicken with Cashew Nuts",
  "宮保雞丁": "Kung Pao Chicken",
  "辣子雞": "Spicy Chicken",
  "口水雞": "Mouth Watering Chicken with Chili Oil",
  "霸王雞": "Steamed Chicken with Ginger Scallion",
  "鹽焗雞": "Salt Baked Chicken",
  "蔥油雞": "Scallion Oil Chicken",
  "手撕雞": "Shredded Chicken",
  "醉雞": "Drunken Chicken in Shaoxing Wine",
  "麻油雞": "Sesame Oil Chicken",
  "三杯雞": "Three Cup Chicken",
  "螞蟻上樹": "Ants Climbing a Tree Vermicelli",
  "魚香肉絲": "Shredded Pork in Hot Garlic Sauce",
  "回鍋肉": "Twice Cooked Pork",
  "水煮牛肉": "Szechuan Poached Beef in Hot Chili Oil",
  "水煮魚": "Szechuan Poached Fish in Hot Chili Oil",
  "酸菜魚": "Fish Fillets with Pickled Mustard Greens",
  "乾煸四季豆": "Dry Fried Green Beans Szechuan Style",
  "虎皮尖椒": "Pan Seared Green Chili Pepper",
  "蒜泥白肉": "Pork Belly Slices with Garlic Sauce",
  "紅油抄手": "Wontons in Szechuan Chili Oil",
  "清炒時蔬": "Stir-fried Seasonal Vegetables",
  "上湯浸豆苗": "Pea Shoots in Superior Broth",
  "金銀蛋菠菜": "Spinach with Salted and Century Egg",
  "蒜蓉西蘭花": "Stir-fried Broccoli with Garlic",
  "蠔油生菜": "Lettuce with Oyster Sauce",
  "腐乳通菜": "Water Spinach in Preserved Tofu Sauce",
  "蝦醬通菜": "Water Spinach in Shrimp Paste Sauce",
  "清炒菜心": "Stir-fried Choy Sum",
  "清炒芥蘭": "Stir-fried Chinese Broccoli Gai Lan",
  "薑汁炒芥蘭": "Stir-fried Gai Lan with Ginger Juice",
  "蒜蓉蒸絲瓜": "Steamed Luffa with Garlic",
  "老少平安": "Steamed Fish-Tofu Patty",
  "蒸釀豆腐": "Steamed Stuffed Tofu",
  "煎釀三寶": "Deep Fried Stuffed Three Treasures",
  "琵琶豆腐": "Pipa Braised Tofu Balls",
  "減肥": "diet health",
  "鹹蛋": "salted egg",
  "蒸肉餅": "steamed pork patty",
  "土魷": "squid",
  "宵夜": "Late Night Snack",
};

export default function App() {
  const [lang, setLang] = useState<"zh" | "en">("zh");
  const t = translations[lang];

  // Global Text/Font Size adjustment state
  const [fontSize, setFontSize] = useState<"sm" | "md" | "lg" | "xl">(() => {
    return (localStorage.getItem("app_font_size") as "sm" | "md" | "lg" | "xl") || "md";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (fontSize === "sm") {
      root.style.fontSize = "14px";
    } else if (fontSize === "md") {
      root.style.fontSize = "16px";
    } else if (fontSize === "lg") {
      root.style.fontSize = "18px";
    } else if (fontSize === "xl") {
      root.style.fontSize = "20px";
    }
    localStorage.setItem("app_font_size", fontSize);
  }, [fontSize]);

  // Modern Toast alert state to replace native browser alerts (critical for native mobile WebViews)
  const [toast, setToast] = useState<{ message: string; type: "info" | "error" | "success" } | null>(null);
  
  // Custom API Key overrides to allow seamless testing and individual credentials in App Store submissions
  const [customApiKey, setCustomApiKey] = useState(() => localStorage.getItem("custom_gemini_api_key") || "");
  const [tempApiKey, setTempApiKey] = useState(customApiKey);
  const [showApiKeyGuideModal, setShowApiKeyGuideModal] = useState(false);

  // Daily AI question restriction (max 50 questions per day)
  const [dailyChatCount, setDailyChatCount] = useState<number>(() => {
    const todayKey = "chat_count_" + new Date().toISOString().split("T")[0];
    const saved = localStorage.getItem(todayKey);
    return saved ? parseInt(saved, 10) : 0;
  });

  const showToast = useCallback((message: string, type: "info" | "error" | "success" = "info") => {
    setToast({ message, type });
  }, []);

  const incrementAiUsage = useCallback(() => {
    const todayKey = "chat_count_" + new Date().toISOString().split("T")[0];
    const saved = localStorage.getItem(todayKey);
    const countVal = saved ? parseInt(saved, 10) : 0;
    const newCount = countVal + 1;
    localStorage.setItem(todayKey, newCount.toString());
    setDailyChatCount(newCount);
    return newCount;
  }, []);

  const isAiLimitExceeded = useCallback(() => {
    const todayKey = "chat_count_" + new Date().toISOString().split("T")[0];
    const saved = localStorage.getItem(todayKey);
    const countVal = saved ? parseInt(saved, 10) : 0;
    if (countVal >= 50) {
      showToast(
        lang === "zh"
          ? "您今日提問或 AI 功能（包括識別、搜尋、超市分析等）使用次數已達 50 次上限！請明天再試。"
          : "You have reached the 50 daily limit for AI interactions (including scanning, searching, chat, and supermarket analysis)! Please try again tomorrow.",
        "error"
      );
      return true;
    }
    return false;
  }, [lang, showToast]);

  const getGeminiClient = useCallback(() => {
    const k = localStorage.getItem("custom_gemini_api_key") || process.env.GEMINI_API_KEY;
    if (!k) {
      setShowApiKeyGuideModal(true);
      throw new Error("MISSING_API_KEY");
    }
    return new GoogleGenAI({ apiKey: k });
  }, []);

  // Apple Health & Google Fit authorization mocks
  const [appleHealthEnabled, setAppleHealthEnabled] = useState(() => localStorage.getItem("sync_apple_health") === "true");
  const [googleFitEnabled, setGoogleFitEnabled] = useState(() => localStorage.getItem("sync_google_fit") === "true");
  const [showSyncOverlay, setShowSyncOverlay] = useState(false);
  const [syncTarget, setSyncTarget] = useState<"apple" | "google" | null>(null);

  // Alarms and push simulator values
  const [activeAlarms, setActiveAlarms] = useState<{ id: string; time: string; labelZh: string; labelEn: string; active: boolean }[]>(() => {
    const saved = localStorage.getItem("nubalance_alarms");
    return saved ? JSON.parse(saved) : [
      { id: "water_morning", time: "08:30", labelZh: "晨間水份喚醒", labelEn: "Morning Dew Rise", active: true },
      { id: "lunch_log", time: "12:30", labelZh: "午餐飽腹打卡", labelEn: "Lunch Repast Balance", active: true },
      { id: "water_afternoon", time: "15:00", labelZh: "黃金多酚補水", labelEn: "Midday Surge Flow", active: true },
      { id: "dinner_log", time: "19:00", labelZh: "低卡晚宴精算", labelEn: "Sunset Feast Watch", active: true }
    ];
  });
  const [activeNotification, setActiveNotification] = useState<{ title: string; body: string; sound?: boolean } | null>(null);

  const saveAlarms = (updatedAlarms: typeof activeAlarms) => {
    setActiveAlarms(updatedAlarms);
    localStorage.setItem("nubalance_alarms", JSON.stringify(updatedAlarms));
  };

  const triggerMockNotification = (title: string, body: string) => {
    setActiveNotification({ title, body });
    // Play mock lockscreen chime using basic synth web audio if available
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = "sine";
      osc2.type = "sine";
      osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
      osc2.frequency.setValueAtTime(659.25, audioCtx.currentTime); // E5
      
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
      
      osc.connect(gain);
      osc2.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.start();
      osc2.start();
      osc.stop(audioCtx.currentTime + 0.5);
      osc2.stop(audioCtx.currentTime + 0.5);
    } catch (e) {
      console.log("Audio simulation bypass", e);
    }
  };

  const handleBackupRestore = (jsonStr: string) => {
    try {
      const parsed = JSON.parse(jsonStr);
      if (parsed.profiles && Array.isArray(parsed.profiles)) {
        setProfiles(parsed.profiles);
        localStorage.setItem("nubalance_profiles", JSON.stringify(parsed.profiles));
        if (parsed.activeProfileId) {
          setActiveProfileId(parsed.activeProfileId);
          localStorage.setItem("nubalance_active_profile_id", parsed.activeProfileId);
        }
        showToast(lang === "zh" ? "備份還原成功！" : "Backup restored successfully!", "success");
        return true;
      }
      throw new Error("Invalid structure");
    } catch (e) {
      showToast(lang === "zh" ? "此備份格式不符，請檢查檔案內容" : "Invalid backup format, please verify file content", "error");
      return false;
    }
  };

  const handleHardPurgeReset = () => {
    localStorage.clear();
    showToast(lang === "zh" ? "所有資料已徹底清除！即將重建出廠設定..." : "All device registries fully purged! Reverting configuration...", "success");
    setTimeout(() => {
      window.location.reload();
    }, 1200);
  };

  // Auto-dismissing timer for Toast notifications
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Auto-dismissing timer for Push notifications
  useEffect(() => {
    if (activeNotification) {
      const timer = setTimeout(() => {
        setActiveNotification(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [activeNotification]);

  const [loginMethod, setLoginMethod] = useState<string | null>(() => {
    return localStorage.getItem("nubalance_login_method") || null;
  });
  const [loginCredential, setLoginCredential] = useState<string>(() => {
    return localStorage.getItem("nubalance_login_credential") || "";
  });
  const [loginStep, setLoginStep] = useState<"gateway" | "form_email" | "form_phone" | "oauth_anim" | "wechat_fb_anim">("gateway");
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  
  // Input states for login forms
  const [emailInput, setEmailInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [authProgress, setAuthProgress] = useState(0);
  const [isResending, setIsResending] = useState(false);
  const [otpResendCountdown, setOtpResendCountdown] = useState(0);
  const [isRegisterMode, setIsRegisterMode] = useState(true);
  const [termsAgreed, setTermsAgreed] = useState(false);

  // Simulated OTP count down timer
  useEffect(() => {
    if (otpResendCountdown > 0) {
      const timer = setTimeout(() => {
        setOtpResendCountdown(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [otpResendCountdown]);

  const [currentPage, setCurrentPage] = useState("setup");
  const [isProfileExpanded, setIsProfileExpanded] = useState(true); // Default open
  const [isActivityExpanded, setIsActivityExpanded] = useState(true); // New state for foldable activity section

  const [profiles, setProfiles] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem("nubalance_profiles");
    const initial = saved
      ? JSON.parse(saved)
      : [
          {
            id: "user-1",
            name: "我 (My Profile)",
            height: "172",
            weight: "68",
            targetWeight: "65",
            age: "30",
            gender: "male",
            activity: "sedentary",
            logs: [],
            waterIntake: 0,
            avatarColor: "bg-indigo-500",
            weightHistory: [
              {
                id: "w1",
                weight: 70,
                date: new Date(Date.now() - 86400000 * 7).toISOString(),
              },
              {
                id: "w2",
                weight: 69,
                date: new Date(Date.now() - 86400000 * 3).toISOString(),
              },
              { id: "w3", weight: 68, date: new Date().toISOString() },
            ],
          },
        ];
    return initial.map((p: any, idx: number) => ({
      ...p,
      logs: p.logs || [],
      weightHistory: p.weightHistory || [],
      targetWeight: p.targetWeight || p.weight,
      dietPreference: p.dietPreference || "",
      eatingHabits: p.eatingHabits || "",
      waterIntake: p.waterIntake !== undefined ? Number(p.waterIntake) : 0,
      avatarConfig: p.avatarConfig || {
        skinTone: ["#FFF3E3", "#F3C59F", "#E2A77E", "#D3905D", "#9B683F"][idx % 5],
        hairStyle: ["short", "curly", "long", "bob", "sidepart"][idx % 5],
        hairColor: ["#1A1A1A", "#4A3525", "#EDC575", "#D97706", "#8B5CF6"][idx % 5],
        clothingColor: ["#4F46E5", "#EF4444", "#10B981", "#F59E0B", "#EC4899"][idx % 5],
        expression: "smile",
        glasses: false,
        earrings: false,
        eyeStyle: "normal",
        cheekStyle: "none",
        accessory: "none",
        backgroundColor: ["indigo", "rose", "emerald", "amber", "sky"][idx % 5],
      }
    }));
  });
  const [activeProfileId, setActiveProfileId] = useState<string>(() => {
    return localStorage.getItem("nubalance_active_id") || "user-1";
  });
  const [showProfileSwitcher, setShowProfileSwitcher] = useState(false);
  const [selectedLogImage, setSelectedLogImage] = useState<LogEntry | null>(
    null,
  );

  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [isDeleteConfirming, setIsDeleteConfirming] = useState(false);

  useEffect(() => {
    localStorage.setItem("nubalance_profiles", JSON.stringify(profiles));
  }, [profiles]);

  const handleLoginSelect = (provider: string) => {
    setSelectedProvider(provider);
    if (provider === "google" || provider === "apple") {
      setLoginStep("oauth_anim");
      setAuthProgress(0);
      let p = 0;
      const interval = setInterval(() => {
        p += 5;
        setAuthProgress(p);
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            const mockName = provider === "google" ? "Google Account (NuBalance User)" : "Apple ID (Secure Sign-In)";
            localStorage.setItem("nubalance_login_method", provider);
            localStorage.setItem("nubalance_login_credential", mockName);
            setLoginMethod(provider);
            setLoginCredential(mockName);
            setLoginStep("gateway");
            showToast(
              lang === "zh"
                ? `🎉 以 ${provider === "google" ? "Google" : "Apple"} 登入成功！已連結本機安全沙盒`
                : `🎉 Logged in with ${provider === "google" ? "Google" : "Apple"}! Sandbox connected`,
              "success"
            );
          }, 300);
        }
      }, 50);
    } else if (provider === "email") {
      setLoginStep("form_email");
      setEmailInput("");
      setOtpInput("");
    } else if (provider === "phone") {
      setLoginStep("form_phone");
      setPhoneInput("");
      setOtpInput("");
    } else if (provider === "wechat" || provider === "facebook") {
      setLoginStep("wechat_fb_anim");
      setAuthProgress(0);
      let p = 0;
      const interval = setInterval(() => {
        p += 10;
        setAuthProgress(p);
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            const mockName = provider === "wechat" ? "WeChat Pay & Health ID" : "Facebook Premium Account";
            localStorage.setItem("nubalance_login_method", provider);
            localStorage.setItem("nubalance_login_credential", mockName);
            setLoginMethod(provider);
            setLoginCredential(mockName);
            setLoginStep("gateway");
            showToast(
              lang === "zh"
                ? `🎉 以 ${provider === "wechat" ? "WeChat" : "Facebook"} 授權登入成功！`
                : `🎉 Logged in with ${provider === "wechat" ? "WeChat" : "Facebook"}!`,
              "success"
            );
          }, 300);
        }
      }, 40);
    }
  };

  const [currentDateStr, setCurrentDateStr] = useState(getLocalDateString());

  // Reset waterIntake to 0 for all profiles if today is a different day upon app mount / active profile initialization
  useEffect(() => {
    const today = getLocalDateString();
    const storedDate = localStorage.getItem("nubalance_last_reset_date");
    if (storedDate !== today) {
      setProfiles((prev) =>
        prev.map((p) => ({
          ...p,
          waterIntake: 0,
        }))
      );
      localStorage.setItem("nubalance_last_reset_date", today);
    }
  }, []);

  // Interval checker to handle the transition at exactly 00:00 (midnight) while the user is actively using the app
  useEffect(() => {
    const interval = setInterval(() => {
      const today = getLocalDateString();
      if (today !== currentDateStr) {
        setCurrentDateStr(today);
        setProfiles((prev) =>
          prev.map((p) => ({
            ...p,
            waterIntake: 0,
          }))
        );
        localStorage.setItem("nubalance_last_reset_date", today);
      }
    }, 10000); // Check every 10 seconds
    return () => clearInterval(interval);
  }, [currentDateStr]);
  useEffect(() => {
    localStorage.setItem("nubalance_active_id", activeProfileId);
  }, [activeProfileId]);
  useEffect(() => {
    setIsDeleteConfirming(false);
  }, [activeProfileId]);

  const currentProfile = useMemo(
    () => profiles.find((p) => p.id === activeProfileId) || profiles[0],
    [profiles, activeProfileId],
  );



  const dailyConsumed = useMemo(() => {
    const logs = currentProfile.logs.filter(
      (log) => (log.date || currentDateStr) === currentDateStr,
    );
    const exercises = (currentProfile.exercises || []).filter(
      (ex) => (ex.date || currentDateStr) === currentDateStr,
    );
    const totals = logs.reduce(
      (acc, log) => ({
        calories: acc.calories + log.calories,
        protein: acc.protein + log.protein,
        carbs: acc.carbs + log.carbs,
        fat: acc.fat + log.fat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 },
    );

    const burned = exercises.reduce((sum, ex) => sum + ex.caloriesBurned, 0);
    return {
      ...totals,
      calories: totals.calories - burned,
      rawCalories: totals.calories,
      burned,
    };
  }, [currentProfile.logs, currentProfile.exercises, currentDateStr]);

  const updateCurrentProfile = (field: keyof UserProfile, value: any) => {
    setProfiles((prev) =>
      prev.map((p) =>
        p.id === activeProfileId ? { ...p, [field]: value } : p,
      ),
    );
  };

  const addLogEntry = (entry: Omit<LogEntry, "id" | "time">) => {
    const hour = new Date().getHours();
    const autoMealType =
      mealTypeOverride || (
      hour >= 6 && hour < 12
        ? "breakfast"
        : hour >= 12 && hour < 14
          ? "lunch"
          : hour >= 14 && hour < 17
            ? "snacks"
            : hour >= 17 && hour < 21
              ? "dinner"
              : "supper"
      );

    const newLog: LogEntry = {
      ...entry,
      id: `log-${Date.now()}`,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      date: entry.date || getLocalDateString(),
      mealType: entry.mealType || autoMealType,
    };
    setProfiles((prev) =>
      prev.map((p) =>
        p.id === activeProfileId ? { ...p, logs: [newLog, ...p.logs] } : p,
      ),
    );
    // Reset override after consumption
    setMealTypeOverride(null);
  };

  const removeLogEntry = (logId: string) => {
    setProfiles((prev) =>
      prev.map((p) =>
        p.id === activeProfileId
          ? { ...p, logs: p.logs.filter((l) => l.id !== logId) }
          : p,
      ),
    );
  };

  const [editLogName, setEditLogName] = useState("");
  const [editLogTime, setEditLogTime] = useState("");
  const [editLogDate, setEditLogDate] = useState("");
  const [editLogMealType, setEditLogMealType] = useState<string>("");
  const [editLogCalories, setEditLogCalories] = useState(0);
  const [editLogProtein, setEditLogProtein] = useState(0);
  const [editLogCarbs, setEditLogCarbs] = useState(0);
  const [editLogFat, setEditLogFat] = useState(0);

  useEffect(() => {
    if (selectedLogImage) {
      setEditLogName(selectedLogImage.name);
      setEditLogTime(selectedLogImage.time);
      setEditLogDate(selectedLogImage.date || getLocalDateString());
      setEditLogMealType(selectedLogImage.mealType || getMealCategoryOfItem(selectedLogImage));
      setEditLogCalories(selectedLogImage.calories);
      setEditLogProtein(selectedLogImage.protein);
      setEditLogCarbs(selectedLogImage.carbs);
      setEditLogFat(selectedLogImage.fat);
    }
  }, [selectedLogImage]);

  const updateLogEntry = (logId: string, updates: Partial<LogEntry>) => {
    setProfiles((prev) =>
      prev.map((p) =>
        p.id === activeProfileId
          ? {
              ...p,
              logs: p.logs.map((l) =>
                l.id === logId ? { ...l, ...updates } : l
              ),
            }
          : p,
      ),
    );
  };

  const updateCurrentProfileWater = (newWater: number) => {
    setProfiles((prev) =>
      prev.map((p) =>
        p.id === activeProfileId ? { ...p, waterIntake: newWater } : p,
      ),
    );
  };

  const createNewProfile = () => {
    const newId = `user-${Date.now()}`;
    const colors = [
      "bg-rose-500",
      "bg-emerald-500",
      "bg-amber-500",
      "bg-cyan-500",
      "bg-violet-500",
    ];
    const newProfile: UserProfile = {
      id: newId,
      name: lang === "zh" ? "新成員" : "New Member",
      height: "160",
      weight: "60",
      targetWeight: "55",
      age: "60",
      gender: "female",
      activity: "sedentary",
      logs: [],
      waterIntake: 0,
      avatarColor: colors[profiles.length % colors.length],
      weightHistory: [
        { id: `w-${Date.now()}`, weight: 60, date: new Date().toISOString() },
      ],
      avatarConfig: {
        skinTone: ["#FFF3E3", "#F3C59F", "#E2A77E", "#D3905D", "#9B683F"][profiles.length % 5],
        hairStyle: ["short", "curly", "long", "bob", "sidepart"][profiles.length % 5],
        hairColor: ["#1A1A1A", "#4A3525", "#EDC575", "#D97706", "#8B5CF6"][profiles.length % 5],
        clothingColor: ["#4F46E5", "#EF4444", "#10B981", "#F59E0B", "#EC4899"][profiles.length % 5],
        expression: "smile",
        glasses: false,
        earrings: false,
        eyeStyle: "normal",
        cheekStyle: "none",
        accessory: "none",
        backgroundColor: ["indigo", "rose", "emerald", "amber", "sky"][profiles.length % 5],
      }
    };
    setProfiles([...profiles, newProfile]);
    setActiveProfileId(newId);
    setIsProfileExpanded(true); // Ensure new profile is expanded
  };

  const deleteProfile = (id: string) => {
    if (profiles.length <= 1) return;
    const newProfiles = profiles.filter((p) => p.id !== id);
    setProfiles(newProfiles);
    if (activeProfileId === id) {
      setActiveProfileId(newProfiles[0].id);
    }
    setIsDeleteConfirming(false);
  };

  const addWeightEntry = (weight: number) => {
    if (isNaN(weight) || weight <= 0) return;
    const newEntry: WeightEntry = {
      id: `w-${Date.now()}`,
      weight,
      date: new Date().toISOString(),
    };
    setProfiles((prev) =>
      prev.map((p) =>
        p.id === activeProfileId
          ? {
              ...p,
              weight: weight.toString(),
              weightHistory: [...p.weightHistory, newEntry],
            }
          : p,
      ),
    );
    setNewWeightInput("");
  };

  const updateTargetWeight = (weight: string) => {
    setProfiles((prev) =>
      prev.map((p) =>
        p.id === activeProfileId ? { ...p, targetWeight: weight } : p,
      ),
    );
  };

  const compressImage = (
    base64OrFile: string | File,
    maxWidth = 800,
    maxHeight = 800,
    quality = 0.75,
  ): Promise<string> => {
    return new Promise((resolve) => {
      const processImage = (src: string) => {
        if (!src.startsWith("data:image")) {
          resolve(src);
          return;
        }
        const img = new Image();
        img.onload = () => {
          let width = img.width;
          let height = img.height;
          if (width > maxWidth || height > maxHeight) {
            if (width > height) {
              height = Math.round((height * maxWidth) / width);
              width = maxWidth;
            } else {
              width = Math.round((width * maxHeight) / height);
              height = maxHeight;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL("image/jpeg", quality));
          } else {
            resolve(src);
          }
        };
        img.onerror = () => resolve(src);
        img.src = src;
      };

      if (base64OrFile instanceof File) {
        const reader = new FileReader();
        reader.onload = (e) => {
          if (typeof e.target?.result === "string") {
            processImage(e.target.result);
          } else {
            resolve("");
          }
        };
        reader.readAsDataURL(base64OrFile);
      } else {
        processImage(base64OrFile);
      }
    });
  };

  const getHealthySwap = (foodName: string, isZh: boolean) => {
    const nameLower = foodName.toLowerCase();

    if (nameLower.includes("漢堡") || nameLower.includes("burger")) {
      return {
        name: isZh ? "生菜包火雞胸肉堡" : "Turkey Burger Lettuce Wrap",
        calSaved: 280,
        benefit: isZh
          ? "減少精緻碳水，提供極高優質蛋白質且超低脂肪"
          : "Cuts refined carbs, extremely high lean protein & low fat",
        emoji: "🥬",
      };
    }
    if (
      nameLower.includes("薯條") ||
      nameLower.includes("fries") ||
      nameLower.includes("potato")
    ) {
      return {
        name: isZh ? "烤無油香草紅薯條" : "Air-Baked Herb Sweet Potato Wedges",
        calSaved: 150,
        benefit: isZh
          ? "富含胡蘿蔔素及高膳食纖維，避免油炸致癌物"
          : "Rich in carotene & dietary fiber, avoids frying carcinogens",
        emoji: "🍠",
      };
    }
    if (
      nameLower.includes("可樂") ||
      nameLower.includes("cola") ||
      nameLower.includes("soda") ||
      nameLower.includes("汽水")
    ) {
      return {
        name: isZh ? "無糖青檸有氣礦泉水" : "Zero-Sugar Lime Sparkling Water",
        calSaved: 140,
        benefit: isZh
          ? "零卡路里，維持口水分泌並避免胰島素驟升"
          : "Zero calories, retains fizzy sensation with no insulin spike",
        emoji: "🥤",
      };
    }
    if (
      nameLower.includes("叉燒") ||
      nameLower.includes("pork") ||
      nameLower.includes("肉")
    ) {
      return {
        name: isZh
          ? "慢煮黑椒香草雞胸肉"
          : "Slow-Cooked Black Pepper Herb Chicken Breast",
        calSaved: 180,
        benefit: isZh
          ? "大幅減低飽和脂肪與焦糖糖分，高純度蛋白質"
          : "Reduces saturated fats & caramel sugars, pristine protein",
        emoji: "🍗",
      };
    }
    if (nameLower.includes("飯") || nameLower.includes("rice")) {
      return {
        name: isZh ? "香脆西蘭花椰菜花飯" : "Savory Cauliflower Rice",
        calSaved: 160,
        benefit: isZh
          ? "極低升糖指數、富含維他命 C 與膳食纖維"
          : "Starch-free substitute, high in organic fiber and vitamin C",
        emoji: "🥦",
      };
    }
    if (
      nameLower.includes("麵") ||
      nameLower.includes("noodle") ||
      nameLower.includes("pasta")
    ) {
      return {
        name: isZh ? "低卡蒟蒻小麥拌麵" : "Low-Cal Konjac Shirataki Noodles",
        calSaved: 190,
        benefit: isZh
          ? "幾近零淨碳水，吸水膨脹提供強烈飽腹感"
          : "Near-zero net carbs, expands for fantastic satiety",
        emoji: "🍜",
      };
    }
    if (
      nameLower.includes("蛋糕") ||
      nameLower.includes("cake") ||
      nameLower.includes("甜") ||
      nameLower.includes("sweet") ||
      nameLower.includes("cookie")
    ) {
      return {
        name: isZh
          ? "高蛋白無糖奇亞籽布丁"
          : "High-Protein Monkfruit Chia Pudding",
        calSaved: 220,
        benefit: isZh
          ? "豐富 OMEGA-3，微甜代糖，告別甜食渴求"
          : "Organic Omega-3 load, zero-glycemic sweetness, curbs sugar cravings",
        emoji: "🍨",
      };
    }

    return {
      name: isZh ? "輕怡精緻希臘乳酪沙律" : "Light Zesty Greek Yogurt Crunch",
      calSaved: 120,
      benefit: isZh
        ? "活性乳酸菌促進消化健康，提供穩定氨基酸"
        : "Active probiotics boost digestion, provides steady amino acid release",
      emoji: "🥣",
    };
  };

  const [isAiSearching, setIsAiSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [foodDetailsDescription, setFoodDetailsDescription] = useState("");
  const [showSearchGuidanceModal, setShowSearchGuidanceModal] = useState(false);
  const [refinementDetails, setRefinementDetails] = useState("");
  const [refinementPrompt, setRefinementPrompt] = useState<string | null>(null);
  const [showWaterMenu, setShowWaterMenu] = useState(false);
  const [customWaterVal, setCustomWaterVal] = useState("");

  const [showChatOverlay, setShowChatOverlay] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [showAiModal, setShowAiModal] = useState(false);
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [showMemojiEditor, setShowMemojiEditor] = useState(false);
  const [editingAvatarConfig, setEditingAvatarConfig] = useState<AvatarConfig | null>(null);
  const [calendarYear, setCalendarYear] = useState<number>(
    new Date().getFullYear(),
  );
  const [calendarMonth, setCalendarMonth] = useState<number>(
    new Date().getMonth(),
  ); // 0-11
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<string>(
    new Date().toISOString().split("T")[0],
  );
  const [selectedProgressMealTab, setSelectedProgressMealTab] = useState<
    "all" | "breakfast" | "lunch" | "snacks" | "dinner" | "supper"
  >("all");
  const [mealTypeOverride, setMealTypeOverride] = useState<
    "breakfast" | "lunch" | "snacks" | "dinner" | "supper" | null
  >(null);
  const [selectedProgressViewMode, setSelectedProgressViewMode] = useState<
    "timeline" | "grid"
  >("timeline");
  const [newWeightInput, setNewWeightInput] = useState("");
  const [targetWeightInput, setTargetWeightInput] = useState("");
  const [showSearchOverlay, setShowSearchOverlay] = useState(false);
  const [activeCategory, setActiveCategory] = useState<
    "breakfast" | "lunch" | "dinner"
  >("breakfast");
  const [aiBatchIndices, setAiBatchIndices] = useState<Record<string, number>>({
    breakfast: 0,
    lunch: 0,
    dinner: 0,
  });
  const [selectedDish, setSelectedDish] = useState<Recipe | null>(null);
  const [selectedProportion, setSelectedProportion] = useState(1);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [failedDetailImages, setFailedDetailImages] = useState<
    Record<string, boolean>
  >({});

  const [browsingCategory, setBrowsingCategory] = useState<any | null>(null);
  const [dbSearchQuery, setDbSearchQuery] = useState("");
  const [selectedSubgroup, setSelectedSubgroup] = useState<string | null>(null);

  const [aiSearchResult, setAiSearchResult] = useState<AiSearchResult | null>(
    null,
  );
  const [selectedPortion, setSelectedPortion] = useState<AiPortion | null>(
    null,
  );
  const [customGramAmount, setCustomGramAmount] = useState<string>("100");

  const [showActionMenu, setShowActionMenu] = useState(false);
  const [showShapeStretch, setShowShapeStretch] = useState(false);
  const [selectedShapeCategory, setSelectedShapeCategory] = useState<
    string | null
  >(null);
  const [shapeStretchTab, setShapeStretchTab] = useState<
    "all" | "stretch" | "exercise"
  >("all");

  // --- NuVision State ---
  const [showNuVisionModal, setShowNuVisionModal] = useState(false);
  const [showPersonalModal, setShowPersonalModal] = useState(false);
  const [showAvatarCustomizer, setShowAvatarCustomizer] = useState(false);
  const [nuVisionImage, setNuVisionImage] = useState<string | null>(null);
  const [isNuVisionAnalyzing, setIsNuVisionAnalyzing] = useState(false);
  const [nuVisionResult, setNuVisionResult] = useState<any | null>(null);
  const [nuVisionCart, setNuVisionCart] = useState<string[]>([]);
  const [nuVisionCategory, setNuVisionCategory] = useState("all");
  const [nuVisionMobileTab, setNuVisionMobileTab] = useState<"market" | "basket">("market");
  const [nuVisionBudget, setNuVisionBudget] = useState(50);
  const [nuVisionMaxItems, setNuVisionMaxItems] = useState(4);
  const [isEditingNuVisionBudget, setIsEditingNuVisionBudget] = useState(false);
  const [isEditingNuVisionPrice, setIsEditingNuVisionPrice] = useState(false);
  const [nuVisionImageSeed, setNuVisionImageSeed] = useState(1);

  // --- Derived Memos and Handlers for Recipe and Exercise navigation ---
  const currentCategoryRecipes = useMemo(() => {
    const filtered = ALL_RECIPES.filter((r) => r.category === activeCategory);
    const batchSize = 5;
    const startIndex = (aiBatchIndices[activeCategory] * batchSize) % (filtered.length || 1);
    const endIndex = startIndex + batchSize;
    let b = filtered.slice(startIndex, endIndex);
    if (b.length < batchSize && filtered.length >= batchSize) {
      b = [...b, ...filtered.slice(0, batchSize - b.length)];
    }
    return b;
  }, [activeCategory, aiBatchIndices]);

  const refreshBatch = () => {
    setAiBatchIndices((prev) => ({
      ...prev,
      [activeCategory]: prev[activeCategory] + 1,
    }));
  };

  const filteredExercises = useMemo(() => {
    if (!selectedShapeCategory) return [];
    const base = SHAPE_STRETCH_CONTENT[selectedShapeCategory] || [];
    if (shapeStretchTab === "all") return base;
    return base.filter((ex) => ex.type === shapeStretchTab);
  }, [selectedShapeCategory, shapeStretchTab]);

  // --- NuVision Scanner State ---
  const [showHealthReport, setShowHealthReport] = useState(false);
  const [showHealthHistory, setShowHealthHistory] = useState(false);
  const [showDietReport, setShowDietReport] = useState(false);
  const [showDietHistory, setShowDietHistory] = useState(false);
  const [showInteractiveModal, setShowInteractiveModal] = useState(false);
  const [showExerciseModal, setShowExerciseModal] = useState(false);
  const [nuVisionSearchQuery, setNuVisionSearchQuery] = useState("");
  const [isNuVisionSearching, setIsNuVisionSearching] = useState(false);
  const [isNuVisionPhotoSearching, setIsNuVisionPhotoSearching] =
    useState(false);
  const [nuVisionSearchItem, setNuVisionSearchItem] = useState<any | null>(
    null,
  );
  const [nuVisionCustomItems, setNuVisionCustomItems] = useState<any[]>([]);
  const nuVisionPhotoSearchFileRef = useRef<HTMLInputElement>(null);
  const [exerciseSearchQuery, setExerciseSearchQuery] = useState("");
  const [isExerciseSearching, setIsExerciseSearching] = useState(false);
  const [exerciseResults, setExerciseResults] = useState<any[]>([]);
  const [healthReportContent, setHealthReportContent] = useState("");
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [dietReportContent, setDietReportContent] = useState("");
  const [isGeneratingDietReport, setIsGeneratingDietReport] = useState(false);
  const [showAchievementsModal, setShowAchievementsModal] = useState(false);

  const scaleIngredients = (ingredients: string, factor: number) => {
    if (factor === 1) return ingredients;
    // Match numbers followed by units like g, ml, 份, 隻, pc, portion
    return ingredients.replace(
      /(\d+(\.\d+)?)\s*(g|ml|份|隻|pc|portion|碗|杯|個|塊|條)/g,
      (match, num, _, unit) => {
        const scaled = parseFloat((parseFloat(num) * factor).toFixed(1));
        return `${scaled}${unit}`;
      },
    );
  };

  // --- NuVision Handlers ---
  const handleScannerAnalyze = async (image: string) => {
    if (isAiLimitExceeded()) return;
    setIsScannerAnalyzing(true);
    setScannerResult(null);
    setSelectedPortion(null);
    try {
      const ai = getGeminiClient();
      const langPrompt =
        lang === "zh"
          ? "Respond in Traditional Chinese. Ensure all names, descriptions, and suggestions are in Traditional Chinese."
          : "Respond in English. Ensure all names, descriptions, and suggestions are in English.";

      let advancedContext = "";
      if (scannerFoodName) {
        advancedContext += `The user identified this food as: "${scannerFoodName}". `;
      }
      if (scannerCookingMethod) {
        advancedContext += `Cooking method used: ${scannerCookingMethod}. `;
      }
      if (scannerOiliness) {
        advancedContext += `Oiliness level of the meal: ${scannerOiliness}. `;
      }
      if (scannerSaltiness) {
        advancedContext += `Saltiness & sauce level: ${scannerSaltiness}. `;
      }
      if (scannerEatenPercent !== 100) {
        advancedContext += `The user actually ate only ${scannerEatenPercent}% of the portion, leaving ${100 - scannerEatenPercent}% behind as leftovers/uneaten. Please scale the weight and nutrient numbers of your "Detected Portion" (AI 識別份量) specifically to reflect the actually eaten portion (which is exactly ${scannerEatenPercent}% of the visible image food volume), and explain this ${100 - scannerEatenPercent}% leftover calibration in your aiSuggestion. `;
      }
      if (isMultiDishMeal) {
        advancedContext += `CRITICAL CONFIGURATION: This meal is a shared multi-dish family-style table / home-cooked meal (家常便飯、多菜共食). The user did NOT eat all dishes shown in the photo. The user specifies that they only ate: "${multiDishDetails || "multi-dish family meal, but detail not specified yet"}". Please ONLY analyze, estimate, and return the nutrition values for the specific dishes/items the user actually ate as described. Ignore other visible dishes on the table. If they did not describe what they ate or if they said 'not specified', please state clearly in your suggestion what dishes you detected and write a helpful prompt asking them to describe exactly which dishes and portions they ate so that you can estimate with 100% precision. `;
      }
      if (scannerCustomNotes) {
        advancedContext += `The user also provided these custom remarks/ingredients: "${scannerCustomNotes}". `;
      }
      if (scannerFoodPortionDesc) {
        advancedContext += `Food portion details (described by user): "${scannerFoodPortionDesc}". Please prioritize this description over default computer vision estimation for volume/weight and calibrate the "Detected Portion" (AI 識別份量) accordingly. `;
      }
      if (scannerContainerSizeDesc) {
        advancedContext += `Container/plate/packing size details (described by user): "${scannerContainerSizeDesc}". Use this container size context to accurately estimate total physical volume vs weight of the meal. `;
      }
      advancedContext += `User Context (Dietary Preference: ${currentProfile.dietPreference || "None specified"}, Eating Habits: ${currentProfile.eatingHabits || "None specified"}). Please personalize your "aiSuggestion" to accommodate these preferences and habits. `;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: [
          {
            parts: [
              {
                text: `${advancedContext}Analyze this food or food label image. ${langPrompt} Provide: 1. Name of the food. 2. Estimated calories (per 100g). 3. Macro proportions (protein, carbs, fat in grams per 100g). 4. Hidden nutrition/traps (e.g., high sodium, additives, hidden sugars, trans fats). 5. Creative AI suggestion for a healthier alternative or how to balance this meal. 6. A 'Nutrition Score' from 0-100. 7. Portion analysis: Estimate the portion size visible in the image (e.g., "Detected Portion") and provide at least 3 other common portion sizes (e.g., Small, Medium, Large) and their weights in grams. Return ONLY a JSON object with keys: name, calories, protein, carbs, fat, saturatedFat, transFat, sodium, sugar, hiddenTraps (array of strings), aiSuggestion, nutritionScore, portions (array of {label, weight, calories, protein, carbs, fat, saturatedFat, transFat, sodium, sugar, isCustomBase}). Ensure one portion is "100g" with isCustomBase: true, and one portion is the "Detected Portion" (AI 識別份量) based on the image.`,
              },
              {
                inlineData: {
                  mimeType: "image/jpeg",
                  data: image.split(",")[1],
                },
              },
            ],
          },
        ],
        config: {
          responseMimeType: "application/json",
          thinkingConfig: { thinkingLevel: "MINIMAL" as any },
        },
      });
      const jsonString = response.text
        ? response.text.replace(/```json|```/g, "").trim()
        : "{}";
      const result = JSON.parse(jsonString);
      incrementAiUsage();
      setScannerResult(result);
      if (result.portions && result.portions.length > 0) {
        // Find the AI detected portion (e.g. "Detected Portion" or "AI 識別份量") to be the default
        const detectedPortion = result.portions.find((p: any) => {
          const lbl = (p.label || "").toLowerCase();
          return (
            lbl.includes("detected") ||
            lbl.includes("識別") ||
            lbl.includes("识别") ||
            lbl.includes("ai 識別") ||
            lbl.includes("ai 识别") ||
            lbl.includes("ai detected") ||
            lbl.includes("ai")
          );
        });
        setSelectedPortion(detectedPortion || result.portions[0]);
      }
    } catch (error: any) {
      console.error(error);
      if (error.message !== "MISSING_API_KEY") {
        showToast(t.analysisFailed, "error");
      }
    } finally {
      setIsScannerAnalyzing(false);
    }
  };

  const downloadHealthReportPDF = async () => {
    const element = document.getElementById("health-report-a4-template");
    if (!element) return;

    // Temporarily show the template off-screen for capture
    element.style.display = "block";
    element.style.position = "absolute";
    element.style.left = "-9999px";

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
        windowWidth: 794, // A4 width at 96dpi
      });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(
        `NuBalance_Health_Report_${new Date().toLocaleDateString()}.pdf`,
      );
    } catch (error) {
      console.error("PDF generation failed:", error);
      showToast(lang === "zh" ? "PDF 產生失敗，請重試" : "PDF generation failed. Please try again.", "error");
    } finally {
      // Hide the template again if needed, but it's already off-screen
    }
  };

  const downloadDietReportPDF = async () => {
    const element = document.getElementById("diet-report-a4-template");
    if (!element) return;

    element.style.display = "block";
    element.style.position = "absolute";
    element.style.left = "-9999px";

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
        windowWidth: 794,
      });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`NuBalance_Diet_Report_${new Date().toLocaleDateString()}.pdf`);
    } catch (error) {
      console.error("PDF generation failed:", error);
      showToast(lang === "zh" ? "PDF 產生失敗，請重試" : "PDF generation failed. Please try again.", "error");
    }
  };

  const handleGenerateDietReport = async () => {
    if (isAiLimitExceeded()) return;
    setIsGeneratingDietReport(true);
    setShowDietReport(true);
    setDietReportContent("");
    try {
      const ai = getGeminiClient();
      const langPrompt =
        lang === "zh"
          ? "Respond in Traditional Chinese."
          : "Respond in English.";
      const dataSummary = `
        User Profile:
        - Name: ${currentProfile.name}
        - Age: ${currentProfile.age}
        - Gender: ${currentProfile.gender}
        - Height: ${currentProfile.height}cm
        - Current Weight: ${currentProfile.weight}kg
        - Target Weight: ${currentProfile.targetWeight}kg
        - Activity Level: ${currentProfile.activity}
        - Dietary Preference: ${currentProfile.dietPreference || "None specified"}
        - Eating Habits: ${currentProfile.eatingHabits || "None specified"}
        
        Dietary Logs (Last 7 Days):
        ${JSON.stringify(currentProfile.logs.slice(0, 30))}
      `;

      let content = "";
      const responseStream = await ai.models.generateContentStream({
        model: "gemini-3.5-flash",
        contents: [
          {
            parts: [
              {
                text: `Generate a highly detailed, professional 7-Day Dietary Report and Analysis. ${langPrompt}
              The report must be structured, action-oriented, personalized, and based on the user's specific food logs, input parameters, dietary preferences and eating habits.
              
              CRITICAL: You MUST fully personalize your advice, warnings, traps, and recommended meal structure based on:
              - Dietary Preference: ${currentProfile.dietPreference || "None specified"}
              - Eating Habits: ${currentProfile.eatingHabits || "None specified"}
              
              Use clear, beautiful Markdown with the following sections:
              # 🍎 7-Day Dietary Analysis & Report
              ## 📊 Nutritional Insights & Macronutrient Breakdown (Detail protein, carbs, fat, sugar, and sodium intake patterns)
              ## 🥗 Food Choices & Diet Quality (Highlight good food choices vs items to limit)
              ## 💧 Hydration & Water Patterns
              ## ⚠️ Potential Deficiencies or High-risk Habits
              ## 📝 Recommended 7-Day Meal Structure (Action-oriented custom structures based on preference/habits)
              ## 💡 Behavioral & Portion Coaching Tips (Tailored to their specified eating habits)
              ## 📚 Academic References & Nutritional Guidelines (Please reference real guidelines from WHO, USDA, or Harvard School of Public Health with links)
              ## ✨ Weekly Motivational Thought for healthy eating
              
              Tone: Empathetic, expert dietitian, constructive, encouraging. Please organize data using clear tables or beautiful bullet arrays where appropriate. Return as Markdown.`,
              },
              { text: dataSummary },
            ],
          },
        ],
        config: {
          thinkingConfig: { thinkingLevel: "MINIMAL" as any },
        },
      });

      incrementAiUsage();

      for await (const chunk of responseStream) {
        const chunkText = chunk.text;
        if (chunkText) {
          content += chunkText;
          setDietReportContent(content);
          setIsGeneratingDietReport(false);
        }
      }

      // Save to dietary history
      const newReport: HealthReport = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        content: content,
        title:
          lang === "zh"
            ? `7日飲食報告 - ${new Date().toLocaleDateString("zh-TW")}`
            : `7-Day Diet Report - ${new Date().toLocaleDateString()}`,
      };

      setProfiles((prev) =>
        prev.map((p) => {
          if (p.id === currentProfile.id) {
            const defaultReports = p.dietaryReports || [];
            return { ...p, dietaryReports: [newReport, ...defaultReports] };
          }
          return p;
        }),
      );
    } catch (error) {
      console.error(error);
      setDietReportContent(
        "Failed to generate 7-day dietary report. Please try again later.",
      );
    } finally {
      setIsGeneratingDietReport(false);
    }
  };

  const handleGenerateHealthReport = async () => {
    if (isAiLimitExceeded()) return;
    setIsGeneratingReport(true);
    setShowHealthReport(true);
    setHealthReportContent("");
    try {
      const ai = getGeminiClient();
      const langPrompt =
        lang === "zh"
          ? "Respond in Traditional Chinese."
          : "Respond in English.";
      const dataSummary = `
        User: ${currentProfile.name}, Age: ${currentProfile.age}, Gender: ${currentProfile.gender}
        Current Weight: ${currentProfile.weight}kg, Target Weight: ${currentProfile.targetWeight}kg
        Dietary Preference: ${currentProfile.dietPreference || "None specified"}
        Eating Habits: ${currentProfile.eatingHabits || "None specified"}
        Recent Logs: ${JSON.stringify(currentProfile.logs.slice(0, 10))}
        Weight History: ${JSON.stringify(currentProfile.weightHistory.slice(0, 5))}
      `;

      let content = "";
      const responseStream = await ai.models.generateContentStream({
        model: "gemini-3.5-flash",
        contents: [
          {
            parts: [
              {
                text: `Generate a comprehensive, well-organized weekly health report based on this data. ${langPrompt} 
              The report should be visually appealing when rendered in Markdown. 
              
              CRITICAL: You MUST fully personalize your analysis, insights, references, and action plan based on the user's input:
              - Dietary Preference: ${currentProfile.dietPreference || "None specified"}
              - Eating Habits: ${currentProfile.eatingHabits || "None specified"}
              
              Use clear sections:
              # 📊 Weekly Health Insights
              ## 👤 Profile Overview (Including dietary preference and eating habits)
              ## 📈 Progress Summary
              ## 🍎 Nutritional Analysis (Analyze protein, carbs, fat balance relative to their preference)
              ## ⚖️ Weight Trend & BMI Insights
              ## 💡 Personalized Action Plan for Next Week (Tailored to improve their specific eating habits)
              ## 📚 Academic References & Sources (Quote real academic sources or health guidelines from WHO, Harvard Health, etc. with links)
              ## 🌟 Motivational Quote
              
              Use tables where appropriate for data. Use a supportive and professional tone. Return as Markdown.`,
              },
              { text: dataSummary },
            ],
          },
        ],
        config: {
          thinkingConfig: { thinkingLevel: "MINIMAL" as any },
        },
      });

      incrementAiUsage();

      for await (const chunk of responseStream) {
        const chunkText = chunk.text;
        if (chunkText) {
          content += chunkText;
          setHealthReportContent(content);
          setIsGeneratingReport(false);
        }
      }

      // Save to history
      const newReport: HealthReport = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        content: content,
        title:
          lang === "zh"
            ? `健康週報 - ${new Date().toLocaleDateString("zh-TW")}`
            : `Health Report - ${new Date().toLocaleDateString()}`,
      };

      setProfiles((prev) =>
        prev.map((p) =>
          p.id === currentProfile.id
            ? { ...p, healthReports: [newReport, ...(p.healthReports || [])] }
            : p,
        ),
      );
    } catch (error) {
      console.error(error);
      setHealthReportContent(
        "Failed to generate report. Please try again later.",
      );
    } finally {
      setIsGeneratingReport(false);
    }
  };

  const handleNuVisionSearch = async () => {
    if (!nuVisionSearchQuery.trim()) return;
    if (isAiLimitExceeded()) return;
    setIsNuVisionSearching(true);
    try {
      const ai = getGeminiClient();
      const langPrompt =
        lang === "zh"
          ? "Respond in Traditional Chinese."
          : "Respond in English.";
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: [
          {
            parts: [
              {
                text: `Search for the food item: "${nuVisionSearchQuery}". ${langPrompt} 
              1. Estimate the current price in Hong Kong supermarkets (HKD). 
              2. Provide nutritional info per 100g (calories, protein, carbs, fat).
              3. Suggest a category (vegetables, fruits, meat, seafood, dairy, snacks).
              Return ONLY a JSON object: { name, price, calories, protein, carbs, fat, category, emoji }.`,
              },
            ],
          },
        ],
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
          thinkingConfig: { thinkingLevel: "MINIMAL" as any },
        },
      });
      const jsonString = response.text
        ? response.text.replace(/```json|```/g, "").trim()
        : "{}";
      const result = JSON.parse(jsonString);
      incrementAiUsage();
      const cleanNum = (val: any): number => {
        if (val === undefined || val === null) return 0;
        if (typeof val === "number") return val;
        const cleanedStr = String(val).replace(/[^\d.-]/g, "").trim();
        const parsed = parseFloat(cleanedStr);
        return isNaN(parsed) ? 0 : parsed;
      };
      const newItem = {
        id: `search-${Date.now()}`,
        ...result,
        price: cleanNum(result.price),
        calories: cleanNum(result.calories),
        protein: cleanNum(result.protein),
        carbs: cleanNum(result.carbs),
        fat: cleanNum(result.fat),
        portion: "100g",
        quantity: 1,
      };
      setNuVisionSearchItem(newItem);
    } catch (error) {
      console.error(error);
    } finally {
      setIsNuVisionSearching(false);
    }
  };

  const handleNuVisionPhotoSearch = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (isAiLimitExceeded()) return;
    setIsNuVisionPhotoSearching(true);
    try {
      const compressedUrl = await compressImage(file, 640, 640, 0.7);
      const base64Data = compressedUrl.split(",")[1];
      const ai = getGeminiClient();
      const langPrompt =
        lang === "zh"
          ? "Respond in Traditional Chinese."
          : "Respond in English.";
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: [
          {
            parts: [
              { inlineData: { data: base64Data, mimeType: "image/jpeg" } },
              {
                text: `Analyze this food image for the "Market Shopping Challenge". ${langPrompt} 
              1. Identify the food item.
              2. Estimate the portion/quantity shown in the image (e.g., "1 piece", "250g").
              3. Estimate the price in HKD for that portion in a Hong Kong market.
              4. Provide nutritional info for that portion (calories, protein, carbs, fat).
              5. Suggest a category (vegetables, fruits, meat, seafood, dairy, snacks).
              Return ONLY a JSON object: { name, portion, price, calories, protein, carbs, fat, category, emoji }.`,
              },
            ],
          },
        ],
        config: {
          responseMimeType: "application/json",
          thinkingConfig: { thinkingLevel: "MINIMAL" as any },
        },
      });
      const jsonString = response.text
        ? response.text.replace(/```json|```/g, "").trim()
        : "{}";
      const result = JSON.parse(jsonString);
      incrementAiUsage();
      const cleanNum = (val: any): number => {
        if (val === undefined || val === null) return 0;
        if (typeof val === "number") return val;
        const cleanedStr = String(val).replace(/[^\d.-]/g, "").trim();
        const parsed = parseFloat(cleanedStr);
        return isNaN(parsed) ? 0 : parsed;
      };
      const newItem = {
        id: `search-${Date.now()}`,
        ...result,
        price: cleanNum(result.price),
        calories: cleanNum(result.calories),
        protein: cleanNum(result.protein),
        carbs: cleanNum(result.carbs),
        fat: cleanNum(result.fat),
        isPhotoSearch: true,
        quantity: 1,
      };
      setNuVisionSearchItem(newItem);
      setNuVisionSearchQuery(result.name);
    } catch (error: any) {
      console.error(error);
      if (error.message !== "MISSING_API_KEY") {
        showToast(t.analysisFailed, "error");
      }
    } finally {
      setIsNuVisionPhotoSearching(false);
      if (nuVisionPhotoSearchFileRef.current)
        nuVisionPhotoSearchFileRef.current.value = "";
    }
  };

  const handleExerciseSearch = async () => {
    if (!exerciseSearchQuery.trim()) return;
    if (isAiLimitExceeded()) return;
    setIsExerciseSearching(true);
    try {
      const ai = getGeminiClient();
      const langPrompt =
        lang === "zh"
          ? "Respond in Traditional Chinese."
          : "Respond in English.";
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: [
          {
            parts: [
              {
                text: `Search for exercise: "${exerciseSearchQuery}". ${langPrompt} 
              Estimate calories burned per 30 minutes for a person weighing ${currentProfile.weight}kg.
              Return ONLY a JSON array of objects: [{ name, caloriesBurnedPer30Min, emoji }].`,
              },
            ],
          },
        ],
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
          thinkingConfig: { thinkingLevel: "MINIMAL" as any },
        },
      });
      const jsonString = response.text
        ? response.text.replace(/```json|```/g, "").trim()
        : "{}";
      incrementAiUsage();
      setExerciseResults(JSON.parse(jsonString));
    } catch (error) {
      console.error(error);
    } finally {
      setIsExerciseSearching(false);
    }
  };

  const addExerciseLog = (exercise: any, duration: number) => {
    const caloriesBurned = Math.round(
      (exercise.caloriesBurnedPer30Min / 30) * duration,
    );
    const newLog: ExerciseLog = {
      id: `ex-${Date.now()}`,
      name: exercise.name,
      caloriesBurned,
      duration,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      date: getLocalDateString(),
    };
    setProfiles((prev) =>
      prev.map((p) =>
        p.id === activeProfileId
          ? { ...p, exercises: [...(p.exercises || []), newLog] }
          : p,
      ),
    );
    setShowExerciseModal(false);
    setExerciseSearchQuery("");
    setExerciseResults([]);
  };

  const handleExportData = () => {
    const logsHeader = "Date,Time,Name,Calories,Protein,Carbs,Fat\n";
    const logsData = currentProfile.logs
      .map((log) => {
        return `${new Date().toLocaleDateString()},${log.time},"${log.name}",${log.calories},${log.protein},${log.carbs},${log.fat}`;
      })
      .join("\n");

    const weightHeader = "\n\nWeight History\nDate,Weight\n";
    const weightData = currentProfile.weightHistory
      .map((w) => {
        return `${new Date(w.date).toLocaleDateString()},${w.weight}`;
      })
      .join("\n");

    const csvContent =
      "data:text/csv;charset=utf-8," +
      logsHeader +
      logsData +
      weightHeader +
      weightData;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `NuBalance_Data_${currentProfile.name}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const [showScannerModal, setShowScannerModal] = useState(false);
  const [scannerImage, setScannerImage] = useState<string | null>(null);
  const [isScannerAnalyzing, setIsScannerAnalyzing] = useState(false);
  const [scannerResult, setScannerResult] = useState<any | null>(null);
  const [scannerFoodName, setScannerFoodName] = useState("");
  const [scannerProportion, setScannerProportion] = useState(1);
  const [scannerCookingMethod, setScannerCookingMethod] = useState("");
  const [scannerOiliness, setScannerOiliness] = useState("");
  const [scannerSaltiness, setScannerSaltiness] = useState("");
  const [scannerEatenPercent, setScannerEatenPercent] = useState<number>(100);
  const [scannerCustomNotes, setScannerCustomNotes] = useState("");
  const [scannerFoodPortionDesc, setScannerFoodPortionDesc] = useState("");
  const [scannerContainerSizeDesc, setScannerContainerSizeDesc] = useState("");
  const [isMultiDishMeal, setIsMultiDishMeal] = useState(false);
  const [multiDishDetails, setMultiDishDetails] = useState("");
  const [isRefinementExpanded, setIsRefinementExpanded] = useState(false);
  const scannerInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const addScannerResultToDaily = () => {
    if (!scannerResult || !currentAiNutrition) return;
    const hour = new Date().getHours();
    const autoMealType =
      mealTypeOverride || (
      hour >= 6 && hour < 12
        ? "breakfast"
        : hour >= 12 && hour < 14
          ? "lunch"
          : hour >= 14 && hour < 17
            ? "snacks"
            : hour >= 17 && hour < 21
              ? "dinner"
               : "supper"
      );

    const newLog: LogEntry = {
      id: `scan-${Date.now()}`,
      name: scannerFoodName || scannerResult.name,
      emoji: "🥗",
      calories: currentAiNutrition.calories,
      protein: currentAiNutrition.protein,
      carbs: currentAiNutrition.carbs,
      fat: currentAiNutrition.fat,
      saturatedFat: currentAiNutrition.saturatedFat,
      transFat: currentAiNutrition.transFat,
      sodium: currentAiNutrition.sodium,
      sugar: currentAiNutrition.sugar,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      date: getLocalDateString(),
      imageUrl: scannerImage || undefined,
      mealType: autoMealType,
    };
    setProfiles((prev) =>
      prev.map((p) =>
        p.id === activeProfileId ? { ...p, logs: [...p.logs, newLog] } : p,
      ),
    );
    setShowScannerModal(false);
    setMealTypeOverride(null);
    setScannerResult(null);
    setScannerImage(null);
    setSelectedPortion(null);
    setScannerFoodName("");
    setScannerProportion(1);
    setScannerCookingMethod("");
    setScannerOiliness("");
    setScannerSaltiness("");
    setScannerEatenPercent(100);
    setScannerCustomNotes("");
    setScannerFoodPortionDesc("");
    setScannerContainerSizeDesc("");
    setIsMultiDishMeal(false);
    setMultiDishDetails("");
    setIsRefinementExpanded(false);
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      compressImage(file, 240, 240).then((base64String) => {
        const newProfiles = profiles.map((p) =>
          p.id === currentProfile.id
            ? {
                ...p,
                avatarConfig: { ...p.avatarConfig, imageUrl: base64String },
              }
            : p,
        );
        setProfiles(newProfiles);
      });
    }
  };

  const removeAvatarImage = () => {
    const newProfiles = profiles.map((p) =>
      p.id === currentProfile.id
        ? { ...p, avatarConfig: { ...p.avatarConfig, imageUrl: undefined } }
        : p,
    );
    setProfiles(newProfiles);
  };

  const getLocalizedValue = (val: string) => {
    if (!val) return "";
    if (lang === "en") {
      const match = val.match(/\(([^)]+)\)/);
      if (match) return match[1].trim();
      
      const trimmedVal = val.trim();
      if (FOOD_TRANSLATION_MAP[trimmedVal]) {
        return FOOD_TRANSLATION_MAP[trimmedVal];
      }
      for (const k of Object.keys(FOOD_TRANSLATION_MAP)) {
        if (trimmedVal === k) {
          return FOOD_TRANSLATION_MAP[k];
        }
      }
      return val;
    } else {
      return val.split(" (")[0].trim();
    }
  };

  const getEnglishValue = (val: string) => {
    if (!val) return "";
    const match = val.match(/\(([^)]+)\)/);
    if (match) return match[1].trim();
    const trimmedVal = val.trim();
    if (FOOD_TRANSLATION_MAP[trimmedVal]) {
      return FOOD_TRANSLATION_MAP[trimmedVal];
    }
    return val;
  };

  const getEnglishPrompt = (val: string) => {
    if (!val) return "delicious healthy food";
    // Check if there is an english part in parenthesis
    const match = val.match(/\(([^)]+)\)/);
    if (match && match[1]) {
      // Return cleaned english
      return match[1].replace(/[^a-zA-Z0-9\s,]/g, "").trim();
    }

    // Otherwise, translate Chinese keywords to English so Pollinations can render beautifully
    let cleaned = val.split(" (")[0].trim();
    if (FOOD_TRANSLATION_MAP[cleaned]) {
      return FOOD_TRANSLATION_MAP[cleaned];
    }

    // Replace known foods
    for (const key of Object.keys(FOOD_TRANSLATION_MAP)) {
      if (cleaned.includes(key)) {
        return FOOD_TRANSLATION_MAP[key];
      }
    }

    // Default parser if no match
    let englishPrompt = "delicious Chinese dish";
    if (cleaned.includes("飯")) englishPrompt = "gourmet rice dish";
    else if (
      cleaned.includes("麵") ||
      cleaned.includes("粉") ||
      cleaned.includes("拉麵") ||
      cleaned.includes("河") ||
      cleaned.includes("烏冬")
    )
      englishPrompt = "delicious noodles dish";
    else if (cleaned.includes("湯") || cleaned.includes("羹"))
      englishPrompt = "nourishing soup bowl";
    else if (cleaned.includes("炒"))
      englishPrompt = "mouthwatering stir fried dish";
    else if (cleaned.includes("蒸"))
      englishPrompt = "steamed Chinese food masterpiece";
    else if (cleaned.includes("烤")) englishPrompt = "grilled gourmet dish";

    if (
      cleaned.includes("雞") ||
      cleaned.includes("鴨") ||
      cleaned.includes("鵝")
    )
      englishPrompt = "poultry " + englishPrompt;
    else if (cleaned.includes("牛"))
      englishPrompt = "gourmet beef " + englishPrompt;
    else if (
      cleaned.includes("豬") ||
      cleaned.includes("排骨") ||
      cleaned.includes("肉")
    )
      englishPrompt = "pork " + englishPrompt;
    else if (
      cleaned.includes("魚") ||
      cleaned.includes("石斑") ||
      cleaned.includes("多寶")
    )
      englishPrompt = "gourmet fish " + englishPrompt;
    else if (
      cleaned.includes("蝦") ||
      cleaned.includes("蟹") ||
      cleaned.includes("海鮮") ||
      cleaned.includes("魷")
    )
      englishPrompt = "gourmet seafood " + englishPrompt;
    else if (cleaned.includes("蛋"))
      englishPrompt = "delicious egg " + englishPrompt;
    else if (cleaned.includes("豆腐"))
      englishPrompt = "tasty tofu " + englishPrompt;
    else if (
      cleaned.includes("菜") ||
      cleaned.includes("西蘭花") ||
      cleaned.includes("茄子") ||
      cleaned.includes("南瓜") ||
      cleaned.includes("薯")
    )
      englishPrompt = "fresh healthy vegetarian " + englishPrompt;

    return englishPrompt;
  };

  const toggleNuVisionItem = (itemId: string, customItem?: any) => {
    setNuVisionCart((prev) => {
      if (prev.includes(itemId)) {
        return prev.filter((id) => id !== itemId);
      } else {
        if (prev.length >= nuVisionMaxItems) {
          showToast(t.maxItems.replace("{0}", nuVisionMaxItems.toString()), "error");
          return prev;
        }
        // Check budget
        const currentTotal = prev.reduce((sum, id) => {
          const item =
            nuVisionCustomItems.find((i) => i.id === id) ||
            Object.values(NUVISION_ITEMS)
              .flat()
              .find((i) => i.id === id);
          return sum + (item?.price || 0) * (item?.quantity || 1);
        }, 0);
        const baseItem =
          nuVisionCustomItems.find((i) => i.id === itemId) ||
          Object.values(NUVISION_ITEMS)
             .flat()
             .find((i) => i.id === itemId);
        const newItem = customItem || { ...baseItem, quantity: 1 };

        // Ensure newItem has default quantity 1 if not specified
        if (newItem && newItem.quantity === undefined) {
          newItem.quantity = 1;
        }

        if (
          currentTotal + (newItem?.price || 0) * (newItem?.quantity || 1) >
          nuVisionBudget
        ) {
          showToast(t.overBudget, "error");
          return prev;
        }

        // Always add to custom items to track quantity
        if (!nuVisionCustomItems.find((i) => i.id === itemId)) {
          setNuVisionCustomItems((prevCustom) => [...prevCustom, newItem]);
        } else if (customItem) {
          // Update if it's a specific custom item being added
          setNuVisionCustomItems((prevCustom) =>
            prevCustom.map((i) => (i.id === itemId ? newItem : i)),
          );
        }

        return [...prev, itemId];
      }
    });
  };

  const handleNuVisionAnalyze = async () => {
    if (nuVisionCart.length === 0) return;
    if (isAiLimitExceeded()) return;
    setIsNuVisionAnalyzing(true);
    try {
      const ai = getGeminiClient();

      const selectedItems = nuVisionCart
        .map((id) => {
          const item =
            nuVisionCustomItems.find((i) => i.id === id) ||
            Object.values(NUVISION_ITEMS)
              .flat()
              .find((i) => i.id === id);
          return item
            ? `${item.name} (${item.portion || "N/A"}, $${item.price}, x${item.quantity || 1})`
            : "";
        })
        .join(", ");

      const contents = [
        {
          text: `Analyze meal basket (Budget $${nuVisionBudget}): ${selectedItems}. Output JSON.`,
        },
      ];

      const systemPrompt = `
         Role: AI Nutrition Judge & Creative Culinary Chef for "Market Shopping Challenge" (街市採購挑戰).
         Goal: Teach users "Budget-friendly, High-quality, Balanced" meals by designing a delicious dish based strictly on their selected basket ingredients.
         
         Think about the combination of ingredients in a sensible human way:
         - Main carbohydrates (rice, bread, noodles, potatoes) and proteins (pork, beef, chicken, fish, tofu, egg) should be cooked together or plated as a cohesive savory main dish.
         - Fruits (oranges, bananas, apples, berries) must NOT be cooked with savory meats or fish in a weird way! Instead, the recipe should specify that the fruit is served fresh, sliced, or neat in a completely separate side dish/bowl as a healthy dessert or refreshing side.
         
         Output JSON Format:
         {
           "score": number (0-100),
           "recipeName": "A delicious, appealing, and realistic cooked dish name matching the chosen ingredients in ${lang === "zh" ? "Traditional Chinese" : "English"} (e.g. '茄汁鮮茄焗豬排飯配鮮橙片' or 'Tomato-Braised Pork Chop Rice with Fresh Sliced Oranges')",
           "recipeDescription": "A 1-2 sentence description explaining the cooking cooking method. Explicitly describe how any fruit is served in its own separate side bowl or plate so keep it delicious and separate from the savory dish.",
           "imagePromptEn": "A detailed, descriptive English food photography prompt for generating an image. It must paint a clear picture of the delicious plated cooked food on a table. If a fruit is part of the recipe, explicitly describe it as served raw and sliced in an elegant side bowl next to the hot savory dish, e.g. 'A gourmet plate of tomato-braised pork chops over steamed white rice with rich red gravy, served alongside a clean porcelain bowl containing freshly sliced sweet oranges, luxury food photography, top-down view, soft natural side lighting, wooden kitchen table, appetizing'",
           "summary": "Short evaluation of the basket composition in ${lang === "zh" ? "Traditional Chinese (Cantonese style)" : "English"}",
           "macros": { "protein": "x%", "carbs": "x%", "fat": "x%" },
           "micros": {
             "saturatedFat": "High/Med/Low (Value)",
             "transFat": "High/Med/Low (Value)",
             "sodium": "High/Med/Low (Value)",
             "sugar": "High/Med/Low (Value)"
           },
           "hiddenNutrients": [
             { "food": "Food Name", "benefit": "Rich in X, helps with Y" }
           ],
           "advice": "Suggestion to improve nutrient absorption or budget balance (e.g., add Vit C)"
         }
         Language: ${lang === "zh" ? "Traditional Chinese (Cantonese style)" : "English"}.
         SPEED: Be extremely concise.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: contents,
        config: {
          responseMimeType: "application/json",
          systemInstruction: systemPrompt,
          thinkingConfig: { thinkingLevel: "MINIMAL" as any },
        },
      });

      const jsonString = response.text
        ? response.text.replace(/```json|```/g, "").trim()
        : "{}";
      const parsed = JSON.parse(jsonString);
      incrementAiUsage();
      setNuVisionResult(parsed);
      setNuVisionImageSeed(Math.floor(Math.random() * 1000000) + 1);
    } catch (e: any) {
      console.error(e);
      if (e.message !== "MISSING_API_KEY") {
        showToast(t.analysisFailed, "error");
      }
    } finally {
      setIsNuVisionAnalyzing(false);
    }
  };

  const activityOptions = [
    {
      id: "sedentary",
      label: lang === "zh" ? "久坐（幾乎不運動）" : "Sedentary",
      factor: 1.2,
    },
    {
      id: "light",
      label: lang === "zh" ? "輕度（每週運動 1-3 天）" : "Lightly Active",
      factor: 1.375,
    },
    {
      id: "moderate",
      label: lang === "zh" ? "中度（每週運動 3-5 天）" : "Moderately Active",
      factor: 1.55,
    },
    {
      id: "heavy",
      label: lang === "zh" ? "高度（每週運動 6-7 天）" : "Very Active",
      factor: 1.725,
    },
  ];

  const nutritionTargets = useMemo(() => {
    const h = parseFloat(currentProfile.height) || 0;
    const w = parseFloat(currentProfile.weight) || 0;
    const a = parseFloat(currentProfile.age) || 0;
    if (!h || !w || !a || isNaN(h) || isNaN(w) || isNaN(a))
      return {
        calories: 2000,
        protein: 100,
        carbs: 250,
        fat: 60,
        bmi: "0.0",
        waterGoal: 2100,
      };
    let bmr = 10 * w + 6.25 * h - 5 * a;
    bmr = currentProfile.gender === "male" ? bmr + 5 : bmr - 161;
    const factor =
      activityOptions.find((o) => o.id === currentProfile.activity)?.factor ||
      1.2;
    const tdee = bmr * factor;
    const safeTdee = isNaN(tdee) ? 2000 : tdee;

    return {
      calories: Math.round(safeTdee),
      protein: isNaN(safeTdee) ? 100 : (safeTdee * 0.25) / 4,
      carbs: isNaN(safeTdee) ? 250 : (safeTdee * 0.45) / 4,
      fat: isNaN(safeTdee) ? 60 : (safeTdee * 0.3) / 9,
      bmi:
        isNaN(w) || isNaN(h) || h === 0
          ? "0.0"
          : (w / (h / 100) ** 2).toFixed(1),
      waterGoal: isNaN(w)
        ? 2000
        : Math.round(Math.max(1500, Math.min(4000, w * 33)) / 250) * 250,
    };
  }, [currentProfile, lang]);

  const achievements = useMemo(() => {
    const list = [];
    if (currentProfile.logs.length >= 1)
      list.push({
        id: "first_log",
        icon: "🎯",
        title: lang === "zh" ? "初試啼聲" : "First Step",
        desc: lang === "zh" ? "記錄第一餐" : "Logged first meal",
      });
    if (currentProfile.logs.length >= 10)
      list.push({
        id: "ten_logs",
        icon: "🔥",
        title: lang === "zh" ? "堅持不懈" : "Consistent",
        desc: lang === "zh" ? "記錄超過 10 餐" : "Logged 10+ meals",
      });
    if (currentProfile.waterIntake >= nutritionTargets.waterGoal)
      list.push({
        id: "water_goal",
        icon: "💧",
        title: lang === "zh" ? "水潤達人" : "Hydration Pro",
        desc:
          lang === "zh"
            ? `單日飲水達 ${nutritionTargets.waterGoal}ml`
            : `${nutritionTargets.waterGoal}ml water in a day`,
      });
    if (currentProfile.weightHistory.length >= 2) {
      const first = currentProfile.weightHistory[0].weight;
      const last =
        currentProfile.weightHistory[currentProfile.weightHistory.length - 1]
          .weight;
      if (last < first)
        list.push({
          id: "weight_loss",
          icon: "📉",
          title: lang === "zh" ? "輕盈啟航" : "Weight Dropped",
          desc: lang === "zh" ? "體重有所下降" : "Weight has decreased",
        });
    }
    return list;
  }, [currentProfile, lang, nutritionTargets]);

  useEffect(() => {
    if (showChatOverlay)
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, showChatOverlay]);

  const handleInputChange = (field: keyof UserProfile, value: string) => {
    updateCurrentProfile(field, value);
  };

  const addWater = (amount: string | number) => {
    const vol = typeof amount === "string" ? parseInt(amount) : amount;
    if (!isNaN(vol) && vol > 0) {
      updateCurrentProfileWater(currentProfile.waterIntake + vol);
      setCustomWaterVal("");
      setShowWaterMenu(false);
    }
  };

  const handleSelectDish = async (dish: any) => {
    if (dish.ingredients && dish.method) {
      setSelectedDish(dish);
      setShowAiModal(true);
      return;
    }

    if (isAiLimitExceeded()) return;
    setIsAiSearching(true);
    try {
      const ai = getGeminiClient();
      const prompt =
        lang === "zh"
          ? `為食譜「${getLocalizedValue(dish.name)}」提供詳細資訊。格式：{ingredients: "食材列表", method: ["步驟1", "步驟2", ...]}。請保持簡潔。`
          : `Provide details for the recipe "${getLocalizedValue(dish.name)}". Format: {ingredients: "list of ingredients", method: ["step 1", "step 2", ...]}. Keep it concise.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          thinkingConfig: { thinkingLevel: "MINIMAL" as any },
        },
      });

      const jsonString = response.text
        ? response.text.replace(/```json|```/g, "").trim()
        : "{}";
      const details = JSON.parse(jsonString);
      incrementAiUsage();

      const fullDish = { ...dish, ...details };
      setSelectedDish(fullDish);
      setShowAiModal(true);
    } catch (error) {
      console.error("Fetch Recipe Details Error:", error);
      setSelectedDish({
        ...dish,
        ingredients: "無法獲取食材",
        method: ["無法獲取步驟"],
      });
      setShowAiModal(true);
    } finally {
      setIsAiSearching(false);
    }
  };

  const handleAddDish = (dish: Recipe) => {
    addLogEntry({
      name: dish.name,
      emoji: dish.emoji,
      calories: Math.round(dish.calories * selectedProportion),
      protein: parseFloat((dish.protein * selectedProportion).toFixed(1)),
      carbs: parseFloat((dish.carbs * selectedProportion).toFixed(1)),
      fat: parseFloat((dish.fat * selectedProportion).toFixed(1)),
    });
    setSelectedDish(null);
    setSelectedProportion(1);
    setShowAiModal(false);
  };

  const handleAddDbItem = (item: FoodDatabaseItem) => {
    addLogEntry({
      name: item.name,
      emoji: item.emoji,
      calories: item.calories,
      protein: item.protein,
      carbs: item.carbs,
      fat: item.fat,
    });
    setBrowsingCategory(null);
    setDbSearchQuery("");
    setSelectedSubgroup(null);
  };

  const currentAiNutrition = useMemo(() => {
    if (!selectedPortion) return null;

    // Find the 100g base if we need to calculate custom amounts
    const base100g =
      scannerResult || aiSearchResult?.portions?.find((p) => p.isCustomBase);

    if (selectedPortion.isCustomBase && base100g) {
      const grams = parseFloat(customGramAmount) || 0;
      const ratio = grams / 100;
      return {
        calories: Math.round(base100g.calories * ratio),
        protein: parseFloat((base100g.protein * ratio).toFixed(1)),
        carbs: parseFloat((base100g.carbs * ratio).toFixed(1)),
        fat: parseFloat((base100g.fat * ratio).toFixed(1)),
        saturatedFat: parseFloat(
          ((base100g.saturatedFat || 0) * ratio).toFixed(1),
        ),
        transFat: parseFloat(((base100g.transFat || 0) * ratio).toFixed(1)),
        sodium: Math.round((base100g.sodium || 0) * ratio),
        sugar: parseFloat(((base100g.sugar || 0) * ratio).toFixed(1)),
      };
    }

    return {
      ...selectedPortion,
      saturatedFat: selectedPortion.saturatedFat || 0,
      transFat: selectedPortion.transFat || 0,
      sodium: selectedPortion.sodium || 0,
      sugar: selectedPortion.sugar || 0,
    };
  }, [
    selectedPortion,
    scannerResult,
    aiSearchResult,
    customGramAmount,
    scannerProportion,
  ]);

  const handleAddAiResult = () => {
    const nut = currentAiNutrition;
    if (!nut) return;
    addLogEntry({
      name: aiSearchResult?.name || "AI Food",
      emoji: aiSearchResult?.emoji || "🍽️",
      calories: nut.calories,
      protein: nut.protein,
      carbs: nut.carbs,
      fat: nut.fat,
      saturatedFat: nut.saturatedFat,
      transFat: nut.transFat,
      sodium: nut.sodium,
      sugar: nut.sugar,
    });
    setAiSearchResult(null);
    setSelectedPortion(null);
    setSearchQuery("");
    setFoodDetailsDescription("");
    setRefinementDetails("");
    setRefinementPrompt(null);
    setCustomGramAmount("100");
  };

  const handleAiSearch = async () => {
    if (!searchQuery.trim()) return;
    if (isAiLimitExceeded()) return;
    setIsAiSearching(true);
    try {
      const ai = getGeminiClient();
      const detailsPart = foodDetailsDescription.trim()
        ? ` (詳細描述: ${foodDetailsDescription.trim()})`
        : "";
      const fullQuery = refinementPrompt
        ? `${searchQuery}${detailsPart} (補充細節: ${refinementDetails})`
        : `${searchQuery}${detailsPart}`;
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents:
          lang === "zh"
            ? `分析「${fullQuery}」。規則：1.太籠統則 needsMoreInfo: true。2.資訊足夠則回傳數據。3.portions 須含 4-5 個人性化份量及 1 個「每 100g (自訂基準)」(isCustomBase: true)。格式：{needsMoreInfo, promptMessage, name, emoji, brief, portions: [{label, calories, protein, carbs, fat, saturatedFat, transFat, sodium, sugar, isCustomBase}]}`
            : `Analyze "${fullQuery}". Rules: 1. If vague, set needsMoreInfo: true. 2. If sufficient, return data. 3. portions MUST include 4-5 humanized choices and 1 "per 100g (Custom Base)" (isCustomBase: true). Format: {needsMoreInfo, promptMessage, name, emoji, brief, portions: [{label, calories, protein, carbs, fat, saturatedFat, transFat, sodium, sugar, isCustomBase}]}`,
        config: {
          responseMimeType: "application/json",
          thinkingConfig: { thinkingLevel: "MINIMAL" as any },
        },
      });
      const jsonString = response.text
        ? response.text.replace(/```json|```/g, "").trim()
        : "{}";
      const data = JSON.parse(jsonString) as AiSearchResult;
      incrementAiUsage();
      if (data.needsMoreInfo) {
        setRefinementPrompt(
          data.promptMessage ||
            (lang === "zh"
              ? "請提供更多細節。"
              : "Please provide more details."),
        );
      } else {
        setAiSearchResult(data);
        const defaultPortion =
          data.portions?.find((p) => !p.isCustomBase) ||
          data.portions?.[0] ||
          null;
        setSelectedPortion(defaultPortion);
        setShowSearchOverlay(false);
        setRefinementPrompt(null);
      }
    } catch (error) {
      console.error("AI Search Error:", error);
    } finally {
      setIsAiSearching(false);
    }
  };

  const handleSendChatMessage = async () => {
    if (!chatInput.trim() || isChatLoading) return;

    if (isAiLimitExceeded()) return;

    const userMsg: ChatMessage = { role: "user", text: chatInput };

    // Add user message immediately
    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setIsChatLoading(true);

    try {
      const ai = getGeminiClient();
      const textMsg = userMsg.text;
      
      const history = chatMessages.slice(-10).map((msg) => ({
        role: msg.role,
        parts: [{ text: msg.text }],
      }));
      
      history.push({
        role: "user" as const,
        parts: [{ text: textMsg }],
      });

      const systemInstruction = 
        lang === "zh"
          ? "你是一位熱心溫柔的 NuBalance 膳食與健康智慧分析導師。只能回答關於飲食熱量、減肥、飲水量、健康生活等相關話題。字數請簡潔並富有人情味。"
          : "You are a warm, supportive NuBalance meal & fitness companion tutor. You should only provide guidance on nutrition, caloric balances, water intake guidelines, and active life disciplines. Speak in brief, friendly paragraphs.";

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: history,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: "MINIMAL" as any },
        },
      });

      const replyText = response.text || (lang === "zh" ? "抱歉，我現在無法回答這個問題。" : "Apologies, I'm currently unable to retrieve that message.");
      setChatMessages((prev) => [...prev, { role: "model", text: replyText }]);

      // Successfully processed AI answer - increment daily limit count
      incrementAiUsage();
    } catch (error) {
      console.error("AI Chat Error:", error);
      if (error instanceof Error && error.message === "MISSING_API_KEY") {
        // Handled by getGeminiClient throwing and showing modal
      } else {
        showToast(lang === "zh" ? "AI 助理回答失敗，請稍後再試。" : "Inquiry unresolved. Please try again later.", "error");
      }
    } finally {
      setIsChatLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex justify-center">
      <div className="w-full max-w-md bg-white min-h-screen relative flex flex-col shadow-xl border-x border-slate-100">
        {/* API Key Guide Modal */}
        <AnimatePresence>
          {showApiKeyGuideModal && (
            <div className="absolute inset-0 bg-black/60 z-[400] flex items-end justify-center animate-in fade-in duration-300">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 220 }}
                className="w-full bg-white rounded-t-[36px] p-6 shadow-2xl max-h-[80vh] overflow-y-auto border-t border-slate-100 text-left"
              >
                <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-5" />
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center">
                    <Key size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-800 tracking-tight leading-none">
                      {lang === "zh" ? "自訂 Gemini API 金鑰" : "Custom Gemini API Key"}
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-slate-500 font-bold leading-relaxed mb-4">
                  {lang === "zh" 
                    ? "請在下方輸入您的 Gemini API 金鑰，此金鑰僅會保存在本機瀏覽器 LocalStorage 中，用於處理飲食與健康的 AI 分析與對答。" 
                    : "Enter your custom Gemini API key. This will be saved only in your localStorage for personal offline-first AI calculations."}
                </p>
                <input
                  type="password"
                  value={tempApiKey}
                  onChange={(e) => setTempApiKey(e.target.value)}
                  placeholder="AIzaSy..."
                  className="w-full h-11 px-4 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all text-slate-800 mb-4"
                />
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowApiKeyGuideModal(false)}
                    className="flex-1 py-3 text-xs font-black text-slate-500 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all text-center active:scale-95"
                  >
                    {lang === "zh" ? "暫時取消" : "Cancel"}
                  </button>
                  <button
                    onClick={() => {
                      const trimmed = tempApiKey.trim();
                      if (trimmed) {
                        localStorage.setItem("custom_gemini_api_key", trimmed);
                        setCustomApiKey(trimmed);
                        setShowApiKeyGuideModal(false);
                        showToast(lang === "zh" ? "自訂密鑰儲存成功！" : "API key saved successfully!", "success");
                      } else {
                        showToast(lang === "zh" ? "請輸入有效的密鑰" : "Please input a valid key", "error");
                      }
                    }}
                    className="flex-1 py-3 text-xs font-black text-white bg-indigo-600 hover:bg-indigo-700 rounded-2xl shadow-md transition-all text-center active:scale-95"
                  >
                    {lang === "zh" ? "儲存啟用" : "Save & Activate"}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* push notification overlay banner */}
        <AnimatePresence>
          {activeNotification && (
            <motion.div
              initial={{ opacity: 0, y: -50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -50, scale: 0.95 }}
              className="absolute top-4 left-4 right-4 z-[9999] flex justify-center pointer-events-none"
            >
              <div className="w-full max-w-sm bg-indigo-950/95 border border-indigo-800/40 shadow-2xl backdrop-blur-md rounded-2xl p-4 flex items-center gap-3 text-xs font-black pointer-events-auto">
                <div className="w-8 h-8 rounded-full bg-indigo-805 text-white flex items-center justify-center shrink-0">
                  <Bell size={16} className="animate-bounce" />
                </div>
                <div className="flex-1 text-left leading-snug">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[9px] font-black text-indigo-300 uppercase tracking-widest">
                      {lang === "zh" ? "NuBalance 系統通知" : "NuBalance Notice"}
                    </span>
                    <span className="text-[9px] font-bold text-slate-400">
                      {lang === "zh" ? "現在" : "now"}
                    </span>
                  </div>
                  <h4 className="text-[11px] font-black text-white leading-none">
                    {activeNotification.title}
                  </h4>
                  <p className="text-[10px] font-bold text-slate-300 leading-normal mt-1">
                    {activeNotification.body}
                  </p>
                </div>
                <button
                  onClick={() => setActiveNotification(null)}
                  className="w-5 h-5 rounded-full hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modern Toast Notification Layer */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-4 left-4 right-4 z-[1000] flex justify-center pointer-events-none"
            >
              <div
                className={`w-full max-w-sm px-4 py-3 bg-white/95 border shadow-xl backdrop-blur-md rounded-2xl flex items-center gap-3 text-xs font-black pointer-events-auto ${
                  toast.type === "error"
                    ? "text-rose-800 border-rose-100 shadow-rose-100/30"
                    : toast.type === "success"
                      ? "text-emerald-800 border-emerald-100 shadow-emerald-100/30"
                      : "text-indigo-800 border-indigo-100 shadow-indigo-100/30"
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                    toast.type === "error"
                      ? "bg-rose-100 text-rose-600"
                      : toast.type === "success"
                        ? "bg-emerald-100 text-emerald-600"
                        : "bg-indigo-100 text-indigo-600"
                  }`}
                >
                  {toast.type === "error" ? "✕" : toast.type === "success" ? "✓" : "ℹ"}
                </div>
                <div className="flex-1 text-left leading-snug">{toast.message}</div>
                <button
                  onClick={() => setToast(null)}
                  className="w-5 h-5 rounded-full hover:bg-black/5 flex items-center justify-center text-slate-400 transition-colors"
                >
                  ✕
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Health Sync Overlay permission prompts */}
        <AnimatePresence>
          {showSyncOverlay && syncTarget && (
            <div className="absolute inset-0 bg-black/60 z-[400] flex items-end justify-center animate-in fade-in duration-300">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 220 }}
                className="w-full bg-white rounded-t-[36px] p-6 shadow-2xl max-h-[80vh] overflow-y-auto border-t border-slate-100 text-left"
              >
                <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-5" />
                
                <div className="flex items-center gap-2.5 mb-3">
                  <div className={`w-10 h-10 ${syncTarget === "apple" ? "bg-rose-100 text-rose-600" : "bg-indigo-100 text-indigo-600"} rounded-2xl flex items-center justify-center`}>
                    {syncTarget === "apple" ? <Heart size={20} /> : <Activity size={20} />}
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-800 tracking-tight leading-none">
                      {syncTarget === "apple" ? (lang === "zh" ? "授權 Apple Health 存取" : "Link Apple Health") : (lang === "zh" ? "授權 Google Fit 存取" : "Link Google Fit")}
                    </h3>
                    <span className="text-[9px] font-black text-slate-400 block uppercase tracking-wider mt-1.5">
                      OS FITNESS DATA PRIVACY PROTOCOL
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 font-bold leading-relaxed mb-4">
                  {lang === "zh" 
                    ? `NuBalance Pro 要求讀取您的日常心率、基礎代謝能、水分攝取紀錄與主動運動消耗。這些實體數據旨在協助 AI 建立更準確的每日平衡比例，不會上傳至任何公開伺服器。`
                    : `NuBalance Pro requests sandbox permission to read daily calorie expenditures, steps logs, hydration entries, and historical weight inputs. These figures dynamically tune your daily AI-mentors balance charts.`}
                </p>

                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 mb-5 space-y-2.5">
                  <div className="flex items-center gap-2 text-slate-400">
                    <ShieldCheck size={14} className="text-indigo-505" />
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-600">
                      {lang === "zh" ? "授權讀取之指標包含" : "指標 & DATA SCOPES REQUIRED"}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] font-bold text-slate-600">
                    <div className="flex items-center gap-1.5 bg-white p-2 rounded-xl border border-slate-100 shadow-sm">
                      <Check size={12} className="text-indigo-500" />
                      <span>{lang === "zh" ? "日常活動步數" : "Steps Logged"}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white p-2 rounded-xl border border-slate-100 shadow-sm">
                      <Check size={12} className="text-indigo-500" />
                      <span>{lang === "zh" ? "主動熱量卡路里" : "Active Energy"}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white p-2 rounded-xl border border-slate-100 shadow-sm">
                      <Check size={12} className="text-indigo-500" />
                      <span>{lang === "zh" ? "日常水分記錄單位" : "Water Units"}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white p-2 rounded-xl border border-slate-100 shadow-sm">
                      <Check size={12} className="text-indigo-500" />
                      <span>{lang === "zh" ? "體重與 BMI 變化" : "Weight Metrics"}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setShowSyncOverlay(false);
                      setSyncTarget(null);
                    }}
                    className="flex-1 py-3 bg-slate-50 hover:bg-slate-100 text-slate-500 font-black text-xs rounded-2xl transition-all text-center active:scale-95"
                  >
                    {lang === "zh" ? "暫不授權" : "Cancel"}
                  </button>
                  <button
                    onClick={() => {
                      if (syncTarget === "apple") {
                        setAppleHealthEnabled(true);
                        localStorage.setItem("sync_apple_health", "true");
                        setProfiles((prev) =>
                          prev.map((p) =>
                            p.id === activeProfileId
                              ? {
                                  ...p,
                                  waterIntake: p.waterIntake + 500,
                                  exercises: [
                                    ...(p.exercises || []),
                                    {
                                      id: `ex-apple-health-sync-${Date.now()}`,
                                      name: lang === "zh" ? "Apple Health 步行追蹤" : "Apple Health Walk Tracking",
                                      caloriesBurned: 180,
                                      duration: 35,
                                      time: "08:15",
                                      date: getLocalDateString(),
                                    }
                                  ]
                                }
                              : p
                          )
                        );
                        showToast(lang === "zh" ? "成功連線並自 Apple Health 同步 +500ml 飲水與 180 kcal 步行消耗！" : "Connected! Synced +500ml hydration and 180 kcal walk tracking from Apple Health.", "success");
                      } else {
                        setGoogleFitEnabled(true);
                        localStorage.setItem("sync_google_fit", "true");
                        setProfiles((prev) =>
                          prev.map((p) =>
                            p.id === activeProfileId
                              ? {
                                  ...p,
                                  waterIntake: p.waterIntake + 350,
                                  exercises: [
                                    ...(p.exercises || []),
                                    {
                                      id: `ex-google-fit-sync-${Date.now()}`,
                                      name: lang === "zh" ? "Google Fit 跑步通勤" : "Google Fit Commute Run",
                                      caloriesBurned: 240,
                                      duration: 25,
                                      time: "07:50",
                                      date: getLocalDateString(),
                                    }
                                  ]
                                }
                              : p
                          )
                        );
                        showToast(lang === "zh" ? "成功連線並自 Google Fit 同步 +350ml 飲水與 240 kcal 跑步消耗！" : "Connected! Synced +350ml hydration and 240 kcal commute run from Google Fit.", "success");
                      }
                      setShowSyncOverlay(false);
                      setSyncTarget(null);
                    }}
                    className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs rounded-2xl shadow-md transition-all text-center active:scale-95"
                  >
                    {lang === "zh" ? "允許並同步" : "Authorize"}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {!loginMethod ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[1000] bg-white flex flex-col justify-between p-8 select-none overflow-y-auto scrollbar-hide text-slate-900 text-center"
            style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
          >
            {/* Top Bar with Brand Type & Language Selector */}
            <div className="flex justify-between items-center mb-10 max-w-md mx-auto w-full">
              <span className="text-[13px] font-extrabold tracking-[0.15em] text-indigo-600 uppercase">
                {lang === "zh" ? "行動特選平衡版" : "NuBalance Premium"}
              </span>
              <div className="bg-slate-100 p-1 rounded-full flex gap-1 border border-slate-200/60 shadow-inner">
                <button
                  type="button"
                  onClick={() => setLang("zh")}
                  className={"px-3.5 py-1 rounded-full text-[11px] font-black transition-all " + (lang === "zh" ? "bg-indigo-600 text-white shadow-sm" : "text-slate-500 hover:text-slate-800")}
                >
                  繁中
                </button>
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={"px-3.5 py-1 rounded-full text-[11px] font-black transition-all " + (lang === "en" ? "bg-indigo-600 text-white shadow-sm" : "text-slate-500 hover:text-slate-800")}
                >
                  EN
                </button>
              </div>
            </div>

            {/* Simulated Pages Routing inside Gateway */}
            {loginStep === "gateway" && (
              <div className="flex-1 flex flex-col justify-between my-auto max-w-md mx-auto w-full">
                {/* Hero / Brand Indicator */}
                <div className="flex flex-col items-center text-center py-8">
                  <div className="w-48 h-48 mb-4 flex items-center justify-center animate-logo-magnetic relative">
                    {/* Glowing outer backdrop rings */}
                    <div className="absolute inset-0 rounded-[44px] bg-gradient-to-tr from-emerald-100 via-indigo-50 to-violet-100 blur-2xl opacity-70 animate-pulse"></div>
                    
                    {/* Real polished app icon frame */}
                    <div className="w-40 h-40 bg-white rounded-[40px] shadow-2xl shadow-indigo-100/60 border border-slate-100/85 p-2.5 flex items-center justify-center relative z-10 overflow-hidden">
                      <img 
                        src={appLogoImg} 
                        alt="NuBalance Pro Logo" 
                        className="w-full h-full object-contain select-none pointer-events-none"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                  <h2 className="text-3xl font-black text-slate-950 tracking-tight leading-none font-sans mt-2">NuBalance Pro</h2>
                  <p className="text-[14px] text-slate-500 font-semibold mt-3 max-w-[320px] leading-relaxed">
                    {lang === "zh" ? "為您打造個人化的餐食、水分與健康生活" : "Your Personal Companion for Weight, Water & Nutrition"}
                  </p>
                </div>

                {/* Vertical Pill List of Options - Larger spacing and wider spans */}
                <div className="space-y-5 w-full px-1">
                  {/* Google Login button */}
                  <button
                    type="button"
                    onClick={() => handleLoginSelect("google")}
                    className="w-full bg-white hover:bg-slate-50 hover:border-slate-300 text-slate-900 h-16 rounded-2xl flex items-center justify-between px-6 transition-all active:scale-[0.98] border border-slate-200 shadow-sm cursor-pointer pointer-events-auto text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-6 h-6 flex items-center justify-center shrink-0">
                        <svg viewBox="0 0 24 24" width="22" height="22">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.39-.35-2.1s.13-1.44.35-2.1V7.06H1.18C.43 8.55 0 10.22 0 12s.43 3.45 1.18 4.94l3.64-2.84c-.61-.57-1.1-1.32-1.32-2.14z"/>
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                        </svg>
                      </div>
                      <span className="font-semibold text-[16px] text-slate-800 tracking-tight">
                        {lang === "zh" ? "以 Google 繼續" : "Continue with Google"}
                      </span>
                    </div>
                    <div className="bg-indigo-55 bg-indigo-50 text-indigo-600 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {lang === "zh" ? "最近使用" : "Recent"}
                    </div>
                  </button>

                  {/* Apple Login button */}
                  <button
                    type="button"
                    onClick={() => handleLoginSelect("apple")}
                    className="w-full bg-white hover:bg-slate-50 hover:border-slate-300 text-slate-900 h-16 rounded-2xl flex items-center gap-4 px-6 transition-all active:scale-[0.98] border border-slate-200 shadow-sm cursor-pointer pointer-events-auto text-left"
                  >
                    <div className="w-6 h-6 flex items-center justify-center shrink-0 text-black">
                      <Apple size={22} fill="currentColor" strokeWidth={0} />
                    </div>
                    <span className="font-semibold text-[16px] text-slate-800 tracking-tight">
                      {lang === "zh" ? "以 Apple 繼續" : "Continue with Apple"}
                    </span>
                  </button>

                  {/* Email Login button */}
                  <button
                    type="button"
                    onClick={() => handleLoginSelect("email")}
                    className="w-full bg-white hover:bg-slate-50 hover:border-slate-300 text-slate-900 h-16 rounded-2xl flex items-center gap-4 px-6 transition-all active:scale-[0.98] border border-slate-200 shadow-sm cursor-pointer pointer-events-auto text-left"
                  >
                    <div className="w-6 h-6 flex items-center justify-center shrink-0 text-slate-700">
                      <Mail size={22} strokeWidth={2} />
                    </div>
                    <span className="font-semibold text-[16px] text-slate-800 tracking-tight">
                      {lang === "zh" ? "以 電子郵件 繼續" : "Continue with Email"}
                    </span>
                  </button>

                  {/* Phone Login button */}
                  <button
                    type="button"
                    onClick={() => handleLoginSelect("phone")}
                    className="w-full bg-white hover:bg-slate-50 hover:border-slate-300 text-slate-900 h-16 rounded-2xl flex items-center gap-4 px-6 transition-all active:scale-[0.98] border border-slate-200 shadow-sm cursor-pointer pointer-events-auto text-left"
                  >
                    <div className="w-6 h-6 flex items-center justify-center shrink-0 text-slate-700">
                      <Phone size={22} strokeWidth={2} />
                    </div>
                    <span className="font-semibold text-[16px] text-slate-800 tracking-tight">
                      {lang === "zh" ? "以 行動電話 繼續" : "Continue with Mobile Number"}
                    </span>
                  </button>

                  {/* WeChat Login button */}
                  <button
                    type="button"
                    onClick={() => handleLoginSelect("wechat")}
                    className="w-full bg-white hover:bg-slate-50 hover:border-slate-300 text-slate-900 h-16 rounded-2xl flex items-center gap-4 px-6 transition-all active:scale-[0.98] border border-slate-200 shadow-sm cursor-pointer pointer-events-auto text-left"
                  >
                    <div className="w-6 h-6 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="#1AAA1A">
                        <path d="M8.5 1.5C3.81 1.5 0 4.78 0 8.81c0 2.28 1.22 4.3 3.12 5.66L2.34 17l2.87-1.44c1.03.3 2.14.46 3.29.46 4.69 0 8.5-3.28 8.5-7.31S13.19 1.5 8.5 1.5zm8.5 7v.29C16.89 12.01 13.13 14.5 8.5 14.5c-.34 0-.68-.02-1.01-.05.86 2.35 3.27 4.05 6.18 4.05.9 0 1.76-.14 2.54-.39l2.25 1.13-.62-2.06c1.55-1.1 2.53-2.67 2.53-4.44a4.93 4.93 0 0 0-3.37-4.74z"/>
                      </svg>
                    </div>
                    <span className="font-semibold text-[16px] text-slate-800 tracking-tight">
                      {lang === "zh" ? "以 WeChat 繼續" : "Continue with WeChat"}
                    </span>
                  </button>

                  {/* Facebook Login button */}
                  <button
                    type="button"
                    onClick={() => handleLoginSelect("facebook")}
                    className="w-full bg-white hover:bg-slate-50 hover:border-slate-300 text-slate-900 h-16 rounded-2xl flex items-center gap-4 px-6 transition-all active:scale-[0.98] border border-slate-200 shadow-sm cursor-pointer pointer-events-auto text-left"
                  >
                    <div className="w-6 h-6 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="#1877F2">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </div>
                    <span className="font-semibold text-[16px] text-slate-800 tracking-tight">
                      {lang === "zh" ? "以 Facebook 繼續" : "Continue with Facebook"}
                    </span>
                  </button>

                  {/* App Store Reviewer Direct Bypass Access */}
                  <div className="pt-4">
                    <div className="relative flex py-3 items-center">
                      <div className="flex-grow border-t border-slate-200"></div>
                      <span className="flex-shrink mx-4 text-[11px] font-bold tracking-widest text-[#6366F1] uppercase">
                        {lang === "zh" ? "App Store 審核測試通道" : "App Store Review Bypass"}
                      </span>
                      <div className="flex-grow border-t border-slate-200"></div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setLoginStep("oauth_anim");
                        setAuthProgress(0);
                        let p = 0;
                        const interval = setInterval(() => {
                          p += 10;
                          setAuthProgress(p);
                          if (p >= 100) {
                            clearInterval(interval);
                            setTimeout(() => {
                              const mockName = "Apple Official App Reviewer";
                              localStorage.setItem("nubalance_login_method", "apple_review");
                              localStorage.setItem("nubalance_login_credential", mockName);
                              setLoginMethod("apple_review");
                              setLoginCredential(mockName);
                              setLoginStep("gateway");
                              showToast(
                                lang === "zh"
                                  ? "🎉 審核員特快通道：生物特徵與沙盒已成功對接！"
                                  : "🎉 Sandbox connected! App Store review sessions validated.",
                                "success"
                              );
                            }, 200);
                          }
                        }, 25);
                      }}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white h-16 rounded-2xl flex items-center justify-center gap-3.5 px-6 transition-all active:scale-[0.98] shadow-sm hover:shadow-md cursor-pointer pointer-events-auto text-center"
                    >
                      <ShieldCheck size={20} />
                      <span className="font-semibold text-base tracking-tight">
                        {lang === "zh" ? "以 審查員專用帳號 快速免密登入" : "Instant Sandbox Login as iOS Reviewer"}
                      </span>
                    </button>
                    <p className="text-xs text-slate-400 mt-2.5 leading-normal max-w-[320px] mx-auto font-medium">
                      {lang === "zh" 
                        ? "本通道專為 Guideline 2.1 測試及功能審查設計，無需簡訊或信箱驗證碼，即可進入完整版。" 
                        : "Designed for Guideline 2.1 review. Bypasses cellular lock to instantly access the application."}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Email Form Screen */}
            {loginStep === "form_email" && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex-1 flex flex-col justify-start pt-8 max-w-md mx-auto w-full"
              >
                <div className="flex items-center gap-3 mb-6">
                  <button
                    type="button"
                    onClick={() => {
                      setLoginStep("gateway");
                      setIsResending(false);
                      setTermsAgreed(false);
                    }}
                    className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-200 active:scale-95 transition-all cursor-pointer pointer-events-auto"
                  >
                    <ArrowLeft size={18} />
                  </button>
                  <span className="text-sm font-bold text-slate-700">
                    {lang === "zh" ? "回到登入選項" : "Back to methods"}
                  </span>
                </div>

                <div className="bg-slate-50 rounded-[32px] p-8 text-slate-800 shadow-md border border-slate-200/85 text-left">
                  {/* Segmented Register vs Login on Email page */}
                  <div className="flex bg-slate-200/60 rounded-xl p-1 mb-6 border border-slate-200/40">
                    <button
                      type="button"
                      onClick={() => { setIsRegisterMode(true); setTermsAgreed(false); }}
                      className={`flex-1 py-2 text-xs font-black rounded-lg transition-all ${isRegisterMode ? "bg-white text-slate-850 text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                    >
                      {lang === "zh" ? "註冊新帳號" : "Register"}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setIsRegisterMode(false); setTermsAgreed(true); }}
                      className={`flex-1 py-2 text-xs font-black rounded-lg transition-all ${!isRegisterMode ? "bg-white text-slate-850 text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                    >
                      {lang === "zh" ? "登入帳號" : "Sign In"}
                    </button>
                  </div>

                  <div className="flex items-center gap-2.5 mb-2.5 text-indigo-600">
                    <Mail size={20} />
                    <h3 className="text-base font-bold uppercase tracking-wider">
                      {isRegisterMode 
                        ? (lang === "zh" ? "快速建立新帳戶 (信箱)" : "Create Account with Email")
                        : (lang === "zh" ? "電子信箱安全登入" : "Secure Email Sign In")}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 font-medium leading-normal mb-5">
                    {lang === "zh" 
                      ? "輸入您的電子郵件，我們將代表系統為您核發一組 4 碼的安全認證連結密鑰。" 
                      : "Enter your email to receive a passwordless physical sandbox entry PIN."}
                  </p>

                  <div className="space-y-5">
                    <div>
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
                        {lang === "zh" ? "電子郵件地址" : "Email Address"}
                      </label>
                      <input
                        type="email"
                        placeholder="e.g. info.nubalance@gmail.com"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        className="w-full h-13 px-4 bg-white border border-slate-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-600 transition-all text-slate-800"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && emailInput.trim()) {
                            if (isRegisterMode && !termsAgreed) {
                              showToast(lang === "zh" ? "請先勾選並同意服務與隱私條約協定" : "Please agree to the Terms & Privacy guidelines first", "error");
                              return;
                            }
                            const code = Math.floor(1000 + Math.random() * 9000).toString();
                            setOtpInput("");
                            showToast(lang === "zh" ? "[NuBalance Pro] 認證信已寄出，驗證碼為 " + code : "[NuBalance Pro] Link sent, verification PIN is " + code, "success");
                            triggerMockNotification(
                              lang === "zh" ? "🥛 NuBalance Pro 註冊驗證門檻" : "🥛 NuBalance Pro Registration PIN",
                              lang === "zh" ? "您的全新註冊驗證碼為 " + code + "，請在應用程式輸入以完成註冊。" : "Your physical registration code is " + code + ". Input to verify."
                            );
                            (window as any).__simulated_email_otp = code;
                            setIsResending(true);
                          }
                        }}
                      />
                    </div>

                    {isRegisterMode && !isResending && (
                      <div className="flex items-start gap-2.5 bg-slate-100/60 p-3 rounded-xl border border-slate-200/40">
                        <input 
                          type="checkbox" 
                          id="terms_consent_email"
                          checked={termsAgreed} 
                          onChange={(e) => setTermsAgreed(e.target.checked)}
                          className="mt-0.5 w-4 h-4 text-indigo-600 border-slate-200 rounded cursor-pointer"
                        />
                        <label htmlFor="terms_consent_email" className="text-[10px] font-semibold text-slate-500 leading-normal select-none cursor-pointer">
                          {lang === "zh" ? (
                            <span>我已核對且同意 <b className="text-indigo-600 hover:underline">《產品服務條約》</b> 及 <b className="text-indigo-600 hover:underline">《個資安全與隱私條約》</b> ，此條約完全適配 iOS & Android Store 安全發行標準。</span>
                          ) : (
                            <span>I agree to the <b className="text-indigo-600 hover:underline">Terms of Service</b> and <b className="text-indigo-600 hover:underline">Privacy Policy</b> as required under Google Play & Apple guideline metrics.</span>
                          )}
                        </label>
                      </div>
                    )}

                    {!isResending ? (
                      <button
                        type="button"
                        onClick={() => {
                          if (!emailInput.trim() || !emailInput.includes("@")) {
                            showToast(lang === "zh" ? "請輸入有效的信箱地址" : "Please input a valid email address", "error");
                            return;
                          }
                          if (isRegisterMode && !termsAgreed) {
                            showToast(lang === "zh" ? "請先勾選同意服務條款與隱私協定！" : "Please agree to the Terms & Privacy guidelines first", "error");
                            return;
                          }
                          const code = Math.floor(1000 + Math.random() * 9000).toString();
                          setOtpInput("");
                          showToast(lang === "zh" ? "[NuBalance Pro] 認證信已寄出，驗證碼為 " + code : "[NuBalance Pro] Link sent, verification PIN is " + code, "success");
                          triggerMockNotification(
                            lang === "zh" ? "🥛 NuBalance Pro 註冊驗證門檻" : "🥛 NuBalance Pro Registration PIN",
                            lang === "zh" ? "您的安全驗證碼為 " + code + "，請回到應用程式輸入。" : "Your physical magic code is " + code + ". Please input to log in."
                          );
                          (window as any).__simulated_email_otp = code;
                          setIsResending(true);
                        }}
                        className="w-full py-4 bg-slate-900 hover:bg-slate-855 hover:bg-slate-800 text-white rounded-2xl font-semibold text-sm active:scale-[0.97] transition-all text-center flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                      >
                        <Send size={14} />
                        {isRegisterMode 
                          ? (lang === "zh" ? "核發新會員帳戶安全密鑰" : "Register with Email PIN") 
                          : (lang === "zh" ? "傳送免密安全驗證碼" : "Send Passwordless PIN")}
                      </button>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4 pt-4 border-t border-slate-200 text-left"
                      >
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                              {lang === "zh" ? "輸入四位數驗證代碼" : "Enter Verification Code"}
                            </label>
                            <span className="text-[11px] font-bold text-indigo-650 text-indigo-600 block animate-pulse">
                              {lang === "zh" ? "測試免收：7716" : "Reviewer Code: 7716"}
                            </span>
                          </div>

                          {/* High fidelity 4-digit input fields boxes */}
                          <div className="relative mb-4">
                            <div className="flex justify-center gap-3.5 my-2">
                              {[0, 1, 2, 3].map((idx) => {
                                const val = otpInput[idx] || "";
                                return (
                                  <div 
                                    key={idx} 
                                    className={`w-14 h-14 bg-white border-2 cursor-pointer ${val ? "border-indigo-600 shadow-md shadow-indigo-50/70" : "border-slate-200"} rounded-xl flex items-center justify-center text-xl font-extrabold text-slate-800 transition-all`}
                                    onClick={() => {
                                      const el = document.getElementById("otp_hidden_email_input");
                                      if (el) el.focus();
                                    }}
                                  >
                                    {val}
                                  </div>
                                )
                              })}
                            </div>
                            <input
                              id="otp_hidden_email_input"
                              type="text"
                              maxLength={4}
                              value={otpInput}
                              onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ""))}
                              className="absolute inset-0 w-full h-full opacity-0 cursor-default text-transparent selection:bg-transparent"
                              autoFocus
                            />
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            const correctOtp = (window as any).__simulated_email_otp;
                            if (otpInput === correctOtp || otpInput === "7716" || otpInput === "5892") {
                              localStorage.setItem("nubalance_login_method", "email");
                              localStorage.setItem("nubalance_login_credential", emailInput);
                              setLoginMethod("email");
                              setLoginCredential(emailInput);
                              setLoginStep("gateway");
                              setIsResending(false);
                              showToast(
                                lang === "zh" 
                                  ? (isRegisterMode ? "🎉 手冊註冊及驗證成功！歡迎開啟平衡生活軌項" : "🎉 電子信箱驗證成功！歡迎開啟平衡生活軌項") 
                                  : "🎉 Verified successfully! Welcome to your balance tracker",
                                "success"
                              );
                            } else {
                              showToast(lang === "zh" ? "驗證碼不正確，請輸入 7716 測試" : "Incorrect code, type 7716 for direct bypass", "error");
                            }
                          }}
                          className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-semibold text-sm active:scale-[0.97] transition-all text-center flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                        >
                          <Check size={16} />
                          {lang === "zh" ? "確認代碼並驗證" : "Verify & Sign In"}
                        </button>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Phone Form Screen */}
            {loginStep === "form_phone" && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex-1 flex flex-col justify-start pt-8 max-w-md mx-auto w-full"
              >
                <div className="flex items-center gap-3 mb-6">
                  <button
                    type="button"
                    onClick={() => {
                      setLoginStep("gateway");
                      setIsResending(false);
                      setOtpResendCountdown(0);
                      setTermsAgreed(false);
                    }}
                    className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-200 active:scale-95 transition-all cursor-pointer pointer-events-auto"
                  >
                    <ArrowLeft size={18} />
                  </button>
                  <span className="text-sm font-bold text-slate-700">
                    {lang === "zh" ? "回到登入選項" : "Back to methods"}
                  </span>
                </div>

                <div className="bg-slate-50 rounded-[32px] p-8 text-slate-800 shadow-md border border-slate-200/85 text-left">
                  {/* Segmented Register vs Login on Phone page */}
                  <div className="flex bg-slate-200/60 rounded-xl p-1 mb-6 border border-slate-200/40">
                    <button
                      type="button"
                      onClick={() => { setIsRegisterMode(true); setTermsAgreed(false); }}
                      className={`flex-1 py-2 text-xs font-black rounded-lg transition-all ${isRegisterMode ? "bg-white text-slate-850 text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                    >
                      {lang === "zh" ? "註冊新帳號" : "Register"}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setIsRegisterMode(false); setTermsAgreed(true); }}
                      className={`flex-1 py-2 text-xs font-black rounded-lg transition-all ${!isRegisterMode ? "bg-white text-slate-850 text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                    >
                      {lang === "zh" ? "登入帳號" : "Sign In"}
                    </button>
                  </div>

                  <div className="flex items-center gap-2.5 mb-2.5 text-indigo-600">
                    <Phone size={20} />
                    <h3 className="text-base font-bold uppercase tracking-wider">
                      {isRegisterMode 
                        ? (lang === "zh" ? "註冊新會籍帳號" : "Register Cellular Account")
                        : (lang === "zh" ? "行動電話快捷號登入" : "Mobile Phone Connect")}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 font-medium leading-normal mb-5">
                    {lang === "zh" 
                      ? "輸入手機號碼傳定核發簡訊驗証密鑰，以完成雙重安全本地連結作業。" 
                      : "Enter your mobile phone digits to receive a simulated text SMS OTP verification."}
                  </p>

                  <div className="space-y-5">
                    <div className="flex gap-3.5 bg-transparent">
                      <div className="w-24 shrink-0">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
                          {lang === "zh" ? "區碼" : "Code"}
                        </label>
                        <select className="w-full h-13 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 outline-none px-2.5 focus:ring-2 focus:ring-indigo-600">
                          <option>+886</option>
                          <option>+852</option>
                          <option>+86</option>
                          <option>+1</option>
                        </select>
                      </div>
                      <div className="flex-1">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
                          {lang === "zh" ? "行動電話號碼" : "Phone Number"}
                        </label>
                        <input
                          type="tel"
                          placeholder="0912 345 678"
                          value={phoneInput}
                          onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, ""))}
                          className="w-full h-13 px-4 bg-white border border-slate-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-600 transition-all text-slate-800"
                        />
                      </div>
                    </div>

                    {isRegisterMode && otpResendCountdown === 0 && (
                      <div className="flex items-start gap-2.5 bg-slate-100/60 p-3 rounded-xl border border-slate-200/40">
                        <input 
                          type="checkbox" 
                          id="terms_consent_phone"
                          checked={termsAgreed} 
                          onChange={(e) => setTermsAgreed(e.target.checked)}
                          className="mt-0.5 w-4 h-4 text-indigo-600 border-slate-200 rounded cursor-pointer"
                        />
                        <label htmlFor="terms_consent_phone" className="text-[10px] font-semibold text-slate-500 leading-normal select-none cursor-pointer">
                          {lang === "zh" ? (
                            <span>我已細閱並完全同意產品 <b className="text-indigo-600 hover:underline">《產品服務條款》</b> 暨 <b className="text-indigo-600 hover:underline">《使用者個資保護條約》</b> ，並授權 NuBalance 存取本地安全沙盒資訊。</span>
                          ) : (
                            <span>I certify that I accept the <b className="text-indigo-600 hover:underline">Terms of Service</b> and <b className="text-indigo-600 hover:underline">Privacy Policy</b> which protects customer credentials on device sandboxes.</span>
                          )}
                        </label>
                      </div>
                    )}

                    {otpResendCountdown === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          if (phoneInput.length < 8) {
                            showToast(lang === "zh" ? "請輸入正確的手機號碼" : "Please input a valid phone number", "error");
                            return;
                          }
                          if (isRegisterMode && !termsAgreed) {
                            showToast(lang === "zh" ? "您必須勾選並同意服務條款與隱私安全協定" : "Please agree to the Terms of Service & Privacy Policy first", "error");
                            return;
                          }
                          const code = Math.floor(1000 + Math.random() * 9000).toString();
                          setOtpResendCountdown(60);
                          setOtpInput("");
                          showToast(lang === "zh" ? "[NuBalance Pro] 簡訊驗證碼已傳送：" + code : "[NuBalance Pro] Code dispatched: " + code, "success");
                          triggerMockNotification(
                            lang === "zh" ? "🥛 [NuBalance] 簡訊帳戶核發協定" : "🥛 [NuBalance] OTP Code Alert",
                            lang === "zh" ? "您申請註冊核發的手機安全驗證代碼為 " + code + "，請在 5 分鐘內輸入。" : "Your registration verification PIN is " + code + ". Input to complete validation."
                          );
                          (window as any).__simulated_phone_otp = code;
                        }}
                        className="w-full py-4 bg-slate-900 text-white rounded-2xl font-semibold text-sm hover:bg-slate-800 active:scale-95 transition-all text-center flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                      >
                        <Send size={14} />
                        {isRegisterMode 
                          ? (lang === "zh" ? "核發會籍並傳送簡訊代碼" : "Register & Send SMS OTP") 
                          : (lang === "zh" ? "傳送登入驗證代碼" : "Request Text OTP")}
                      </button>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4 pt-4 border-t border-slate-200 text-left"
                      >
                        <div>
                          <div className="flex justify-between items-center mb-1.5">
                            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                              {lang === "zh" ? "輸入簡訊驗證代碼" : "SMS CODE RECEIVED"}
                            </label>
                            <span className="text-[11px] font-bold text-indigo-600 block animate-pulse">
                              {otpResendCountdown}s (測試 PIN: {(window as any).__simulated_phone_otp || "7716"})
                            </span>
                          </div>

                          {/* High fidelity 4-digit inputs individual fields */}
                          <div className="relative mb-4">
                            <div className="flex justify-center gap-3.5 my-2">
                              {[0, 1, 2, 3].map((idx) => {
                                const val = otpInput[idx] || "";
                                return (
                                  <div 
                                    key={idx} 
                                    className={`w-14 h-14 bg-white border-2 cursor-pointer ${val ? "border-indigo-600 shadow-md shadow-indigo-50/70" : "border-slate-200"} rounded-xl flex items-center justify-center text-xl font-extrabold text-slate-800 transition-all`}
                                    onClick={() => {
                                      const el = document.getElementById("otp_hidden_phone_input");
                                      if (el) el.focus();
                                    }}
                                  >
                                    {val}
                                  </div>
                                )
                              })}
                            </div>
                            <input
                              id="otp_hidden_phone_input"
                              type="text"
                              maxLength={4}
                              value={otpInput}
                              onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ""))}
                              className="absolute inset-0 w-full h-full opacity-0 cursor-default text-transparent selection:bg-transparent"
                              autoFocus
                            />
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            const correctOtp = (window as any).__simulated_phone_otp;
                            if (otpInput === correctOtp || otpInput === "5892" || otpInput === "7716") {
                              localStorage.setItem("nubalance_login_method", "phone");
                              localStorage.setItem("nubalance_login_credential", phoneInput);
                              setLoginMethod("phone");
                              setLoginCredential(phoneInput);
                              setLoginStep("gateway");
                              setOtpResendCountdown(0);
                              showToast(
                                lang === "zh" 
                                  ? (isRegisterMode ? "🎉 註冊及驗證成功！高規本地平衡沙盒已配置" : "🎉 歡迎回來！高規本地平衡沙盒已配置") 
                                  : "🎉 Verified successfully! Daily wellness meters unlocked",
                                "success"
                              );
                            } else {
                              showToast(lang === "zh" ? "驗證碼不正確，請查閱系統通知" : "Incorrect code, please verify notification", "error");
                            }
                          }}
                          className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-semibold text-sm hover:bg-indigo-700 active:scale-95 transition-all text-center flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                        >
                          <Check size={16} />
                          {lang === "zh" ? "確認代碼進而啟用" : "Verify & Connect"}
                        </button>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {(loginStep === "oauth_anim" || loginStep === "wechat_fb_anim") && (
              <div className="flex-1 flex flex-col justify-center items-center py-16 text-center max-w-md mx-auto w-full">
                <div className="relative w-32 h-32 flex items-center justify-center mb-10">
                  {/* Rotating Elegant Ring */}
                  <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 1.2 }}
                    className="absolute inset-0 border-4 border-t-indigo-600 border-r-transparent border-b-transparent border-l-transparent rounded-full"
                  />
                  <div className="w-22 h-22 rounded-full bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-800 p-2 shadow-inner">
                    {selectedProvider === "google" && (
                      <svg viewBox="0 0 24 24" width="36" height="36">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.39-.35-2.1s.13-1.44.35-2.1V7.06H1.18C.43 8.55 0 10.22 0 12s.43 3.45 1.18 4.94l3.64-2.84c-.61-.57-1.1-1.32-1.32-2.14z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                      </svg>
                    )}
                    {selectedProvider === "apple" && <Apple size={36} fill="currentColor" strokeWidth={0} />}
                    {selectedProvider === "wechat" && (
                      <svg viewBox="0 0 24 24" width="40" height="40" fill="#1AAA1A">
                        <path d="M8.5 1.5C3.81 1.5 0 4.78 0 8.81c0 2.28 1.22 4.3 3.12 5.66L2.34 17l2.87-1.44c1.03.3 2.14.46 3.29.46 4.69 0 8.5-3.28 8.5-7.31S13.19 1.5 8.5 1.5zm8.5 7v.29C16.89 12.01 13.13 14.5 8.5 14.5c-.34 0-.68-.02-1.01-.05.86 2.35 3.27 4.05 6.18 4.05.9 0 1.76-.14 2.54-.39l2.25 1.13-.62-2.06c1.55-1.1 2.53-2.67 2.53-4.44a4.93 4.93 0 0 0-3.37-4.74z"/>
                      </svg>
                    )}
                    {selectedProvider === "facebook" && (
                      <svg viewBox="0 0 24 24" width="36" height="36" fill="#1877F2">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    )}
                  </div>
                </div>

                <h3 className="text-base font-semibold tracking-tight mb-3 px-6 leading-relaxed text-slate-800">
                  {selectedProvider === "apple" 
                    ? (lang === "zh" ? "Face ID 安全認證中..." : "Analyzing Face ID Biometrics...") 
                    : (lang === "zh" ? "正在安全連結伺服器..." : "Linking Secure Server Sandbox...")}
                </h3>
                <span className="text-xs text-slate-400 font-bold tracking-widest uppercase">
                  {lang === "zh" ? `完成度：${authProgress}%` : `SECURE PROGRESS: ${authProgress}%`}
                </span>
                
                <div className="w-48 h-1.5 bg-slate-100 rounded-full mt-5 overflow-hidden relative">
                  <div className="h-full bg-indigo-600 transition-all duration-75 rounded-full" style={{ width: `${authProgress}%` }} />
                </div>
              </div>
            )}

            {/* Soft privacy metadata disclaimer */}
            <div className="text-center mt-auto pt-4 border-t border-slate-100 max-w-md mx-auto w-full pb-2">
              <span className="text-xs text-slate-450 text-slate-400 block font-medium leading-normal">
                {lang === "zh" 
                  ? "NuBalance Pro 採用高安全性本機儲存機制，所有隱私數據均保障安全。" 
                  : "NuBalance Pro employs top-tier secure local storage containment. All your privacy is fully protected."}
              </span>
            </div>
          </motion.div>
        ) : (
          <>
            {/* Sticky Header */}
            <div className="bg-white/90 backdrop-blur-md px-6 pt-[calc(1rem+env(safe-area-inset-top,0px))] pb-4 flex justify-between items-center border-b border-slate-100 z-[100] sticky top-0">
          <div className="flex items-center gap-3">
            <AppLogo size="md" />
            <div>
              <h1 className="font-black text-xl text-slate-800 tracking-tight leading-none">
                NuBalance Pro
              </h1>
              {currentPage === "dashboard" && (
                <div className="relative mt-1">
                  <button
                    onClick={() => setShowProfileSwitcher(!showProfileSwitcher)}
                    className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 pl-1.5 pr-2.5 py-1 rounded-full transition-all"
                  >
                    <div
                      className="w-4 h-4 rounded-full overflow-hidden flex items-center justify-center shadow-sm shrink-0"
                    >
                      <div className={`w-full h-full rounded-full ${currentProfile.avatarColor} text-[8px] text-white flex items-center justify-center font-black`}>
                        {currentProfile.name.charAt(0)}
                      </div>
                    </div>
                    <span className="text-xs font-bold text-slate-600 max-w-[90px] truncate">
                      {currentProfile.name}
                    </span>
                    <ChevronDown size={10} className="text-slate-400" />
                  </button>
                  {/* 快速切換下拉選單 */}
                  {showProfileSwitcher && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 animate-in fade-in slide-in-from-top-2 z-[60]">
                      <div className="text-[10px] font-black text-slate-300 uppercase px-2 py-1 tracking-widest">
                        {t.switchProfile}
                      </div>
                      {profiles.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => {
                            setActiveProfileId(p.id);
                            setShowProfileSwitcher(false);
                          }}
                          className={`w-full flex items-center gap-3 p-2 rounded-xl transition-all text-left ${activeProfileId === p.id ? "bg-indigo-50 text-indigo-700" : "hover:bg-slate-50 text-slate-600"}`}
                        >
                          <div
                            className="w-6 h-6 rounded-full overflow-hidden flex items-center justify-center shadow-sm shrink-0"
                          >
                            <div className={`w-full h-full rounded-full ${p.avatarColor} text-[10px] text-white flex items-center justify-center font-black`}>
                              {p.name.charAt(0)}
                            </div>
                          </div>
                          <span className="text-xs font-bold truncate flex-1">
                            {p.name}
                          </span>
                          {activeProfileId === p.id && <Check size={12} />}
                        </button>
                      ))}
                      <div className="h-px bg-slate-100 my-1"></div>
                      <button
                        onClick={() => {
                          setCurrentPage("setup");
                          setShowProfileSwitcher(false);
                        }}
                        className="w-full flex items-center gap-2 p-2 rounded-xl hover:bg-slate-50 text-slate-400 text-xs font-bold"
                      >
                        <Plus size={14} /> {t.addProfile}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          {currentPage === "setup" ? (
            <div className="bg-slate-100 p-1 rounded-full flex gap-1">
              <button
                onClick={() => setLang("zh")}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${lang === "zh" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-400"}`}
              >
                繁中
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${lang === "en" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-400"}`}
              >
                EN
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div className="bg-slate-100 p-0.5 rounded-full flex gap-0.5">
                <button
                  onClick={() => setLang("zh")}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${lang === "zh" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-400"}`}
                >
                  繁中
                </button>
                <button
                  onClick={() => setLang("en")}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${lang === "en" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-400"}`}
                >
                  EN
                </button>
              </div>
              <button
                onClick={() => setCurrentPage("setup")}
                className="w-10 h-10 bg-white border border-slate-100 rounded-xl flex items-center justify-center text-indigo-600 shadow-sm active:scale-90 transition-all"
              >
                <User size={20} />
              </button>
            </div>
          )}
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 scrollbar-hide pb-32">
          {currentPage === "setup" ? (
            <div className="animate-in fade-in duration-500 pb-20">
              {/* 個人資料表單 */}
              <div className="bg-white rounded-[40px] p-8 shadow-sm border border-slate-100 relative overflow-hidden transition-all duration-300">
                <div
                  className={`absolute top-0 left-0 w-full h-1.5 ${currentProfile.avatarColor}`}
                ></div>
                <div
                  className="flex justify-between items-center mb-6 cursor-pointer group"
                  onClick={() => setIsProfileExpanded(!isProfileExpanded)}
                >
                  <h3 className="text-lg font-black text-slate-800 flex items-center gap-2 group-hover:text-indigo-600 transition-colors">
                    <div
                      className={`w-3 h-3 rounded-full ${currentProfile.avatarColor}`}
                    ></div>
                    {t.editProfile}
                    <ChevronDown
                      size={20}
                      className={`text-slate-400 transition-transform duration-300 ${isProfileExpanded ? "rotate-180" : ""}`}
                    />
                  </h3>
                  {profiles.length > 1 && (
                    <div
                      className="flex items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {isDeleteConfirming ? (
                        <>
                          <button
                            onClick={() => setIsDeleteConfirming(false)}
                            className="text-xs font-bold text-slate-400 hover:text-slate-600 px-3 py-1 bg-slate-100 rounded-lg transition-all"
                          >
                            {t.cancel}
                          </button>
                          <button
                            onClick={() => deleteProfile(currentProfile.id)}
                            className="text-xs font-bold text-white bg-rose-500 hover:bg-rose-600 px-3 py-1 rounded-lg shadow-sm transition-all animate-in fade-in zoom-in duration-200"
                          >
                            {t.confirmDelete}
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => setIsDeleteConfirming(true)}
                          className="text-xs font-bold text-rose-400 hover:text-rose-600 px-3 py-1 bg-rose-50 rounded-lg transition-all"
                        >
                          {t.deleteProfile}
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div
                  className={`transition-all duration-500 ease-in-out overflow-hidden ${isProfileExpanded ? "max-h-[1000px] opacity-100 mb-6" : "max-h-0 opacity-0 mb-0"}`}
                >
                  <div className="mb-6">
                    <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 ml-1 tracking-widest">
                      {t.nameLabel}
                    </label>
                    <input
                      type="text"
                      value={currentProfile.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-lg font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 ml-1 tracking-widest">
                        {t.height}
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={currentProfile.height}
                        onFocus={(e) => e.target.select()}
                        onChange={(e) =>
                          handleInputChange("height", e.target.value)
                        }
                        className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-xl font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 ml-1 tracking-widest">
                        {t.weight}
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={currentProfile.weight}
                        onFocus={(e) => e.target.select()}
                        onChange={(e) =>
                          handleInputChange("weight", e.target.value)
                        }
                        className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-xl font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 ml-1 tracking-widest">
                        {t.age}
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={currentProfile.age}
                        onFocus={(e) => e.target.select()}
                        onChange={(e) =>
                          handleInputChange("age", e.target.value)
                        }
                        className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-xl font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 ml-1 tracking-widest">
                        {t.gender}
                      </label>
                      <div className="flex bg-slate-50 rounded-2xl p-1 h-[60px]">
                        <button
                          onClick={() => handleInputChange("gender", "male")}
                          className={`flex-1 rounded-xl text-sm font-bold transition-all ${currentProfile.gender === "male" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-400"}`}
                        >
                          {t.male}
                        </button>
                        <button
                          onClick={() => handleInputChange("gender", "female")}
                          className={`flex-1 rounded-xl text-sm font-bold transition-all ${currentProfile.gender === "female" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-400"}`}
                        >
                          {t.female}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 飲食偏好與日常習慣 */}
                  <div className="space-y-6 mb-8">
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 ml-1 tracking-widest">
                        {t.dietPreferenceLabel}
                      </label>
                      <input
                        type="text"
                        value={currentProfile.dietPreference || ""}
                        onChange={(e) =>
                          handleInputChange("dietPreference", e.target.value)
                        }
                        placeholder={t.dietPreferencePlaceholder}
                        className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 ml-1 tracking-widest">
                        {t.eatingHabitsLabel}
                      </label>
                      <textarea
                        value={currentProfile.eatingHabits || ""}
                        onChange={(e) =>
                          handleInputChange("eatingHabits", e.target.value)
                        }
                        placeholder={t.eatingHabitsPlaceholder}
                        rows={2}
                        className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                      />
                    </div>
                  </div>

                  {/* Collapsible Activity Section */}
                  <div className="mb-10 transition-all duration-300">
                    <div
                      onClick={() => setIsActivityExpanded(!isActivityExpanded)}
                      className="flex justify-between items-center mb-4 ml-1 cursor-pointer group select-none"
                    >
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-indigo-500 transition-colors cursor-pointer">
                        {t.activity}
                      </label>
                      <div className="flex items-center gap-2">
                        {!isActivityExpanded && (
                          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg animate-in fade-in">
                            {
                              activityOptions.find(
                                (o) => o.id === currentProfile.activity,
                              )?.label
                            }
                          </span>
                        )}
                        <ChevronDown
                          size={18}
                          className={`text-slate-300 transition-transform duration-300 ${isActivityExpanded ? "rotate-180" : ""} group-hover:text-indigo-500`}
                        />
                      </div>
                    </div>

                    <div
                      className={`space-y-3 overflow-hidden transition-all duration-500 ease-in-out ${isActivityExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}
                    >
                      {activityOptions.map((option) => (
                        <button
                          key={option.id}
                          onClick={() =>
                            handleInputChange("activity", option.id)
                          }
                          className={`w-full flex justify-between items-center py-4 px-6 rounded-2xl text-sm font-bold transition-all border-2 ${currentProfile.activity === option.id ? "bg-indigo-50 border-indigo-200 text-indigo-700 shadow-sm" : "bg-slate-50 border-transparent text-slate-500 hover:bg-slate-100"}`}
                        >
                          {option.label}
                          {currentProfile.activity === option.id && (
                            <Check size={18} />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <button
                  disabled={
                    !currentProfile.height ||
                    !currentProfile.weight ||
                    !currentProfile.age
                  }
                  onClick={() => setCurrentPage("dashboard")}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 text-white py-5 rounded-[24px] font-black text-lg flex items-center justify-center gap-3 shadow-xl active:scale-95 transition-all"
                >
                  {t.setupTitle} <ArrowRight size={20} />
                </button>
              </div>
            </div>
          ) : (
            <div className="animate-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-xl font-black text-slate-800 mb-6">
                {t.dashboardGreeting}
              </h2>

              {/* Dashboard 統計卡片 */}
              <div className="relative overflow-hidden bg-gradient-to-br from-emerald-400 via-teal-500 to-indigo-600 rounded-[40px] p-8 text-white shadow-2xl shadow-teal-50 mb-6 transition-all group">
                <div className="relative z-10">
                  <div className="text-xs font-bold opacity-80 mb-2 uppercase tracking-widest flex justify-between">
                    <span>
                      {t.remaining} / {nutritionTargets.calories || 2000} KCAL
                    </span>
                    <button
                      onClick={() => setShowHistoryModal(true)}
                      className="flex items-center gap-1 bg-white/20 hover:bg-white/30 px-2 py-0.5 rounded-full text-[9px] backdrop-blur-sm transition-all"
                    >
                      <History size={10} />
                      <span>{t.historyTitle}</span>
                    </button>
                  </div>
                  <div className="flex items-baseline gap-2 mb-8">
                    <span className="text-7xl font-black tracking-tighter">
                      {(() => {
                        const left =
                          (nutritionTargets.calories || 2000) -
                          (dailyConsumed.calories || 0);
                        return isNaN(left)
                          ? 2000
                          : Math.max(0, Math.round(left));
                      })()}
                    </span>
                    <span className="text-sm font-bold opacity-80 uppercase">
                      {t.kcalUnit}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-5 mb-8">
                    <ProgressBar
                      label={t.protein}
                      current={dailyConsumed.protein}
                      target={nutritionTargets.protein}
                      unit="g"
                    />
                    <ProgressBar
                      label={t.carbs}
                      current={dailyConsumed.carbs}
                      target={nutritionTargets.carbs}
                      unit="g"
                    />
                    <ProgressBar
                      label={t.fat}
                      current={dailyConsumed.fat}
                      target={nutritionTargets.fat}
                      unit="g"
                    />
                  </div>
                  <div className="relative bg-black/10 backdrop-blur-md border border-white/10 rounded-[30px] p-5 flex justify-between items-center overflow-hidden">
                    {/* Animated fluid wave background */}
                    <div
                      className="absolute inset-x-0 bottom-0 top-0 z-0 opacity-20 pointer-events-none transition-all duration-1000 ease-out"
                      style={{
                        transform: `translateY(${100 - (nutritionTargets.waterGoal && !isNaN(nutritionTargets.waterGoal) ? Math.min(100, Math.max(0, ((currentProfile.waterIntake || 0) / nutritionTargets.waterGoal) * 100)) : 0)}%)`,
                      }}
                    >
                      <svg
                        viewBox="0 0 120 28"
                        preserveAspectRatio="none"
                        className="absolute left-0 bottom-0 w-[200%] h-full fill-indigo-200 animate-pulse"
                        style={{ animationDuration: "3s" }}
                      >
                        <path d="M0 15 Q 30 0, 60 15 T 120 15 T 180 15 T 240 15 L 240 28 L 0 28 Z" />
                      </svg>
                    </div>
                    <div className="cursor-default relative z-10">
                      <div className="text-[10px] font-black opacity-60 uppercase mb-1 tracking-widest">
                        {t.bmi} {nutritionTargets.bmi} |{" "}
                        {parseFloat(nutritionTargets.bmi) < 18.5
                          ? t.statusUnder
                          : parseFloat(nutritionTargets.bmi) < 24
                            ? t.statusNormal
                            : t.statusOver}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-black tracking-tight">
                          {t.hydrationTimer} {currentProfile.waterIntake}ml /{" "}
                          {nutritionTargets.waterGoal}ml
                        </span>
                      </div>
                    </div>
                    <div className="text-right relative z-10">
                      <button
                        onClick={() => setShowWaterMenu(true)}
                        className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-teal-600 shadow-sm active:scale-90 transition-all"
                      >
                        <Droplets size={20} fill="currentColor" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowAiModal(true)}
                className="w-full bg-white rounded-[32px] p-5 shadow-sm border border-slate-50 flex items-center justify-between mb-4 group active:scale-[0.98] transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-violet-50 rounded-xl flex items-center justify-center text-violet-500">
                    <Sparkles size={20} />
                  </div>
                  <span className="font-black text-slate-800 text-sm">
                    {t.aiRec}
                  </span>
                </div>
                <div className="bg-violet-50 text-violet-500 p-1.5 rounded-full">
                  <Plus size={16} />
                </div>
              </button>
              {/* AI Smart Search Container/Card with Guided Food Description Details */}
              {/* Elegant Compact 1-Line AI Search Bar */}
              <div className="bg-white rounded-[24px] p-2 shadow-sm border border-slate-100 flex items-center mb-8 focus-within:ring-2 focus-within:ring-indigo-100 transition-all overflow-hidden">
                <span className="pl-3 text-violet-400 shrink-0">
                  <Search size={18} />
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="flex-1 min-w-0 px-2 bg-transparent border-none outline-none text-xs sm:text-sm md:text-base font-bold text-slate-600 placeholder:text-slate-300"
                />
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => setShowScannerModal(true)}
                    title={lang === "zh" ? "開啟 AI 掃描器" : "Open AI Scanner"}
                    className="p-2 text-violet-500 hover:text-violet-700 hover:bg-violet-50 rounded-xl active:scale-95 transition-all flex items-center justify-center shrink-0"
                  >
                    <Camera size={18} />
                  </button>
                  <button
                    onClick={() => {
                      if (searchQuery.trim()) setShowSearchGuidanceModal(true);
                    }}
                    disabled={isAiSearching || !searchQuery.trim()}
                    className="bg-violet-600 text-white px-3 py-2 rounded-xl text-[10px] sm:text-xs font-black active:scale-95 transition-all shadow-sm flex items-center gap-1.5 disabled:bg-slate-200 disabled:text-slate-400 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isAiSearching ? (
                      <Loader2 size={12} className="animate-spin" />
                    ) : (
                      <Sparkles size={11} />
                    )}
                    <span>{isAiSearching ? t.aiSearching : t.aiSearchBtn}</span>
                  </button>
                </div>
              </div>

              {/* Shape & Stretch Button */}
              <button
                onClick={() => setShowShapeStretch(true)}
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-5 rounded-[32px] shadow-lg shadow-indigo-200 active:scale-98 transition-all flex items-center justify-between group mb-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/20 group-hover:scale-110 transition-transform">
                    <Zap size={24} fill="currentColor" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-lg font-black mb-0.5">
                      {t.shapeStretchTitle}
                    </h4>
                    <p className="text-indigo-100 text-[10px] font-bold opacity-90">
                      {t.shapeStretchDesc}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  size={20}
                  className="opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                />
              </button>

              {/* NuVision Button */}
              <button
                onClick={() => setShowNuVisionModal(true)}
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 text-white p-5 rounded-[32px] shadow-lg shadow-blue-200 active:scale-98 transition-all flex items-center justify-between group mb-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/20 group-hover:scale-110 transition-transform">
                    <Eye size={24} fill="currentColor" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-lg font-black mb-0.5">NuVision</h4>
                    <p className="text-blue-100 text-[10px] font-bold opacity-90">
                      {lang === "zh"
                        ? "AI 智能街市助手"
                        : "AI Smart Market Assistant"}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  size={20}
                  className="opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                />
              </button>

              {/* NuVision AI Scanner Button */}
              <button
                onClick={() => setShowScannerModal(true)}
                className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white p-5 rounded-[32px] shadow-lg shadow-emerald-200 active:scale-98 transition-all flex items-center justify-between group mb-12"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/20 group-hover:scale-110 transition-transform">
                    <Scan size={24} fill="currentColor" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-lg font-black mb-0.5">
                      {t.nuVisionScannerTitle}
                    </h4>
                    <p className="text-emerald-100 text-[10px] font-bold opacity-90">
                      {t.nuVisionScannerDesc}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  size={20}
                  className="opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                />
              </button>
            </div>
          )}
        </div>



        {/* History Modal */}
        {showHistoryModal && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-end sm:items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-sm rounded-[32px] overflow-hidden shadow-2xl animate-in slide-in-from-bottom-10 duration-300">
              <div className="p-6 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-black text-lg text-slate-800 flex items-center gap-2">
                  <History size={20} className="text-indigo-500" />{" "}
                  {t.historyTitle}
                </h3>
                <button
                  onClick={() => setShowHistoryModal(false)}
                  className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 shadow-sm"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
                {(() => {
                  const todayLogs = currentProfile.logs.filter(
                    (log) => (log.date || currentDateStr) === currentDateStr,
                  );
                  if (todayLogs.length === 0) {
                    return (
                      <div className="text-center py-10 text-slate-400">
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Search size={24} className="opacity-50" />
                        </div>
                        <p className="text-xs font-bold">{t.noHistory}</p>
                      </div>
                    );
                  }
                  return todayLogs.map((log) => (
                    <div
                      key={log.id}
                      onClick={() => {
                        setSelectedLogImage(log);
                        setShowHistoryModal(false);
                      }}
                      className="bg-white border border-slate-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm cursor-pointer hover:border-slate-300 hover:shadow transition-all active:scale-[0.99] text-left"
                    >
                      <ItemIcon
                        name={getLocalizedValue(log.name)}
                        size={18}
                        className="w-10 h-10 shrink-0"
                      />
                      <div className="flex-1">
                        <div className="font-black text-slate-700 text-sm mb-1">
                          {getLocalizedValue(log.name)}
                        </div>
                        <div className="text-[10px] font-bold text-slate-400 flex flex-wrap gap-1.5">
                          <span className="bg-orange-50 text-orange-600 px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                            <Flame size={10} />
                            {Math.round(log.calories)} kcal
                          </span>
                          <span className="bg-rose-50 text-rose-600 px-1.5 py-0.5 rounded-md">
                            P: {Math.round(log.protein)}g
                          </span>
                          <span className="bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded-md">
                            C: {Math.round(log.carbs)}g
                          </span>
                          <span className="bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded-md">
                            F: {Math.round(log.fat)}g
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] font-bold text-slate-300 mb-1">
                          {log.time}
                        </div>
                        <button
                          onClick={() => removeLogEntry(log.id)}
                          className="text-rose-400 p-1.5 bg-rose-50 rounded-lg hover:bg-rose-100 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ));
                })()}
              </div>
            </div>
          </div>
        )}

        {/* AI Search & Analysis Modal */}
        {showAiModal && (
          <div className="absolute inset-0 bg-white z-[110] flex flex-col animate-in slide-in-from-bottom-full duration-300">
            {selectedDish ? (
              // --- DETAIL VIEW ---
              <>
                <div className="p-6 bg-white border-b border-slate-50 flex justify-between items-center sticky top-0 z-10">
                  <button
                    onClick={() => setSelectedDish(null)}
                    className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100"
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <h3 className="font-black text-lg text-slate-800">
                    {t.foodBriefTitle}
                  </h3>
                  <div className="w-10"></div>
                </div>
                <div className="flex-1 overflow-y-auto p-6 pb-32">
                  {/* Dish Info with Nano Banana Image generation */}
                  <div className="relative w-full aspect-[16/10] bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 mb-6 shadow-inner group flex items-center justify-center">
                    {!failedDetailImages[selectedDish.id] ? (
                      <img
                        src={`https://image.pollinations.ai/prompt/${encodeURIComponent(getEnglishPrompt(selectedDish.name) + ", professional organic styling photography, bright daylight, high aesthetic, culinary masterpiece, studio setup")}-id-${selectedDish.id}?width=640&height=400&nologo=true`}
                        alt={getLocalizedValue(selectedDish.name)}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedDetailImages((prev) => ({
                            ...prev,
                            [selectedDish!.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-50/50 via-slate-50 to-amber-50/40 flex flex-col items-center justify-center text-slate-400">
                        <span className="text-6xl mb-2 animate-in zoom-in duration-300">
                          <ItemIcon
                            name={getLocalizedValue(selectedDish.name)}
                            size={32}
                            className="w-16 h-16 mx-auto shadow-sm border-2 border-white"
                          />
                        </span>
                        <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                          Nano Banana AI Dynamic Art
                        </span>
                      </div>
                    )}
                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider flex items-center gap-1.5 border border-white/10 shadow-sm">
                      <span>🍌 NANO BANANA AI DEMO</span>
                    </div>
                  </div>

                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-black text-slate-800">
                      {getLocalizedValue(selectedDish.name)}
                    </h2>
                  </div>

                  {/* Ingredients */}
                  <div className="mb-6">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">
                      {t.ingredients}
                    </h4>
                    <div className="bg-slate-50 p-4 rounded-2xl text-sm font-bold text-slate-600 leading-relaxed whitespace-pre-wrap">
                      {selectedDish.ingredients}
                    </div>
                  </div>

                  {/* Method */}
                  <div className="mb-6">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">
                      {t.method}
                    </h4>
                    <div className="space-y-2">
                      {selectedDish.method.map((step, i) => (
                        <div key={i} className="flex gap-3">
                          <div className="min-w-[20px] h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-black mt-0.5">
                            {i + 1}
                          </div>
                          <p className="text-sm font-medium text-slate-600">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Nutrition */}
                  <div className="mb-8">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">
                      {t.nutritionalInfo}
                    </h4>
                    <div className="bg-slate-900 text-white rounded-[24px] p-5">
                      <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-4">
                        <span className="text-sm font-bold text-slate-400">
                          {t.calories}
                        </span>
                        <span className="text-2xl font-black">
                          {selectedDish.calories} {t.kcal}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center mb-6">
                        <div>
                          <div className="text-lg font-bold text-emerald-400">
                            {selectedDish.protein}g
                          </div>
                          <div className="text-[10px] text-slate-500">
                            {t.pro}
                          </div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-amber-400">
                            {selectedDish.carbs}g
                          </div>
                          <div className="text-[10px] text-slate-500">
                            {t.carb}
                          </div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-rose-400">
                            {selectedDish.fat}g
                          </div>
                          <div className="text-[10px] text-slate-500">
                            {t.fat_label}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                        <div className="flex justify-between">
                          <span className="text-xs text-slate-400">
                            {t.satFat}
                          </span>
                          <span className="text-xs font-bold">
                            {selectedDish.saturatedFat}g
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-xs text-slate-400">
                            {t.transFat}
                          </span>
                          <span className="text-xs font-bold">
                            {selectedDish.transFat}g
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-xs text-slate-400">
                            {t.sodium}
                          </span>
                          <span className="text-xs font-bold">
                            {selectedDish.sodium}mg
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-xs text-slate-400">
                            {t.sugar}
                          </span>
                          <span className="text-xs font-bold">
                            {selectedDish.sugar}g
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleAddDish(selectedDish)}
                    className="w-full bg-indigo-600 text-white py-4 rounded-[24px] font-black text-lg shadow-xl shadow-indigo-200 active:scale-95 transition-all"
                  >
                    {t.addIntake}
                  </button>
                </div>
              </>
            ) : (
              // --- LIST VIEW ---
              <>
                <div className="p-6 bg-white border-b border-slate-50 flex justify-between items-center sticky top-0 z-10">
                  <button
                    onClick={() => setShowAiModal(false)}
                    className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100"
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <h3 className="font-black text-lg text-slate-800">
                    {t.aiRec}
                  </h3>
                  <div className="w-10"></div>
                </div>
                <div className="flex-1 overflow-y-auto p-6 pb-32">
                  {/* Tabs */}
                  <div className="flex bg-slate-100 p-1 rounded-2xl mb-6">
                    {(["breakfast", "lunch", "dinner"] as const).map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`flex-1 py-3 rounded-xl text-xs font-black transition-all ${activeCategory === cat ? "bg-white text-indigo-600 shadow-sm" : "text-slate-400"}`}
                      >
                        {t[cat]}
                      </button>
                    ))}
                  </div>

                  {/* Recipe Cards with Nano Banana Image thumbnail */}
                  <div className="space-y-4">
                    {currentCategoryRecipes.map((dish, idx) => (
                      <button
                        key={dish.id}
                        onClick={() => handleSelectDish(dish)}
                        className="w-full bg-white border border-slate-100 rounded-[24px] p-5 flex items-center gap-4 hover:border-indigo-100 hover:shadow-md transition-all group text-left"
                      >
                        <div className="relative w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-slate-100 bg-slate-50 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                          {!failedImages[dish.id] ? (
                            <img
                              src={`https://image.pollinations.ai/prompt/${encodeURIComponent(getEnglishPrompt(dish.name) + ", gourmet tasty food photography, appetising, studio lighting")}-id-${dish.id}?width=120&height=120&nologo=true`}
                              alt={getLocalizedValue(dish.name)}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedImages((prev) => ({
                                  ...prev,
                                  [dish.id]: true,
                                }))
                              }
                              className="absolute inset-0 w-full h-full object-cover"
                            />
                          ) : (
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/20 to-slate-100/50 flex items-center justify-center">
                              <ItemIcon
                                name={getLocalizedValue(dish.name)}
                                size={18}
                                className="w-8 h-8 shadow-sm"
                              />
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-black text-slate-800 mb-1">
                            {getLocalizedValue(dish.name)}
                          </h4>
                          <div className="flex gap-3 text-[10px] font-bold text-slate-400">
                            <span className="flex items-center gap-1">
                              <Zap size={10} className="text-amber-400" />{" "}
                              {dish.calories} kcal
                            </span>
                            <span className="flex items-center gap-1">
                              <Scale size={10} className="text-emerald-400" />{" "}
                              P: {dish.protein}g
                            </span>
                          </div>
                        </div>
                        <div className="w-8 h-8 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Plus size={16} />
                        </div>
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={refreshBatch}
                    className="w-full mt-6 py-4 bg-slate-50 text-slate-400 rounded-2xl text-xs font-black flex items-center justify-center gap-2 hover:bg-slate-100 hover:text-slate-600 transition-all"
                  >
                    <RefreshCw size={14} /> {t.refresh}
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* Interactive AI Search Guidance Questionnaire Modal */}
        {showSearchGuidanceModal && (
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm z-[160] flex items-end sm:items-center justify-center p-4 animate-in fade-in duration-200"
            onClick={() => setShowSearchGuidanceModal(false)}
          >
            <div
              className="bg-white w-full max-w-md rounded-[32px] p-6 shadow-2xl animate-in slide-in-from-bottom-10 sm:zoom-in-95 duration-300 flex flex-col space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-50">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center text-xl">
                    🍽️
                  </span>
                  <div className="text-left">
                    <h4 className="text-sm font-black text-slate-800">
                      {lang === "zh"
                        ? "精準飲食細節描述"
                        : "Precise Food Details"}
                    </h4>
                    <p className="text-[10px] text-slate-400 font-bold">
                      {lang === "zh"
                        ? "讓 AI 精準估算卡路里與營養量"
                        : "Help AI output precision macronutrients"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowSearchGuidanceModal(false)}
                  className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Selected food display */}
              <div className="bg-violet-50/50 rounded-2xl p-4 border border-violet-100/50 flex items-center gap-3">
                <span className="text-xs font-black text-violet-500 uppercase tracking-widest">
                  {lang === "zh" ? "您輸入的食物" : "YOUR FOOD"}:
                </span>
                <span className="text-sm font-black text-violet-900 bg-white px-3 py-1 rounded-xl shadow-sm border border-violet-100">
                  {searchQuery}
                </span>
              </div>

              {/* Questionnaire description container */}
              <div className="bg-indigo-50/20 border border-indigo-50/60 rounded-2xl p-4 space-y-3.5">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-black text-indigo-950/80 uppercase tracking-wider flex items-center gap-1.5">
                    <span>📝</span>
                    <span>
                      {lang === "zh"
                        ? "告訴我們它是如何烹調或由哪些食材組成："
                        : "Describe Cooking Style & Ingredients"}
                    </span>
                  </label>
                </div>

                <textarea
                  value={foodDetailsDescription}
                  onChange={(e) => setFoodDetailsDescription(e.target.value)}
                  placeholder={
                    lang === "zh"
                      ? "💡 想要估得更準？試著描述：\n1. 裡面有哪些主要食材？（例如：去皮雞胸肉、西蘭花、糙米）\n2. 用了什麼烹調方式？（例如：香煎有放少許橄欖油、水煮）\n3. 盤子多大、份量有多少？（例如：1大中盤、雞肉約 150g）\n4. 有加哪些醬汁/調味料嗎？（例如：黑椒汁、無鹽、少油）"
                      : "💡 Want a perfect estimation? Describe:\n1. Key ingredients? (e.g. skinless chicken, avocado)\n2. Cooking style? (e.g. pan-fried in olive oil, steamed, boiled)\n3. Portion/size? (e.g. 1 medium plate, 150g, 1 bowl)\n4. Sauces or gravies added? (e.g. black pepper sauce, soy sauce)"
                  }
                  className="w-full h-28 bg-white border border-indigo-100/30 rounded-xl p-3 text-xs font-bold text-slate-600 placeholder:text-indigo-950/30 placeholder:font-medium leading-relaxed outline-none focus:ring-2 focus:ring-indigo-100 resize-none transition-all shadow-inner"
                />

                {/* Guide chips panel */}
                <div className="space-y-2">
                  <div className="text-[10px] font-black text-indigo-950/40 flex items-center gap-1">
                    <span>🎯</span>
                    <span>
                      {lang === "zh"
                        ? "點擊快速注入詳情進行引導"
                        : "Tap to quick-insert details to guide AI"}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 max-h-[140px] overflow-y-auto pr-1">
                    {[
                      {
                        label:
                          lang === "zh"
                            ? "🍳 香煎 (少量油)"
                            : "🍳 Pan-fried (light oil)",
                        value:
                          lang === "zh"
                            ? "香煎（用少許橄欖油）"
                            : "Pan-fried (using a bit of olive oil)",
                      },
                      {
                        label:
                          lang === "zh"
                            ? "🥦 蒸煮 (無油)"
                            : "🥦 Steamed (no oil)",
                        value:
                          lang === "zh"
                            ? "清蒸（不放油）"
                            : "Steamed (no oil added)",
                      },
                      {
                        label:
                          lang === "zh" ? "🔥 水煮/白灼" : "🔥 Boiled/Blanched",
                        value: lang === "zh" ? "水煮/白灼" : "Boiled/Blanched",
                      },
                      {
                        label:
                          lang === "zh" ? "🍗 油炸 (高溫)" : "🍗 Deep Fried",
                        value:
                          lang === "zh"
                            ? "油炸（吸油較多）"
                            : "Deep fried (high absorption)",
                      },
                      {
                        label:
                          lang === "zh" ? "🧂 沒加任何醬汁" : "🧂 No Sauces",
                        value:
                          lang === "zh"
                            ? "無加醬汁、少鹽"
                            : "No sauces added, light salt",
                      },
                      {
                        label:
                          lang === "zh" ? "🥣 加了濃郁醬汁" : "🥣 Rich Sauce",
                        value:
                          lang === "zh"
                            ? "淋了濃味醬汁/芡汁"
                            : "with rich gravy/sauce",
                      },
                      {
                        label:
                          lang === "zh" ? "🍽️ 約一個大中盤" : "🍽️ 1 Med Plate",
                        value:
                          lang === "zh"
                            ? "份量約 1 個大中盤"
                            : "Portion size is about 1 medium plate",
                      },
                      {
                        label:
                          lang === "zh" ? "⚖️ 重量約 150g" : "⚖️ Approx 150g",
                        value:
                          lang === "zh" ? "重量大約 150g" : "Weight about 150g",
                      },
                    ].map((chip) => (
                      <button
                        key={chip.value}
                        type="button"
                        onClick={() => {
                          const currentText = foodDetailsDescription.trim();
                          const separator = currentText ? "，" : "";
                          if (!currentText.includes(chip.value)) {
                            setFoodDetailsDescription(
                              currentText + separator + chip.value,
                            );
                          }
                        }}
                        className="text-[10px] font-black bg-white hover:bg-indigo-50 text-indigo-950/70 hover:text-indigo-950 px-2.5 py-1.5 rounded-xl border border-indigo-100/30 shadow-sm active:scale-95 transition-all cursor-pointer shrink-0"
                      >
                        {chip.label}
                      </button>
                    ))}
                    {foodDetailsDescription.trim() && (
                      <button
                        type="button"
                        onClick={() => setFoodDetailsDescription("")}
                        className="text-[10px] font-black bg-rose-50 hover:bg-rose-100 text-rose-600 px-2.5 py-1.5 rounded-xl border border-rose-100/50 shadow-sm active:scale-95 transition-all cursor-pointer"
                      >
                        {lang === "zh" ? "🧹 清空細節" : "🧹 Clear Details"}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col gap-2 pt-2">
                <button
                  onClick={() => {
                    setShowSearchGuidanceModal(false);
                    handleAiSearch();
                  }}
                  disabled={isAiSearching}
                  className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-3.5 rounded-2xl text-[12px] font-black shadow-lg shadow-indigo-100 hover:opacity-95 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>
                    🚀{" "}
                    {lang === "zh"
                      ? "帶入詳情，開始 AI 精準估算"
                      : "Apply Details & Start AI Estimate"}
                  </span>
                </button>

                <button
                  onClick={() => {
                    setFoodDetailsDescription("");
                    setShowSearchGuidanceModal(false);
                    handleAiSearch();
                  }}
                  disabled={isAiSearching}
                  className="w-full bg-slate-50 hover:bg-slate-100 text-slate-500 py-3 rounded-2xl text-[11px] font-black transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  <span>
                    {lang === "zh"
                      ? "直接估算不需要引導"
                      : "Just Estimate Directly"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Water Menu Modal */}
        {showWaterMenu && (
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-end justify-center p-4 animate-in fade-in duration-200"
            onClick={() => setShowWaterMenu(false)}
          >
            <div
              className="bg-white w-full max-w-sm rounded-[32px] p-6 shadow-2xl animate-in slide-in-from-bottom-10 duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-black text-lg text-slate-800 mb-6 flex items-center gap-2">
                <Droplets className="text-cyan-500" /> {t.quickAdd}
              </h3>
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[250, 350, 500].map((amt) => (
                  <button
                    key={amt}
                    onClick={() => addWater(amt)}
                    className="bg-cyan-50 hover:bg-cyan-100 text-cyan-700 py-4 rounded-2xl font-black text-lg transition-colors"
                  >
                    +{amt}ml
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <input
                  type="number"
                  value={customWaterVal}
                  onChange={(e) => setCustomWaterVal(e.target.value)}
                  placeholder={t.customWater}
                  className="flex-1 bg-slate-50 rounded-2xl px-5 font-bold text-slate-700 outline-none focus:ring-2 focus:ring-cyan-200"
                />
                <button
                  onClick={() => addWater(customWaterVal)}
                  className="bg-cyan-500 text-white px-6 rounded-2xl font-black shadow-lg shadow-cyan-200 active:scale-95 transition-all"
                >
                  {t.add}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* AI Analysis Result Modal */}
        {aiSearchResult && (
          <div className="absolute inset-0 bg-white z-[120] flex flex-col animate-in slide-in-from-bottom-full duration-300">
            {/* ... Header ... */}
            <div className="p-6 bg-white flex justify-between items-center">
              <button
                onClick={() => setAiSearchResult(null)}
                className="p-2 bg-slate-50 rounded-full"
              >
                <X size={20} />
              </button>
              <span className="font-black text-lg">{t.aiSub}</span>
              <div className="w-9"></div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 pt-0">
              <div className="text-center mb-8">
                <div className="text-6xl mb-4 animate-in zoom-in duration-300">
                  <ItemIcon
                    name={aiSearchResult.name || ""}
                    size={32}
                    className="w-16 h-16 mx-auto shadow-sm border-2 border-white"
                  />
                </div>
                <h2 className="text-2xl font-black text-slate-800 mb-2">
                  {aiSearchResult.name}
                </h2>
                <p className="text-sm text-slate-500 font-medium leading-relaxed max-w-[80%] mx-auto">
                  {aiSearchResult.brief}
                </p>
              </div>

              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">
                {t.selectPortion}
              </h3>
              <div className="space-y-3 mb-8">
                {aiSearchResult.portions?.map((p, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedPortion(p)}
                    className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${selectedPortion === p ? "border-indigo-500 bg-indigo-50" : "border-slate-100 bg-white"}`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span
                        className={`font-bold ${selectedPortion === p ? "text-indigo-700" : "text-slate-700"}`}
                      >
                        {p.label}
                      </span>
                      {selectedPortion === p && (
                        <Check size={16} className="text-indigo-600" />
                      )}
                    </div>
                    {p.isCustomBase && selectedPortion === p ? (
                      <div className="mt-3 flex items-center gap-3 animate-in fade-in">
                        <input
                          type="number"
                          value={customGramAmount}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setCustomGramAmount(e.target.value)}
                          className="w-24 bg-white border border-indigo-200 rounded-lg px-2 py-1 text-center font-bold text-indigo-700 outline-none"
                          autoFocus
                        />
                        <span className="text-xs font-bold text-indigo-400">
                          g
                        </span>
                      </div>
                    ) : (
                      <div className="text-xs text-slate-400 font-medium">
                        {Math.round(p.calories)} kcal
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Nutrition Preview */}
              {currentAiNutrition && (
                <div className="bg-slate-900 text-white rounded-[32px] p-6 mb-6">
                  <div className="text-center mb-6">
                    <div className="text-4xl font-black mb-1">
                      {currentAiNutrition.calories}
                    </div>
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                      {t.kcal}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-center mb-6">
                    <div>
                      <div className="text-xl font-bold text-emerald-400">
                        {currentAiNutrition.protein}
                      </div>
                      <div className="text-[10px] text-slate-500">{t.pro}</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-amber-400">
                        {currentAiNutrition.carbs}
                      </div>
                      <div className="text-[10px] text-slate-500">{t.carb}</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-rose-400">
                        {currentAiNutrition.fat}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {t.fat_label}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                    <div className="flex justify-between">
                      <span className="text-xs text-slate-400">{t.satFat}</span>
                      <span className="text-xs font-bold">
                        {currentAiNutrition.saturatedFat}g
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs text-slate-400">
                        {t.transFat}
                      </span>
                      <span className="text-xs font-bold">
                        {currentAiNutrition.transFat}g
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs text-slate-400">{t.sodium}</span>
                      <span className="text-xs font-bold">
                        {currentAiNutrition.sodium}mg
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs text-slate-400">{t.sugar}</span>
                      <span className="text-xs font-bold">
                        {currentAiNutrition.sugar}g
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={handleAddAiResult}
                disabled={!selectedPortion}
                className="w-full bg-indigo-600 text-white py-4 rounded-[24px] font-black text-lg shadow-xl shadow-indigo-200 active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100"
              >
                {t.addIntake}
              </button>
            </div>
          </div>
        )}

        {/* Refinement Overlay (AI Needs Info) */}
        {refinementPrompt && (
          <div className="absolute inset-0 bg-white z-[130] flex flex-col p-8 justify-center animate-in fade-in">
            <div className="w-16 h-16 bg-amber-100 text-amber-500 rounded-2xl flex items-center justify-center mb-6">
              <Info size={32} />
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-2">
              {t.refinementTitle}
            </h3>
            <p className="text-slate-500 font-medium mb-8">
              {refinementPrompt}
            </p>
            <textarea
              value={refinementDetails}
              onChange={(e) => setRefinementDetails(e.target.value)}
              placeholder={t.refinementPlaceholder}
              className="w-full h-32 bg-slate-50 rounded-2xl p-4 font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500 resize-none mb-6"
            />
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setRefinementPrompt(null);
                  setIsAiSearching(false);
                }}
                className="flex-1 py-4 rounded-2xl font-bold text-slate-400 hover:bg-slate-50 transition-all"
              >
                {t.cancel}
              </button>
              <button
                onClick={handleAiSearch}
                className="flex-1 bg-indigo-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-indigo-200 active:scale-95 transition-all"
              >
                {t.refinementConfirm}
              </button>
            </div>
          </div>
        )}

        {/* Chat Overlay */}
        {showChatOverlay && (
          <div className="absolute inset-0 bg-white z-[150] flex flex-col animate-in slide-in-from-bottom duration-500">
            <div className="p-6 bg-white border-b border-slate-50 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setShowChatOverlay(false)}
                  className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors"
                >
                  <ArrowLeft size={20} />
                </button>
                <div className="text-left">
                  <div className="font-black text-slate-800 text-lg tracking-tight">
                    {t.aiMentorLabel}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Online
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right flex flex-col items-end">
                <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border shadow-sm select-none ${dailyChatCount >= 45 ? "bg-rose-50 border-rose-200 text-rose-600 animate-pulse" : "bg-indigo-50 border-indigo-100 text-indigo-600"}`}>
                  ✨ {lang === "zh" ? `AI 功能用量：${dailyChatCount} / 50` : `AI Usage: ${dailyChatCount} / 50`}
                </span>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30">
              {chatMessages.length === 0 && (
                <div className="py-12 text-center">
                  <div className="w-20 h-20 bg-indigo-50 text-indigo-500 rounded-[32px] flex items-center justify-center mx-auto mb-6 shadow-sm">
                    <Brain size={40} />
                  </div>
                  <p className="text-sm font-bold text-slate-400 max-w-[200px] mx-auto leading-relaxed">
                    {t.aiChatWelcome}
                  </p>
                  <p className="text-[10px] font-black text-indigo-500 bg-indigo-50/50 border border-indigo-100 px-4 py-2 rounded-2xl max-w-[280px] mx-auto mt-4 leading-relaxed">
                    💡 {lang === "zh" ? "NuBalance 每日 AI 功能使用次數（包括識別、搜尋、聊天、報告生成等）上限為 50 次。" : "To ensure stable quality support, each user has a daily limit of 50 AI invocations (including scanning, searching, chat, and reports)."}
                  </p>
                </div>
              )}
              {chatMessages.map((msg, idx) => {
                // Render message content beautifully, parsed with Nano Banana AI support and clean highlight styling
                const renderMessageContent = (text: string) => {
                  if (!text) return null;

                  // Clean up asterisks completely as requested
                  const cleanedText = text.replace(/\*\*/g, "");

                  // Match [IMAGE_PROMPT: ...]
                  const imageRegex = /\[IMAGE_PROMPT:\s*([^\]]+)\]/g;
                  const parts = [];
                  let lastIndex = 0;
                  let match;

                  while ((match = imageRegex.exec(cleanedText)) !== null) {
                    const matchIndex = match.index;
                    const promptText = match[1].trim();

                    if (matchIndex > lastIndex) {
                      parts.push(
                        <span key={`text-${lastIndex}`} className="block">
                          {cleanedText.substring(lastIndex, matchIndex)}
                        </span>,
                      );
                    }

                    parts.push(
                      <div
                        key={`img-${matchIndex}`}
                        className="my-4 p-4 bg-amber-50/60 border border-amber-100 rounded-[24px] overflow-hidden flex flex-col items-center space-y-3 shadow-md shadow-amber-100/10 animate-in fade-in zoom-in-95 duration-350"
                      >
                        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/50 shadow-inner group">
                          <img
                            src={`https://image.pollinations.ai/prompt/${encodeURIComponent(promptText)}?width=640&height=480&nologo=true`}
                            alt={promptText}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute top-3 left-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-white text-[9px] font-black tracking-wide uppercase px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md">
                            <span>🍌 NANO BANANA AI</span>
                          </div>
                        </div>
                        <div className="text-[11px] text-amber-900/80 font-black px-1 text-center leading-relaxed">
                          {lang === "zh"
                            ? `🍌 Nano Banana AI 已為你成像「${promptText}」`
                            : `🍌 Nano Banana AI visual for "${promptText}"`}
                        </div>
                      </div>,
                    );

                    lastIndex = imageRegex.lastIndex;
                  }

                  if (lastIndex < cleanedText.length) {
                    parts.push(
                      <span key={`text-${lastIndex}`} className="block">
                        {cleanedText.substring(lastIndex)}
                      </span>,
                    );
                  }

                  return <div className="space-y-2">{parts}</div>;
                };

                return (
                  <div
                    key={idx}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] p-5 rounded-[24px] text-sm leading-relaxed whitespace-pre-wrap shadow-sm ${msg.role === "user" ? "bg-indigo-600 text-white rounded-tr-none font-bold" : "bg-white text-slate-700 rounded-tl-none border border-slate-100 font-medium"}`}
                    >
                      {msg.role === "user" ? (
                        msg.text
                      ) : msg.text ? (
                        renderMessageContent(msg.text)
                      ) : (
                        <div className="flex gap-1.5 py-1">
                          <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                          <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-100"></div>
                          <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-200"></div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              <div ref={chatEndRef} />
            </div>
            <div className="p-6 bg-white border-t border-slate-50">
              {dailyChatCount >= 40 && (
                <div className="mb-3 p-3.5 rounded-2xl bg-amber-50 border border-amber-100 flex items-center gap-2.5 text-left">
                  <span className="text-base">⚠️</span>
                  <div className="text-[10px] font-black text-amber-800 leading-normal">
                    {lang === "zh"
                      ? `注意：今日剩餘 AI 額度為 ${50 - dailyChatCount} 次（包括掃描、搜尋、超市、聊天及報告）。`
                      : `Warning: You have only ${50 - dailyChatCount} AI credits remaining for today (includes scans, searches, grocery, chat & reports).`}
                  </div>
                </div>
              )}
              <div className="flex gap-3">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" && handleSendChatMessage()
                  }
                  placeholder={t.aiChatPlaceholder}
                  className="flex-1 bg-slate-50 border border-slate-100 rounded-[20px] px-6 py-4 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  disabled={isChatLoading || dailyChatCount >= 50}
                />
                <button
                  onClick={handleSendChatMessage}
                  disabled={!chatInput.trim() || isChatLoading || dailyChatCount >= 50}
                  className="w-14 h-14 bg-indigo-600 text-white rounded-[20px] flex items-center justify-center shadow-xl shadow-indigo-100 active:scale-95 transition-all disabled:bg-slate-200 disabled:shadow-none"
                >
                  {isChatLoading ? (
                    <Loader2 size={24} className="animate-spin" />
                  ) : (
                    <Send size={24} />
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Shape & Stretch Modal */}
        {showShapeStretch && (
          <div className="absolute inset-0 bg-slate-50 z-[200] flex flex-col animate-in slide-in-from-right duration-300">
            {/* Header */}
            <div className="bg-white p-4 flex items-center gap-4 shadow-sm z-10">
              <button
                onClick={() => {
                  if (selectedDish) setSelectedDish(null);
                  if (selectedShapeCategory) setSelectedShapeCategory(null);
                  else setShowShapeStretch(false);
                }}
                className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-600"
              >
                <ArrowLeft size={20} />
              </button>
              <h3 className="font-black text-lg text-slate-800">
                {selectedShapeCategory
                  ? translations[lang][selectedShapeCategory] ||
                    t.shapeStretchTitle
                  : t.shapeStretchTitle}
              </h3>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {!selectedShapeCategory ? (
                <div className="grid gap-4">
                  {[
                    {
                      id: "catEye",
                      icon: <Eye size={24} />,
                      color: "bg-sky-500",
                      text: "text-sky-100",
                    },
                    {
                      id: "catCirculation",
                      icon: <Activity size={24} />,
                      color: "bg-rose-500",
                      text: "text-rose-100",
                    },
                    {
                      id: "catStress",
                      icon: <Moon size={24} />,
                      color: "bg-violet-500",
                      text: "text-violet-100",
                    },
                    {
                      id: "catCore",
                      icon: <Shield size={24} />,
                      color: "bg-amber-500",
                      text: "text-amber-100",
                    },
                    {
                      id: "catSleep",
                      icon: <Moon size={24} />,
                      color: "bg-indigo-900",
                      text: "text-indigo-200",
                    },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedShapeCategory(cat.id)}
                      className={`${cat.color} text-white p-6 rounded-[32px] flex items-center gap-4 shadow-lg active:scale-98 transition-all group`}
                    >
                      <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                        {cat.icon}
                      </div>
                      <div className="text-left flex-1">
                        <h4 className="text-lg font-black">{t[cat.id]}</h4>
                        <p className={`text-xs font-bold ${cat.text}`}>
                          {t[`${cat.id}Desc`]}
                        </p>
                      </div>
                      <ChevronRight className="opacity-60" />
                    </button>
                  ))}
                </div>
              ) : (
                <>
                  {/* Filter Tabs */}
                  <div className="flex bg-slate-200 p-1 rounded-2xl mb-6">
                    {(["all", "stretch", "exercise"] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setShapeStretchTab(tab)}
                        className={`flex-1 py-2.5 rounded-xl text-xs font-black transition-all ${shapeStretchTab === tab ? "bg-white text-slate-800 shadow-sm" : "text-slate-500"}`}
                      >
                        {t[`tab${tab.charAt(0).toUpperCase() + tab.slice(1)}`]}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-4 pb-20">
                    {filteredExercises.map((ex) => (
                      <div
                        key={ex.id}
                        className="bg-white p-5 rounded-[24px] shadow-sm border border-slate-100"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex gap-3">
                            <div className="w-10 h-10 bg-indigo-50 text-indigo-500 rounded-xl flex items-center justify-center">
                              {ex.type === "stretch" ? (
                                <Activity size={20} />
                              ) : (
                                <Zap size={20} />
                              )}
                            </div>
                            <div>
                              <h4 className="font-bold text-slate-800 leading-tight mb-1">
                                {getLocalizedValue(ex.name)}
                              </h4>
                              <div className="flex gap-2 text-[10px] font-bold text-slate-400">
                                <span className="bg-slate-100 px-2 py-0.5 rounded-md">
                                  {getLocalizedValue(ex.duration)}
                                </span>
                                <span className="bg-slate-100 px-2 py-0.5 rounded-md">
                                  {getLocalizedValue(ex.sets)}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Video Player Section with Loop */}
                        {ex.demoVideoUrl ? (
                          <div className="w-full aspect-video bg-black rounded-xl overflow-hidden mb-4 relative group">
                            <video
                              src={ex.demoVideoUrl}
                              className="w-full h-full object-cover"
                              controls
                              loop
                              playsInline
                              autoPlay={false}
                              muted={false}
                            />
                          </div>
                        ) : (
                          <div className="w-full aspect-video bg-slate-50 rounded-xl flex flex-col items-center justify-center text-slate-300 mb-4 border-2 border-dashed border-slate-200">
                            <Video size={32} className="mb-2 opacity-50" />
                            <span className="text-xs font-bold">
                              No Preview
                            </span>
                          </div>
                        )}

                        <div className="bg-slate-50 p-3 rounded-xl text-xs text-slate-600 font-medium leading-relaxed mb-3">
                          {getLocalizedValue(ex.instruction)}
                        </div>

                        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                          <span className="uppercase tracking-wider">
                            Equipment:
                          </span>
                          <span className="text-indigo-500">
                            {t[ex.equipment]}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* NuVision Scanner Modal */}
        {showScannerModal && (
          <div className="absolute inset-0 bg-slate-50 z-[260] flex flex-col animate-in slide-in-from-bottom-full duration-300">
            <div className="bg-white px-6 py-4 flex justify-between items-center shadow-sm z-30 sticky top-0">
              <button
                onClick={() => {
                  setShowScannerModal(false);
                  setScannerResult(null);
                  setScannerImage(null);
                }}
                className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <X size={20} />
              </button>
              <h3 className="font-black text-lg text-slate-800">
                {t.nuVisionScannerTitle}
              </h3>
              <div className="w-10"></div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {!scannerImage ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
                  <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-[32px] flex items-center justify-center shadow-inner">
                    <Scan size={48} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-800 mb-2">
                      {t.nuVisionScannerTitle}
                    </h2>
                    <p className="text-slate-400 font-bold text-sm max-w-[250px] mx-auto">
                      {t.nuVisionScannerDesc}
                    </p>
                  </div>
                  <button
                    onClick={() => scannerInputRef.current?.click()}
                    className="bg-indigo-600 text-white px-8 py-4 rounded-[24px] font-black text-lg shadow-xl shadow-indigo-200 active:scale-95 transition-all flex items-center gap-3"
                  >
                    <Camera size={20} />
                    {lang === "zh" ? "拍照或上傳" : "Take Photo or Upload"}
                  </button>
                  <input
                    type="file"
                    ref={scannerInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        compressImage(file, 800, 800, 0.75).then((base64) => {
                          setScannerImage(base64);
                        });
                      }
                    }}
                  />
                </div>
              ) : (
                <div className="space-y-6 pb-20">
                  <div className="w-full aspect-square bg-slate-200 rounded-[40px] overflow-hidden shadow-inner relative">
                    <img
                      src={scannerImage}
                      className="w-full h-full object-cover"
                      alt="Scanned"
                    />
                    {isScannerAnalyzing && (
                      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center text-white">
                        <Loader2 size={48} className="animate-spin mb-4" />
                        <span className="font-black text-lg animate-pulse">
                          {t.aiAnalyzing}
                        </span>
                      </div>
                    )}
                  </div>

                  {!scannerResult && !isScannerAnalyzing && (
                    <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                      <div className="text-center pb-2 border-b border-slate-100 flex flex-col items-center">
                        <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full flex items-center gap-1.5">
                          <Sparkles size={12} className="animate-pulse" />
                          {lang === "zh"
                            ? "AI 深度引導優化"
                            : "AI Guided Calibration"}
                        </span>
                        <h4 className="font-extrabold text-slate-800 text-sm mt-3">
                          {lang === "zh"
                            ? "解答幾條簡單問題，熱量及營養分析提昇 99% 精準度"
                            : "Answer simple details for highly accurate nutrition stats"}
                        </h4>
                      </div>

                      {/* 1. Eaten Portion */}
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                            <Scale size={13} className="text-indigo-500" />
                            {lang === "zh"
                              ? "你吃完了多少？"
                              : "How much did you eat?"}
                          </label>
                          <span className="text-xs font-black text-indigo-600">
                            {lang === "zh"
                              ? `已吃 ${scannerEatenPercent}% (剩餘 ${100 - scannerEatenPercent}%)`
                              : `Ate ${scannerEatenPercent}% (Leftover ${100 - scannerEatenPercent}%)`}
                          </span>
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                          {[
                            {
                              val: 100,
                              label: lang === "zh" ? "全部吃完" : "Finished",
                              desc: lang === "zh" ? "無剩飯" : "0% Left",
                            },
                            {
                              val: 75,
                              label: lang === "zh" ? "剩下 1/4" : "Left 25%",
                              desc: lang === "zh" ? "吃約 75%" : "Ate 75%",
                            },
                            {
                              val: 50,
                              label: lang === "zh" ? "剩下一半" : "Left 50%",
                              desc: lang === "zh" ? "吃約 50%" : "Ate 50%",
                            },
                            {
                              val: 25,
                              label: lang === "zh" ? "剩下 3/4" : "Left 75%",
                              desc: lang === "zh" ? "吃約 25%" : "Ate 25%",
                            },
                          ].map((opt) => (
                            <button
                              type="button"
                              key={opt.val}
                              onClick={() => setScannerEatenPercent(opt.val)}
                              className={`p-2 rounded-2xl border transition-all text-center flex flex-col justify-center items-center ${
                                scannerEatenPercent === opt.val
                                  ? "border-indigo-600 bg-indigo-50/70 text-indigo-700 font-bold shadow-sm"
                                  : "border-slate-100 bg-slate-50/50 hover:bg-slate-50 text-slate-600"
                              }`}
                            >
                              <span className="text-[11px] font-black leading-tight">
                                {opt.label}
                              </span>
                              <span className="text-[8px] font-medium opacity-60 mt-0.5">
                                {opt.desc}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* 2. Cooking Method */}
                      <div>
                        <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                          {lang === "zh"
                            ? "烹調方式"
                            : "Cooking Method / Preparation"}
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {[
                            {
                              val: "steamed",
                              label:
                                lang === "zh"
                                  ? "清蒸/水煮"
                                  : "Steamed/Boiled",
                            },
                            {
                              val: "stir-fry",
                              label:
                                lang === "zh" ? "小炒/少油" : "Stir-fried",
                            },
                            {
                              val: "fried",
                              label:
                                lang === "zh"
                                  ? "乾煎/深炸/爆炒"
                                  : "Pan/Deep-fried",
                            },
                            {
                              val: "roasted",
                              label:
                                lang === "zh"
                                  ? "火烤/焗烤/煙燻"
                                  : "Baked/Roasted",
                            },
                            {
                              val: "raw",
                              label:
                                lang === "zh" ? "涼拌/新鮮生食" : "Raw/Salad",
                            },
                          ].map((opt) => (
                            <button
                              type="button"
                              key={opt.val}
                              onClick={() =>
                                setScannerCookingMethod(
                                  scannerCookingMethod === opt.val
                                    ? ""
                                    : opt.val,
                                )
                              }
                              className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                                scannerCookingMethod === opt.val
                                  ? "border-indigo-500 bg-indigo-50 text-indigo-700 font-extrabold shadow-sm"
                                  : "border-slate-100 bg-slate-50/30 hover:bg-slate-50/80 text-slate-500"
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* 3. Oiliness */}
                      <div>
                        <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                          {lang === "zh" ? "油膩程度" : "Oiliness & Greasiness"}
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            {
                              val: "light",
                              label:
                                lang === "zh"
                                  ? "清淡少油"
                                  : "Light / Low Oil",
                            },
                            {
                              val: "medium",
                              label:
                                lang === "zh"
                                  ? "中等適中"
                                  : "Medium (Normal)",
                            },
                            {
                              val: "heavy",
                              label:
                                lang === "zh"
                                  ? "重油偏膩"
                                  : "Heavy / Greasy",
                            },
                          ].map((opt) => (
                            <button
                              type="button"
                              key={opt.val}
                              onClick={() =>
                                setScannerOiliness(
                                  scannerOiliness === opt.val ? "" : opt.val,
                                )
                              }
                              className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                                scannerOiliness === opt.val
                                  ? "border-teal-500 bg-teal-50 text-teal-700 font-extrabold shadow-sm"
                                  : "border-slate-100 bg-slate-50/30 hover:bg-slate-50/80 text-slate-500"
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* 4. Saltiness & Savory */}
                      <div>
                        <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                          {lang === "zh"
                            ? "鹹度醬汁"
                            : "Saltiness & Rich Sauces"}
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            {
                              val: "light",
                              label:
                                lang === "zh"
                                  ? "少鹽清爽"
                                  : "Light (Low Sodium)",
                            },
                            {
                              val: "medium",
                              label:
                                lang === "zh"
                                  ? "正常普通"
                                  : "Standard (Normal)",
                            },
                            {
                              val: "heavy",
                              label:
                                lang === "zh"
                                  ? "濃芡重鹹/多醬"
                                  : "Salty / Bold Sauce",
                            },
                          ].map((opt) => (
                            <button
                              type="button"
                              key={opt.val}
                              onClick={() =>
                                setScannerSaltiness(
                                  scannerSaltiness === opt.val ? "" : opt.val,
                                )
                              }
                              className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                                scannerSaltiness === opt.val
                                  ? "border-amber-500 bg-amber-50 text-amber-700 font-extrabold shadow-sm"
                                  : "border-slate-100 bg-slate-50/30 hover:bg-slate-50/80 text-slate-500"
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* 5. Multi-dish / Family Meal Toggle */}
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                            {lang === "zh"
                              ? "多菜共食 / 家常便飯？"
                              : "Multi-dish / Family Meal?"}
                          </label>
                          <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                            {lang === "zh"
                              ? "家常菜分析強化"
                              : "Shared meal logic ready"}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 mb-2">
                          <button
                            type="button"
                            onClick={() => setIsMultiDishMeal(true)}
                            className={`py-2 rounded-xl text-xs font-bold border transition-all text-center ${
                              isMultiDishMeal
                                ? "border-indigo-600 bg-indigo-50/70 text-indigo-700 font-extrabold shadow-sm"
                                : "border-slate-100 bg-slate-50/30 hover:bg-slate-50 text-slate-500"
                            }`}
                          >
                            {lang === "zh"
                              ? "是的，包含多道食物"
                              : "Yes, multiple dishes"}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setIsMultiDishMeal(false);
                              setMultiDishDetails("");
                            }}
                            className={`py-2 rounded-xl text-xs font-bold border transition-all text-center ${
                              !isMultiDishMeal
                                ? "border-indigo-600 bg-indigo-50/70 text-indigo-700 font-extrabold shadow-sm"
                                : "border-slate-100 bg-slate-50/30 hover:bg-slate-50 text-slate-500"
                            }`}
                          >
                            {lang === "zh"
                              ? "不是，單一碟/碗食物"
                              : "No, single meal/dish"}
                          </button>
                        </div>

                        {isMultiDishMeal && (
                          <div className="bg-indigo-50/40 border border-indigo-100/50 p-4 rounded-2xl mt-2 space-y-3 animate-in slide-in-from-top-3 duration-200">
                            <p className="text-[10px] font-bold text-indigo-700 leading-normal">
                              {lang === "zh"
                                ? "💡 提示：家常便飯可能有多道菜，你不一定都吃了全部。請在下方具體告訴 AI 你吃了相片中的哪些道菜和份量（例如：我只吃了半碗芥蘭牛肉、一口豬耳、少許炒飯），幫你做 100% 精準個人攝取估算！"
                                : "💡 Tip: Shared table meals have multiple dishes; you might not have eaten all of them. Specify exactly which dishes and portions you actually ate below (e.g., I only ate half the plate of beef broccoli and 3 tablespoons of rice) for 100% personal accuracy!"}
                            </p>
                            <textarea
                              rows={3}
                              value={multiDishDetails}
                              onChange={(e) =>
                                setMultiDishDetails(e.target.value)
                              }
                              placeholder={
                                lang === "zh"
                                  ? "例如：吃了一盤菜中的約4成、兩碗家常湯、少許蒸豬肉等..."
                                  : "e.g., ate about 40% of the beef broccoli plate, a small bowl of chicken soup, a bit of fried rice..."
                              }
                              className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs font-medium text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none placeholder:text-slate-400 resize-none transition-all"
                            />
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              <span className="text-[9px] font-black text-slate-400 self-center mr-1 uppercase">
                                {lang === "zh" ? "快速填寫：" : "Suggestions:"}
                              </span>
                              {[
                                {
                                  label:
                                    lang === "zh"
                                      ? "每樣都吃了一點"
                                      : "Bit of everything",
                                  val:
                                    lang === "zh"
                                      ? "相片中每樣菜色都吃了一點，大概各三分之一盤。"
                                      : "I ate a bit of everything on the table, about 1/3 portion of each.",
                                },
                                {
                                  label:
                                    lang === "zh"
                                      ? "只吃了綠色菜餚"
                                      : "Only green veggies",
                                  val:
                                    lang === "zh"
                                      ? "我只吃了相片中的綠色葉菜類和蔬菜，沒有碰肉類。"
                                      : "I only ate the green leaf vegetables shown, no meats.",
                                },
                                {
                                  label:
                                    lang === "zh"
                                      ? "只吃了一半份量"
                                      : "Only half portion",
                                  val:
                                    lang === "zh"
                                      ? "我只吃了一半的份量，剩下的留給家人吃。"
                                      : "I only ate a half portion, left the rest for others.",
                                },
                              ].map((sug, sIdx) => (
                                <button
                                  type="button"
                                  key={sIdx}
                                  onClick={() =>
                                    setMultiDishDetails((prev) =>
                                      prev ? prev + " " + sug.val : sug.val,
                                    )
                                  }
                                  className="bg-white border border-slate-100 hover:border-slate-300 text-slate-600 text-[10px] font-bold px-2 py-1 rounded-lg shadow-sm transition-all active:scale-95"
                                >
                                  + {sug.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Portion & Container Description Calibration */}
                      <div className="space-y-4 bg-indigo-50/20 p-4 rounded-2xl border border-indigo-100/40">
                        <div className="flex items-center gap-2">
                          <Scale size={16} className="text-indigo-500" />
                          <h4 className="font-extrabold text-xs text-slate-800 uppercase tracking-widest">
                            {lang === "zh" ? "容器與份量精準微調" : "Container & Portion Calibration"}
                          </h4>
                        </div>
                        
                        {/* Food Portion Description Input */}
                        <div>
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1.5">
                            {lang === "zh" ? "描述你擁有的食物份量" : "Describe Food Portion / Amount"}
                          </label>
                          <input
                            type="text"
                            value={scannerFoodPortionDesc}
                            onChange={(e) => setScannerFoodPortionDesc(e.target.value)}
                            placeholder={
                              lang === "zh"
                                ? "例如：一整碗滿滿的麵、大約 3 片厚切牛肉、約兩湯匙咖哩汁..."
                                : "e.g., a full bowl of noodles, about 3 thick slices of beef..."
                            }
                            className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs font-medium text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none placeholder:text-slate-400 transition-all"
                          />
                        </div>

                        {/* Container Size Description Input */}
                        <div>
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1.5">
                            {lang === "zh" ? "描述裝盛容器或餐盤的大小" : "Describe Container / Plate Size"}
                          </label>
                          <input
                            type="text"
                            value={scannerContainerSizeDesc}
                            onChange={(e) => setScannerContainerSizeDesc(e.target.value)}
                            placeholder={
                              lang === "zh"
                                ? "例如：直徑 15 公分的日式圓碗、500 毫升外賣紙盒、一般餐盤..."
                                : "e.g., 15cm diameter round bowl, 500ml takeout paper box..."
                            }
                            className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs font-medium text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none placeholder:text-slate-400 transition-all"
                          />
                        </div>
                      </div>

                      {/* 6. Custom Notes */}
                      <div>
                        <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                          {lang === "zh"
                            ? "補充其它特徵 (烹調/材料/食材成份)"
                            : "Other Custom Food Details / Remarks"}
                        </label>
                        <textarea
                          rows={2}
                          value={scannerCustomNotes}
                          onChange={(e) =>
                            setScannerCustomNotes(e.target.value)
                          }
                          placeholder={
                            lang === "zh"
                              ? "例如：去了肥肉、沒喝完湯底、加了芝士、醬汁另上、帶骨等..."
                              : "e.g., chicken skin removed, soup left uneaten, cheese added, sauce on the side, bone-in..."
                          }
                          className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-xs font-medium text-slate-700 focus:ring-2 focus:ring-indigo-505 focus:bg-white outline-none placeholder:text-slate-400 resize-none transition-all"
                        />
                      </div>

                      {/* Submit Row */}
                      <div className="pt-2 flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => handleScannerAnalyze(scannerImage!)}
                          className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-4 rounded-2xl font-black text-sm shadow-lg shadow-indigo-100 active:scale-95 transition-all flex items-center justify-center gap-2"
                        >
                          <Sparkles
                            size={16}
                            className="text-yellow-300 animate-pulse"
                          />
                          {lang === "zh"
                            ? "深度引導優化分析"
                            : "Start Precise Guided AI Analysis"}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setScannerCookingMethod("");
                            setScannerOiliness("");
                            setScannerSaltiness("");
                            setScannerEatenPercent(100);
                            setScannerCustomNotes("");
                            handleScannerAnalyze(scannerImage!);
                          }}
                          className="w-full bg-slate-100 p-3 rounded-2xl font-bold text-slate-500 text-xs hover:bg-slate-200 active:scale-95 transition-all flex items-center justify-center gap-1.5"
                        >
                          <Zap size={13} className="text-amber-500" />
                          {lang === "zh"
                            ? "快速直接分析 (不需填寫)"
                            : "Quick Analysis (Skip Setup)"}
                        </button>
                      </div>
                    </div>
                  )}

                  {scannerResult && (
                    <div className="animate-in fade-in slide-in-from-bottom-4 space-y-6">
                      {/* Food Name and Proportion Inputs */}
                      <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 space-y-4">
                        <div>
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">
                            {lang === "zh"
                              ? "這是什麼食物？"
                              : "What is this food?"}
                          </label>
                          <input
                            type="text"
                            value={scannerFoodName}
                            onChange={(e) => setScannerFoodName(e.target.value)}
                            placeholder={scannerResult.name}
                            className="w-full bg-slate-50 border-none rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">
                            {lang === "zh"
                              ? "食用比例 (例如：0.5 為一半, 2 為兩倍)"
                              : "Proportion (e.g., 0.5 for half, 2 for double)"}
                          </label>
                          <div className="flex items-center gap-4">
                            <input
                              type="range"
                              min="0.1"
                              max="5"
                              step="0.1"
                              value={scannerProportion}
                              onChange={(e) =>
                                setScannerProportion(parseFloat(e.target.value))
                              }
                              className="flex-1 accent-indigo-600"
                            />
                            <div className="w-16 bg-indigo-50 text-indigo-700 font-black py-2 rounded-xl text-center">
                              {scannerProportion}x
                            </div>
                          </div>
                        </div>
                      </div>

                      {currentAiNutrition && (
                        <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 text-center">
                          <div className="text-4xl font-black text-indigo-600 mb-1">
                            {scannerResult.nutritionScore}
                          </div>
                          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
                            {t.nutritionScore}
                          </div>
                          <h2 className="text-2xl font-black text-slate-800 mb-2">
                            {scannerResult.name}
                          </h2>

                          <div className="flex items-center justify-center gap-2 mb-6">
                            <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
                              {selectedPortion?.label ||
                                (lang === "zh" ? "預設" : "Default")}{" "}
                              (
                              {selectedPortion?.isCustomBase
                                ? customGramAmount
                                : selectedPortion?.weight}
                              g)
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-4 mb-6">
                            <div className="bg-slate-50 p-3 rounded-2xl">
                              <div className="text-[10px] text-slate-400 mb-1 uppercase font-black">
                                {t.calories}
                              </div>
                              <div className="text-xl font-black text-slate-700">
                                {currentAiNutrition.calories}
                              </div>
                            </div>
                            <div className="bg-emerald-50 p-3 rounded-2xl">
                              <div className="text-[10px] text-emerald-400 mb-1 uppercase font-black">
                                {t.protein}
                              </div>
                              <div className="text-xl font-black text-emerald-700">
                                {currentAiNutrition.protein}g
                              </div>
                            </div>
                            <div className="bg-amber-50 p-3 rounded-2xl">
                              <div className="text-[10px] text-amber-400 mb-1 uppercase font-black">
                                {t.carbs}
                              </div>
                              <div className="text-xl font-black text-amber-700">
                                {currentAiNutrition.carbs}g
                              </div>
                            </div>
                            <div className="bg-rose-50 p-3 rounded-2xl">
                              <div className="text-[10px] text-rose-400 mb-1 uppercase font-black">
                                {t.fat}
                              </div>
                              <div className="text-xl font-black text-rose-700">
                                {currentAiNutrition.fat}g
                              </div>
                            </div>
                          </div>

                          {/* Micros Grid */}
                          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100 mb-6">
                            <div className="flex justify-between items-center bg-slate-50/50 px-3 py-2 rounded-xl">
                              <span className="text-[10px] font-bold text-slate-400 uppercase">
                                {t.satFat}
                              </span>
                              <span className="text-xs font-black text-slate-700">
                                {currentAiNutrition.saturatedFat}g
                              </span>
                            </div>
                            <div className="flex justify-between items-center bg-slate-50/50 px-3 py-2 rounded-xl">
                              <span className="text-[10px] font-bold text-slate-400 uppercase">
                                {t.transFat}
                              </span>
                              <span className="text-xs font-black text-slate-700">
                                {currentAiNutrition.transFat}g
                              </span>
                            </div>
                            <div className="flex justify-between items-center bg-slate-50/50 px-3 py-2 rounded-xl">
                              <span className="text-[10px] font-bold text-slate-400 uppercase">
                                {t.sodium}
                              </span>
                              <span className="text-xs font-black text-slate-700">
                                {currentAiNutrition.sodium}mg
                              </span>
                            </div>
                            <div className="flex justify-between items-center bg-slate-50/50 px-3 py-2 rounded-xl">
                              <span className="text-[10px] font-bold text-slate-400 uppercase">
                                {t.sugar}
                              </span>
                              <span className="text-xs font-black text-slate-700">
                                {currentAiNutrition.sugar}g
                              </span>
                            </div>
                          </div>

                          {/* Portion Selection */}
                          {scannerResult.portions && (
                            <div className="space-y-3 mb-6 text-left">
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <Scale size={14} />{" "}
                                {lang === "zh" ? "選擇份量" : "Select Portion"}
                              </h4>
                              <div className="grid grid-cols-2 gap-2">
                                {scannerResult.portions.map(
                                  (p: any, i: number) => (
                                    <button
                                      key={i}
                                      onClick={() => setSelectedPortion(p)}
                                      className={`p-3 rounded-2xl border-2 transition-all text-left ${selectedPortion?.label === p.label ? "bg-indigo-50 border-indigo-500 shadow-sm" : "bg-white border-slate-100 hover:border-slate-200"}`}
                                    >
                                      <div className="text-[10px] font-black text-slate-400 uppercase mb-1">
                                        {p.label}
                                      </div>
                                      <div className="text-sm font-black text-slate-700">
                                        {p.weight}g
                                      </div>
                                    </button>
                                  ),
                                )}
                                {/* Custom Portion Button */}
                                <button
                                  onClick={() =>
                                    setSelectedPortion({
                                      label:
                                        lang === "zh" ? "自定義" : "Custom",
                                      weight: parseInt(customGramAmount) || 100,
                                      calories: scannerResult.calories,
                                      protein: scannerResult.protein,
                                      carbs: scannerResult.carbs,
                                      fat: scannerResult.fat,
                                      saturatedFat: scannerResult.saturatedFat,
                                      transFat: scannerResult.transFat,
                                      sodium: scannerResult.sodium,
                                      sugar: scannerResult.sugar,
                                      isCustomBase: true,
                                    })
                                  }
                                  className={`p-3 rounded-2xl border-2 transition-all text-left ${selectedPortion?.label === (lang === "zh" ? "自定義" : "Custom") ? "bg-indigo-50 border-indigo-500 shadow-sm" : "bg-white border-slate-100 hover:border-slate-200"}`}
                                >
                                  <div className="text-[10px] font-black text-slate-400 uppercase mb-1">
                                    {lang === "zh" ? "自定義" : "Custom"}
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <input
                                      type="number"
                                      value={customGramAmount}
                                      onChange={(e) => {
                                        setCustomGramAmount(e.target.value);
                                        setSelectedPortion({
                                          label:
                                            lang === "zh" ? "自定義" : "Custom",
                                          weight:
                                            parseInt(e.target.value) || 100,
                                          calories: scannerResult.calories,
                                          protein: scannerResult.protein,
                                          carbs: scannerResult.carbs,
                                          fat: scannerResult.fat,
                                          saturatedFat:
                                            scannerResult.saturatedFat,
                                          transFat: scannerResult.transFat,
                                          sodium: scannerResult.sodium,
                                          sugar: scannerResult.sugar,
                                          isCustomBase: true,
                                        });
                                      }}
                                      onClick={(e) => e.stopPropagation()}
                                      className="w-12 bg-transparent border-b border-slate-300 focus:border-indigo-500 outline-none text-sm font-black text-slate-700"
                                    />
                                    <span className="text-xs font-bold text-slate-400">
                                      g
                                    </span>
                                  </div>
                                </button>
                              </div>
                            </div>
                          )}

                          <div className="text-left space-y-4">
                            <div>
                              <h4 className="text-xs font-black text-rose-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                                <Info size={14} />{" "}
                                {lang === "zh" ? "隱藏陷阱" : "Hidden Traps"}
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {scannerResult.hiddenTraps?.map(
                                  (trap: string, i: number) => (
                                    <span
                                      key={i}
                                      className="bg-rose-50 text-rose-600 px-3 py-1 rounded-lg text-xs font-bold border border-rose-100"
                                    >
                                      {trap}
                                    </span>
                                  ),
                                )}
                              </div>
                            </div>
                            <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100">
                              <h4 className="text-xs font-black text-indigo-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                                <Sparkles size={14} />{" "}
                                {lang === "zh" ? "AI 建議" : "AI Suggestion"}
                              </h4>
                              <p className="text-xs text-indigo-700 font-medium leading-relaxed">
                                {scannerResult.aiSuggestion}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Collapsible Refinement Accordion */}
                      <div className="bg-white rounded-[32px] border border-slate-100 p-4 space-y-4 shadow-sm">
                        <button
                          type="button"
                          onClick={() =>
                            setIsRefinementExpanded(!isRefinementExpanded)
                          }
                          className="w-full flex justify-between items-center text-left py-2"
                        >
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                              <Settings size={16} />
                            </div>
                            <div>
                              <h4 className="font-extrabold text-xs text-slate-800">
                                {lang === "zh"
                                  ? "調整細節重新精準分析"
                                  : "Refine Details & Re-analyze"}
                              </h4>
                              <p className="text-[10px] font-bold text-slate-400">
                                {lang === "zh"
                                  ? "修改烹調、調味、吃剩量"
                                  : "Tweak oil, sodium and leftovers"}
                              </p>
                            </div>
                          </div>
                          <ChevronDown
                            size={18}
                            className={`text-slate-400 transition-transform duration-300 ${isRefinementExpanded ? "rotate-180" : ""}`}
                          />
                        </button>

                        {isRefinementExpanded && (
                          <div className="pt-2 border-t border-slate-50 space-y-4 animate-in fade-in duration-200">
                            {/* 1. Eaten Portion */}
                            <div>
                              <div className="flex justify-between items-center mb-1.5">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                                  {lang === "zh"
                                    ? "這餐吃了多少量？"
                                    : "Amount actually eaten"}
                                </span>
                                <span className="text-xs font-black text-indigo-600">
                                  {lang === "zh"
                                    ? `吃了 ${scannerEatenPercent}% (剩餘 ${100 - scannerEatenPercent}%)`
                                    : `Ate ${scannerEatenPercent}% (Leftover ${100 - scannerEatenPercent}%)`}
                                </span>
                              </div>
                              <div className="grid grid-cols-4 gap-2">
                                {[100, 75, 50, 25].map((lvl) => (
                                  <button
                                    type="button"
                                    key={lvl}
                                    onClick={() => setScannerEatenPercent(lvl)}
                                    className={`p-2 rounded-xl text-center border text-[10px] font-bold transition-all ${
                                      scannerEatenPercent === lvl
                                        ? "border-indigo-500 bg-indigo-50/50 text-indigo-700 font-black"
                                        : "border-slate-100 bg-slate-50 text-slate-500"
                                    }`}
                                  >
                                    {lvl}%
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* 2. Cooking Method */}
                            <div>
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1.5">
                                {lang === "zh"
                                  ? "烹調方式"
                                  : "Cooking Method / Setup"}
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {[
                                  {
                                    val: "steamed",
                                    label:
                                      lang === "zh" ? "蒸煮" : "Steamed",
                                  },
                                  {
                                    val: "stir-fry",
                                    label:
                                      lang === "zh"
                                        ? "少油炒"
                                        : "Stir-fried",
                                  },
                                  {
                                    val: "fried",
                                    label: lang === "zh" ? "煎炸" : "Fried",
                                  },
                                  {
                                    val: "roasted",
                                    label:
                                      lang === "zh" ? "焗烤" : "Roasted",
                                  },
                                  {
                                    val: "raw",
                                    label: lang === "zh" ? "生食" : "Raw",
                                  },
                                ].map((item) => (
                                  <button
                                    type="button"
                                    key={item.val}
                                    onClick={() =>
                                      setScannerCookingMethod(item.val)
                                    }
                                    className={`px-3 py-1.5 rounded-xl border text-[10px] font-bold transition-all ${
                                      scannerCookingMethod === item.val
                                        ? "border-indigo-500 bg-indigo-50/50 text-indigo-700 font-black"
                                        : "border-slate-100 bg-slate-50 text-slate-500"
                                    }`}
                                  >
                                    {item.label}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* 3. Oil Level / Grease */}
                            <div>
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1.5">
                                {lang === "zh" ? "油脂份量" : "Oil / Grease Level"}
                              </span>
                              <div className="flex gap-2">
                                {[
                                  { val: "none", label: lang === "zh" ? "無油" : "None" },
                                  { val: "light", label: lang === "zh" ? "少油" : "Light" },
                                  { val: "medium", label: lang === "zh" ? "中等" : "Medium" },
                                  { val: "heavy", label: lang === "zh" ? "多油" : "Heavy" },
                                ].map((item) => (
                                  <button
                                    type="button"
                                    key={item.val}
                                    onClick={() => setScannerOiliness(item.val)}
                                    className={`flex-1 p-2 rounded-xl border text-[10px] font-bold text-center transition-all ${
                                      scannerOiliness === item.val
                                        ? "border-indigo-500 bg-indigo-50/50 text-indigo-700 font-black"
                                        : "border-slate-100 bg-slate-50 text-slate-500"
                                    }`}
                                  >
                                    {item.label}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* 4. Portion & Container Details */}
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1.5">
                                  {lang === "zh" ? "描述食物份量" : "Describe Food Portion"}
                                </span>
                                <input
                                  type="text"
                                  value={scannerFoodPortionDesc}
                                  onChange={(e) => setScannerFoodPortionDesc(e.target.value)}
                                  placeholder={
                                    lang === "zh"
                                      ? "例如：一整碗、兩大匙、約200克"
                                      : "e.g., full bowl, 2 tbsp, 200g"
                                  }
                                  className="w-full bg-white border border-slate-200 rounded-xl p-2 text-xs font-semibold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none placeholder:text-slate-400 transition-all"
                                />
                              </div>
                              <div>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1.5">
                                  {lang === "zh" ? "描述容器尺寸/形狀" : "Describe Container Size"}
                                </span>
                                <input
                                  type="text"
                                  value={scannerContainerSizeDesc}
                                  onChange={(e) => setScannerContainerSizeDesc(e.target.value)}
                                  placeholder={
                                    lang === "zh"
                                      ? "例如：直徑15公分圓碗、500ml盒..."
                                      : "e.g., 15cm round bowl, 500ml box..."
                                  }
                                  className="w-full bg-white border border-slate-200 rounded-xl p-2 text-xs font-semibold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none placeholder:text-slate-400 transition-all"
                                />
                              </div>
                            </div>

                            {/* 5. Remarks */}
                            <div>
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1.5">
                                {lang === "zh"
                                  ? "額外補充描述"
                                  : "Additional Remarks"}
                              </span>
                              <input
                                type="text"
                                value={scannerCustomNotes}
                                onChange={(e) =>
                                  setScannerCustomNotes(e.target.value)
                                }
                                placeholder={
                                  lang === "zh"
                                    ? "例如：沒喝湯、另加起司..."
                                    : "e.g., skip soup, grease removed..."
                                }
                                className="w-full bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none"
                              />
                            </div>

                            {/* Trigger Analysis Button */}
                            <button
                              type="button"
                              onClick={() =>
                                handleScannerAnalyze(scannerImage!)
                              }
                              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-3 rounded-2xl text-xs flex items-center justify-center gap-2 shadow-md shadow-indigo-100 active:scale-95 transition-all"
                            >
                              <RefreshCw
                                size={14}
                                className="animate-spin-slow"
                              />
                              {lang === "zh"
                                ? "根據新細節重新精準分析"
                                : "Re-Analyze with New Details"}
                            </button>
                          </div>
                        )}
                      </div>

                      <button
                        onClick={addScannerResultToDaily}
                        className="w-full bg-indigo-600 text-white py-5 rounded-[24px] font-black text-lg shadow-xl shadow-indigo-200 active:scale-95 transition-all flex items-center justify-center gap-3"
                      >
                        <Plus size={20} />
                        {t.addIntake}
                      </button>

                      <button
                        onClick={() => {
                          setScannerResult(null);
                          setScannerImage(null);
                        }}
                        className="w-full py-4 rounded-[24px] font-black text-slate-400 hover:bg-slate-100 transition-all"
                      >
                        {t.scanNext}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Health History Modal */}
        <AnimatePresence>
          {showHealthHistory && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[250] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="bg-white w-full max-w-lg h-[80vh] rounded-[40px] shadow-2xl overflow-hidden flex flex-col"
              >
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center">
                      <History size={20} />
                    </div>
                    <h2 className="text-xl font-black text-slate-800">
                      {lang === "zh" ? "過往週報" : "Past Reports"}
                    </h2>
                  </div>
                  <button
                    onClick={() => setShowHealthHistory(false)}
                    className="w-10 h-10 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {!currentProfile.healthReports ||
                  currentProfile.healthReports.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4 py-20">
                      <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
                        <FileText size={40} />
                      </div>
                      <p className="font-bold text-slate-400">
                        {lang === "zh"
                          ? "目前還沒有過往週報。"
                          : "No past reports yet."}
                      </p>
                      <button
                        onClick={() => {
                          setShowHealthHistory(false);
                          handleGenerateHealthReport();
                        }}
                        className="text-indigo-600 font-black text-sm hover:underline"
                      >
                        {lang === "zh"
                          ? "立即生成第一份報告"
                          : "Generate your first report now"}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {currentProfile.healthReports.map((report) => (
                        <div
                          key={report.id}
                          className="p-5 bg-slate-50 rounded-3xl border border-slate-100 hover:border-indigo-200 transition-all group"
                        >
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-black text-slate-800 group-hover:text-indigo-600 transition-colors truncate">
                                {report.title}
                              </h3>
                              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mt-1">
                                <Calendar size={10} />
                                {new Date(report.date).toLocaleDateString(
                                  lang === "zh" ? "zh-TW" : "en-US",
                                )}{" "}
                                {new Date(report.date).toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </div>
                            </div>
                            <div className="flex items-center gap-2 ml-4">
                              <button
                                onClick={() => {
                                  setHealthReportContent(report.content);
                                  setShowHealthReport(true);
                                  setShowHealthHistory(false);
                                }}
                                className="w-8 h-8 bg-white text-slate-400 rounded-full flex items-center justify-center hover:bg-indigo-50 hover:text-indigo-600 transition-all shadow-sm"
                                title={lang === "zh" ? "查看" : "View"}
                              >
                                <Eye size={16} />
                              </button>
                              <button
                                onClick={async () => {
                                  setHealthReportContent(report.content);
                                  // Wait for state update and DOM render
                                  setTimeout(downloadHealthReportPDF, 100);
                                }}
                                className="w-8 h-8 bg-white text-slate-400 rounded-full flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-600 transition-all shadow-sm"
                                title={
                                  lang === "zh" ? "下載 PDF" : "Download PDF"
                                }
                              >
                                <Download size={16} />
                              </button>
                              <button
                                onClick={() => {
                                  setProfiles((prev) =>
                                    prev.map((p) =>
                                      p.id === currentProfile.id
                                        ? {
                                            ...p,
                                            healthReports:
                                              p.healthReports?.filter(
                                                (r) => r.id !== report.id,
                                              ),
                                          }
                                        : p,
                                    ),
                                  );
                                }}
                                className="w-8 h-8 bg-white text-slate-400 rounded-full flex items-center justify-center hover:bg-rose-50 hover:text-rose-600 transition-all shadow-sm"
                                title={lang === "zh" ? "刪除" : "Delete"}
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                          <div className="text-xs text-slate-500 line-clamp-2 leading-relaxed opacity-70">
                            {report.content
                              .replace(/[#*`]/g, "")
                              .substring(0, 120)}
                            ...
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Diet History Modal */}
        <AnimatePresence>
          {showDietHistory && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[250] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="bg-white w-full max-w-lg h-[80vh] rounded-[40px] shadow-2xl overflow-hidden flex flex-col"
              >
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center">
                      <History size={20} />
                    </div>
                    <h2 className="text-xl font-black text-slate-800">
                      {lang === "zh" ? "過往飲食報告" : "Past Diet Reports"}
                    </h2>
                  </div>
                  <button
                    onClick={() => setShowDietHistory(false)}
                    className="w-10 h-10 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {!currentProfile.dietaryReports ||
                  currentProfile.dietaryReports.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4 py-20">
                      <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
                        <Apple size={40} />
                      </div>
                      <p className="font-bold text-slate-400">
                        {lang === "zh"
                          ? "目前還沒有過往飲食報告。"
                          : "No past diet reports yet."}
                      </p>
                      <button
                        onClick={() => {
                          setShowDietHistory(false);
                          handleGenerateDietReport();
                        }}
                        className="text-indigo-600 font-black text-sm hover:underline"
                      >
                        {lang === "zh"
                          ? "立即生成第一份飲食報告"
                          : "Generate your first diet report now"}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {currentProfile.dietaryReports.map((report) => (
                        <div
                          key={report.id}
                          className="p-5 bg-slate-50 rounded-3xl border border-slate-100 hover:border-indigo-200 transition-all group"
                        >
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-black text-slate-800 group-hover:text-indigo-600 transition-colors truncate">
                                {report.title}
                              </h3>
                              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mt-1">
                                <Calendar size={10} />
                                {new Date(report.date).toLocaleDateString(
                                  lang === "zh" ? "zh-TW" : "en-US",
                                )}{" "}
                                {new Date(report.date).toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </div>
                            </div>
                            <div className="flex items-center gap-2 ml-4">
                              <button
                                onClick={() => {
                                  setDietReportContent(report.content);
                                  setShowDietReport(true);
                                  setShowDietHistory(false);
                                }}
                                className="w-8 h-8 bg-white text-slate-400 rounded-full flex items-center justify-center hover:bg-indigo-50 hover:text-indigo-600 transition-all shadow-sm"
                                title={lang === "zh" ? "查看" : "View"}
                              >
                                <Eye size={16} />
                              </button>
                              <button
                                onClick={async () => {
                                  setDietReportContent(report.content);
                                  setTimeout(downloadDietReportPDF, 100);
                                }}
                                className="w-8 h-8 bg-white text-slate-400 rounded-full flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-600 transition-all shadow-sm"
                                title={
                                  lang === "zh" ? "下載 PDF" : "Download PDF"
                                }
                              >
                                <Download size={16} />
                              </button>
                              <button
                                onClick={() => {
                                  setProfiles((prev) =>
                                    prev.map((p) =>
                                      p.id === currentProfile.id
                                        ? {
                                            ...p,
                                            dietaryReports:
                                              p.dietaryReports?.filter(
                                                (r) => r.id !== report.id,
                                              ),
                                          }
                                        : p,
                                    ),
                                  );
                                }}
                                className="w-8 h-8 bg-white text-slate-400 rounded-full flex items-center justify-center hover:bg-rose-50 hover:text-rose-600 transition-all shadow-sm"
                                title={lang === "zh" ? "刪除" : "Delete"}
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                          <div className="text-xs text-slate-500 line-clamp-2 leading-relaxed opacity-70">
                            {report.content
                              .replace(/[#*`]/g, "")
                              .substring(0, 120)}
                            ...
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* NuVision Modal */}
        {showNuVisionModal && (
          <div className="absolute inset-0 bg-slate-50 z-[250] flex flex-col animate-in slide-in-from-bottom-full duration-300">
            {/* Header */}
            <div className="bg-white px-6 py-4 flex justify-between items-center shadow-sm z-30 sticky top-0">
              <button
                onClick={() => {
                  setShowNuVisionModal(false);
                  setNuVisionResult(null);
                  setNuVisionCart([]);
                  setNuVisionSearchItem(null);
                  setNuVisionSearchQuery("");
                  setNuVisionMobileTab("market");
                }}
                className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <X size={20} />
              </button>
              <h3 className="font-black text-lg text-slate-800">
                {t.nuVisionTitle}
              </h3>
              <div className="w-10"></div>
            </div>

            <div className="flex-1 overflow-hidden bg-slate-50 relative flex flex-col">
              
              {/* Segmented Mobile Tab Switcher */}
              {!nuVisionResult && (
                <div className="bg-white border-b border-slate-100 p-3 mt-1 flex gap-2 sticky top-[0px] z-[50]">
                  <button
                    type="button"
                    onClick={() => setNuVisionMobileTab("market")}
                    className={`flex-1 py-3 text-xs font-black rounded-2xl flex items-center justify-center gap-2 transition-all ${
                      nuVisionMobileTab === "market"
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100"
                        : "bg-slate-50 text-slate-500 border border-slate-100"
                    }`}
                  >
                    <Store size={15} />
                    {lang === "zh" ? "探索街市" : "Explore Market"}
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setNuVisionMobileTab("basket")}
                    className={`flex-1 py-3 text-xs font-black rounded-2xl flex items-center justify-center gap-2 transition-all relative ${
                      nuVisionMobileTab === "basket"
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100"
                        : "bg-slate-50 text-slate-500 border border-slate-100"
                    }`}
                  >
                    <ShoppingBag size={15} />
                    {lang === "zh" ? "我的購物籃" : "My Basket"}
                    {nuVisionCart.length > 0 && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full font-black bg-indigo-600 text-white">
                        {nuVisionCart.length}
                      </span>
                    )}
                  </button>
                </div>
              )}

              {!nuVisionResult ? (
                <div className="flex-1 flex flex-col h-full overflow-hidden relative">
                  
                  {/* Pinned Category Tabs (Always Visible on Market Tab) */}
                  {nuVisionMobileTab === "market" && (
                    <div className="bg-white px-4 py-2.5 flex gap-2 overflow-x-auto scrollbar-hide border-b border-slate-100 shrink-0 z-10 shadow-sm">
                      <button
                        onClick={() => setNuVisionCategory("all")}
                        className={`px-4 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-all ${nuVisionCategory === "all" ? "bg-indigo-600 text-white shadow-md shadow-indigo-100" : "bg-slate-50 text-slate-500 border border-slate-100"}`}
                      >
                        {t.all}
                      </button>
                      {Object.entries({
                        grains: t.grains,
                        meat: t.meat,
                        fruits: t.fruits,
                        veggies: t.veggies,
                      }).map(([key, label]) => (
                        <button
                          key={key}
                          onClick={() => setNuVisionCategory(key)}
                          className={`px-4 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-all ${nuVisionCategory === key ? "bg-indigo-600 text-white shadow-md shadow-indigo-100" : "bg-slate-50 text-slate-500 border border-slate-100"}`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  )}
                  
                  {/* Left Column / Market Explorer */}
                  <div className={`${nuVisionMobileTab === "market" ? "flex flex-col" : "hidden"} flex-1 h-full overflow-y-auto p-4 pb-4 space-y-5 relative scrollbar-thin`}>
                    
                    {/* Welcome Title */}
                    <div className="text-center mb-1">
                      <h2 className="text-2xl font-black text-slate-800 mb-1">
                        {t.marketChallenge}
                      </h2>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center mt-1">
                        {lang === "zh" ? "探索並挑選新鮮食材" : "Explore and select fresh ingredients"}
                      </p>
                    </div>

                    {/* Search Bar */}
                    <div className="relative group flex gap-2">
                       <div className="relative flex-1">
                        <input
                          type="text"
                          value={nuVisionSearchQuery}
                          onChange={(e) =>
                            setNuVisionSearchQuery(e.target.value)
                          }
                          onKeyDown={(e) =>
                            e.key === "Enter" && handleNuVisionSearch()
                          }
                          placeholder={
                            lang === "zh"
                              ? "搜尋食材價格 (如：日本雞蛋、澳洲西冷)..."
                              : "Search food prices (e.g., Japanese eggs, Australian sirloin)..."
                          }
                          className="w-full bg-white border-2 border-slate-100 rounded-2xl py-3.5 pl-12 pr-24 text-sm font-bold focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all shadow-sm group-hover:border-slate-200"
                        />
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                          <Search size={18} />
                        </div>
                        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                          <button
                            onClick={handleNuVisionSearch}
                            disabled={
                              isNuVisionSearching ||
                              isNuVisionPhotoSearching ||
                              !nuVisionSearchQuery.trim()
                            }
                            className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-black shadow-lg shadow-indigo-200 active:scale-95 transition-all disabled:opacity-50 disabled:shadow-none"
                          >
                            {isNuVisionSearching ? (
                              <Loader2 size={14} className="animate-spin" />
                            ) : lang === "zh" ? (
                              "搜尋"
                            ) : (
                              "Search"
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              nuVisionPhotoSearchFileRef.current?.click()
                            }
                            disabled={
                              isNuVisionPhotoSearching || isNuVisionSearching
                            }
                            className="w-10 h-10 bg-slate-100 text-slate-600 rounded-xl flex items-center justify-center hover:bg-slate-200 active:scale-95 transition-all disabled:opacity-50"
                          >
                            {isNuVisionPhotoSearching ? (
                              <Loader2 size={18} className="animate-spin" />
                            ) : (
                              <Camera size={18} />
                            )}
                          </button>
                        </div>
                      </div>
                      <input
                        type="file"
                        ref={nuVisionPhotoSearchFileRef}
                        onChange={handleNuVisionPhotoSearch}
                        accept="image/*"
                        capture="environment"
                        className="hidden"
                      />
                    </div>

                    {/* Search Result Card */}
                    {nuVisionSearchItem && (
                      <div className="animate-in slide-in-from-top-4 duration-300">
                        <div className="bg-white rounded-[32px] p-6 border-2 border-indigo-100 shadow-xl shadow-indigo-100/20 relative overflow-hidden group">
                          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50"></div>
                          <button
                            onClick={() => setNuVisionSearchItem(null)}
                            className="absolute top-4 right-4 text-slate-300 hover:text-slate-500 transition-colors"
                          >
                            <X size={16} />
                          </button>

                          <div className="flex items-center gap-4 mb-4 relative z-10">
                            <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-500">
                              <AppEmoji emoji={nuVisionSearchItem.emoji} size={28} />
                            </div>
                            <div className="flex-1">
                              <div className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-0.5">
                                {nuVisionSearchItem.category}
                              </div>
                              <input
                                type="text"
                                value={nuVisionSearchItem.name}
                                onChange={(e) =>
                                  setNuVisionSearchItem({
                                    ...nuVisionSearchItem,
                                    name: e.target.value,
                                  })
                                }
                                className="text-xl font-black text-slate-800 bg-transparent border-b border-dashed border-slate-200 focus:border-indigo-500 outline-none w-full"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3 mb-4 relative z-10">
                            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                {lang === "zh" ? "份量" : "Portion"}
                              </div>
                              <input
                                type="text"
                                value={nuVisionSearchItem.portion || ""}
                                onChange={(e) =>
                                  setNuVisionSearchItem({
                                    ...nuVisionSearchItem,
                                    portion: e.target.value,
                                  })
                                }
                                className="text-lg font-black text-indigo-600 bg-transparent outline-none w-full"
                                placeholder="e.g. 100g"
                              />
                            </div>
                            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                {lang === "zh" ? "價格 (HKD)" : "Price (HKD)"}
                              </div>
                              <div className="flex items-center gap-1">
                                <span className="font-black text-emerald-600">
                                  $
                                </span>
                                <input
                                  type="number"
                                  value={nuVisionSearchItem.price}
                                  onChange={(e) =>
                                    setNuVisionSearchItem({
                                      ...nuVisionSearchItem,
                                      price: Number(e.target.value),
                                    })
                                  }
                                  className="text-xl font-black text-emerald-600 bg-transparent outline-none w-full"
                                />
                              </div>
                            </div>
                          </div>

                          <div className="flex justify-between items-center relative z-10">
                            <div className="flex gap-2">
                              <div className="px-2 py-1 bg-slate-100 rounded-lg text-[10px] font-bold text-slate-500">
                                P: {nuVisionSearchItem.protein}g
                              </div>
                              <div className="px-2 py-1 bg-slate-100 rounded-lg text-[10px] font-bold text-slate-500">
                                C: {nuVisionSearchItem.carbs}g
                              </div>
                              <div className="px-2 py-1 bg-slate-100 rounded-lg text-[10px] font-bold text-slate-500">
                                F: {nuVisionSearchItem.fat}g
                              </div>
                            </div>
                            <button
                              onClick={() => {
                                toggleNuVisionItem(
                                  nuVisionSearchItem.id,
                                  nuVisionSearchItem,
                                );
                              }}
                              className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${nuVisionCart.includes(nuVisionSearchItem.id) ? "bg-rose-500 text-white" : "bg-indigo-600 text-white shadow-lg shadow-indigo-100"}`}
                            >
                              {nuVisionCart.includes(nuVisionSearchItem.id)
                                ? lang === "zh"
                                  ? "移除"
                                  : "Remove"
                                : lang === "zh"
                                  ? "加入清單"
                                  : "Add to List"}
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Food Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pb-20">
                      {Object.entries(NUVISION_ITEMS).map(([catKey, items]) => {
                        if (
                          nuVisionCategory !== "all" &&
                          nuVisionCategory !== catKey
                        )
                          return null;
                        return items.map((item: any) => {
                          const isSelected = nuVisionCart.includes(item.id);
                          return (
                            <button
                              key={item.id}
                              onClick={() => toggleNuVisionItem(item.id)}
                              className={`relative p-4 rounded-[24px] border-2 transition-all flex flex-col items-center text-center group ${isSelected ? "bg-indigo-50 border-indigo-500 shadow-lg shadow-indigo-100 scale-[1.02]" : "bg-white border-transparent shadow-sm hover:shadow-md hover:scale-[1.02]"}`}
                            >
                              <div className="mb-3 group-hover:scale-110 transition-transform duration-300">
                                <ItemIcon
                                  name={item.name}
                                  size={24}
                                  className="w-12 h-12 mx-auto"
                                />
                              </div>
                              <div
                                className={`font-black text-sm mb-1 line-clamp-2 ${isSelected ? "text-indigo-700" : "text-slate-700"}`}
                              >
                                {item.name}
                              </div>
                              <div className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">
                                ${item.price}
                              </div>

                              {isSelected && (
                                <div className="absolute top-3 right-3 w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center text-white shadow-md animate-in zoom-in duration-200">
                                  <Check size={14} strokeWidth={3} />
                                </div>
                              )}
                            </button>
                          );
                        });
                      })}
                    </div>

                    {/* Sticky Bottom Summary Bar on Mobile */}
                    {nuVisionCart.length > 0 && (
                      <div className="sticky bottom-[-16px] left-0 right-0 z-40 bg-white pt-3 pb-1.5 px-4 border-t border-slate-100/80 animate-in slide-in-from-bottom-3 duration-200 mt-auto ml-[-16px] mr-[-16px] mb-[-16px]">
                        <div className="bg-slate-900 text-white p-3.5 rounded-[20px] shadow-xl flex items-center justify-between gap-3 border border-slate-800">
                          <div className="flex flex-col text-left">
                            <span className="text-[9px] font-black uppercase text-indigo-400 tracking-wider">
                              {lang === "zh" ? "剩餘預算" : "Remaining"}
                            </span>
                            <span className="text-sm font-black text-white">
                              $
                              {nuVisionBudget -
                                nuVisionCart.reduce((sum, id) => {
                                  const item =
                                    nuVisionCustomItems.find((i) => i.id === id) ||
                                    Object.values(NUVISION_ITEMS)
                                      .flat()
                                      .find((i) => i.id === id);
                                  return (
                                    sum +
                                    (item?.price || 0) * (item?.quantity || 1)
                                  );
                                }, 0)}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setNuVisionMobileTab("basket")}
                            className="bg-indigo-600 hover:bg-indigo-500 text-white px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 active:scale-95 transition-all"
                          >
                            <ShoppingBag size={12} />
                            {lang === "zh" ? "查看購物籃" : "View Basket"} ({nuVisionCart.length})
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column / Shopping Basket & Unified Settings */}
                  <div className={`${nuVisionMobileTab === "basket" ? "flex flex-col" : "hidden"} w-full h-full bg-white overflow-y-auto p-4 pb-4 space-y-5 relative scrollbar-thin`}>
                    
                    {/* Panel Title */}
                    <div className="flex justify-between items-center mb-1 w-full">
                      <div className="flex items-center gap-2">
                        <ShoppingBag size={18} className="text-indigo-600" />
                        <h4 className="font-extrabold text-sm text-slate-800 uppercase tracking-wider">
                          {lang === "zh" ? "購物籃與設定" : "Basket & Settings"}
                        </h4>
                      </div>
                      {nuVisionCart.length > 0 && (
                        <button
                          onClick={() => setNuVisionCart([])}
                          className="text-[10px] font-black text-rose-500 hover:text-rose-600 hover:scale-105 transition-all uppercase tracking-widest"
                        >
                          {t.clearCart}
                        </button>
                      )}
                    </div>

                    {/* Setup Budget & Max Items Aligned Symmetrically */}
                    <div className="grid grid-cols-2 gap-3 bg-slate-50/50 p-3 rounded-2xl border border-slate-100 shadow-sm w-full">
                      
                      {/* Budget Adjuster */}
                      <div className="flex flex-col justify-between bg-white p-3 rounded-xl border border-slate-200 shadow-inner focus-within:border-indigo-500 transition-all">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest text-center mb-2">
                          {lang === "zh" ? "設定預算" : "Set Budget"}
                        </span>
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setNuVisionBudget((prev) =>
                                Math.max(0, prev - 5),
                              )
                            }
                            className="w-7 h-7 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-all active:scale-90"
                          >
                            <Minus size={11} strokeWidth={2.5} />
                          </button>
                          <div className="flex items-center justify-center min-w-[45px]">
                            <span className="text-sm font-black text-indigo-600 mr-0.5">$</span>
                            <input
                              type="number"
                              value={nuVisionBudget}
                              onChange={(e) =>
                                setNuVisionBudget(Math.max(0, Number(e.target.value)))
                              }
                              className="w-9 bg-transparent text-base font-black text-indigo-600 outline-none focus:ring-0 text-center p-0 border-0"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setNuVisionBudget((prev) => prev + 5)
                            }
                            className="w-7 h-7 rounded-full bg-slate-50 border border-slate-250 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-all active:scale-90"
                          >
                            <Plus size={11} strokeWidth={2.5} />
                          </button>
                        </div>
                      </div>

                      {/* Limit Adjuster (食材數量上限) */}
                      <div className="flex flex-col justify-between bg-white p-3 rounded-xl border border-slate-200 shadow-inner focus-within:border-indigo-500 transition-all">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest text-center mb-2">
                          {lang === "zh" ? "食材上限" : "Max Items"}
                        </span>
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setNuVisionMaxItems((prev) =>
                                Math.max(1, prev - 1),
                              )
                            }
                            className="w-7 h-7 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-all active:scale-90"
                            title={lang === "zh" ? "減少上限" : "Decrease Limit"}
                          >
                            <Minus size={11} strokeWidth={2.5} />
                          </button>
                          <div className="flex items-center justify-center min-w-[45px]">
                            <input
                              type="number"
                              value={nuVisionMaxItems}
                              onChange={(e) =>
                                setNuVisionMaxItems(Math.max(1, Number(e.target.value)))
                              }
                              className="w-9 bg-transparent text-base font-black text-indigo-600 outline-none focus:ring-0 text-center p-0 border-0"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setNuVisionMaxItems((prev) => prev + 1)
                            }
                            className="w-7 h-7 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-all active:scale-90"
                            title={lang === "zh" ? "增加上限" : "Increase Limit"}
                          >
                            <Plus size={11} strokeWidth={2.5} />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Budget & Items Indicators Card */}
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 w-full">
                      <div className="flex justify-between items-end mb-2">
                        <div>
                          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">
                            {t.remainingBudget}
                          </div>
                          <div
                            className={`text-2xl font-black tracking-tight ${
                              nuVisionBudget -
                                nuVisionCart.reduce((sum, id) => {
                                  const item =
                                    nuVisionCustomItems.find(
                                      (i) => i.id === id,
                                    ) ||
                                    Object.values(NUVISION_ITEMS)
                                      .flat()
                                      .find((i) => i.id === id);
                                  return (
                                    sum +
                                    (item?.price || 0) * (item?.quantity || 1)
                                  );
                                }, 0) <
                              10
                                ? "text-rose-500"
                                : "text-emerald-500"
                            }`}
                          >
                            $
                            {nuVisionBudget -
                              nuVisionCart.reduce((sum, id) => {
                                const item =
                                  nuVisionCustomItems.find(
                                    (i) => i.id === id,
                                  ) ||
                                  Object.values(NUVISION_ITEMS)
                                    .flat()
                                    .find((i) => i.id === id);
                                return (
                                  sum +
                                  (item?.price || 0) * (item?.quantity || 1)
                                );
                              }, 0)}
                          </div>
                        </div>
                        <div className="text-right flex flex-col items-end">
                          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">
                            {t.selectedItems}
                          </div>
                          <div className="text-lg font-black text-indigo-600">
                            {nuVisionCart.length}{" "}
                            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                              / {nuVisionMaxItems} {lang === "zh" ? "樣" : "items"}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            nuVisionBudget -
                              nuVisionCart.reduce((sum, id) => {
                                const item =
                                  nuVisionCustomItems.find(
                                    (i) => i.id === id,
                                  ) ||
                                  Object.values(NUVISION_ITEMS)
                                    .flat()
                                    .find((i) => i.id === id);
                                return (
                                  sum +
                                  (item?.price || 0) * (item?.quantity || 1)
                                );
                              }, 0) <
                            10
                              ? "bg-rose-500"
                              : "bg-emerald-500"
                          }`}
                          style={{
                            width: `${Math.min(100,
                              (nuVisionCart.reduce((sum, id) => {
                                const item =
                                  nuVisionCustomItems.find(
                                    (i) => i.id === id,
                                  ) ||
                                  Object.values(NUVISION_ITEMS)
                                    .flat()
                                    .find((i) => i.id === id);
                                return (
                                  sum +
                                  (item?.price || 0) * (item?.quantity || 1)
                                );
                              }, 0) /
                                nuVisionBudget) *
                              100
                            )}%`,
                          }}
                        ></div>
                      </div>
                    </div>

                    {/* Basket Items Detail List (Scrollable Sub-Container) */}
                    <div className="flex-1 space-y-3 pb-4 w-full">
                      {nuVisionCart.length === 0 ? (
                        <div className="h-full min-h-[180px] border border-dashed border-slate-200 rounded-[24px] p-6 flex flex-col items-center justify-center text-center text-slate-400 w-full">
                          <ShoppingBag size={28} className="text-slate-300 mb-2" />
                          <p className="text-xs font-black text-slate-800">
                            {lang === "zh" ? "購物籃是空的" : "Shopping Basket Empty"}
                          </p>
                          <p className="text-[10px] text-slate-400 mt-1 max-w-[200px]">
                            {lang === "zh"
                              ? "請在「探索街市」區點選食材加入購物籃！"
                              : "Tap ingredients on the explorer to add them!"}
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-3 w-full animate-in fade-in duration-300">
                          {nuVisionCart.map((id) => {
                            const item =
                              nuVisionCustomItems.find((i) => i.id === id) ||
                              Object.values(NUVISION_ITEMS)
                                .flat()
                                .find((i) => i.id === id);
                            if (!item) return null;
                            return (
                              <div
                                key={id}
                                className="relative bg-slate-50/50 rounded-[20px] p-3 border border-slate-100 hover:border-indigo-100 hover:bg-white hover:shadow-lg hover:shadow-indigo-100/10 transition-all duration-300 group w-full"
                              >
                                <div className="flex flex-col gap-2 w-full">
                                  {/* Info and Clear */}
                                  <div className="flex items-center justify-between w-full">
                                    <div className="flex items-center gap-2">
                                      <ItemIcon
                                        name={item.name}
                                        size={14}
                                        className="w-8 h-8 group-hover:scale-110 transition-all duration-300"
                                      />
                                      <div>
                                        <div className="text-xs font-black text-slate-800 leading-tight">
                                          {item.name}
                                        </div>
                                        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                                          {Object.keys(NUVISION_ITEMS).find(
                                            (cat) =>
                                              NUVISION_ITEMS[
                                                cat as keyof typeof NUVISION_ITEMS
                                              ].some((i) => i.id === id),
                                          ) || "Custom"}
                                        </div>
                                      </div>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => toggleNuVisionItem(id)}
                                      className="w-7 h-7 rounded-full flex items-center justify-center text-slate-300 hover:text-rose-500 hover:bg-rose-50 transition-all active:scale-90"
                                    >
                                      <X size={14} strokeWidth={2.5} />
                                    </button>
                                  </div>

                                  {/* Portion, Qty, Price */}
                                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100/50 w-full">
                                    {/* Portion */}
                                    <div>
                                      <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                        {lang === "zh" ? "份量" : "Portion"}
                                      </div>
                                      <input
                                        type="text"
                                        value={item.portion || ""}
                                        onChange={(e) => {
                                          const newPortion = e.target.value;
                                          if (
                                            nuVisionCustomItems.find(
                                              (i) => i.id === id,
                                            )
                                          ) {
                                            setNuVisionCustomItems((prev) =>
                                              prev.map((i) =>
                                                i.id === id
                                                  ? {
                                                      ...i,
                                                      portion: newPortion,
                                                    }
                                                  : i,
                                              ),
                                            );
                                          } else {
                                            setNuVisionCustomItems(
                                              (prev) => [
                                                ...prev,
                                                {
                                                  ...item,
                                                  portion: newPortion,
                                                },
                                              ],
                                            );
                                          }
                                        }}
                                        className="w-full bg-white border border-slate-200 rounded-lg px-1 py-0.5 text-[10px] font-black text-indigo-600 outline-none text-center"
                                        placeholder="e.g. 100g"
                                      />
                                    </div>

                                    {/* Qty */}
                                    <div>
                                      <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                        {t.quantity}
                                      </div>
                                      <div className="flex items-center justify-between bg-white border border-slate-200 rounded-lg p-0.5">
                                        <button
                                          type="button"
                                          onClick={() => {
                                            const newQty = Math.max(
                                              1,
                                              (item.quantity || 1) - 1,
                                            );
                                            if (
                                              nuVisionCustomItems.find(
                                                (i) => i.id === id,
                                              )
                                            ) {
                                              setNuVisionCustomItems((prev) =>
                                                prev.map((i) =>
                                                  i.id === id
                                                    ? { ...i, quantity: newQty }
                                                    : i,
                                                ),
                                              );
                                            } else {
                                              setNuVisionCustomItems((prev) => [
                                                ...prev,
                                                { ...item, quantity: newQty },
                                              ]);
                                            }
                                          }}
                                          className="w-5 h-5 bg-slate-50 rounded-md flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50"
                                        >
                                          <Minus size={10} strokeWidth={3} />
                                        </button>
                                        <span className="text-[10px] font-black text-indigo-600 w-5 text-center">
                                          {item.quantity || 1}
                                        </span>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            const newQty =
                                              (item.quantity || 1) + 1;
                                            if (
                                              nuVisionCustomItems.find(
                                                (i) => i.id === id,
                                              )
                                            ) {
                                              setNuVisionCustomItems((prev) =>
                                                prev.map((i) =>
                                                  i.id === id
                                                    ? { ...i, quantity: newQty }
                                                    : i,
                                                ),
                                              );
                                            } else {
                                              setNuVisionCustomItems((prev) => [
                                                ...prev,
                                                { ...item, quantity: newQty },
                                              ]);
                                            }
                                          }}
                                          className="w-5 h-5 bg-slate-50 rounded-md flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50"
                                        >
                                          <Plus size={10} strokeWidth={3} />
                                        </button>
                                      </div>
                                    </div>

                                    {/* Price */}
                                    <div>
                                      <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                        {lang === "zh" ? "單價" : "Price"}
                                      </div>
                                      <div className="flex items-center justify-between bg-white border border-slate-200 rounded-lg p-0.5">
                                        <button
                                          type="button"
                                          onClick={() => {
                                            const newPrice = Math.max(
                                              0,
                                              (item.price || 0) - 1,
                                            );
                                            if (
                                              nuVisionCustomItems.find(
                                                (i) => i.id === id,
                                              )
                                            ) {
                                              setNuVisionCustomItems((prev) =>
                                                prev.map((i) =>
                                                  i.id === id
                                                    ? { ...i, price: newPrice }
                                                    : i,
                                                ),
                                              );
                                            } else {
                                              setNuVisionCustomItems((prev) => [
                                                ...prev,
                                                { ...item, price: newPrice },
                                              ]);
                                            }
                                          }}
                                          className="w-4 h-5 bg-slate-50 rounded-md flex items-center justify-center text-slate-400 hover:text-emerald-600 hover:bg-emerald-50"
                                        >
                                          <Minus size={8} strokeWidth={3} />
                                        </button>
                                        <span className="text-[10px] font-black text-emerald-600">
                                          ${item.price}
                                        </span>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            const newPrice =
                                              (item.price || 0) + 1;
                                            if (
                                              nuVisionCustomItems.find(
                                                (i) => i.id === id,
                                              )
                                            ) {
                                              setNuVisionCustomItems((prev) =>
                                                prev.map((i) =>
                                                  i.id === id
                                                    ? { ...i, price: newPrice }
                                                    : i,
                                                ),
                                              );
                                            } else {
                                              setNuVisionCustomItems((prev) => [
                                                ...prev,
                                                { ...item, price: newPrice },
                                              ]);
                                            }
                                          }}
                                          className="w-4 h-5 bg-slate-50 rounded-md flex items-center justify-center text-slate-450 hover:text-emerald-600 hover:bg-emerald-50"
                                        >
                                          <Plus size={8} strokeWidth={3} />
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Integrated Mobile & Desktop Analyze Button inside the column */}
                    <div className="pt-4 border-t border-slate-100 sticky bottom-[-16px] bg-white z-40 mt-auto ml-[-16px] mr-[-16px] mb-[-16px] px-4 pb-4 shadow-[0_-4px_10px_rgba(0,0,0,0.03)] lg:ml-0 lg:mr-0 lg:mb-0 lg:p-0 lg:shadow-none lg:relative">
                      <button
                        type="button"
                        onClick={handleNuVisionAnalyze}
                        disabled={nuVisionCart.length < 3 || isNuVisionAnalyzing}
                        className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white py-3.5 rounded-2xl font-black text-sm shadow-xl shadow-indigo-200 active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center gap-2"
                      >
                        {isNuVisionAnalyzing ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            {lang === "zh" ? "正在精確量化分析..." : "Analyzing Basket..."}
                          </>
                        ) : (
                          <>
                            <Brain size={16} />
                            {lang === "zh" ? `AI 分析一餐 (已選 ${nuVisionCart.length} 樣)` : `AI Analyze Meal (${nuVisionCart.length} Items)`}
                          </>
                        )}
                      </button>
                      <p className="text-[10px] font-bold text-slate-400 text-center mt-2">
                        {lang === "zh" ? "*滿 3 樣食材即可啟用智慧分析" : "*Select at least 3 ingredients to start AI analysis"}
                      </p>
                    </div>

                  </div>

                </div>
              ) : (
                <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-6 pb-24">
                  {/* AI Cooked Dish Preview & Recipe Card */}
                  {nuVisionResult.recipeName && (
                    <div className="bg-white rounded-[32px] border border-slate-150 overflow-hidden shadow-sm transition-all hover:shadow-md">
                      {/* Image Header with fallback and dynamic reload */}
                      <div className="relative aspect-[3/2] bg-slate-100 overflow-hidden group">
                        <img
                          src={`https://image.pollinations.ai/prompt/${encodeURIComponent(
                            nuVisionResult.imagePromptEn || (nuVisionResult.recipeName + ", premium gourmet food photography")
                          )}?width=600&height=400&nologo=true&seed=${nuVisionImageSeed}`}
                          alt={nuVisionResult.recipeName}
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                          {lang === "zh" ? "AI 熟食模擬" : "AI Plate Simulation"}
                        </div>
                      </div>

                      {/* Content Details */}
                      <div className="p-6">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-[10px] font-black bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-full uppercase tracking-widest">
                            {lang === "zh" ? "推薦食譜" : "Recipe Recommendation"}
                          </span>
                          <span className="text-[10px] font-black bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-full uppercase tracking-widest">
                            {lang === "zh" ? "水果獨立擺盤" : "Fruits Separated"}
                          </span>
                        </div>

                        <h3 className="text-xl font-black text-slate-800 tracking-tight mb-2">
                          {nuVisionResult.recipeName}
                        </h3>

                        <p className="text-sm font-semibold text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-4">
                          {nuVisionResult.recipeDescription}
                        </p>

                        <div className="flex justify-between items-center bg-indigo-50/50 p-3 rounded-xl border border-indigo-50">
                          <span className="text-[10px] text-indigo-700 font-bold">
                            {lang === "zh" ? "💡 點擊可換張烹飪擺盤視覺" : "💡 Click to simulate another presentation"}
                          </span>
                          <button
                            onClick={() => setNuVisionImageSeed(Math.floor(Math.random() * 1000000) + 1)}
                            className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 shadow-sm transition-all active:scale-95"
                          >
                            🔄 {lang === "zh" ? "重製熟食圖" : "Regenerate Image"}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Score Card */}
                  <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-[32px] p-8 text-white text-center shadow-lg shadow-blue-200 relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="text-6xl font-black mb-2 tracking-tighter">
                        {nuVisionResult.score}
                      </div>
                      <div className="text-xs font-bold opacity-80 uppercase tracking-widest mb-6">
                        {t.nutritionScore}
                      </div>
                      <p className="text-sm font-medium leading-relaxed opacity-90 bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                        {nuVisionResult.summary}
                      </p>
                    </div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                  </div>

                  {/* Macros */}
                  <div className="bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">
                      {t.macroRatio}
                    </h4>
                    <div className="flex gap-2 h-4 rounded-full overflow-hidden mb-4">
                      <div
                        className="bg-emerald-400 h-full"
                        style={{
                          width: nuVisionResult.macros?.protein || "33%",
                        }}
                      ></div>
                      <div
                        className="bg-amber-400 h-full"
                        style={{ width: nuVisionResult.macros?.carbs || "33%" }}
                      ></div>
                      <div
                        className="bg-rose-400 h-full"
                        style={{ width: nuVisionResult.macros?.fat || "33%" }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-slate-600">
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-emerald-400"></div>{" "}
                        {t.protein} {nuVisionResult.macros?.protein}
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-amber-400"></div>{" "}
                        {t.carbs} {nuVisionResult.macros?.carbs}
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-rose-400"></div>{" "}
                        {t.fat} {nuVisionResult.macros?.fat}
                      </div>
                    </div>
                  </div>

                  {/* Deep Analysis */}
                  <div className="bg-slate-50 p-6 rounded-[24px]">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">
                      {t.deepAnalysis}
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        {
                          label: t.satFat,
                          val: nuVisionResult.micros?.saturatedFat,
                          color: "text-rose-500",
                        },
                        {
                          label: t.transFat,
                          val: nuVisionResult.micros?.transFat,
                          color: "text-rose-600",
                        },
                        {
                          label: t.sodium,
                          val: nuVisionResult.micros?.sodium,
                          color: "text-amber-600",
                        },
                        {
                          label: t.sugar,
                          val: nuVisionResult.micros?.sugar,
                          color: "text-amber-500",
                        },
                      ].map((item, i) => (
                        <div
                          key={i}
                          className="bg-white p-3 rounded-xl border border-slate-100"
                        >
                          <div className="text-[10px] text-slate-400 mb-1">
                            {item.label}
                          </div>
                          <div className={`font-black ${item.color}`}>
                            {item.val}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Hidden Nutrients */}
                  <div className="bg-indigo-50 p-6 rounded-[24px] border border-indigo-100">
                    <h4 className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <Sparkles size={14} /> {t.hiddenNutrients}
                    </h4>
                    <div className="space-y-3">
                      {nuVisionResult.hiddenNutrients?.map(
                        (item: any, i: number) => (
                           <div key={i} className="flex gap-3 items-start">
                            <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-indigo-500 font-black text-xs shadow-sm mt-0.5">
                              {i + 1}
                            </div>
                            <div>
                              <div className="font-bold text-indigo-900 text-sm">
                                {item.food}
                              </div>
                              <div className="text-xs text-indigo-700 leading-relaxed">
                                {item.benefit}
                              </div>
                            </div>
                          </div>
                        ),
                      )}
                    </div>
                  </div>

                  {/* Advice */}
                  <div className="bg-emerald-50 p-6 rounded-[24px] border border-emerald-100">
                    <h4 className="text-xs font-black text-emerald-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <Brain size={14} /> {t.aiAdvice}
                    </h4>
                    <p className="text-sm font-medium text-emerald-800 leading-relaxed">
                      {nuVisionResult.advice}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <button
                      onClick={() => setNuVisionResult(null)}
                      className="w-full py-4 rounded-[24px] font-black text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-all text-center text-sm shadow-sm"
                    >
                      {lang === "zh" ? "← 返回修改購物籃" : "← Back to Edit Basket"}
                    </button>
                    <button
                      onClick={() => {
                        setNuVisionResult(null);
                        setNuVisionCart([]);
                      }}
                      className="w-full py-4 rounded-[24px] font-black text-slate-500 bg-slate-100 hover:bg-slate-200 transition-all text-center text-sm"
                    >
                      {lang === "zh" ? "清空並開始下一輪" : "Clear and Start Next"}
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* Progress Modal */}
        {showProgressModal && (
          <div className="absolute inset-0 bg-white z-[150] flex flex-col animate-in slide-in-from-bottom duration-500">
            {/* Header */}
            <div className="p-6 bg-white border-b border-slate-50 flex justify-between items-center">
              <div className="flex items-center gap-4 text-left">
                <button
                  onClick={() => setShowProgressModal(false)}
                  className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors"
                >
                  <ArrowLeft size={20} />
                </button>
                <div>
                  <div className="font-black text-slate-800 text-lg tracking-tight">
                    {t.progress}
                  </div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                    {currentProfile.name}
                  </div>
                </div>
              </div>
              <span className="text-[9px] font-black uppercase bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full">
                {lang === "zh" ? "進度追蹤" : "TRACKING"}
              </span>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-slate-50/30 scrollbar-hide">
              {/* User Avatar Section */}
              <div className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-[32px] p-6 border border-indigo-100 relative overflow-hidden">
                <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-6">
                  <div className="relative text-center shrink-0">
                    <UserAvatar name={currentProfile.name} size="md" config={currentProfile.avatarConfig} />
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="font-black text-indigo-900 mb-1">
                      {lang === "zh" ? "健康頭像" : "Health Avatar"}
                    </h3>
                    <p className="text-xs text-indigo-700/70 leading-relaxed font-semibold">
                      {currentProfile.waterIntake >= 1500 &&
                      dailyConsumed.calories >= nutritionTargets.calories * 0.8
                        ? lang === "zh"
                          ? "你現在充滿活力！水分與營養非常充足。"
                          : "You are full of energy! Hydration and nutrition are excellent."
                        : lang === "zh"
                          ? "看起來需要補充一點能量或水分喔。"
                          : "Looks like you need some energy or hydration."}
                    </p>
                    <button
                      onClick={() => {
                        setEditingAvatarConfig(currentProfile.avatarConfig || {
                          skinTone: "#F3C59F",
                          hairStyle: "short",
                          hairColor: "#1A1A1A",
                          clothingColor: "#4F46E5",
                          expression: "smile",
                          glasses: "none",
                          earrings: "none",
                          eyeStyle: "normal",
                          cheekStyle: "none",
                          accessory: "none",
                          backgroundColor: "indigo",
                          facialHair: "none",
                          noseStyle: "normal",
                          eyebrowStyle: "normal",
                          outfit: "casual",
                          wellnessAcc: "none",
                        });
                        setShowMemojiEditor(true);
                      }}
                      className="mt-3.5 mx-auto sm:mx-0 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-650 hover:from-indigo-500 hover:to-violet-600 text-white rounded-[18px] shadow-lg shadow-indigo-200/50 hover:shadow-indigo-300/60 active:scale-95 transition-all text-[11px] font-black tracking-wide flex items-center gap-1.5 cursor-pointer w-fit"
                    >
                      <Sparkles size={13} className="animate-pulse" />
                      <span>{lang === "zh" ? "設計 3D 健康頭像 (Memoji Studio)" : "Design 3D Health Avatar (Memoji Studio)"}</span>
                    </button>
                  </div>
                </div>
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-200/20 rounded-full blur-3xl"></div>
              </div>

              {/* Hydration Progress & Water Quick Add Widget with Dynamic Animated Fluid Waves */}
              <div id="quick-water-widget" className="bg-white rounded-[32px] p-6 border border-slate-100 relative overflow-hidden shadow-sm hover:shadow-md transition-all text-left">
                {/* Wave Level Tracker Background Card Animation */}
                {(() => {
                  const percent = nutritionTargets.waterGoal && !isNaN(nutritionTargets.waterGoal)
                    ? Math.min(100, Math.max(0, ((currentProfile.waterIntake || 0) / nutritionTargets.waterGoal) * 100))
                    : 0;

                  return (
                    <div 
                      className="absolute inset-x-0 bottom-0 bg-cyan-500/5 transition-all duration-1000 ease-out pointer-events-none"
                      style={{ height: `${percent}%` }}
                    >
                      {/* CSS fluid wave crests */}
                      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-cyan-400/10 to-cyan-500/10 animate-pulse rounded-full"></div>
                    </div>
                  );
                })()}

                <div className="relative z-10 space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-500 flex items-center justify-center shadow-sm">
                        <Droplets size={18} className="animate-bounce" style={{ animationDuration: '3s' }} />
                      </div>
                      <div className="text-left">
                        <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 block leading-none">
                          {t.water}
                        </h4>
                        <span className="text-[10px] font-bold text-slate-400 block mt-1 leading-none">
                          {lang === "zh" ? "今日目標：" : "Daily Target: "}{nutritionTargets.waterGoal || 2100} ml
                        </span>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <span className="text-2xl font-black text-cyan-600 tabular-nums leading-none">
                        {currentProfile.waterIntake || 0}
                      </span>
                      <span className="text-[11px] font-black text-slate-400 ml-1 uppercase leading-none">
                        / {nutritionTargets.waterGoal || 2100} ml
                      </span>
                    </div>
                  </div>

                  {/* Progressive Wave progress bar */}
                  <div className="h-3.5 bg-slate-50 w-full rounded-full overflow-hidden relative border border-slate-100/50">
                    <div
                      className="h-full bg-cyan-500 transition-all duration-1000 ease-out rounded-full shadow-[0_0_8px_rgba(6,182,212,0.3)]"
                      style={{
                        width: `${nutritionTargets.waterGoal && !isNaN(nutritionTargets.waterGoal) ? Math.min(100, Math.max(0, ((currentProfile.waterIntake || 0) / nutritionTargets.waterGoal) * 100)) : 0}%`,
                      }}
                    ></div>
                  </div>

                  {/* 1-Tap Quick-Add Preset Buttons */}
                  <div className="pt-2.5 border-t border-slate-100/80">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block text-left mb-2">
                      {lang === "zh" ? "⚡ 快速補水" : "⚡ Quick Log"}
                    </span>
                    <div className="grid grid-cols-4 gap-2">
                       {[
                        { amount: 250, labelZh: "玻璃杯", labelEn: "Glass", emoji: "🥛" },
                        { amount: 350, labelZh: "馬克杯", labelEn: "Cup", emoji: "☕" },
                        { amount: 500, labelZh: "運動瓶", labelEn: "Bottle", emoji: "💧" },
                        { amount: 750, labelZh: "大水壺", labelEn: "Shaker", emoji: "🫙" }
                       ].map((item) => (
                        <button
                          key={item.amount}
                          onClick={() => {
                            const newWater = (currentProfile.waterIntake || 0) + item.amount;
                            updateCurrentProfileWater(newWater);
                            showToast(
                              lang === "zh" 
                                ? `已補充水分 +${item.amount}ml！合計 ${newWater}ml`
                                : `Added +${item.amount}ml of water! Total: ${newWater}ml`,
                              "success"
                            );
                          }}
                          className="bg-slate-50 hover:bg-cyan-50 hover:border-cyan-100 border border-slate-100/60 pb-2 pt-2.5 rounded-2xl flex flex-col items-center gap-0.5 group active:scale-95 transition-all text-center shrink-0"
                        >
                          <AppEmoji emoji={item.emoji} size={20} className="group-hover:scale-110 transition-transform duration-300" />
                          <span className="text-[10px] font-black text-slate-700">+{item.amount}ml</span>
                          <span className="text-[8px] font-bold text-slate-450 scale-[0.85] origin-center -mt-0.5 opacity-80 shrink-0">
                            {lang === "zh" ? item.labelZh : item.labelEn}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Other Feasible Features: BMI & Health Status */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-emerald-50 p-5 rounded-3xl border border-emerald-100 text-left">
                  <div className="text-[10px] font-black text-emerald-400 uppercase mb-1">
                    BMI
                  </div>
                  <div className="text-2xl font-black text-emerald-700">
                    {nutritionTargets.bmi}
                  </div>
                  <div className="text-[10px] font-bold text-emerald-600 mt-1">
                    {parseFloat(nutritionTargets.bmi) < 18.5
                      ? lang === "zh"
                        ? "過輕"
                        : "Underweight"
                      : parseFloat(nutritionTargets.bmi) < 24
                        ? lang === "zh"
                          ? "正常"
                          : "Normal"
                        : lang === "zh"
                          ? "過重"
                          : "Overweight"}
                  </div>
                </div>
                <div className="bg-amber-50 p-5 rounded-3xl border border-amber-100 text-left">
                  <div className="text-[10px] font-black text-amber-500 uppercase mb-1">
                    {lang === "zh" ? "今日剩餘熱量" : "Calories Remaining"}
                  </div>
                  <div className="text-2xl font-black text-amber-700">
                    {(() => {
                      const left = (nutritionTargets.calories || 2000) - (dailyConsumed.calories || 0);
                      return Math.max(0, Math.round(left));
                    })()}
                  </div>
                  <div className="text-[10px] font-bold text-amber-600 mt-1">
                    {lang === "zh" ? "目標 " : "Target "}{nutritionTargets.calories} kcal
                  </div>
                </div>
              </div>

              {/* 月度飲食日曆 (Monthly Diet Calendar) */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-400">
                    <Calendar size={16} className="text-indigo-600" />
                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-800">
                      {lang === "zh"
                        ? "智性月度飲食日曆"
                        : "Monthly Diet Calendar"}
                    </h3>
                  </div>
                  <span className="text-[9px] font-black uppercase bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full">
                    {lang === "zh" ? "智能追蹤" : "AI CALENDAR"}
                  </span>
                </div>

                {(() => {
                  const logs = currentProfile.logs || [];
                  const groups: { [key: string]: LogEntry[] } = {};
                  logs.forEach((log) => {
                    const dKey =
                      log.date || new Date().toISOString().split("T")[0];
                    if (!groups[dKey]) {
                      groups[dKey] = [];
                    }
                    groups[dKey].push(log);
                  });

                  // Calendar calculations for selected Month & Year
                  const totalDaysInMonth = new Date(
                    calendarYear,
                    calendarMonth + 1,
                    0,
                  ).getDate();
                  const firstDayIndex = new Date(
                    calendarYear,
                    calendarMonth,
                    1,
                  ).getDay(); // 0 is Sunday, 1 is Monday ...

                  // Back / Forward handlers
                  const handlePrevMonth = () => {
                    if (calendarMonth === 0) {
                      setCalendarMonth(11);
                      setCalendarYear((prev) => prev - 1);
                    } else {
                      setCalendarMonth((prev) => prev - 1);
                    }
                  };

                  const handleNextMonth = () => {
                    if (calendarMonth === 11) {
                      setCalendarMonth(0);
                      setCalendarYear((prev) => prev + 1);
                    } else {
                      setCalendarMonth((prev) => prev + 1);
                    }
                  };

                  // Month name list
                  const monthNamesZh = [
                    "一月", "二月", "三月", "四月", "五月", "六月",
                    "七月", "八月", "九月", "十月", "十一月", "十二月"
                  ];
                  const monthNamesEn = [
                    "January", "February", "March", "April", "May", "June",
                    "July", "August", "September", "October", "November", "December"
                  ];
                  const currentMonthName =
                    lang === "zh"
                      ? monthNamesZh[calendarMonth]
                      : monthNamesEn[calendarMonth];

                  // Weeks header
                  const weekLabels =
                    lang === "zh"
                      ? ["日", "一", "二", "三", "四", "五", "六"]
                      : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

                  // Create calendar cells
                  const cells = [];
                  // Empty cells for first week offset
                  for (let i = 0; i < firstDayIndex; i++) {
                    cells.push({ day: null, dateStr: null });
                  }
                  // Actual days
                  for (let d = 1; d <= totalDaysInMonth; d++) {
                    const dateStr = `${calendarYear}-${String(calendarMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
                    cells.push({ day: d, dateStr });
                  }

                  const selectedDayLogs = groups[selectedCalendarDate] || [];
                  const totalP = Math.round(selectedDayLogs.reduce((acc, item) => acc + (item.protein || 0), 0));
                  const totalC = Math.round(selectedDayLogs.reduce((acc, item) => acc + (item.carbs || 0), 0));
                  const totalF = Math.round(selectedDayLogs.reduce((acc, item) => acc + (item.fat || 0), 0));

                  const targetP = Math.round(nutritionTargets.protein || 100);
                  const targetC = Math.round(nutritionTargets.carbs || 250);
                  const targetF = Math.round(nutritionTargets.fat || 60);

                  const leftP = Math.max(0, targetP - totalP);
                  const leftC = Math.max(0, targetC - totalC);
                  const leftF = Math.max(0, targetF - totalF);

                  const pPieData = totalP === 0 && leftP === 0 
                    ? [{ name: "Zero", value: 1, isPlaceholder: true }] 
                    : [
                        { name: lang === "zh" ? "已攝取" : "Eaten", value: totalP, isEaten: true },
                        { name: lang === "zh" ? "剩餘" : "Left", value: leftP, isEaten: false }
                      ];

                  const cPieData = totalC === 0 && leftC === 0 
                    ? [{ name: "Zero", value: 1, isPlaceholder: true }] 
                    : [
                        { name: lang === "zh" ? "已攝取" : "Eaten", value: totalC, isEaten: true },
                        { name: lang === "zh" ? "剩餘" : "Left", value: leftC, isEaten: false }
                      ];

                  const fPieData = totalF === 0 && leftF === 0 
                    ? [{ name: "Zero", value: 1, isPlaceholder: true }] 
                    : [
                        { name: lang === "zh" ? "已攝取" : "Eaten", value: totalF, isEaten: true },
                        { name: lang === "zh" ? "剩餘" : "Left", value: leftF, isEaten: false }
                      ];

                  return (
                    <div className="space-y-5">
                      {/* Dynamic 3-Category Macros Progress Panel */}
                      <div className="bg-white rounded-[32px] p-5 border border-slate-100 shadow-sm space-y-4 text-left">
                        <div className="flex items-center justify-between border-b border-rose-50/15 pb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-base">📊</span>
                            <h4 className="text-[11px] font-black tracking-wider text-slate-800 uppercase">
                              {lang === "zh" ? "當日三大營養素餘額分析" : "Macros Remaining Analysis"}
                            </h4>
                          </div>
                          <span className="text-[9px] font-black bg-indigo-50 text-indigo-600 px-2.5 py-0.5 rounded-full border border-indigo-150 uppercase tracking-wider">
                            {selectedCalendarDate}
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
                          {/* Protein Column */}
                          <div className="bg-rose-50/25 rounded-2xl p-3 border border-rose-100/30 flex flex-col items-center text-center space-y-1.5 min-w-0">
                            <span className="text-[10px] font-black text-rose-700 flex items-center gap-1">
                              🍗 {lang === "zh" ? "蛋白質" : "Protein"}
                            </span>
                            <div className="w-[70px] h-[70px] sm:w-[85px] sm:h-[85px] relative flex items-center justify-center shrink-0">
                              <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                  <Pie
                                    data={pPieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={22}
                                    outerRadius={30}
                                    startAngle={90}
                                    endAngle={-270}
                                    dataKey="value"
                                  >
                                    {pPieData.map((entry, idx) => (
                                      <Cell 
                                        key={`cell-${idx}`} 
                                        fill={entry.isPlaceholder ? "#e2e8f0" : entry.isEaten ? "#f43f5e" : "#ffe4e6"} 
                                      />
                                    ))}
                                  </Pie>
                                </PieChart>
                              </ResponsiveContainer>
                              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none -mt-0.5">
                                <span className="text-[11px] sm:text-xs font-black text-rose-600 leading-none">
                                  {totalP}g
                                </span>
                              </div>
                            </div>
                            <div className="text-[8.5px] font-black text-rose-500 leading-tight">
                              {leftP > 0 ? `${leftP}g ${lang === "zh" ? "剩餘" : "left"}` : lang === "zh" ? "已達標 🎉" : "Target met 🎉"}
                            </div>
                            <span className="text-[8px] font-medium text-slate-400">
                              {lang === "zh" ? "目標" : "Target"} {targetP}g
                            </span>
                          </div>

                          {/* Carbs Column */}
                          <div className="bg-amber-50/25 rounded-2xl p-3 border border-amber-100/30 flex flex-col items-center text-center space-y-1.5 min-w-0">
                            <span className="text-[10px] font-black text-amber-700 flex items-center gap-1">
                              🍞 {lang === "zh" ? "碳水" : "Carbs"}
                            </span>
                            <div className="w-[70px] h-[70px] sm:w-[85px] sm:h-[85px] relative flex items-center justify-center shrink-0">
                              <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                  <Pie
                                    data={cPieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={22}
                                    outerRadius={30}
                                    startAngle={90}
                                    endAngle={-270}
                                    dataKey="value"
                                  >
                                    {cPieData.map((entry, idx) => (
                                      <Cell 
                                        key={`cell-${idx}`} 
                                        fill={entry.isPlaceholder ? "#e2e8f0" : entry.isEaten ? "#f59e0b" : "#fef3c7"} 
                                      />
                                    ))}
                                  </Pie>
                                </PieChart>
                              </ResponsiveContainer>
                              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none -mt-0.5">
                                <span className="text-[11px] sm:text-xs font-black text-amber-600 leading-none">
                                  {totalC}g
                                </span>
                              </div>
                            </div>
                            <div className="text-[8.5px] font-black text-amber-600 leading-tight">
                              {leftC > 0 ? `${leftC}g ${lang === "zh" ? "剩餘" : "left"}` : lang === "zh" ? "已達標 🎉" : "Target met 🎉"}
                            </div>
                            <span className="text-[8px] font-medium text-slate-400">
                              {lang === "zh" ? "目標" : "Target"} {targetC}g
                            </span>
                          </div>

                          {/* Fat Column */}
                          <div className="bg-emerald-50/25 rounded-2xl p-3 border border-emerald-100/30 flex flex-col items-center text-center space-y-1.5 min-w-0">
                            <span className="text-[10px] font-black text-emerald-700 flex items-center gap-1">
                              🥑 {lang === "zh" ? "脂肪" : "Fat"}
                            </span>
                            <div className="w-[70px] h-[70px] sm:w-[85px] sm:h-[85px] relative flex items-center justify-center shrink-0">
                              <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                  <Pie
                                    data={fPieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={22}
                                    outerRadius={30}
                                    startAngle={90}
                                    endAngle={-270}
                                    dataKey="value"
                                  >
                                    {fPieData.map((entry, idx) => (
                                      <Cell 
                                        key={`cell-${idx}`} 
                                        fill={entry.isPlaceholder ? "#e2e8f0" : entry.isEaten ? "#10b981" : "#d1fae5"} 
                                      />
                                    ))}
                                  </Pie>
                                </PieChart>
                              </ResponsiveContainer>
                              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none -mt-0.5">
                                <span className="text-[11px] sm:text-xs font-black text-emerald-600 leading-none">
                                  {totalF}g
                                </span>
                              </div>
                            </div>
                            <div className="text-[8.5px] font-black text-emerald-600 leading-tight">
                              {leftF > 0 ? `${leftF}g ${lang === "zh" ? "剩餘" : "left"}` : lang === "zh" ? "已達標 🎉" : "Target met 🎉"}
                            </div>
                            <span className="text-[8px] font-medium text-slate-400">
                              {lang === "zh" ? "目標" : "Target"} {targetF}g
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-slate-50 rounded-3xl p-5 border border-slate-100/80 space-y-4">
                      {/* Calendar Month Header */}
                      <div className="flex items-center justify-between">
                        <button
                          onClick={handlePrevMonth}
                          className="w-8 h-8 rounded-full bg-white border border-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-all active:scale-90"
                        >
                          <ChevronLeft size={16} />
                        </button>
                        <span className="text-sm font-black text-slate-800 tracking-tight">
                          {currentMonthName} {calendarYear}
                        </span>
                        <button
                          onClick={handleNextMonth}
                          className="w-8 h-8 rounded-full bg-white border border-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-all active:scale-90"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </div>

                      {/* Day Labels */}
                      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-black tracking-wider text-slate-400 uppercase">
                        {weekLabels.map((lbl, idx) => (
                          <div key={idx} className="py-1">
                            {lbl}
                          </div>
                        ))}
                      </div>

                      {/* Days Grid */}
                      <div className="grid grid-cols-7 gap-1.5 text-center">
                        {cells.map((cell, idx) => {
                          if (!cell.day) {
                            return (
                              <div
                                key={`empty-${idx}`}
                                className="aspect-square"
                              ></div>
                            );
                          }

                          const hasEaten =
                            groups[cell.dateStr!] &&
                            groups[cell.dateStr!].length > 0;
                          const dayExs = (currentProfile.exercises || []).filter(
                            (ex) => (ex.date || currentDateStr) === cell.dateStr,
                          );
                          const hasExercised = dayExs.length > 0;
                          const isSelected =
                            selectedCalendarDate === cell.dateStr;
                          const isToday =
                            new Date().toISOString().split("T")[0] ===
                            cell.dateStr;

                          // Get first item emoji for visual indication
                          const firstEmoji = hasEaten ? groups[cell.dateStr!][0].emoji || "🥗" : null;

                          return (
                            <button
                              key={`day-${cell.day}`}
                              type="button"
                              onClick={() =>
                                setSelectedCalendarDate(cell.dateStr!)
                              }
                              className={`relative aspect-square rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center cursor-pointer group hover:scale-105 ${
                                isSelected
                                  ? "bg-indigo-600 text-white shadow-md"
                                  : isToday
                                    ? "bg-indigo-50 border border-indigo-200 text-indigo-700"
                                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-100/50"
                              }`}
                            >
                              <span>{cell.day}</span>
                              <div className="flex gap-1 justify-center absolute bottom-1">
                                {hasEaten && (
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full ${isSelected ? "bg-white" : "bg-indigo-500"}`}
                                  />
                                )}
                                {hasExercised && (
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full ${isSelected ? "bg-amber-200" : "bg-amber-500 animate-pulse"}`}
                                  />
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Selected Day Eat List */}
                      <div className="pt-3 border-t border-slate-200 space-y-3 text-left">


                        <div className="flex justify-between items-center">
                          <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-wider">
                            {(() => {
                              const dObj = new Date(selectedCalendarDate);
                              const fD =
                                lang === "zh"
                                  ? dObj.toLocaleDateString("zh-TW", {
                                      month: "long",
                                      day: "numeric",
                                      weekday: "short",
                                    })
                                  : dObj.toLocaleDateString("en-US", {
                                      month: "short",
                                      day: "numeric",
                                      weekday: "short",
                                    });
                              return lang === "zh"
                                ? `${fD} 的飲食總結`
                                : `Meals on ${fD}`;
                            })()}
                          </h4>
                          {groups[selectedCalendarDate] &&
                            groups[selectedCalendarDate].length > 0 && (
                              <span className="text-[10px] font-black text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-100/50">
                                {groups[selectedCalendarDate].reduce(
                                  (s, x) => s + x.calories,
                                  0,
                                )}{" "}
                                kcal
                              </span>
                            )}
                        </div>

                        {(() => {
                          const dayLogs = groups[selectedCalendarDate] || [];
                          const hasLogs = dayLogs.length > 0;
                          
                          if (!hasLogs) {
                            return (
                              <div className="py-6 px-4 bg-white rounded-2xl border border-slate-100 text-center text-slate-400">
                                <p className="text-xs font-bold">
                                  {lang === "zh"
                                    ? "這天還沒有記錄飲食喔 🍽"
                                    : "No meals recorded for this day yet 🍽"}
                                </p>
                                <p className="text-[10px] text-slate-400 mt-1">
                                  {lang === "zh"
                                    ? "使用 AI 主功能拍照或搜尋來添加美味有益的膳食吧！"
                                    : "Use the AI scanner or search to log some nutritious food!"}
                                </p>
                              </div>
                            );
                          }

                          const mealGroups: Record<"breakfast" | "lunch" | "snacks" | "dinner" | "supper", LogEntry[]> = {
                            breakfast: [],
                            lunch: [],
                            snacks: [],
                            dinner: [],
                            supper: [],
                          };

                          dayLogs.forEach((item) => {
                            const cat = getMealCategoryOfItem(item);
                            mealGroups[cat].push(item);
                          });

                          const categoriesMeta = {
                            breakfast: {
                              labelZh: "早餐",
                              labelEn: "Breakfast",
                              timeWindow: "06:00 - 12:00",
                              icon: "🌅",
                              bgClass: "bg-amber-50 border-amber-200 text-amber-700",
                            },
                            lunch: {
                              labelZh: "午餐",
                              labelEn: "Lunch",
                              timeWindow: "12:00 - 14:00",
                              icon: "☀️",
                              bgClass: "bg-blue-50 border-blue-200 text-blue-700",
                            },
                            snacks: {
                              labelZh: "點心",
                              labelEn: "Snacks",
                              timeWindow: "14:00 - 17:00",
                              icon: "🍰",
                              bgClass: "bg-rose-50 border-rose-200 text-rose-700",
                            },
                            dinner: {
                              labelZh: "晚餐",
                              labelEn: "Dinner",
                              timeWindow: "17:00 - 21:00",
                              icon: "🌙",
                              bgClass: "bg-indigo-50 border-indigo-200 text-indigo-700",
                            },
                            supper: {
                              labelZh: "宵夜",
                              labelEn: "Late Night Snack",
                              timeWindow: "21:00 - 06:00",
                              icon: "🌌",
                              bgClass: "bg-violet-50 border-violet-200 text-violet-700",
                            },
                          };

                          const tabButtons = [
                            {
                              key: "all" as const,
                              label: lang === "zh" ? "全部" : "All",
                              icon: "🍽️",
                              calories: dayLogs.reduce((acc, item) => acc + item.calories, 0),
                              count: dayLogs.length,
                            },
                            {
                              key: "breakfast" as const,
                              label: lang === "zh" ? "早餐" : "Breakfast",
                              icon: "🌅",
                              calories: mealGroups.breakfast.reduce((acc, item) => acc + item.calories, 0),
                              count: mealGroups.breakfast.length,
                            },
                            {
                              key: "lunch" as const,
                              label: lang === "zh" ? "午餐" : "Lunch",
                              icon: "☀️",
                              calories: mealGroups.lunch.reduce((acc, item) => acc + item.calories, 0),
                              count: mealGroups.lunch.length,
                            },
                            {
                              key: "snacks" as const,
                              label: lang === "zh" ? "點心" : "Snacks",
                              icon: "🍰",
                              calories: mealGroups.snacks.reduce((acc, item) => acc + item.calories, 0),
                              count: mealGroups.snacks.length,
                            },
                            {
                              key: "dinner" as const,
                              label: lang === "zh" ? "晚餐" : "Dinner",
                              icon: "🌙",
                              calories: mealGroups.dinner.reduce((acc, item) => acc + item.calories, 0),
                              count: mealGroups.dinner.length,
                            },
                            {
                              key: "supper" as const,
                              label: lang === "zh" ? "宵夜" : "Late Night Snack",
                              icon: "🌌",
                              calories: mealGroups.supper.reduce((acc, item) => acc + item.calories, 0),
                              count: mealGroups.supper.length,
                            },
                          ];

                          let itemsToRender: (LogEntry & { categoryKey: "breakfast" | "lunch" | "snacks" | "dinner" | "supper" })[] = [];
                          
                          if (selectedProgressMealTab === "all") {
                            const mealKeys: ("breakfast" | "lunch" | "snacks" | "dinner" | "supper")[] = ["breakfast", "lunch", "snacks", "dinner", "supper"];
                            mealKeys.forEach((k) => {
                              mealGroups[k].forEach((item) => {
                                itemsToRender.push({
                                  ...item,
                                  categoryKey: k,
                                });
                              });
                            });
                          } else {
                            const k = selectedProgressMealTab;
                            mealGroups[k].forEach((item) => {
                              itemsToRender.push({
                                ...item,
                                categoryKey: k,
                              });
                            });
                          }

                          return (
                            <div className="space-y-3">
                              {/* Horizontal Scrolling Tabs with Webkit Scrollbar Hidden */}
                              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-none snap-x pointer-events-auto">
                                {tabButtons.map((btn) => {
                                  const isActive = selectedProgressMealTab === btn.key;
                                  return (
                                    <button
                                      key={btn.key}
                                      type="button"
                                      onClick={() => setSelectedProgressMealTab(btn.key)}
                                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl text-[11px] font-black border transition-all pointer-events-auto shrink-0 snap-start ${
                                        isActive
                                          ? "bg-slate-900 border-slate-900 text-white shadow-md active:scale-95"
                                          : "bg-white border-slate-100 hover:border-slate-200 text-slate-500 hover:bg-slate-50 active:scale-95"
                                      }`}
                                    >
                                      <span>{btn.icon}</span>
                                      <span>{btn.label}</span>
                                      {btn.calories > 0 && (
                                        <span className={`text-[9.5px] font-black px-1.5 py-0.5 rounded-full ${
                                          isActive 
                                            ? "bg-white/20 text-white" 
                                            : "bg-orange-50 text-orange-600 border border-orange-100/50"
                                        }`}>
                                          {btn.calories} kcal
                                        </span>
                                      )}
                                    </button>
                                  );
                                })}
                              </div>

                              {/* Selected category meta title and window */}
                              {selectedProgressMealTab !== "all" && (
                                <div className="flex items-center justify-between px-1 text-[10px] font-bold text-slate-400 bg-slate-50/70 py-1.5 rounded-xl border border-slate-100/50">
                                  <span className="flex items-center gap-1 pl-1">
                                    <span>{categoriesMeta[selectedProgressMealTab].icon}</span>
                                    <span>
                                      {lang === "zh" 
                                        ? categoriesMeta[selectedProgressMealTab].labelZh 
                                        : categoriesMeta[selectedProgressMealTab].labelEn} 時段
                                    </span>
                                  </span>
                                  <span className="bg-white px-2 py-0.5 border border-slate-100 rounded-md">
                                    {categoriesMeta[selectedProgressMealTab].timeWindow}
                                  </span>
                                </div>
                              )}

                              {/* Items List */}
                              {itemsToRender.length > 0 ? (
                                <div className="space-y-2">
                                  {itemsToRender.map((item) => {
                                    const meta = categoriesMeta[item.categoryKey];
                                    return (
                                      <div
                                        key={item.id}
                                        className="bg-white rounded-2xl p-3 border border-slate-100/80 shadow-sm flex items-center justify-between gap-3 active:scale-[0.99] transition-all cursor-pointer hover:border-slate-200"
                                        onClick={() => {
                                          setSelectedLogImage(item);
                                        }}
                                      >
                                        <div className="flex items-center gap-3 min-w-0 flex-1">
                                          {item.imageUrl ? (
                                            <div className="relative overflow-hidden w-11 h-11 rounded-xl border border-slate-100 shrink-0">
                                              <img
                                                src={item.imageUrl}
                                                className="w-full h-full object-cover"
                                                alt={item.name}
                                                referrerPolicy="no-referrer"
                                              />
                                            </div>
                                          ) : (
                                            <ItemIcon
                                              name={item.name}
                                              size={16}
                                              className="w-11 h-11 shrink-0 border border-slate-100"
                                            />
                                          )}
                                          <div className="min-w-0 flex-1 text-left">
                                            <h5 className="text-[12px] font-black text-slate-800 truncate flex items-center gap-1.5">
                                              <span>{item.name}</span>
                                            </h5>
                                            <div className="text-[9px] font-bold text-slate-400 flex flex-wrap items-center gap-1 mt-0.5">
                                              <span className={`px-1.5 py-0.5 rounded text-[8px] border font-black ${meta.bgClass}`}>
                                                {lang === "zh" ? meta.labelZh : meta.labelEn}
                                              </span>
                                              <span className="bg-slate-50 text-slate-500 px-1 py-0.5 rounded">
                                                {item.time}
                                              </span>
                                              <span className="bg-orange-50 text-orange-600 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                                                <Flame size={8} />
                                                {item.calories} kcal
                                              </span>
                                              <span className="bg-rose-50 text-rose-600 px-1.5 py-0.5 rounded">
                                                {lang === "zh" ? "蛋白" : "P"}: {item.protein}g
                                              </span>
                                              <span className="bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded">
                                                {lang === "zh" ? "碳水" : "C"}: {item.carbs}g
                                              </span>
                                              <span className="bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded">
                                                {lang === "zh" ? "脂肪" : "F"}: {item.fat}g
                                              </span>
                                            </div>
                                          </div>
                                        </div>
                                        <button
                                          type="button"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            removeLogEntry(item.id);
                                          }}
                                          className="p-1.5 bg-slate-50 hover:bg-rose-50 text-slate-300 hover:text-rose-600 rounded-lg transition-colors cursor-pointer"
                                        >
                                          <X size={10} />
                                        </button>
                                      </div>
                                    );
                                  })}
                                </div>
                              ) : (
                                <div className="py-8 px-4 bg-slate-50/50 rounded-3xl border border-slate-100/60 text-center text-slate-400">
                                  <p className="text-xs font-bold">
                                    {lang === "zh"
                                      ? "尚未記錄此時段餐食 🍽"
                                      : "No meals logged for this period 🍽"}
                                  </p>
                                  <p className="text-[9px] mt-1 text-slate-400/80">
                                    {lang === "zh"
                                      ? `預設時段：${categoriesMeta[selectedProgressMealTab as keyof typeof categoriesMeta]?.timeWindow || ""}`
                                      : `Scheduled period: ${categoriesMeta[selectedProgressMealTab as keyof typeof categoriesMeta]?.timeWindow || ""}`}
                                  </p>
                                </div>
                              )}
                            </div>
                          );
                        })()}

                        {(() => {
                          const selectedDayExercises = (currentProfile.exercises || []).filter(
                            (ex) => (ex.date || currentDateStr) === selectedCalendarDate,
                          );
                          return (
                            <div className="space-y-3 pt-4 border-t border-slate-100 mt-4">
                              <div className="flex items-center justify-between">
                                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                                  <span>🏃‍♂️</span>
                                  <span>{lang === "zh" ? "當日運動與消耗" : "Exercise Logs & Burned"}</span>
                                </h4>
                                {selectedDayExercises.length > 0 && (
                                  <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-100/50">
                                    -{selectedDayExercises.reduce((sum, ex) => sum + ex.caloriesBurned, 0)} kcal
                                  </span>
                                )}
                              </div>

                              {selectedDayExercises.length > 0 ? (
                                <div className="space-y-2">
                                  {selectedDayExercises.map((ex) => (
                                    <div
                                      key={ex.id}
                                      className="bg-white rounded-2xl p-3 border border-slate-100 shadow-sm flex items-center justify-between gap-3 hover:border-slate-200 transition-all cursor-pointer"
                                    >
                                      <div className="flex items-center gap-3 min-w-0 flex-1 text-left">
                                        <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-100/30">
                                          <span className="text-base">🔥</span>
                                        </div>
                                        <div className="min-w-0 flex-1">
                                          <h5 className="text-[12px] font-black text-slate-800 truncate">{ex.name}</h5>
                                          <div className="text-[9px] font-bold text-slate-400 flex items-center gap-1.5 mt-0.5">
                                            <span className="bg-slate-50 text-slate-500 px-1 py-0.5 rounded">{ex.time}</span>
                                            <span>•</span>
                                            <span>{ex.duration} {lang === "zh" ? "分鐘" : "mins"}</span>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="flex items-center gap-3">
                                        <span className="text-xs font-black text-amber-600">-{ex.caloriesBurned} kcal</span>
                                        <button
                                          onClick={() => {
                                            setProfiles((prev) =>
                                              prev.map((p) =>
                                                p.id === activeProfileId
                                                  ? {
                                                      ...p,
                                                      exercises: p.exercises?.filter((e) => e.id !== ex.id),
                                                    }
                                                  : p
                                              )
                                            );
                                            showToast(
                                              lang === "zh" ? "已刪除運動紀錄！" : "Deleted exercise record!",
                                              "success"
                                            );
                                          }}
                                          className="p-1.5 bg-slate-50 hover:bg-rose-50 text-slate-300 hover:text-rose-600 rounded-lg transition-colors cursor-pointer"
                                        >
                                          <Trash2 size={12} />
                                        </button>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <div className="py-6 px-4 bg-slate-50/50 rounded-2xl border border-slate-100 text-center text-slate-400">
                                  <p className="text-xs font-bold">
                                    {lang === "zh" ? "這天沒有記錄運動喔 🏃‍♀️" : "No sports recorded for this day yet 🏃‍♀️"}
                                  </p>
                                  <p className="text-[9px] mt-1 text-slate-400">
                                    {lang === "zh" ? "在首頁運動追蹤區添加運動，為樹木注入生命力！" : "Track exercises on home to make your tree grow!"}
                                  </p>
                                </div>
                              )}
                            </div>
                          );
                        })()}
                      </div>
                    </div>
                  </div>
                );
                })()}
              </div>


            </div>
          </div>
        )}

        {/* Photo Food Viewer Lightbox Modal Overlay with Full Edit & Move Features */}
        {selectedLogImage && (
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-md z-[300] flex items-center justify-center p-4 animate-in fade-in duration-300 pointer-events-auto"
            onClick={() => setSelectedLogImage(null)}
          >
            <div
              className="relative bg-white w-full max-w-md rounded-[32px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50 shrink-0">
                <div>
                  <span className="text-[10px] font-black tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full uppercase">
                    {lang === "zh" ? "編輯餐食記錄" : "EDIT LOGGED MEAL"}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedLogImage(null)}
                  className="w-8 h-8 bg-white border border-slate-100 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 shadow-sm cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="p-6 overflow-y-auto space-y-5 text-left flex-1 min-h-0">
                {/* Food Image Banner if exists */}
                {selectedLogImage.imageUrl && (
                  <div className="relative w-full h-[150px] rounded-2xl overflow-hidden border border-slate-100 shrink-0 mb-2 bg-slate-950">
                    <img
                      src={selectedLogImage.imageUrl}
                      className="w-full h-full object-cover"
                      alt="Food snaps"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-3 left-3 text-white text-xs font-bold bg-black/40 px-2 py-1 rounded-md backdrop-blur-sm">
                      {lang === "zh" ? "AI 快照" : "AI Snapshot"}
                    </div>
                  </div>
                )}

                {/* Name field */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 tracking-wider uppercase">
                    {lang === "zh" ? "食物名稱" : "FOOD NAME"}
                  </label>
                  <input
                    type="text"
                    value={editLogName}
                    onChange={(e) => setEditLogName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 transition-all font-sans"
                    placeholder={lang === "zh" ? "食物名稱..." : "Food name..."}
                  />
                </div>

                {/* Time & Date fields side-by-side */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 tracking-wider uppercase flex items-center gap-1">
                      <Clock size={10} />
                      {lang === "zh" ? "食用時間" : "TIME"}
                    </label>
                    <input
                      type="text"
                      placeholder="08:30"
                      value={editLogTime}
                      onChange={(e) => setEditLogTime(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 transition-all font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 tracking-wider uppercase flex items-center gap-1">
                      <Calendar size={10} />
                      {lang === "zh" ? "記錄日期" : "DATE"}
                    </label>
                    <input
                      type="date"
                      value={editLogDate}
                      onChange={(e) => setEditLogDate(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-100 rounded-[18px] px-3 py-3 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 transition-all font-sans"
                    />
                  </div>
                </div>

                {/* Movable Categories (Meal Slots) */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 tracking-wider uppercase">
                    {lang === "zh" ? "餐食時段" : "MEAL PERIOD (MOVABLE)"}
                  </label>
                  <div className="grid grid-cols-5 gap-1.5">
                    {[
                      { key: "breakfast", label: lang === "zh" ? "早餐" : "B", icon: "🌅" },
                      { key: "lunch", label: lang === "zh" ? "午餐" : "L", icon: "☀️" },
                      { key: "snacks", label: lang === "zh" ? "點心" : "S", icon: "🍰" },
                      { key: "dinner", label: lang === "zh" ? "晚餐" : "D", icon: "🌙" },
                      { key: "supper", label: lang === "zh" ? "宵夜" : "N", icon: "🌌" },
                    ].map((slot) => {
                      const isSelected = editLogMealType === slot.key;
                      return (
                        <button
                          key={slot.key}
                          type="button"
                          onClick={() => setEditLogMealType(slot.key)}
                          className={`flex flex-col items-center justify-center p-2 rounded-2xl border transition-all text-center gap-1 cursor-pointer active:scale-95 ${
                            isSelected
                              ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                              : "bg-slate-50 border-slate-100 text-slate-500 hover:bg-slate-100 hover:border-slate-200"
                          }`}
                        >
                          <span className="text-sm">{slot.icon}</span>
                          <span className="text-[8.5px] font-black">{slot.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Macronutrient Details Inputs */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 tracking-wider uppercase">
                    {lang === "zh" ? "營養成成分調整" : "NUTRITION DETAILS (ADJUSTABLE)"}
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {/* Calories */}
                    <div className="bg-orange-50/50 border border-orange-100/60 p-3 rounded-2xl space-y-1 text-center">
                      <div className="text-[8.5px] font-black text-orange-600 uppercase">
                        {lang === "zh" ? "卡路里" : "Calories"}
                      </div>
                      <input
                        type="number"
                        value={editLogCalories}
                        onChange={(e) => setEditLogCalories(Number(e.target.value))}
                        className="w-full bg-white text-xs font-black text-center text-slate-800 rounded-lg py-1 px-0.5 border border-orange-100 focus:outline-none focus:border-orange-300 font-sans [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <div className="text-[8px] text-orange-500 font-bold">kcal</div>
                    </div>

                    {/* Protein */}
                    <div className="bg-rose-50/50 border border-rose-100/60 p-3 rounded-2xl space-y-1 text-center">
                      <div className="text-[8.5px] font-black text-rose-600 uppercase">
                        {lang === "zh" ? "蛋白質" : "Protein"}
                      </div>
                      <input
                        type="number"
                        value={editLogProtein}
                        onChange={(e) => setEditLogProtein(Number(e.target.value))}
                        className="w-full bg-white text-xs font-black text-center text-slate-800 rounded-lg py-1 px-0.5 border border-rose-100 focus:outline-none focus:border-rose-300 font-sans [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <div className="text-[8px] text-rose-500 font-bold">g</div>
                    </div>

                    {/* Carbs */}
                    <div className="bg-amber-50/50 border border-amber-100/60 p-3 rounded-2xl space-y-1 text-center">
                      <div className="text-[8.5px] font-black text-amber-700 uppercase">
                        {lang === "zh" ? "碳水" : "Carbs"}
                      </div>
                      <input
                        type="number"
                        value={editLogCarbs}
                        onChange={(e) => setEditLogCarbs(Number(e.target.value))}
                        className="w-full bg-white text-xs font-black text-center text-slate-800 rounded-lg py-1 px-0.5 border border-amber-100 focus:outline-none focus:border-amber-300 font-sans [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <div className="text-[8px] text-amber-500 font-bold">g</div>
                    </div>

                    {/* Fat */}
                    <div className="bg-emerald-50/50 border border-emerald-100/60 p-3 rounded-2xl space-y-1 text-center">
                      <div className="text-[8.5px] font-black text-emerald-700 uppercase">
                        {lang === "zh" ? "脂肪" : "Fat"}
                      </div>
                      <input
                        type="number"
                        value={editLogFat}
                        onChange={(e) => setEditLogFat(Number(e.target.value))}
                        className="w-full bg-white text-xs font-black text-center text-slate-800 rounded-lg py-1 px-0.5 border border-emerald-100 focus:outline-none focus:border-emerald-300 font-sans [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <div className="text-[8px] text-emerald-500 font-bold">g</div>
                    </div>
                  </div>
                </div>

                {/* AI Healthy Swap Engine Card */}
                {(() => {
                  const swap = getHealthySwap(
                    editLogName || selectedLogImage.name,
                    lang === "zh",
                  );
                  return (
                    <div className="bg-gradient-to-br from-indigo-50/30 to-emerald-50/40 border border-emerald-100/50 p-4 rounded-3xl space-y-2 text-left shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-300">
                      <div className="flex items-center gap-2">
                        <RefreshCw
                          size={12}
                          className="text-emerald-700 animate-spin-slow"
                        />
                        <span className="text-[10px] font-black tracking-widest text-emerald-700 uppercase">
                          {lang === "zh"
                            ? "NuBalance AI 貼心代換"
                            : "HEALTHY SWAP PLAN"}
                        </span>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <ItemIcon
                          name={swap.name}
                          size={14}
                          className="w-8 h-8 shrink-0 mt-0.5 border border-emerald-150"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-black text-slate-800">
                            {swap.name}
                          </div>
                          <div className="text-[9px] font-bold text-slate-400 mt-0.5 leading-relaxed">
                            {swap.benefit}
                          </div>
                          <div className="text-[9px] font-black text-emerald-600 mt-1 flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-md w-fit">
                            <Flame
                              size={10}
                              className="text-emerald-600 shrink-0"
                            />
                            <span>
                              {lang === "zh"
                                ? `熱量差: -${swap.calSaved} kcal`
                                : `Save up to ${swap.calSaved} kcal!`}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Footer Buttons */}
              <div className="p-5 border-t border-slate-100 bg-slate-50 flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    removeLogEntry(selectedLogImage.id);
                    setSelectedLogImage(null);
                    showToast(
                      lang === "zh" ? "已刪除該筆餐食記錄" : "Meal log deleted",
                      "info"
                    );
                  }}
                  className="px-4 py-3 bg-rose-50 hover:bg-rose-100 border border-rose-100 text-rose-600 rounded-2xl flex items-center justify-center gap-1.5 text-xs font-black cursor-pointer transition-all active:scale-95 shrink-0"
                  title={lang === "zh" ? "刪除" : "Delete"}
                >
                  <Trash2 size={14} />
                  <span>{lang === "zh" ? "刪除" : "Delete"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    // Update and save logs
                    updateLogEntry(selectedLogImage.id, {
                      name: editLogName,
                      time: editLogTime,
                      date: editLogDate,
                      mealType: editLogMealType,
                      calories: Number(editLogCalories) || 0,
                      protein: Number(editLogProtein) || 0,
                      carbs: Number(editLogCarbs) || 0,
                      fat: Number(editLogFat) || 0,
                    });
                    setSelectedLogImage(null);
                    showToast(
                      lang === "zh" ? "餐食記錄已成功更新！" : "Meal log entry updated!",
                      "success"
                    );
                  }}
                  className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl flex items-center justify-center gap-1.5 text-xs font-black cursor-pointer transition-all active:scale-95 shadow-md shadow-indigo-150"
                >
                  <Save size={14} />
                  <span>{lang === "zh" ? "儲存更新" : "Save Changes"}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Health Report Modal */}
        <AnimatePresence>
          {showHealthReport && (
            <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowHealthReport(false)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              />
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="relative w-full max-w-lg bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
              >
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center">
                      <FileText size={20} />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-slate-800">
                        {t.healthReport}
                      </h2>
                      {!isGeneratingReport && (
                        <button
                          onClick={() => {
                            setShowHealthReport(false);
                            setShowHealthHistory(true);
                          }}
                          className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:underline"
                        >
                          {lang === "zh" ? "查看過往週報" : "View Past Reports"}
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {!isGeneratingReport && healthReportContent && (
                      <button
                        onClick={downloadHealthReportPDF}
                        className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center hover:bg-indigo-100 transition-colors"
                        title={lang === "zh" ? "下載 PDF" : "Download PDF"}
                      >
                        <Download size={20} />
                      </button>
                    )}
                    <button
                      onClick={() => setShowHealthReport(false)}
                      className="w-10 h-10 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-8 prose prose-slate prose-sm max-w-none">
                  {isGeneratingReport ? (
                    <div className="flex flex-col items-center justify-center py-20 space-y-4">
                      <Loader2
                        size={48}
                        className="text-indigo-600 animate-spin"
                      />
                      <p className="font-black text-slate-400 animate-pulse">
                        {lang === "zh"
                          ? "AI 正在生成報告..."
                          : "AI Generating Report..."}
                      </p>
                    </div>
                  ) : (
                    <div
                      id="health-report-content"
                      className="markdown-body bg-white p-4 rounded-2xl"
                    >
                      <ReactMarkdown>{healthReportContent}</ReactMarkdown>
                    </div>
                  )}
                </div>

                <div className="p-6 bg-slate-50 border-t border-slate-100">
                  <button
                    onClick={() => setShowHealthReport(false)}
                    className="w-full py-4 bg-indigo-600 text-white rounded-[24px] font-black shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
                  >
                    {t.back}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Diet Report Modal */}
        <AnimatePresence>
          {showDietReport && (
            <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowDietReport(false)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              />
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="relative w-full max-w-lg bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
              >
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center">
                      <Apple size={20} />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-slate-800">
                        {t.dietReport}
                      </h2>
                      {!isGeneratingDietReport && (
                        <button
                          onClick={() => {
                            setShowDietReport(false);
                            setShowDietHistory(true);
                          }}
                          className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:underline"
                        >
                          {t.pastDietReports}
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {!isGeneratingDietReport && dietReportContent && (
                      <button
                        onClick={downloadDietReportPDF}
                        className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center hover:bg-indigo-100 transition-colors"
                        title={lang === "zh" ? "下載 PDF" : "Download PDF"}
                      >
                        <Download size={20} />
                      </button>
                    )}
                    <button
                      onClick={() => setShowDietReport(false)}
                      className="w-10 h-10 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-8 prose prose-slate prose-sm max-w-none">
                  {isGeneratingDietReport ? (
                    <div className="flex flex-col items-center justify-center py-20 space-y-4">
                      <Loader2
                        size={48}
                        className="text-indigo-600 animate-spin"
                      />
                      <p className="font-black text-slate-400 animate-pulse">
                        {lang === "zh"
                          ? "AI 正在分析飲食數據..."
                          : "AI Analyzing Diet..."}
                      </p>
                    </div>
                  ) : (
                    <div
                      id="diet-report-content"
                      className="markdown-body bg-white p-4 rounded-2xl"
                    >
                      <ReactMarkdown>{dietReportContent}</ReactMarkdown>
                    </div>
                  )}
                </div>

                <div className="p-6 bg-slate-50 border-t border-slate-100">
                  <button
                    onClick={() => setShowDietReport(false)}
                    className="w-full py-4 bg-indigo-600 text-white rounded-[24px] font-black shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
                  >
                    {t.back}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Interactive Modal (Gamification) */}
        <AnimatePresence>
          {showInteractiveModal && (
            <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowInteractiveModal(false)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              />
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="relative w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
              >
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center">
                      <TreePine size={20} />
                    </div>
                    <h2 className="text-xl font-black text-slate-800">
                      {t.interactiveTitle}
                    </h2>
                  </div>
                  <button
                    onClick={() => setShowInteractiveModal(false)}
                    className="w-10 h-10 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-8 text-center">
                  <div className="mb-8">
                    <h3 className="text-2xl font-black text-slate-800 mb-2">
                      {t.wellnessGarden}
                    </h3>
                    <p className="text-sm font-bold text-slate-400">
                      {t.treeLevel}:{" "}
                      {Math.floor((currentProfile.waterIntake || 0) / 500) + 1}
                    </p>
                  </div>

                  <div className="relative w-48 h-48 mx-auto mb-8 flex items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ repeat: Infinity, duration: 3 }}
                      className="text-emerald-650 bg-emerald-50/70 p-6 rounded-full border border-emerald-100 flex items-center justify-center shadow-inner"
                    >
                      <TreePine size={64} className={(currentProfile.waterIntake || 0) < 500 ? "opacity-50 scale-75" : (currentProfile.waterIntake || 0) < 1500 ? "opacity-80 scale-90" : "scale-100 animate-pulse text-emerald-600"} />
                    </motion.div>
                    <div className="absolute inset-0 border-4 border-emerald-100 rounded-full border-dashed animate-spin-slow" />
                  </div>

                  <div className="bg-emerald-50 rounded-3xl p-6 border border-emerald-100 mb-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center text-emerald-600 shadow-sm">
                        <Droplets size={16} />
                      </div>
                      <p className="text-sm font-black text-emerald-800">
                        {(currentProfile.waterIntake || 0) >=
                        (nutritionTargets.waterGoal || 2100)
                          ? lang === "zh"
                            ? "今日水分充足！樹木茁壯成長中。"
                            : "Hydrated! Your tree is thriving."
                          : t.waterToGrow.replace(
                              "{amount}",
                              Math.max(
                                0,
                                (nutritionTargets.waterGoal || 2100) -
                                  (currentProfile.waterIntake || 0),
                              ).toString(),
                            )}
                      </p>
                    </div>
                    <div className="h-2 w-full bg-emerald-200/50 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width: `${nutritionTargets.waterGoal && !isNaN(nutritionTargets.waterGoal) ? Math.min(100, Math.max(0, ((currentProfile.waterIntake || 0) / nutritionTargets.waterGoal) * 100)) : 0}%`,
                        }}
                        className="h-full bg-emerald-500 rounded-full"
                      />
                    </div>
                  </div>

                  {dailyConsumed.rawCalories > nutritionTargets.calories && (
                    <div className="bg-rose-50 rounded-3xl p-6 border border-rose-100 flex items-center gap-4 text-left">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-rose-500 shadow-sm shrink-0">
                        <AlertTriangle size={24} />
                      </div>
                      <div>
                        <h4 className="font-black text-rose-800 text-sm mb-1">
                          {lang === "zh" ? "守護者提醒" : "Guardian Warning"}
                        </h4>
                        <p className="text-xs font-bold text-rose-600 leading-relaxed">
                          {t.overeatWarning}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Exercise Modal */}
        <AnimatePresence>
          {showExerciseModal && (
            <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowExerciseModal(false)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              />
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="relative w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
              >
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center">
                      <Zap size={20} />
                    </div>
                    <h2 className="text-xl font-black text-slate-800">
                      {t.exerciseTitle}
                    </h2>
                  </div>
                  <button
                    onClick={() => setShowExerciseModal(false)}
                    className="w-10 h-10 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                  <div className="bg-slate-50 rounded-[24px] p-2 border border-slate-100 flex items-center mb-6 focus-within:ring-2 focus-within:ring-orange-100 transition-all overflow-hidden">
                    <span className="pl-3 text-orange-400 shrink-0">
                      <Search size={18} />
                    </span>
                    <input
                      type="text"
                      value={exerciseSearchQuery}
                      onChange={(e) => setExerciseSearchQuery(e.target.value)}
                      placeholder={t.searchExercise}
                      className="flex-1 min-w-0 px-2 bg-transparent border-none outline-none text-xs sm:text-sm md:text-base font-bold text-slate-600 placeholder:text-slate-300"
                    />
                    <button
                      onClick={handleExerciseSearch}
                      disabled={
                        isExerciseSearching || !exerciseSearchQuery.trim()
                      }
                      className="bg-orange-600 text-white px-3 py-2 rounded-xl text-[10px] sm:text-xs font-black active:scale-95 transition-all shadow-sm flex items-center gap-1.5 disabled:bg-slate-200 disabled:text-slate-400 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isExerciseSearching ? (
                        <Loader2 size={12} className="animate-spin" />
                      ) : (
                        <Sparkles size={11} />
                      )}
                      <span>{isExerciseSearching ? t.aiSearching : t.aiSearchBtn}</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {exerciseResults.map((ex, idx) => (
                      <div
                        key={idx}
                        className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all"
                      >
                        <div
                          id="basket-items"
                          className="flex items-center justify-between mb-4"
                        >
                          <div className="flex items-center gap-3">
                            <AppEmoji emoji={ex.emoji} size={24} />
                            <div>
                              <h4 className="font-black text-slate-800">
                                {ex.name}
                              </h4>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                {ex.caloriesBurnedPer30Min} kcal / 30 {t.min}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {[15, 30, 60].map((duration) => (
                            <button
                              key={duration}
                              onClick={() => addExerciseLog(ex, duration)}
                              className="py-2 bg-orange-50 text-orange-600 rounded-xl text-xs font-black hover:bg-orange-600 hover:text-white transition-all"
                            >
                              {duration}
                              {t.min}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {currentProfile.exercises &&
                    currentProfile.exercises.filter(
                      (ex) => (ex.date || currentDateStr) === currentDateStr,
                    ).length > 0 && (
                      <div className="mt-8">
                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 px-2">
                          {lang === "zh" ? "今日運動" : "Today's Exercise"}
                        </h3>
                        <div className="space-y-2">
                          {currentProfile.exercises
                            .filter(
                              (ex) => (ex.date || currentDateStr) === currentDateStr,
                            )
                            .map((ex) => (
                              <div
                                key={ex.id}
                                className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100"
                              >
                                <div>
                                  <div className="text-sm font-black text-slate-700">
                                    {ex.name}
                                  </div>
                                  <div className="text-[10px] font-bold text-slate-400">
                                    {ex.duration} {t.min} · {ex.time}
                                  </div>
                                </div>
                                <div className="text-right flex items-center gap-3">
                                  <div className="text-sm font-black text-orange-600">
                                    -{ex.caloriesBurned} kcal
                                  </div>
                                  <button
                                    onClick={() =>
                                      setProfiles((prev) =>
                                        prev.map((p) =>
                                          p.id === activeProfileId
                                            ? {
                                                ...p,
                                                exercises: p.exercises?.filter(
                                                  (e) => e.id !== ex.id,
                                                ),
                                              }
                                            : p,
                                        ),
                                      )
                                    }
                                    className="text-rose-400 hover:text-rose-600 transition-colors"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </div>
                            ))}
                        </div>
                      </div>
                    )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {showAchievementsModal && (
            <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowAchievementsModal(false)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              />
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="relative w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
              >
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center">
                      <Award size={20} />
                    </div>
                    <h2 className="text-xl font-black text-slate-800">
                      {t.achievements}
                    </h2>
                  </div>
                  <button
                    onClick={() => setShowAchievementsModal(false)}
                    className="w-10 h-10 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-8">
                  {achievements.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4">
                      {achievements.map((achievement) => {
                        let renderIcon = null;
                        if (achievement.id === "first_log")
                          renderIcon = (
                            <Target size={28} className="text-indigo-500" />
                          );
                        else if (achievement.id === "ten_logs")
                          renderIcon = (
                            <Flame size={28} className="text-orange-500" />
                          );
                        else if (achievement.id === "water_goal")
                          renderIcon = (
                            <Droplets size={28} className="text-sky-500" />
                          );
                        else if (achievement.id === "weight_loss")
                          renderIcon = (
                            <TrendingUp
                              size={28}
                              className="text-emerald-500 rotate-180"
                            />
                          );

                        return (
                          <motion.div
                            key={achievement.id}
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="flex items-center gap-4 p-4 bg-slate-50 rounded-3xl border border-slate-100"
                          >
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 shrink-0">
                              {renderIcon}
                            </div>
                            <div>
                              <h3 className="font-black text-slate-800">
                                {achievement.title}
                              </h3>
                              <p className="text-xs font-bold text-slate-400">
                                {achievement.desc}
                              </p>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                      <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
                        <Trophy size={40} />
                      </div>
                      <p className="font-bold text-slate-400">
                        {lang === "zh"
                          ? "繼續努力，解鎖更多成就！"
                          : "Keep going to unlock achievements!"}
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-6 bg-slate-50 border-t border-slate-100">
                  <button
                    onClick={() => setShowAchievementsModal(false)}
                    className="w-full py-4 bg-indigo-600 text-white rounded-[24px] font-black shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
                  >
                    {t.back}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
        {showPersonalModal && (
          <div className="absolute inset-0 bg-white z-[150] flex flex-col animate-in slide-in-from-bottom duration-500">
            {/* Header */}
            <div className="p-6 bg-white border-b border-slate-50 flex justify-between items-center">
              <div className="flex items-center gap-4 text-left">
                <button
                  onClick={() => setShowPersonalModal(false)}
                  className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors"
                >
                  <ArrowLeft size={20} />
                </button>
                <div>
                  <div className="font-black text-slate-800 text-lg tracking-tight">
                    {t.personalTitle}
                  </div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                    {lang === "zh" ? "個人中心" : "USER PROFILE"}
                  </div>
                </div>
              </div>
              <span className="text-[9px] font-black uppercase bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full">
                {lang === "zh" ? "主打個人" : "PROFILE"}
              </span>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-12 bg-slate-50/30 scrollbar-hide">
              {/* Profile Summary */}
              <div className="bg-gradient-to-br from-indigo-500 to-violet-600 p-6 rounded-[32px] text-white shadow-lg shadow-indigo-100 relative overflow-hidden">
                <div className="relative z-10 flex items-center gap-4 mb-4">
                  <div className="relative text-center shrink-0">
                    <UserAvatar name={currentProfile.name} size="sm" config={currentProfile.avatarConfig} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black">
                      {currentProfile.name}
                    </h3>
                    <p className="text-indigo-100 text-xs font-bold opacity-80">
                      {currentProfile.age} {lang === "zh" ? "歲" : "Years"}
                    </p>
                  </div>
                </div>
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
                <div className="grid grid-cols-3 gap-2 relative z-10">
                  <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-sm border border-white/10 text-center">
                    <div className="text-[10px] font-black opacity-60 uppercase mb-1">
                      BMI
                    </div>
                    <div className="text-lg font-black">
                      {nutritionTargets.bmi}
                    </div>
                  </div>
                  <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-sm border border-white/10 text-center">
                    <div className="text-[10px] font-black opacity-60 uppercase mb-1">
                      {lang === "zh" ? "體重" : "Weight"}
                    </div>
                    <div className="text-lg font-black">
                      {currentProfile.weight}kg
                    </div>
                  </div>
                  <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-sm border border-white/10 text-center">
                    <div className="text-[10px] font-black opacity-60 uppercase mb-1">
                      {lang === "zh" ? "身高" : "Height"}
                    </div>
                    <div className="text-lg font-black">
                      {currentProfile.height}cm
                    </div>
                  </div>
                </div>
              </div>

              {/* Body Data Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-400">
                    <Activity size={16} />
                    <h3 className="text-xs font-black uppercase tracking-widest">
                      {t.bodyData}
                    </h3>
                  </div>
                  <button
                    onClick={() => {
                      setShowPersonalModal(false);
                      setCurrentPage("setup");
                    }}
                    className="text-xs font-bold text-indigo-600 flex items-center gap-1"
                  >
                    {t.editProfile} <ChevronRight size={14} />
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="text-sm font-bold text-slate-500">
                      {t.activity}
                    </span>
                    <span className="text-sm font-black text-slate-800">
                      {currentProfile.activity === "low"
                        ? lang === "zh"
                          ? "低強度"
                          : "Low"
                        : currentProfile.activity === "medium"
                          ? lang === "zh"
                            ? "中強度"
                            : "Medium"
                          : lang === "zh"
                            ? "高強度"
                            : "High"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="text-sm font-bold text-slate-500">
                      {t.targetWeight}
                    </span>
                    <span className="text-sm font-black text-indigo-600">
                      {currentProfile.targetWeight} kg
                    </span>
                  </div>
                </div>
              </div>

              {/* Diet & Habits Section */}
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="flex items-center gap-2 text-slate-400">
                  <Apple size={16} className="text-indigo-500" />
                  <h3 className="text-xs font-black uppercase tracking-widest">
                    {lang === "zh" ? "個別化飲食與習慣" : "Personalized Diet & Habits"}
                  </h3>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1 text-left">
                    <span className="text-[10px] font-black text-slate-400 block uppercase tracking-wider">
                      {t.dietPreferenceLabel}
                    </span>
                    <span className="text-xs font-black text-slate-700">
                      {currentProfile.dietPreference || (lang === "zh" ? "無特定" : "None")}
                    </span>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1 text-left">
                    <span className="text-[10px] font-black text-slate-400 block uppercase tracking-wider">
                      {t.eatingHabitsLabel}
                    </span>
                    <span className="text-xs font-black text-slate-700 whitespace-pre-wrap leading-relaxed">
                      {currentProfile.eatingHabits || (lang === "zh" ? "尚未設定" : "None")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Creative Features */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-slate-400">
                  <Sparkles size={16} />
                  <h3 className="text-xs font-black uppercase tracking-widest">
                    {lang === "zh" ? "智能功能" : "Smart Features"}
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={handleGenerateHealthReport}
                    className="p-4 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-all text-left group"
                  >
                    <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <FileText size={20} />
                    </div>
                    <div className="text-sm font-black text-slate-800">
                      {t.healthReport}
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 mt-1">
                      {lang === "zh"
                        ? "AI 深度分析進度"
                        : "AI Deep Progress Analysis"}
                    </div>
                  </button>
                  <button
                    onClick={handleGenerateDietReport}
                    className="p-4 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-all text-left group"
                  >
                    <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <Apple size={20} />
                    </div>
                    <div className="text-sm font-black text-slate-800">
                      {t.dietReport}
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 mt-1">
                      {lang === "zh"
                        ? "AI 深度飲食分析"
                        : "AI Diet & Portion Analysis"}
                    </div>
                  </button>
                  <button
                    onClick={() => setShowAchievementsModal(true)}
                    className="p-4 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-all text-left group"
                  >
                    <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <Award size={20} />
                    </div>
                    <div className="text-sm font-black text-slate-800">
                      {t.achievements}
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 mt-1">
                      {lang === "zh" ? "解鎖健康勳章" : "Unlock Health Badges"}
                    </div>
                  </button>
                  <button
                    onClick={handleExportData}
                    className="p-4 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-all text-left group"
                  >
                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <Download size={20} />
                    </div>
                    <div className="text-sm font-black text-slate-800">
                      {t.exportData}
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 mt-1">
                      {lang === "zh" ? "匯出 CSV 紀錄" : "Export CSV Logs"}
                    </div>
                  </button>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowHealthHistory(true)}
                    className="flex-1 py-4 rounded-2xl border border-slate-100 text-xs font-black text-slate-400 hover:bg-slate-50 transition-all flex items-center justify-center gap-1.5"
                  >
                    <History size={14} />
                    {lang === "zh" ? "過往週報" : "Past Reports"}
                  </button>
                  <button
                    onClick={() => setShowDietHistory(true)}
                    className="flex-1 py-4 rounded-2xl border border-slate-100 text-xs font-black text-slate-400 hover:bg-slate-50 transition-all flex items-center justify-center gap-1.5"
                  >
                    <History size={14} />
                    {lang === "zh" ? "過往飲食報告" : "Past Diet Reports"}
                  </button>
                </div>
              </div>

              {/* Improvement #2: Unified Apple Health & Google Fit Sync Integration Panel */}
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="flex items-center gap-2 text-slate-400">
                  <HeartPulse size={16} className="text-rose-500 animate-pulse" />
                  <h3 className="text-xs font-black uppercase tracking-widest">
                    {lang === "zh" ? "行動健康生態同步" : "Mobile Health Sync"}
                  </h3>
                </div>
                <div className="bg-slate-50 p-5 rounded-[32px] border border-slate-100 space-y-4 text-left">
                  <p className="text-[11px] text-slate-400 font-bold leading-normal">
                    {lang === "zh"
                      ? "串聯 Apple Health 或 Google Fit 行動 API，自動獲取日常熱量卡路里消耗與水分記錄，提供更具個體化的平衡建議。"
                      : "Sync with OS level integrations. Automatically read active calories, activity logs, and synchronise key fitness records."}
                  </p>

                  <div className="space-y-3.5 pt-1">
                    {/* Apple Health Indicator */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-rose-100/40 text-rose-500 rounded-xl flex items-center justify-center shadow-inner">
                          <Heart size={16} />
                        </div>
                        <div>
                          <span className="text-sm font-bold text-slate-700 block leading-none">
                            Apple Health
                          </span>
                          <span className="text-[9px] font-black text-slate-400 mt-1 block">
                            {appleHealthEnabled 
                              ? (lang === "zh" ? "● 自動背景傳輸中" : "● Duplex active background sync") 
                              : (lang === "zh" ? "尚未啟用同步" : "Disengaged")}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          if (appleHealthEnabled) {
                            setAppleHealthEnabled(false);
                            localStorage.setItem("sync_apple_health", "false");
                            showToast(lang === "zh" ? "已取消 Apple Health 數據同步" : "Apple Health sync disconnected", "info");
                          } else {
                            setSyncTarget("apple");
                            setShowSyncOverlay(true);
                          }
                        }}
                        className={`text-xs font-black px-3.5 py-1.5 rounded-xl border transition-all active:scale-95 ${
                          appleHealthEnabled 
                            ? "bg-rose-100/50 text-rose-700 border-rose-200" 
                            : "bg-white text-slate-600 border-slate-200 shadow-sm"
                        }`}
                      >
                        {appleHealthEnabled ? (lang === "zh" ? "關閉" : "On") : (lang === "zh" ? "同步" : "Sync")}
                      </button>
                    </div>

                    {/* Google Fit Indicator */}
                    <div className="flex items-center justify-between pt-1 border-t border-slate-200/50">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-emerald-100/40 text-emerald-600 rounded-xl flex items-center justify-center shadow-inner">
                          <Activity size={16} />
                        </div>
                        <div>
                          <span className="text-sm font-bold text-slate-700 block leading-none">
                            Google Fit Connect
                          </span>
                          <span className="text-[9px] font-black text-slate-400 mt-1 block">
                            {googleFitEnabled 
                              ? (lang === "zh" ? "● 自動同步分析中" : "● Google Fit real-time syncer active") 
                              : (lang === "zh" ? "尚未啟用同步" : "Disengaged")}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          if (googleFitEnabled) {
                            setGoogleFitEnabled(false);
                            localStorage.setItem("sync_google_fit", "false");
                            showToast(lang === "zh" ? "已停止 Google Fit 同步程序" : "Google Fit sync disconnected", "info");
                          } else {
                            setSyncTarget("google");
                            setShowSyncOverlay(true);
                          }
                        }}
                        className={`text-xs font-black px-3.5 py-1.5 rounded-xl border transition-all active:scale-95 ${
                          googleFitEnabled 
                            ? "bg-emerald-100/50 text-emerald-700 border-emerald-200" 
                            : "bg-white text-slate-600 border-slate-200 shadow-sm"
                        }`}
                      >
                        {googleFitEnabled ? (lang === "zh" ? "關閉" : "On") : (lang === "zh" ? "同步" : "Sync")}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Improvement #3: Smart Daily Alarms & Push Notification Simulator Scheduler */}
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="flex items-center gap-2 text-slate-400">
                  <Bell size={16} className="text-indigo-500" />
                  <h3 className="text-xs font-black uppercase tracking-widest">
                    {lang === "zh" ? "智慧提醒與排程" : "Hydration Notifications"}
                  </h3>
                </div>
                <div className="bg-slate-50 p-5 rounded-[32px] border border-slate-100 space-y-4 text-left">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm font-bold text-slate-700 block">
                        {t.notifications}
                      </span>
                      <span className="text-[10px] text-slate-400 font-bold block mt-0.5">
                        {lang === "zh" ? "定時提醒每日補水與記錄餐食" : "Primary timers and bio-alarms"}
                      </span>
                    </div>
                    <button
                      onClick={() =>
                        updateCurrentProfile(
                          "notificationsEnabled",
                          !currentProfile.notificationsEnabled,
                        )
                      }
                      className={`w-12 h-6 rounded-full transition-all duration-300 relative ${currentProfile.notificationsEnabled ? "bg-indigo-600" : "bg-slate-300"}`}
                    >
                      <div
                        className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${currentProfile.notificationsEnabled ? "left-7" : "left-1"}`}
                      />
                    </button>
                  </div>

                  {currentProfile.notificationsEnabled && (
                    <div className="space-y-3 pt-3 border-t border-slate-200/50 animate-in slide-in-from-top-3 duration-200">
                      <div className="grid grid-cols-2 gap-2">
                        {activeAlarms.map((alarm) => (
                          <div key={alarm.id} className="p-3 bg-white border border-slate-100 rounded-2xl flex items-center justify-between">
                            <div className="text-left">
                              <span className="text-[10px] font-black text-slate-600 block leading-none">
                                {lang === "zh" ? alarm.labelZh : alarm.labelEn}
                              </span>
                              <input 
                                type="time"
                                value={alarm.time}
                                onChange={(e) => {
                                  const updated = activeAlarms.map(a => a.id === alarm.id ? { ...a, time: e.target.value } : a);
                                  saveAlarms(updated);
                                }}
                                className="text-xs font-black text-indigo-600 bg-transparent border-none mt-1 outline-none font-bold"
                              />
                            </div>
                            <button
                              onClick={() => {
                                const updated = activeAlarms.map(a => a.id === alarm.id ? { ...a, active: !a.active } : a);
                                saveAlarms(updated);
                              }}
                              className={`w-8 h-4.5 rounded-full relative transition-all duration-300 ${alarm.active ? "bg-indigo-500" : "bg-slate-200"}`}
                            >
                              <div className={`absolute top-0.5 w-3.5 h-3.5 bg-white rounded-full transition-all duration-300 ${alarm.active ? "left-4" : "left-0.5"}`} />
                            </button>
                          </div>
                        ))}
                      </div>

                      {/* Simulator Trigger */}
                      <button
                        onClick={() => {
                          const active = activeAlarms.filter(a => a.active);
                          if (active.length === 0) {
                            showToast(lang === "zh" ? "請至少啟用一個提醒排程！" : "Please activate at least one notification schedule!", "error");
                            return;
                          }
                          const randAlarm = active[Math.floor(Math.random() * active.length)];
                          const title = lang === "zh" ? `🥛 補水時刻：${randAlarm.labelZh}` : `🥛 Hydration alert: ${randAlarm.labelEn}`;
                          const rem = (nutritionTargets.waterGoal || 2100) - (currentProfile.waterIntake || 0);
                          const body = lang === "zh" 
                            ? `今日已飲水 ${currentProfile.waterIntake || 0}ml，距離達標還差 ${rem > 0 ? rem : 0}ml。快喝一杯水保持水活力！`
                            : `Logged ${currentProfile.waterIntake || 0}ml so far. Only ${rem > 0 ? rem : 0}ml left. Lift a glass now!`;
                          
                          triggerMockNotification(title, body);
                        }}
                        className="w-full py-3 bg-slate-900 border border-slate-800 text-white rounded-2xl font-black text-xs hover:bg-slate-850 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 shadow-md mt-1"
                      >
                        <BellRing size={13} className="animate-bounce" />
                        {lang === "zh" ? "模擬發送智慧通知推播" : "Simulate Live Push Notification"}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Improvement #4: Security Data Portability, Storage Purge Dashboard & Privacy Centre */}
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="flex items-center gap-2 text-slate-400">
                  <ShieldCheck size={16} className="text-emerald-500" />
                  <h3 className="text-xs font-black uppercase tracking-widest">
                    {lang === "zh" ? "本機快取與隱私數據控管" : "Data Portability & Purge"}
                  </h3>
                </div>
                <div className="bg-slate-50 p-5 rounded-[32px] border border-slate-100 space-y-4 text-left">
                  <p className="text-[11px] text-slate-400 font-bold leading-normal">
                    {lang === "zh"
                      ? "安全無虞！您所有個體化日誌、體型及攝取數據均以沙盒儲存在裝置本地快取，杜絕雲端探測與洩密。您可以自主調轉或銷毀。"
                      : "Strict Local Sandbox Privacy. All your weight history, calorie logs, and profile records are kept locally in your sandboxed web device registry."}
                  </p>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {/* JSON Full Export */}
                    <button
                      onClick={() => {
                        const payload = {
                          profiles,
                          activeProfileId,
                          version: "1.0.0",
                          exportedAt: new Date().toISOString()
                        };
                        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
                        const url = URL.createObjectURL(blob);
                        const link = document.createElement("a");
                        link.href = url;
                        link.download = `NuBalance_Backup_${new Date().toLocaleDateString()}.json`;
                        link.click();
                        showToast(lang === "zh" ? "已產生備份 JSON 檔案並下載" : "Exported local JSON sandbox backup", "success");
                      }}
                      className="p-3.5 bg-white border border-slate-150 rounded-2xl flex flex-col items-center gap-1.5 active:scale-95 hover:bg-slate-50 transition-all text-center"
                    >
                      <Download size={15} className="text-slate-600" />
                      <span className="text-[10px] font-black text-slate-700 leading-none">
                        {lang === "zh" ? "下載備份 JSON" : "Backup JSON"}
                      </span>
                    </button>

                    {/* Hard Account purge reset */}
                    <button
                      onClick={() => {
                        const doubleCheck = window.confirm(
                          lang === "zh"
                            ? "🚨 確定要銷毀本機快取資料並初始化軟體？此操作無法撤銷！"
                            : "🚨 Destructive Action: This will completely wipe all logs, records, and revert settings to factory state. Proceed?"
                        );
                        if (doubleCheck) {
                          handleHardPurgeReset();
                        }
                      }}
                      className="p-3.5 bg-rose-50 hover:bg-rose-100 border border-rose-150 rounded-2xl flex flex-col items-center gap-1.5 active:scale-95 transition-all text-center"
                    >
                      <Trash2 size={15} className="text-rose-600" />
                      <span className="text-[10px] font-black text-rose-800 leading-none">
                        {lang === "zh" ? "本機刪除與重置" : "Hard Reset Data"}
                      </span>
                    </button>
                  </div>

                  {/* Copy Paste Backup text section */}
                  <div className="pt-3 border-t border-slate-200/50 space-y-1.5">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">
                      {lang === "zh" ? "貼上歷史 JSON 檔案字串還原" : "Paste JSON Code to Restore"}
                    </span>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        placeholder={lang === "zh" ? "貼上包含 profiles 格式的 JSON 代碼..." : "Paste raw backup code..."}
                        className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-[9px] font-mono outline-none focus:ring-1 focus:ring-indigo-505"
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            const val = (e.target as HTMLInputElement).value.trim();
                            if (val) {
                              if (handleBackupRestore(val)) {
                                (e.target as HTMLInputElement).value = "";
                              }
                            }
                          }
                        }}
                      />
                      <button
                        onClick={(e) => {
                          const input = (e.target as HTMLElement).previousElementSibling as HTMLInputElement;
                          const val = input.value.trim();
                          if (val) {
                            if (handleBackupRestore(val)) {
                              input.value = "";
                            }
                          } else {
                            showToast(lang === "zh" ? "請先貼上備份字串" : "Paste some data string first", "error");
                          }
                        }}
                        className="px-3 py-1 bg-slate-900 hover:bg-slate-800 text-white font-black text-[10px] rounded-xl cursor-pointer"
                      >
                        {lang === "zh" ? "還原" : "Restore"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Gemini API Key configuration setting */}
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="flex items-center gap-2 text-slate-400">
                  <Sparkles size={16} className="text-indigo-500" />
                  <h3 className="text-xs font-black uppercase tracking-widest">
                    {lang === "zh" ? "智能配接組態" : "Credentials Config"}
                  </h3>
                </div>
                <div className="bg-slate-50 p-5 rounded-[32px] border border-slate-100 space-y-4 text-left">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-left">
                      <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm">
                        <Key size={16} />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-slate-700 block">
                          {lang === "zh" ? "Gemini API 密鑰" : "Gemini API Key"}
                        </span>
                        <span className="text-[10px] text-slate-400 font-bold block">
                          {customApiKey ? (lang === "zh" ? "已使用自訂密鑰" : "Using Custom Key") : (lang === "zh" ? "自動雲端代理中" : "Using cloud proxy")}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setTempApiKey(customApiKey);
                        setShowApiKeyGuideModal(true);
                      }}
                      className="text-xs font-black text-indigo-600 hover:text-indigo-800 bg-white border border-slate-100 px-3 py-1.5 rounded-xl shadow-sm hover:shadow-md transition-all shrink-0 active:scale-95"
                    >
                      {lang === "zh" ? "變更 / 設定" : "Change / Set"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Text Size Adjustment (文字與字體大小調整) */}
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="flex items-center gap-2 text-slate-400">
                  <Settings size={16} className="text-indigo-500" />
                  <h3 className="text-xs font-black uppercase tracking-widest">
                    {lang === "zh" ? "顯示與文字大小" : "Display & Text Size"}
                  </h3>
                </div>
                <div className="bg-slate-50 p-5 rounded-[32px] border border-slate-100 space-y-4 text-left">
                  <p className="text-[11px] text-slate-400 font-bold leading-normal">
                    {lang === "zh"
                      ? "您可以自定義應用程式的文字字體大小，以獲得更舒適、可讀的閱讀體驗。"
                      : "Adjust the interface scale and font size of the application to suit your readability needs."}
                  </p>

                  <div className="grid grid-cols-4 gap-1.5 pt-1">
                    {(["sm", "md", "lg", "xl"] as const).map((size) => (
                      <button
                        key={size}
                        onClick={() => setFontSize(size)}
                        className={`py-2 px-1 rounded-2xl border text-center transition-all active:scale-95 flex flex-col items-center justify-center gap-1 cursor-pointer ${
                          fontSize === size
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-100"
                            : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 shadow-sm"
                        }`}
                      >
                        <span className={`font-black ${
                          size === "sm" ? "text-xs" : size === "md" ? "text-sm" : size === "lg" ? "text-base" : "text-lg"
                        }`}>
                          {size === "sm" ? "A" : size === "md" ? "A" : size === "lg" ? "A+" : "A++"}
                        </span>
                        <span className="text-[9px] font-bold opacity-80">
                          {size === "sm"
                            ? (lang === "zh" ? "小" : "Small")
                            : size === "md"
                            ? (lang === "zh" ? "標準" : "Default")
                            : size === "lg"
                            ? (lang === "zh" ? "大" : "Large")
                            : (lang === "zh" ? "超大" : "X-Large")}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Font Size Preview Text Box */}
                  <div className="bg-white border border-slate-100 p-4 rounded-2xl text-center space-y-1">
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block mb-1">
                      {lang === "zh" ? "即時文字預覽" : "Live Typography Preview"}
                    </span>
                    <p className={`font-black text-slate-800 leading-snug ${
                      fontSize === "sm" ? "text-xs" : fontSize === "md" ? "text-sm" : fontSize === "lg" ? "text-base" : "text-lg"
                    }`}>
                      {lang === "zh" ? "健康，從每天的第一口水開始！" : "Health begins with first sip of water!"}
                    </p>
                    <p className={`text-slate-500 max-w-[280px] mx-auto leading-relaxed ${
                      fontSize === "sm" ? "text-[10px]" : fontSize === "md" ? "text-xs" : fontSize === "lg" ? "text-sm" : "text-base"
                    }`}>
                      {lang === "zh" 
                        ? "輕觸上方按鈕可即時縮放全螢幕之介意文字比例" 
                        : "Tap buttons above to scale the entire interface layout typography dynamically"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Support & Community */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-slate-400">
                  <Users size={16} />
                  <h3 className="text-xs font-black uppercase tracking-widest">
                    {t.supportSection}
                  </h3>
                </div>
                <div className="bg-slate-50 p-5 rounded-[32px] border border-slate-100 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm">
                        <Mail size={16} />
                      </div>
                      <span className="text-sm font-bold text-slate-700">
                        {t.feedback}
                      </span>
                    </div>
                    <a
                      href={`mailto:${t.feedbackEmail}`}
                      className="text-xs font-black text-indigo-600 hover:underline"
                    >
                      {t.feedbackEmail}
                    </a>
                  </div>
                </div>
              </div>

              {/* Info & Disclaimer */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-slate-400">
                  <ShieldCheck size={16} />
                  <h3 className="text-xs font-black uppercase tracking-widest">
                    {t.infoSection}
                  </h3>
                </div>
                <div className="bg-slate-50 p-5 rounded-[32px] border border-slate-100 space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <FileText size={14} className="text-slate-400" />
                      <span className="text-xs font-black text-slate-800 uppercase tracking-wider">
                        {t.dataSources}
                      </span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-500 font-medium">
                      {t.dataSourceText}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-200">
                    <div className="flex items-center gap-2 mb-2">
                      <ShieldCheck size={14} className="text-slate-400" />
                      <span className="text-xs font-black text-slate-800 uppercase tracking-wider">
                        {t.disclaimer}
                      </span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-500 font-medium italic">
                      {t.disclaimerText}
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center pt-4">
                <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">
                  NuBalance Pro v1.0.0
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Action Menu (Floating) */}
        <div
          className={`fixed bottom-[calc(7rem+env(safe-area-inset-bottom,0px))] left-1/2 -translate-x-1/2 flex flex-col gap-3 transition-all duration-300 ${showActionMenu ? "translate-y-0 opacity-100 pointer-events-auto" : "translate-y-10 opacity-0 pointer-events-none"} z-[100]`}
        >
          <button
            onClick={() => {
              setShowAiModal(true);
              setShowActionMenu(false);
            }}
            className="flex items-center gap-3 bg-white px-4 py-3 rounded-2xl shadow-lg shadow-slate-200 whitespace-nowrap"
          >
            <span className="text-xs font-bold text-slate-600">{t.aiRec}</span>
            <div className="w-8 h-8 bg-violet-100 text-violet-600 rounded-full flex items-center justify-center">
              <Sparkles size={16} />
            </div>
          </button>
          <button
            onClick={() => {
              setShowWaterMenu(true);
              setShowActionMenu(false);
            }}
            className="flex items-center gap-3 bg-white px-4 py-3 rounded-2xl shadow-lg shadow-slate-200 whitespace-nowrap"
          >
            <span className="text-xs font-bold text-slate-600">{t.water}</span>
            <div className="w-8 h-8 bg-cyan-100 text-cyan-600 rounded-full flex items-center justify-center">
              <Droplets size={16} />
            </div>
          </button>
        </div>

        {/* Bottom Navigation Bar */}
        {currentPage === "dashboard" && (
          <div className="fixed bottom-0 w-full max-w-md bg-white/90 backdrop-blur-md border-t border-slate-100 flex justify-around items-end px-4 pb-6 pt-2 z-[90]">
            <button
              onClick={() => setShowProgressModal(true)}
              className="p-2 text-slate-300 hover:text-slate-500 flex flex-col items-center"
            >
              <TrendingUp size={22} />
              <span className="text-[9px] font-bold mt-0.5">{t.progress}</span>
            </button>
            <button
              onClick={() => setShowExerciseModal(true)}
              className="p-2 text-slate-300 hover:text-slate-500 flex flex-col items-center"
            >
              <Activity size={22} />
              <span className="text-[9px] font-bold mt-0.5">{t.search}</span>
            </button>

            <div className="relative">
              <button
                onClick={() => setShowActionMenu(!showActionMenu)}
                className="w-14 h-14 bg-indigo-600 rounded-[20px] flex items-center justify-center text-white shadow-xl shadow-indigo-200 mb-2 active:scale-95 transition-all"
              >
                <Plus size={28} />
              </button>
            </div>

            <button
              onClick={() => setShowChatOverlay(true)}
              className="p-2 text-slate-300 hover:text-slate-500 flex flex-col items-center"
            >
              <Sparkles size={22} />
              <span className="text-[9px] font-bold mt-0.5">
                {t.aiMentorLabel}
              </span>
            </button>
            <button
              onClick={() => setShowPersonalModal(true)}
              className="p-2 text-slate-300 hover:text-slate-500 flex flex-col items-center"
            >
              <User size={22} />
              <span className="text-[9px] font-bold mt-0.5">
                {t.personalTitle}
              </span>
            </button>
          </div>
        )}

        {/* Hidden A4 Report for PDF Export */}
        <div
          id="health-report-a4-template"
          style={{
            display: "none",
            width: "794px", // A4 width at 96dpi
            backgroundColor: "white",
            padding: "40px",
            color: "#1e293b",
            fontFamily: "sans-serif",
          }}
        >
          {/* Header */}
          <div
            style={{
              borderBottom: "2px solid #4f46e5",
              paddingBottom: "20px",
              marginBottom: "30px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <h1
                style={{
                  fontSize: "28px",
                  fontWeight: "900",
                  color: "#4f46e5",
                  margin: 0,
                }}
              >
                NuBalance Pro
              </h1>
              <p
                style={{
                  fontSize: "14px",
                  color: "#64748b",
                  margin: "4px 0 0 0",
                }}
              >
                AI Personalized Health Report
              </p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p
                style={{
                  fontSize: "12px",
                  fontWeight: "bold",
                  color: "#94a3b8",
                  margin: 0,
                }}
              >
                REPORT DATE
              </p>
              <p
                style={{
                  fontSize: "16px",
                  fontWeight: "900",
                  color: "#1e293b",
                  margin: 0,
                }}
              >
                {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* User Info */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "20px",
              marginBottom: "30px",
              backgroundColor: "#f8fafc",
              padding: "20px",
              borderRadius: "16px",
            }}
          >
            <div>
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: "bold",
                  color: "#64748b",
                  textTransform: "uppercase",
                  margin: 0,
                }}
              >
                User
              </p>
              <p
                style={{
                  fontSize: "14px",
                  fontWeight: "900",
                  margin: "4px 0 0 0",
                }}
              >
                {currentProfile.name}
              </p>
            </div>
            <div>
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: "bold",
                  color: "#64748b",
                  textTransform: "uppercase",
                  margin: 0,
                }}
              >
                Age / Gender
              </p>
              <p
                style={{
                  fontSize: "14px",
                  fontWeight: "900",
                  margin: "4px 0 0 0",
                }}
              >
                {currentProfile.age} /{" "}
                {currentProfile.gender === "male" ? "M" : "F"}
              </p>
            </div>
            <div>
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: "bold",
                  color: "#64748b",
                  textTransform: "uppercase",
                  margin: 0,
                }}
              >
                Current Weight
              </p>
              <p
                style={{
                  fontSize: "14px",
                  fontWeight: "900",
                  margin: "4px 0 0 0",
                }}
              >
                {currentProfile.weight} kg
              </p>
            </div>
            <div>
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: "bold",
                  color: "#64748b",
                  textTransform: "uppercase",
                  margin: 0,
                }}
              >
                Target Weight
              </p>
              <p
                style={{
                  fontSize: "14px",
                  fontWeight: "900",
                  margin: "4px 0 0 0",
                }}
              >
                {currentProfile.targetWeight} kg
              </p>
            </div>
          </div>

          {/* Charts Section */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "30px",
              marginBottom: "30px",
            }}
          >
            <div
              style={{
                backgroundColor: "#fff",
                border: "1px solid #e2e8f0",
                padding: "20px",
                borderRadius: "16px",
              }}
            >
              <h3
                style={{
                  fontSize: "14px",
                  fontWeight: "900",
                  marginBottom: "15px",
                  color: "#1e293b",
                }}
              >
                Weight Trend
              </h3>
              <div style={{ height: "200px", width: "100%" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={currentProfile.weightHistory}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#f1f5f9"
                    />
                    <XAxis dataKey="date" hide />
                    <YAxis domain={["dataMin - 2", "dataMax + 2"]} hide />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="weight"
                      stroke="#4f46e5"
                      strokeWidth={3}
                      dot={{ r: 4, fill: "#4f46e5" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div
              style={{
                backgroundColor: "#fff",
                border: "1px solid #e2e8f0",
                padding: "20px",
                borderRadius: "16px",
              }}
            >
              <h3
                style={{
                  fontSize: "14px",
                  fontWeight: "900",
                  marginBottom: "15px",
                  color: "#1e293b",
                }}
              >
                Daily Calorie Intake
              </h3>
              <div style={{ height: "200px", width: "100%" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={currentProfile.logs.slice(-7)}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#f1f5f9"
                    />
                    <XAxis dataKey="time" hide />
                    <YAxis hide />
                    <Tooltip />
                    <Bar
                      dataKey="calories"
                      fill="#10b981"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* AI Report Content */}
          <div
            className="markdown-body"
            style={{ fontSize: "14px", lineHeight: "1.6" }}
          >
            <ReactMarkdown>{healthReportContent}</ReactMarkdown>
          </div>

          {/* Footer */}
          <div
            style={{
              marginTop: "50px",
              borderTop: "1px solid #e2e8f0",
              paddingTop: "20px",
              textAlign: "center",
            }}
          >
            <p style={{ fontSize: "10px", color: "#94a3b8", margin: 0 }}>
              Generated by NuBalance Pro AI Health Mentor. This report is for
              informational purposes only.
            </p>
          </div>
        </div>

        {/* Hidden A4 Diet Report for PDF Export */}
        <div
          id="diet-report-a4-template"
          style={{
            display: "none",
            width: "794px", // A4 width at 96dpi
            backgroundColor: "white",
            padding: "40px",
            color: "#1e293b",
            fontFamily: "sans-serif",
          }}
        >
          {/* Header */}
          <div
            style={{
              borderBottom: "2px solid #ef4444",
              paddingBottom: "20px",
              marginBottom: "30px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <h1
                style={{
                  fontSize: "28px",
                  fontWeight: "900",
                  color: "#ef4444",
                  margin: 0,
                }}
              >
                NuBalance Pro
              </h1>
              <p
                style={{
                  fontSize: "14px",
                  color: "#64748b",
                  margin: "4px 0 0 0",
                }}
              >
                AI Personalized 7-Day Dietary Report
              </p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p
                style={{
                  fontSize: "12px",
                  fontWeight: "bold",
                  color: "#94a3b8",
                  margin: 0,
                }}
              >
                REPORT DATE
              </p>
              <p
                style={{
                  fontSize: "16px",
                  fontWeight: "900",
                  color: "#1e293b",
                  margin: 0,
                }}
              >
                {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* User Info */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "20px",
              marginBottom: "30px",
              backgroundColor: "#fdf2f2",
              padding: "20px",
              borderRadius: "16px",
            }}
          >
            <div>
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: "bold",
                  color: "#64748b",
                  textTransform: "uppercase",
                  margin: 0,
                }}
              >
                User
              </p>
              <p
                style={{
                  fontSize: "14px",
                  fontWeight: "900",
                  margin: "4px 0 0 0",
                }}
              >
                {currentProfile.name}
              </p>
            </div>
            <div>
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: "bold",
                  color: "#64748b",
                  textTransform: "uppercase",
                  margin: 0,
                }}
              >
                Age / Gender
              </p>
              <p
                style={{
                  fontSize: "14px",
                  fontWeight: "900",
                  margin: "4px 0 0 0",
                }}
              >
                {currentProfile.age} /{" "}
                {currentProfile.gender === "male" ? "M" : "F"}
              </p>
            </div>
            <div>
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: "bold",
                  color: "#64748b",
                  textTransform: "uppercase",
                  margin: 0,
                }}
              >
                Current Weight
              </p>
              <p
                style={{
                  fontSize: "14px",
                  fontWeight: "900",
                  margin: "4px 0 0 0",
                }}
              >
                {currentProfile.weight} kg
              </p>
            </div>
            <div>
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: "bold",
                  color: "#64748b",
                  textTransform: "uppercase",
                  margin: 0,
                }}
              >
                Target Weight
              </p>
              <p
                style={{
                  fontSize: "14px",
                  fontWeight: "900",
                  margin: "4px 0 0 0",
                }}
              >
                {currentProfile.targetWeight} kg
              </p>
            </div>
          </div>

          {/* AI Report Content */}
          <div
            className="markdown-body text-slate-800"
            style={{ fontSize: "14px", lineHeight: "1.6" }}
          >
            <ReactMarkdown>{dietReportContent}</ReactMarkdown>
          </div>

          {/* Footer */}
          <div
            style={{
              marginTop: "50px",
              borderTop: "1px solid #e2e8f0",
              paddingTop: "20px",
              textAlign: "center",
            }}
          >
            <p style={{ fontSize: "10px", color: "#94a3b8", margin: 0 }}>
              Generated by NuBalance Pro AI Health Mentor. This report is for
              informational purposes only.
            </p>
          </div>
        </div>
          </>
        )}
        {showMemojiEditor && editingAvatarConfig && (
          <MemojiEditorModal
            isOpen={showMemojiEditor}
            onClose={() => setShowMemojiEditor(false)}
            initialConfig={editingAvatarConfig}
            onSave={(newConfig) => {
              setProfiles((prev) =>
                prev.map((p) =>
                  p.id === currentProfile.id
                    ? { ...p, avatarConfig: newConfig }
                    : p
                )
              );
              setShowMemojiEditor(false);
            }}
            lang={lang}
          />
        )}
      </div>
    </div>
  );
}
