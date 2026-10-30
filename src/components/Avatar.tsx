import photo from '@/assets/foto-perfil.webp'
import { profile } from '@/data/profile'
import { cn } from '@/lib/cn'

/** Foto de perfil em círculo, sobre o fundo azul-claro (mesma do README do GitHub). */
interface AvatarProps {
  className?: string
  /** Use "" quando o nome já aparece ao lado da foto (imagem decorativa) */
  alt?: string
}

export function Avatar({ className, alt = `Foto de ${profile.name}` }: AvatarProps) {
  return (
    <span className={cn('avatar-gradient block flex-none overflow-hidden rounded-full', className)}>
      {/* Deslocada um pouco para baixo, para o rosto ficar no centro do círculo */}
      <img
        src={photo}
        alt={alt}
        width={640}
        height={640}
        className="size-full translate-y-[5%] object-cover"
      />
    </span>
  )
}
