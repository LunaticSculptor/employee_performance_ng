# Employee Performance Management System - Project Documentation

## 📋 Project Overview

This is a **comprehensive Angular-based Employee Performance Management System** built to demonstrate advanced Angular concepts and best practices. The application features role-based authentication, real-time auto-logout, theme switching, offline support, and multiple feature modules for managing employee performance reviews, bonuses, and training.

### 🎯 Key Highlights
- **Framework:** Angular (Latest version)
- **Architecture:** Modular with lazy loading
- **Authentication:** Role-based access control (Admin, HR Manager, Employee)
- **Styling:** Custom CSS with Light/Dark/Auto theme switching
- **Features:** 5 complete feature modules with advanced functionality
- **Offline Support:** Progressive Web App (PWA) with Service Workers
- **State Management:** Service-based with RxJS
- **Form Handling:** Reactive Forms with comprehensive validation

---

## 🚀 Getting Started

### Prerequisites
Make sure you have the following installed:
- **Node.js** (v18 or higher recommended)
- **npm** (comes with Node.js)
- **Angular CLI** (will be installed with dependencies)

### Installation Steps

1. **Extract the Project**
   ```bash
   unzip employee-performance-management.zip
   cd employee-performance-management
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Install Angular CDK** (Required for drag-and-drop functionality)
   ```bash
   npm install @angular/cdk
   ```

4. **Start the Development Server**
   ```bash
   ng serve
   ```

5. **Open in Browser**
   Navigate to: `http://localhost:4200`

### Build for Production
```bash
ng build --configuration production
```
The build artifacts will be stored in the `dist/` directory.

---

## 👥 User Roles & Demo Credentials

The system supports three user roles with different access levels:

### 1. **Admin** (Full Access)
- **Email:** `admin@company.com`
- **Password:** `password123`
- **Access to:**
  - View Employee Performance
  - Approve Bonus
  - Overdue Training Report
  - Admin Dashboard

### 2. **HR Manager** (Limited Access)
- **Email:** `hr@company.com`
- **Password:** `password123`
- **Access to:**
  - View Employee Performance
  - Submit Performance Review
  - Overdue Training Report

### 3. **Employee** (Basic Access)
- **Email:** `employee@company.com`
- **Password:** `password123`
- **Access to:**
  - View Employee Performance (only)

---

## 🏗️ Project Architecture

```
src/app/
├── core/                          # Core singleton services and utilities
│   ├── guards/                    # Route protection (auth & role-based)
│   ├── interceptors/              # HTTP interceptors (auth headers, errors)
│   ├── services/                  # Core services (auth, API, theme, auto-logout)
│   └── models/                    # TypeScript interfaces and types
│
├── shared/                        # Shared components, pipes, and utilities
│   ├── components/navbar/         # Navigation bar with role-based links
│   └── pipes/                     # Custom pipes (nested data formatter)
│
├── features/                      # Lazy-loaded feature modules
│   ├── login/                     # Authentication module
│   ├── employee-performance/      # Employee performance viewer
│   ├── submit-review/             # Performance review submission
│   ├── approve-bonus/             # Bonus approval (Admin only)
│   ├── overdue-training/          # Training report with drag-drop
│   └── admin-dashboard/           # Admin statistics dashboard
│
├── app.config.ts                  # Application configuration
├── app.routes.ts                  # Route definitions with guards
└── app.component.ts               # Root component
```

### Design Patterns Used
- **Lazy Loading:** All feature modules load on-demand
- **Route Guards:** Authentication and role-based access control
- **HTTP Interceptors:** Centralized request/response handling
- **Reactive Forms:** Form validation and state management
- **Service Workers:** Offline functionality and caching
- **Observer Pattern:** RxJS for asynchronous operations

---

## 🎨 Features & Functionality

### 1. **Authentication & Security**
- ✅ Login with email/password validation
- ✅ Remember Me functionality (localStorage)
- ✅ Role-based route protection
- ✅ Auto-logout after 10 minutes of inactivity
- ✅ Countdown timer with warning at 1 minute
- ✅ Session extension capability
- ✅ JWT token handling (mock implementation)

### 2. **Theme Management**
- ✅ **Light Mode:** Default bright theme
- ✅ **Dark Mode:** Dark color scheme
- ✅ **Auto Mode:** 
  - Time-based (6 AM - 6 PM = Light, otherwise Dark)
  - System preference detection
- ✅ Theme persistence in localStorage
- ✅ Smooth transitions between themes

