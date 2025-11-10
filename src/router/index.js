import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import AuthLayout from '@/layouts/AuthLayout.vue'
import AdminLayout from '@/layouts/AdminLayout.vue'
import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegisterView.vue'
import DashboardView from '@/views/DashboardView.vue'
import Roles from '@/views/Roles.vue'
import Permission from '@/views/Permission.vue'
import RolePermission from '@/views/RolePermission.vue'
import UserRole from '@/views/UserRole.vue'
import UserPermission from '@/views/UserPermission.vue'
import UserProfileView from '@/views/UserProfileView.vue'
import UserList from '@/views/UserList.vue'
import ChangePassword from '@/views/ChangePassword.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    { 
      path: '/',
      component: AuthLayout,
      children: [
        {
          path: 'login',
          name: 'login',
          component: LoginView
        },
        { 
          path: 'register', 
          name: 'register', 
          component: RegisterView 
        },
        { 
          path: 'user/change-password', 
          name: 'changePassword', 
          component: ChangePassword 
        },
      ]
    },
    { 
      path: '/',
      component: AdminLayout,
      children: [
        {
          path: 'dashboard',
          name: 'dashboard',
          component: DashboardView,
          meta: { permission: 'dashboard-view' }
        },
        {
          path: 'user/profile',
          name: 'userProfile',
          component: UserProfileView,
          //meta: { permission: 'user-profile-view' }
        },
        {
          path: 'roles',
          name: 'roles',
          component: Roles,
          meta: { permission: 'role-view' }
        },
        { 
          path: 'permissions', 
          name: 'permissions', 
          component: Permission,
          meta: { permission: 'permission-view' }
        },
        { 
          path: 'rolePermission', 
          name: 'rolePermission', 
          component: RolePermission,
          meta: { permission: 'role-permission-view' }
        },
        { 
          path: 'user/userRole', 
          name: 'userRole', 
          component: UserRole,
          meta: { permission: 'user-role-view' }
        },
        { 
          path: 'user/userPermission', 
          name: 'userPermission', 
          component: UserPermission,
          meta: { permission: 'user-permission-view' }
        },
        { 
          path: 'user/list', 
          name: 'useralist', 
          component: UserList,
          meta: { permission: 'user-view' }
        },
      ]
    },


  ],
})

router.beforeEach((to, from, next) => {
  const auth = useAuthStore()
 //console.log('to', to)
  // Redirect to login if not logged in and trying to access protected routes
  if (to.path.startsWith('/dashboard') && !auth.token) {
    console.log('tokenAA-', auth.token)
    return next('/login')
  }
  //if user created by admin then he can change password
  if (to.path.startsWith('/dashboard') && (auth.user_status === '0')) {
    console.log('change-password:-', auth.user_status)
    return next('/user/change-password')
  }

  if (to.path.startsWith('/user/change-password') && (auth.user_status === '1')) {
    return next('/dashboard')
  }

  if (to.path !== '/login' && !auth.token && to.path !== '/register') {
    return next('/login')
  }
  //redirect dashboard if user already loggedIn..
  if (to.path == '/login' && auth.token) {
    return next('/dashboard')
  }

  // Permission-based access control
  if (to.meta.permission && !auth.hasPermission(to.meta.permission)) {
    console.log('permission', to.meta.permission)
    alert('Access denied: You do not have permission for this page.')

    // Redirect unauthorized users to user-profile page instead
    //return next('/user/profile')
  }

  next()
})


export default router
