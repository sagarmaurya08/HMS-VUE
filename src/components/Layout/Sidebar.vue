<template>
    <aside class="app-sidebar bg-body-secondary shadow" data-bs-theme="dark">
        <!--begin::Sidebar Brand-->
        <div class="sidebar-brand">
          <!--begin::Brand Link-->
          <a href="#" class="brand-link">
            <!--begin::Brand Image-->
            <img
              src="@/assets/adminLTE/img/AdminLTELogo.png"
              alt="AdminLTE Logo"
              class="brand-image opacity-75 shadow"
            />
            <!--end::Brand Image-->
            <!--begin::Brand Text-->
            <span class="brand-text fw-light">AdminLTE 4</span>
            <!--end::Brand Text-->
          </a>
          <!--end::Brand Link-->
        </div>
        <!--end::Sidebar Brand-->
        <!--begin::Sidebar Wrapper-->
        <div class="sidebar-wrapper">
          <nav class="mt-2">
            <!--begin::Sidebar Menu-->
            <ul
              class="nav sidebar-menu flex-column"
              data-lte-toggle="treeview"
              role="navigation"
              aria-label="Main navigation"
              data-accordion="false"
              id="navigation"
            >
              <li class="nav-item" :class="{ 'menu-open': isMenuOpen('/dashboard').value }">
                <RouterLink 
                  to="/dashboard" 
                  class="nav-link"
                >
                  <i class="nav-icon bi bi-speedometer"></i>
                  <p>Dashboard</p>
                </RouterLink>
              </li>
              <li class="nav-item" :class="{ 'menu-open': isMenuOpen('/permissions').value }">
                <RouterLink 
                  to="/permissions" 
                  class="nav-link"
                >
                  <i class="nav-icon bi bi-shield-lock-fill"></i>
                  <p>Permissions</p>
                </RouterLink>
              </li>
              <li class="nav-item" :class="{ 'menu-open': isMenuOpen('/roles').value }">
                <RouterLink 
                  to="/roles" 
                  class="nav-link" 
                >
                  <i class="nav-icon bi bi-person-badge-fill"></i>
                  <p>Roles</p>
                </RouterLink>
              </li>

              <li class="nav-item" :class="{ 'menu-open': isMenuOpen('/rolePermission').value }">
                <RouterLink 
                  to="/rolePermission" 
                  class="nav-link" 
                >
                  <!-- <i class="nav-icon bi bi-box-seam-fill"></i> -->
                  <i class="nav-icon bi bi-diagram-3-fill"></i>
                  <p>Role Permission</p>
                </RouterLink>
              </li>

              <li class="nav-item" :class="{ 'menu-open': isMenuOpen('/user').value }">
                <a href="#" class="nav-link" :class="{ active: isMenuOpen('/user').value }">
                  <i class="nav-icon bi bi-person-fill"></i>
                  <p>
                    User 
                    <i class="nav-arrow bi bi-chevron-right"></i>
                  </p>
                </a>
                <ul class="nav nav-treeview" >
                  <li class="nav-item">
                    <RouterLink 
                      to="/user/userRole" 
                      class="nav-link" 
                      :class="{ active: isActive('/user/userRole').value }"
                    >
                      <i class="nav-icon bi bi-circle"></i>
                      <p>User Role</p>
                    </RouterLink>
                  </li>
                  <li class="nav-item">
                    <RouterLink 
                      to="/user/userPermission" 
                      class="nav-link" 
                      :class="{ active: isActive('/user/userPermission').value }"
                    >
                      <i class="nav-icon bi bi-circle"></i>
                      <p>User Permission</p>
                    </RouterLink>
                  </li>
                  <li class="nav-item">
                    <RouterLink 
                      to="/user/list" 
                      class="nav-link"
                      :class="{ active: isActive('/user/list').value }"
                    >
                      <i class="nav-icon bi bi-circle"></i>
                      <p>User List</p>
                    </RouterLink>
                  </li>
                  <li class="nav-item">
                    <RouterLink 
                      to="/user/profile" 
                      class="nav-link"
                      :class="{ active: isActive('/user/profile').value }"
                    >
                      <i class="nav-icon bi bi-circle"></i>
                      <p>User Profile</p>
                    </RouterLink>
                  </li>
                </ul>
              </li>

            </ul>
            <!--end::Sidebar Menu-->
          </nav>
        </div>
        <!--end::Sidebar Wrapper-->
    </aside>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { computed, onMounted } from 'vue'

//const user = JSON.parse(localStorage.getItem('loggedInUser') || '{}')

const route = useRoute()

// Active single link
const isActive = (path) => computed(() => route.path === path)

// Open parent menu if any child matches
const isMenuOpen = (prefix) => computed(() => route.path.startsWith(prefix))

</script>




