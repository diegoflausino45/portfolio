import photo96 from '@/assets/foto-perfil-96.webp'
import photo256 from '@/assets/foto-perfil-256.webp'
import { profile } from '@/data/profile'
import { cn } from '@/lib/cn'

/** Foto de perfil em círculo, sobre o fundo azul-claro (mesma do README do GitHub). */
interface AvatarProps {
  className?: string
  /** Use "" quando o nome já aparece ao lado da foto (imagem decorativa) */
  alt?: string
  /** Largura exibida, para o navegador escolher entre a versão de 96px e a de 256px */
  sizes?: string
}

export function Avatar({ className, alt = `Foto de ${profile.name}`, sizes = '40px' }: AvatarProps) {
  return (
    <span className={cn('avatar-gradient block flex-none overflow-hidden rounded-full', className)}>
      {/* Deslocada um pouco para baixo, para o rosto ficar no centro do círculo */}
      <img
        src={photo256}
        srcSet={`${photo96} 96w, ${photo256} 256w`}
        sizes={sizes}
        alt={alt}
        width={256}
        height={256}
        className="size-full translate-y-[5%] object-cover"
      />
    </span>
  )
}
