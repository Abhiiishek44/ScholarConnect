# ScholarConnect - Frontend Architecture

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── layout/          # Layout-specific components
│   │   ├── Header.jsx   # Main navigation header
│   │   └── index.js     # Layout components export
│   ├── ui/              # Generic UI components
│   │   ├── SearchBar.jsx         # Search input component
│   │   ├── NotificationBanner.jsx # Top notification banner
│   │   └── index.js              # UI components export
│   ├── features/        # Feature-specific components
│   │   ├── ScholarshipDetails.jsx # Scholarship detail modal
│   │   ├── Announcements.jsx     # Announcements component
│   │   └── index.js              # Feature components export
│   ├── ProtectedRoute.jsx        # Authentication guard
│   └── index.js         # All components export
├── pages/               # Page-level components
│   ├── HomePage.jsx     # Landing page
│   ├── Scholarships.jsx # Scholarship listing page
│   ├── Dashboard.jsx    # User dashboard
│   ├── NotificationsPage.jsx # Notifications page
│   ├── About.jsx        # About page
│   ├── Contact.jsx      # Contact page
│   ├── SignIn.jsx       # Authentication page
│   ├── AvailableScholarships.jsx # Available scholarships
│   └── index.js         # All pages export
├── context/             # React Context providers
│   └── AuthContext.jsx  # Authentication context
├── hooks/               # Custom React hooks
│   ├── useCommon.js     # Common utility hooks
│   └── index.js         # All hooks export
├── services/            # API and external services
│   ├── api.js           # API client and service functions
│   └── index.js         # All services export
├── utils/               # Utility functions
│   ├── helpers.js       # Common helper functions
│   └── index.js         # All utilities export
├── assets/              # Static assets
│   └── react.svg        # React logo
├── App.jsx              # Main application component
├── main.jsx             # Application entry point
├── index.css            # Global styles
└── App.css              # App-specific styles
```

## 🏗️ Architecture Principles

### 1. **Separation of Concerns**
- **Pages**: Top-level route components that compose other components
- **Components**: Reusable UI pieces organized by purpose
- **Services**: External API communication and data fetching
- **Utils**: Pure utility functions and helpers
- **Hooks**: Custom React hooks for shared logic

### 2. **Component Organization**

#### **Layout Components** (`components/layout/`)
Components that define the overall structure and navigation of the application.
- `Header.jsx` - Main navigation with responsive design

#### **UI Components** (`components/ui/`)
Generic, reusable interface components that can be used across different features.
- `SearchBar.jsx` - Reusable search input
- `NotificationBanner.jsx` - Top notification display

#### **Feature Components** (`components/features/`)
Components that implement specific business logic or features.
- `ScholarshipDetails.jsx` - Scholarship information modal
- `Announcements.jsx` - Announcements and notifications management

### 3. **Clean Imports**
Each folder contains an `index.js` file that exports all components, enabling clean imports:

```javascript
// Instead of:
import Header from './components/layout/Header';
import SearchBar from './components/ui/SearchBar';
import Announcements from './components/features/Announcements';

// You can use:
import { Header, SearchBar, Announcements } from './components';
```

### 4. **Services Layer**
Centralized API communication with organized service functions:
- `scholarshipService` - Scholarship-related API calls
- `userService` - User profile and application management
- `authService` - Authentication operations
- `notificationService` - Notification management

### 5. **Custom Hooks**
Reusable logic extracted into custom hooks:
- `useLocalStorage` - Local storage management
- `useDebounce` - Value debouncing for search
- `useScholarships` - Scholarship data management

### 6. **Utility Functions**
Pure functions for common operations:
- Date and currency formatting
- Text manipulation
- Local storage utilities
- Scholarship filtering logic

## 🚀 Usage Examples

### Importing Components
```javascript
// Clean component imports
import { Header, SearchBar, ScholarshipDetails } from '../components';
import { HomePage, Dashboard } from '../pages';
```

### Using Services
```javascript
import { scholarshipService, authService } from '../services';

// Fetch scholarships
const scholarships = await scholarshipService.getAll();

// Authenticate user
const user = await authService.login(credentials);
```

### Using Custom Hooks
```javascript
import { useLocalStorage, useDebounce } from '../hooks';

const [savedData, setSavedData] = useLocalStorage('key', defaultValue);
const debouncedSearchTerm = useDebounce(searchTerm, 300);
```

### Using Utilities
```javascript
import { formatDate, formatCurrency, filterScholarships } from '../utils';

const formattedDate = formatDate(new Date());
const formattedAmount = formatCurrency(50000);
const filtered = filterScholarships(scholarships, searchTerm, category);
```

## 📋 File Naming Conventions

- **Components**: PascalCase (e.g., `Header.jsx`, `SearchBar.jsx`)
- **Pages**: PascalCase (e.g., `HomePage.jsx`, `Dashboard.jsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `useLocalStorage.js`)
- **Services**: camelCase (e.g., `api.js`, `auth.js`)
- **Utils**: camelCase (e.g., `helpers.js`, `constants.js`)
- **Index files**: Always `index.js` for exports

## 🔄 Development Workflow

1. **Adding New Components**:
   - Place in appropriate subfolder (`layout/`, `ui/`, or `features/`)
   - Export from folder's `index.js`
   - Import using clean syntax

2. **Adding New Pages**:
   - Create in `pages/` folder
   - Add to `pages/index.js` exports
   - Update routing in `App.jsx`

3. **Adding New Services**:
   - Add to `services/api.js` or create new service file
   - Export from `services/index.js`
   - Use in components via import

4. **Adding Utilities**:
   - Add to appropriate file in `utils/`
   - Export from `utils/index.js`
   - Import where needed

This organized structure improves code maintainability, reusability, and developer experience while following React best practices.