### 3. **Employee Performance Module** (All Users)
**Path:** `/performance`

**Features:**
- Dynamic filtering by department, minimum score, and average score
- Real-time filter debouncing (300ms delay)
- Toggle between pagination and infinite scroll
- Pagination with page numbers and navigation
- Infinite scroll with "load more" on scroll
- Performance score color coding (Excellent/Good/Average/Poor)
- Custom nested-data pipe for displaying nested objects
- Responsive card layout
- Shows employee details: name, email, department, manager, scores

**Usage:**
1. Use dropdown to filter by department
2. Set minimum score thresholds
3. Toggle between pagination/infinite scroll modes
4. View detailed employee performance cards

### 4. **Submit Performance Review** (HR Manager Only)
**Path:** `/submit-review`

**Features:**
- Employee selection dropdown (all employees)
- Score input with validation (1-10 range)
- Visual score helpers (Poor/Average/Good/Excellent)
- Live preview card before submission
- Success/error feedback messages
- Form reset functionality
- Guidelines section with best practices

**Usage:**
1. Select an employee from the dropdown
2. Enter a performance score (1-10)
3. Review the preview
4. Submit or reset the form

### 5. **Approve Bonus** (Admin Only)
**Path:** `/approve-bonus`

**Features:**
- Shows only eligible employees (≥3 approved reviews)
- Employee details card with full information
- Bonus amount validation (minimum $100)
- Quick selection buttons ($500, $1000, $2000, $5000)
- Approval summary preview
- Success confirmation with feedback
- Guidelines for bonus approval

**Usage:**
1. Select an eligible employee
2. View their details and review count
3. Enter or quick-select bonus amount
4. Review approval summary
5. Submit approval

### 6. **Overdue Training Report** (Admin & HR Manager)
**Path:** `/overdue-training`

**Features:**
- Date range filtering (start date, end date)
- Training type dropdown filter
- **Drag & Drop reordering** (Angular CDK)
- Toggle lock/unlock for reordering
- CSV export functionality
- Status badges (Overdue/Pending/Completed)
- Days overdue calculation
- Desktop table view and mobile card view
- Real-time filter updates

**Usage:**
1. Set date range filters
2. Select training type
3. Enable drag-and-drop to reorder
4. Export results to CSV
5. View on mobile for card layout

### 7. **Admin Dashboard** (Admin Only)
**Path:** `/dashboard`

**Features:**
- Time frame selection (Weekly/Monthly/Yearly)
- Conditional data display with checkboxes:
  - **Top Performers:** Ranked cards with medals
  - **Department Breakdown:** Table with statistics
  - **Training Statistics:** Visual stat cards
- Dynamic report generation
- Export functionality (text format)
- Performance color coding
- Completion percentage calculations
- Beautiful gradient cards and charts

**Usage:**
1. Select time frame
2. Check/uncheck data sections to include
3. Generate report
4. Review statistics
5. Export if needed

---

## 🧪 Testing Guide

### Functional Testing Checklist

#### Authentication Flow
- [ ] Login with valid credentials (all 3 roles)
- [ ] Login with invalid credentials (should show error)
- [ ] Test "Remember Me" checkbox
- [ ] Theme toggle on login page
- [ ] Auto-redirect to /performance after login
- [ ] Direct URL access without login (should redirect to /login)

#### Navigation & Auto-Logout
- [ ] Navbar shows correct links based on role
- [ ] User email and role displayed correctly
- [ ] Auto-logout countdown starts at 10:00
- [ ] Warning banner appears at < 1:00
- [ ] "Extend Session" button resets timer
- [ ] Auto-logout happens at 0:00
- [ ] Activity resets timer (mouse/keyboard events)

#### Theme Switching
- [ ] Manual toggle between light/dark modes
- [ ] Theme persists after page refresh
- [ ] Auto mode detects system preference
- [ ] Auto mode changes based on time (if < 6 AM or >= 6 PM)
- [ ] All pages respect theme setting

#### Employee Performance Module
- [ ] Filter by department works
- [ ] Filter by minimum score works
- [ ] Filter by average score works
- [ ] Multiple filters work together
- [ ] Reset filters button works
- [ ] Pagination displays correct pages
- [ ] Pagination navigation works
- [ ] Infinite scroll loads more on scroll
- [ ] Toggle switches between modes correctly
- [ ] Performance colors are correct
- [ ] Nested data (department.name, manager.name) displays

