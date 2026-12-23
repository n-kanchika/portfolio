import { SiQiita } from 'react-icons/si'

import { GithubIcon } from './GithubIcon'

export function SnsIcon({ name }: { name: string }) {
  switch (name) {
    case 'GitHub':
      return <GithubIcon />
    case 'Qiita':
      return <SiQiita size={16} aria-hidden="true" />
    default:
      return null
  }
}
