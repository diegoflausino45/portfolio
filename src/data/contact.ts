import { Github, Linkedin, Mail, MapPin, MessageCircle } from 'lucide-react'
import type { ContactItem } from '@/types'
import { profile } from './profile'

export const contactItems: ContactItem[] = [
  {
    label: 'E-mail',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    // Abre a conversa no WhatsApp já com uma mensagem pronta (recrutadores no Brasil preferem)
    label: 'WhatsApp',
    value: profile.phone,
    href: `https://wa.me/55${profile.phone.replace(/\D/g, '')}?text=${encodeURIComponent(profile.whatsappMessage)}`,
    icon: MessageCircle,
  },
  {
    label: 'Localização',
    value: profile.location,
    icon: MapPin,
  },
  {
    label: 'LinkedIn',
    value: '/diego-flausino',
    href: profile.linkedin,
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    value: `/${profile.githubUser}`,
    href: profile.github,
    icon: Github,
  },
]
