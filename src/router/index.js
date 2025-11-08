import { createRouter, createWebHistory } from 'vue-router';

// 1. Import Page Components
import AdminDashboard from '../pages/AdminDashboard.vue';
import UserManagement from '../pages/UserManagement.vue';
import ClassManagement from '../pages/ClassManagement.vue';
import Gradebook from '../pages/Gradebook.vue';
import AttendanceTracker from '../pages/AttendanceTracker.vue';
import ProfileSettings from '../pages/ProfileSettings.vue';
import NotFound from '../pages/NotFound.vue';

// 2. Define Routes
const routes = [
  { path: '/', redirect: '/dashboard' },
  { path: '/dashboard', name: 'Dashboard', component: AdminDashboard },

  // Core System Routes
  { path: '/users', name: 'UserManagement', component: UserManagement },
  { path: '/classes', name: 'ClassManagement', component: ClassManagement },
  { path: '/grades', name: 'Gradebook', component: Gradebook },
  { path: '/attendance', name: 'AttendanceTracker', component: AttendanceTracker },

  // Utility Routes
  { path: '/settings', name: 'Settings', component: ProfileSettings },

  // Catch-all 404 Route
  { path: '/:catchAll(.*)', name: 'NotFound', component: NotFound },
];

// 3. Create Router Instance
const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