#### Submit Review (as HR Manager)
- [ ] Employee dropdown populates
- [ ] Score validation works (1-10 only)
- [ ] Form validation prevents invalid submission
- [ ] Preview card shows correct data
- [ ] Submit shows success message
- [ ] Reset clears form
- [ ] Form blocks submission while loading

#### Approve Bonus (as Admin)
- [ ] Only eligible employees show (≥3 reviews)
- [ ] Employee details card displays correctly
- [ ] Quick select buttons populate amount
- [ ] Validation enforces minimum $100
- [ ] Approval preview shows correct data
- [ ] Submit shows success message
- [ ] Warning shown if no eligible employees

#### Overdue Training (as Admin/HR Manager)
- [ ] Date range filter works
- [ ] Training type filter works
- [ ] Combined filters work
- [ ] Drag-and-drop reorders rows (when enabled)
- [ ] Lock button disables dragging
- [ ] CSV export downloads file
- [ ] Status badges show correctly
- [ ] Days overdue calculated correctly
- [ ] Mobile view shows cards instead of table

#### Admin Dashboard (as Admin)
- [ ] Time frame selector works
- [ ] Checkboxes toggle sections
- [ ] Generate report loads data
- [ ] Top performers section shows/hides
- [ ] Department breakdown shows/hides
- [ ] Training stats shows/hides
- [ ] All sections can be toggled independently
- [ ] Export creates downloadable file
- [ ] Stat cards show correct percentages

#### Role-Based Access Control
- [ ] Employee cannot access /submit-review
- [ ] Employee cannot access /approve-bonus
- [ ] Employee cannot access /dashboard
- [ ] HR Manager cannot access /approve-bonus
- [ ] HR Manager cannot access /dashboard
- [ ] Direct URL access blocked for unauthorized roles
- [ ] Proper navigation links shown per role

#### Responsive Design
- [ ] Test on desktop (1920x1080)
- [ ] Test on tablet (768x1024)
- [ ] Test on mobile (375x667)
- [ ] Navigation collapses properly
- [ ] Tables convert to cards on mobile
- [ ] Forms remain usable on small screens
- [ ] No horizontal scrolling

---

## 🔧 Important Technical Details

### Mock Data Implementation

**⚠️ IMPORTANT:** The application currently uses **mock data** instead of real API calls. This is implemented in `src/app/core/services/api.service.ts`.

To switch to a real backend:
1. Update the `API_URL` constant in both `api.service.ts` and `auth.service.ts`
2. Remove or comment out the mock implementations
3. Uncomment the real HTTP calls
4. Ensure your backend API matches the expected interfaces defined in `user.model.ts`

### Service Worker (Offline Support)

The app is configured as a PWA with Service Workers:
- **Configuration:** `ngsw-config.json`
- **Caching Strategy:** Network-first with fallback
- **Offline Indicator:** Built into the service worker

To test offline functionality:
1. Build the production version: `ng build --configuration production`
2. Serve using a local server: `npx http-server -p 8080 -c-1 dist/employee-performance-management/browser`
3. Open in browser and use DevTools to go offline

### Environment Configuration

Update environment settings in:
- Development: Use existing configuration
- Production: Update API endpoints and enable production mode

### Security Considerations

**For Production Deployment:**
1. Replace mock authentication with real JWT implementation
2. Implement proper password hashing
3. Use HTTPS for all communications
4. Add CSRF protection
5. Implement rate limiting on API endpoints
6. Add proper error logging and monitoring
7. Store tokens securely (HttpOnly cookies recommended)
8. Implement refresh token mechanism

---

## 📦 Dependencies

### Core Dependencies
```json
{
  "@angular/animations": "^18.x.x",
  "@angular/common": "^18.x.x",
  "@angular/compiler": "^18.x.x",
  "@angular/core": "^18.x.x",
  "@angular/forms": "^18.x.x",
  "@angular/platform-browser": "^18.x.x",
  "@angular/platform-browser-dynamic": "^18.x.x",
  "@angular/router": "^18.x.x",
  "@angular/service-worker": "^18.x.x",
  "@angular/cdk": "^18.x.x",
  "rxjs": "^7.x.x",
  "tslib": "^2.x.x",
  "zone.js": "^0.14.x"
}
```

### Dev Dependencies
```json
{
  "@angular-devkit/build-angular": "^18.x.x",
  "@angular/cli": "^18.x.x",
  "@angular/compiler-cli": "^18.x.x",
  "typescript": "~5.5.x"
}
```

---

## 🐛 Known Issues & Troubleshooting

