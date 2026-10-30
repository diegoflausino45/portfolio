import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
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
    label: 'Telefone',
    value: profile.phone,
    href: `tel:+55${profile.phone.replace(/\D/g, '')}`,
    icon: Phone,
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
