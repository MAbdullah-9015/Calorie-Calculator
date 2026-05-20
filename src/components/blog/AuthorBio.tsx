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
    <div className="mt-12 p-6 bg-gray-50 border border-gray-200 rounded-lg">
      <div className="flex gap-4">
        <div className="flex-shrink-0">
          {avatarUrl ? (
            <img 
              src={avatarUrl} 
              alt={name}
              className="w-16 h-16 rounded-full object-cover"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-brand-primary/10 flex items-center justify-center">
              <span className="text-2xl font-semibold text-brand-primary">
                {name.charAt(0)}
              </span>
            </div>
          )}
        </div>
        
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
          <p className="text-sm text-brand-primary font-medium mb-2">{title}</p>
          <p className="text-sm text-gray-700 leading-relaxed">{bio}</p>
          
          {credentialsUrl && (
            <a 
              href={credentialsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-3 text-sm text-brand-primary hover:text-brand-primary-dark transition-colors"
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
