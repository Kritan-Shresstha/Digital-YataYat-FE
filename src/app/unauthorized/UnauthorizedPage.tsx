import { useNavigate } from 'react-router-dom'
import { Lock } from 'lucide-react'
import StatusScreen from '../../components/ui/StatusScreen'
import Button from '../../components/ui/Button'

const UnauthorizedPage = () => {
  const navigate = useNavigate()

  return (
    <StatusScreen
      icon={<Lock size={22} />}
      title="This page is for staff only"
      action={<Button onClick={() => navigate(-1)}>Go back</Button>}
    >
      <p>Your account does not have permission to open this page.</p>
    </StatusScreen>
  )
}

export default UnauthorizedPage
