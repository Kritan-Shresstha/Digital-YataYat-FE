import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import StatusScreen from './StatusScreen'

const NotFound = () => (
  <StatusScreen
    icon={<Compass size={24} />}
    title="This road leads nowhere"
    action={
      <Link
        to="/"
        className="inline-flex h-10 items-center rounded-md bg-primary px-5 text-sm font-medium text-white hover:bg-[#821d2d]"
      >
        Back to the home page
      </Link>
    }
  >
    <p>We could not find the page you asked for. The link may be old, or the address may have a typo.</p>
  </StatusScreen>
)

export default NotFound
