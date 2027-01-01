import { Navigate } from 'react-router-dom';
import { isSignedIn } from '~/utils/session';

const RequireAuth = ({ children }) => {
    if (!isSignedIn()) {
        return <Navigate to="/welcome" replace />;
    }
    return children;
};

export default RequireAuth;