### Issue: Module Not Found Errors
**Solution:** 
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Drag and Drop Not Working
**Solution:** Ensure `@angular/cdk` is installed:
```bash
npm install @angular/cdk
```

### Issue: Service Worker Not Registering
**Solution:** Service Workers only work in production builds over HTTPS or localhost

### Issue: Theme Not Persisting
**Solution:** Check browser localStorage is enabled and not blocked

### Issue: Auto-Logout Not Working
**Solution:** Verify user is logged in and activity events are being captured

### Issue: Routes Not Lazy Loading
**Solution:** Check module imports and ensure loadChildren syntax is correct

---

## 📚 Code Standards & Best Practices

### Followed in This Project:
- ✅ **Single Responsibility Principle:** Each service/component has one job
- ✅ **Lazy Loading:** All feature modules load on demand
- ✅ **Reactive Programming:** RxJS observables throughout
- ✅ **Type Safety:** Full TypeScript typing with interfaces
- ✅ **Error Handling:** Centralized via interceptors
- ✅ **Code Reusability:** Shared services and components
- ✅ **Separation of Concerns:** Clear architecture with core/shared/features
- ✅ **Responsive Design:** Mobile-first approach
- ✅ **Accessibility:** Semantic HTML and ARIA labels
- ✅ **Performance:** Change detection optimization, lazy loading

### Code Style:
- **Naming Conventions:** kebab-case for files, PascalCase for classes
- **Formatting:** 2 spaces indentation, consistent spacing
- **Comments:** Inline comments for complex logic
- **File Organization:** Related files grouped together

---

## 🚀 Deployment Guide

### Deploy to Production Server

1. **Build the application:**
   ```bash
   ng build --configuration production
   ```

2. **Output location:**
   `dist/employee-performance-management/browser/`

3. **Server Requirements:**
   - Static file server (Nginx, Apache, IIS)
   - HTTPS enabled (for Service Workers)
   - URL rewriting to index.html (for Angular routing)

### Nginx Configuration Example:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    root /path/to/dist/employee-performance-management/browser;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Enable gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml text/javascript;
}
```

### Deploy to Firebase Hosting:
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### Deploy to Netlify:
1. Connect your Git repository
2. Build command: `ng build --configuration production`
3. Publish directory: `dist/employee-performance-management/browser`

---

## 📞 Support & Contact

### For Questions or Issues:
- Check this documentation first
- Review the code comments in key files
- Test with mock data before connecting to real API
- Check browser console for error messages

### Key Files to Review:
- **Architecture:** `app.routes.ts`, `app.config.ts`
- **Authentication:** `auth.service.ts`, `auth.guard.ts`
- **API Calls:** `api.service.ts`
- **Models:** `user.model.ts`
- **Styling:** `styles.css` (global), component CSS files

---

## 🎓 Learning Resources

If you want to understand the concepts used:
- **Angular Official Docs:** https://angular.dev
- **Reactive Forms:** https://angular.dev/guide/forms/reactive-forms
- **RxJS:** https://rxjs.dev
- **Angular CDK:** https://material.angular.io/cdk
- **PWA:** https://web.dev/progressive-web-apps/

---

## ✅ Project Completion Checklist

Before considering the project complete, verify:
- [ ] All dependencies installed successfully
- [ ] Application runs without errors (`ng serve`)
- [ ] All three roles can log in
- [ ] All feature modules accessible by appropriate roles
- [ ] Theme switching works on all pages
- [ ] Auto-logout functionality works
- [ ] Drag-and-drop works in training report
- [ ] Forms validate correctly
- [ ] Responsive design works on different screen sizes
- [ ] Mock data returns expected results
- [ ] No console errors in browser
- [ ] Production build succeeds (`ng build`)

---

## 📝 Final Notes

This project demonstrates a **production-grade Angular application** with enterprise-level features. It showcases:
- Advanced routing with guards
- State management with services
- Complex form handling
- Real-time updates
- Offline functionality
- Responsive design
- Security best practices

The codebase is well-structured, documented, and ready for extension. Mock data can easily be replaced with real API calls by updating the service layer.

**Estimated Development Time:** 40-60 hours
**Lines of Code:** ~5,000+
**Components:** 12+
**Services:** 7+
**Modules:** 8

---

## 🎉 Conclusion

Thank you for reviewing this project! The Employee Performance Management System is a comprehensive demonstration of Angular capabilities and modern web development practices. 

Feel free to explore, modify, and extend this application. All code is written with clarity and maintainability in mind.

**Happy Coding!** 🚀
