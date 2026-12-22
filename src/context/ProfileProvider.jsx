import { defaultProfile } from '../data/profile'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { ProfileContext } from './profile-context'

const createDefaultProfile = () => ({ ...defaultProfile })

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useLocalStorage('eduflow:profile', createDefaultProfile)

  const updateProfile = (changes) => setProfile((current) => ({ ...current, ...changes }))

  return <ProfileContext value={{ profile, updateProfile }}>{children}</ProfileContext>
}
