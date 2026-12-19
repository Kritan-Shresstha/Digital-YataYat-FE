import { Cookies } from 'react-cookie'
import { TOKEN_NAMES } from '../constants/tokenName'

const cookies = new Cookies()

// true when the visitor has a login token. The server still checks it on every request.
export const useIsLoggedIn = (): boolean => !!cookies.get(TOKEN_NAMES.ACCESS_TOKEN)
