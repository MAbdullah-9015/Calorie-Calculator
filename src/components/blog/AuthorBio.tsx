import { ExternalLink } from 'lucide-react'

interface AuthorBioProps {
  name: string
  title: string
  bio: string
  avatarUrl?: string
  credentialsUrl?: string
}

export function AuthorBio({ name, title, bio, avatarUrl, credentialsUrl }: AuthorBioProps) {
  return (
    <div className="mt-12 p-6 bg-cursor-canvas-soft border border-cursor-hairline rounded-lg">
      <div className="flex gap-4">
        <div className="flex-shrink-0">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={name}
              className="w-16 h-16 rounded-full object-cover"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-cursor-surface-strong flex items-center justify-center">
              <span className="text-2xl font-semibold text-cursor-primary">
                {name.charAt(0)}
              </span>
            </div>
          )}
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-medium text-cursor-ink">{name}</h3>
          <p className="text-sm text-cursor-primary font-medium mb-2">{title}</p>
          <p className="text-sm text-cursor-body leading-relaxed">{bio}</p>

          {credentialsUrl && (
            <a
              href={credentialsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-3 text-sm text-cursor-primary hover:underline transition-colors"
            >
              View credentials
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
