import {
  Briefcase,
  ClipboardCheck,
  Code2,
  Compass,
  FileCheck2,
  FileText,
  Megaphone,
  MessageSquare,
  Mic,
  Network,
  Radar,
  Send,
  TrendingUp,
  UserCheck,
} from 'lucide-react';

const ICON_MAP = {
  FileText,
  Megaphone,
  Briefcase,
  MessageSquare,
  Code2,
  Compass,
  Network,
  ClipboardCheck,
  UserCheck,
  FileCheck2,
  Radar,
  Send,
  Mic,
  TrendingUp,
};

export function ServiceIcon({ name, className = 'w-6 h-6', strokeWidth = 1.75 }) {
  const Icon = ICON_MAP[name] || FileText;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
