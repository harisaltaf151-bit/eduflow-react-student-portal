import { Bookmark, BookOpen, GraduationCap, LayoutDashboard, UserRound } from 'lucide-react'

export const navigation = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/courses', label: 'Courses', icon: GraduationCap },
  { to: '/resources', label: 'Resources', icon: BookOpen },
  { to: '/saved', label: 'Saved', icon: Bookmark },
  { to: '/profile', label: 'Profile', icon: UserRound },
]
