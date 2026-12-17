# PagaTu Frontend - Project Documentation

## Overview
PagaTu is a React-based frontend application for managing group coffee payments. The application allows users to create groups, track payments, manage turns, and handle authentication flows.

## Architecture

### Tech Stack
- **React 18** with React Router DOM 7
- **Vite** as build tool and dev server
- **React Router** for client-side routing with lazy loading
- **Context API** for global state management (SettingsContext, GroupContext)
- **Font Awesome** for icons
- **Vite PWA** for Progressive Web App capabilities
- **CSS Modules** with CSS variables for theming

### Project Structure
```
app/
├── components/           # React components
│   ├── auth/            # Authentication forms (login, signup)
│   ├── home/            # Home page and related components
│   │   ├── modals/      # Modals (AddGroupModal, etc.)
│   │   ├── homeGroups.jsx
│   │   ├── homePayments.jsx
│   │   ├── homeStatistics.jsx
│   │   └── homeHeader.jsx
│   ├── invitation/      # Invitation handling
│   ├── legal/           # Privacy, cookies, terms pages
│   ├── resetPassword/   # Password reset flow
│   ├── shared/          # Reusable UI components
│   └── ...
├── context/             # React Context providers
│   ├── SettingsContext.jsx
│   └── GroupContext.jsx
├── utils/               # Utility functions and hooks
│   ├── api.js           # API helper functions
│   ├── apiService.js    # API service calls
│   ├── useFormValidation.jsx  # NEW: Unified form validation hook
│   ├── routes.js        # Route path constants
│   ├── groupFormat.js   # Formatting utilities
│   └── ...
├── styles/              # CSS modules (shared, auth, group, home, etc.)
├── config/              # Configuration files
└── hooks/               # Custom React hooks
```

## Key Features

### 1. Authentication flows
- **Login**: Username/password authentication with OAuth (GitHub/Discord)
- **Signup**: Full registration with username, email, password, date of birth, name, surname
- **Forgot Password**: Email-based password reset with token validation
- **Verify Email**: Email verification via token link

### 2. Group management
- **Create Group**: Modal with name (6-20 chars, alphanumeric/underscore) and description
- **View Groups**: Paginated list of user's groups with member counts and turn information
- **Join Group**: Via invitation link with username, groupName, and invitationId parameters

### 3. Legal pages
- Privacy policy
- Cookie policy
- Terms of service
- Legal notice

### 4. UI Components
- Modals (wrapped in ModalWrapper)
- Buttons (primary, secondary, groupButton)
- Input fields with consistent styling
- Error/success message displays
- Loading spinners
- Pagination controls

## Form Validation

### Unified Validation System
The project now uses a unified form validation system in `app/utils/useFormValidation.jsx`. This hook provides:

**Base validators:**
- `required` - Field is required
- `minLength(n)` - Minimum character length
- `maxLength(n)` - Maximum character length
- `email` - Email format validation
- `alphaNumUnderscore` - Alphanumeric + underscore only

**Integration:**
- Forms use `useFormValidation` hook with field definitions
- Validation errors appear in red borders (`formInput.error` class)
- Errors display below fields when touched
- `isValid` property indicates if form can be submitted

**Example usage:**
```jsx
const { values, errors, touched, handleChange, validateAll, isValid } = useFormValidation({
    username: [required, minLength(6), maxLength(20), alphaNumUnderscore],
    email: [required, email],
}, { username: '', email: '' });

// In submit handler:
const isValid = await validateAll();
if (!isValid) return; // Stop submission, show red borders
```

### Red Validation Effect
When a field has validation errors:
- Border turns red (`#dc3545`)
- Background gets red tint
- Error message displays below field in red
- Focus state maintains red border

## Performance Optimizations

### 1. Code Splitting & Lazy Loading
- Route components are lazy-loaded using React.lazy()
- Reduces initial bundle size
- Example: `const Group = lazy(() => import('~/components/group/group.jsx'))`

### 2. API Caching
- `createCachedFetcher` hook prevents redundant API calls
- Cache keys based on username/resource type
- Automatic cache clearing on retry

### 3. Memoization
- `React.memo` wraps significant components
- `useMemo` for computed values
- `useCallback` for event handlers

### 4. Image Optimization
- Coffee pattern SVGs as repeatable backgrounds
- SVGs are lightweight and resolution-independent

### 5. Service Worker Management
- Development: Auto-unregisters SW on reload
- Production: Registers `/sw.js` for caching

## Styling & theming

The application uses CSS variables (custom properties) for theming. Main color variables:
- `--coffee-50` to `--coffee-900` (brown coffee theme)
- `--surface-main`, `--surface-card` (background surfaces)
- `--text-primary`, `--text-secondary` (text colors)
- `--border-soft`, `--border-medium` (border colors)

### Custom Components Styles
- `shared.module.css` - Reusable styles for modals, buttons, inputs
- `auth.module.css` - Authentication page specific styles
- `group.module.css` - Group page layout and member styles
- `home.module.css` - Home page specific layouts

## Adding New Pages/Routes

1. **Define route path** in `app/utils/routes.js`
2. **Create component** in `app/components/`
3. **Add route** in `app/main.jsx` under `createBrowserRouter`
4. **Add styling** to appropriate `.module.css` file
5. **Update navigation** if needed (header/ sidebar)

## API Integration

### Base Setup
- All API calls go through `app/utils/apiService.js`
- Functions return `{ ok, status, body }` objects
- Error handling via `messageFromBody` helper

### Common Patterns
```jsx
// GET request
const { ok, body } = await getGroupsByUsername(username);

// POST request  
const { ok, status, body } = await createGroup({ name, description });

// With token auth
const token = localStorage.getItem('authToken');
const { ok } = await someApiCall(data, token);
```

## Environment Configuration

### Vite Modes
- **development**: `http://localhost:8080` gateway
- **test**: `http://localhost:8080` gateway  
- **locale**: `http://api.pagatu.local` gateway
- **production**: `https://api.pagatu.app` gateway

### Environment Variables
Set in `.env` files or via Vite mode config:
- `VITE_GATEWAY_SERVER_URL` - Backend API base URL
- `VITE_HOST` - Development server host
- `VITE_PORT` - Development server port

## Development

### Available Scripts
- `dev` - Start dev server
- `dev:local` - Start dev server with test mode
- `build` - Build for production
- `build:locale` - Build for locale mode
- `build:local` - Build for test mode
- `build:prod` - Build for production mode
- `preview` - Preview production build

### Local Development
```bash
npm install
npm run dev
```

### Docker
The project can be containerized using the provided Dockerfile and nginx.conf.

## Accessibility
- Semantic HTML elements used appropriately
- Forms have proper labels associated with inputs
- Modals have `aria-modal` and `aria-label` attributes
- Keyboard navigation supported (Escape to close modals)
- Color contrast follows the coffee theme stylesheet

## Future Enhancements
- Add i18n support for multiple languages
- Implement real-time updates via WebSockets
- Add more granular permission controls for groups
- Enhanced reporting and analytics dashboards