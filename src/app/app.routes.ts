import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () =>
      import('./components/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'user/login',
    loadComponent: () =>
      import('./components/user-login/user-login.component').then(m => m.UserLoginComponent)
  },
  {
    path: 'user/signup',
    loadComponent: () =>
      import('./components/user-signup/user-signup.component').then(m => m.UserSignupComponent)
  },
  {
    path: 'user/home',
    loadComponent: () =>
      import('./components/user-home/user-home.component').then(m => m.UserHomeComponent),
    canActivate: [authGuard]
  },
  {
    path: 'user/my-queue',
    loadComponent: () =>
      import('./components/user-my-queue/user-my-queue.component').then(m => m.UserMyQueueComponent),
    canActivate: [authGuard]
  },
  {
    path: 'user/profile',
    loadComponent: () =>
      import('./components/user-profile/user-profile.component').then(m => m.UserProfileComponent),
    canActivate: [authGuard]
  },
  {
    path: 'user/guide',
    loadComponent: () =>
      import('./components/user-guide/user-guide.component').then(m => m.UserGuideComponent),
    canActivate: [authGuard]
  },
  {
    path: 'user/help',
    loadComponent: () =>
      import('./components/user-help/user-help.component').then(m => m.UserHelpComponent),
    canActivate: [authGuard]
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard]
  },
  {
    path: 'queue-management',
    loadComponent: () =>
      import('./components/queue-management/queue-management.component').then(m => m.QueueManagementComponent),
    canActivate: [authGuard]
  },
  {
    path: 'queue-history',
    loadComponent: () =>
      import('./components/queue-history/queue-history.component').then(m => m.QueueHistoryComponent),
    canActivate: [authGuard]
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./components/profile/profile.component').then(m => m.ProfileComponent),
    canActivate: [authGuard]
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./components/settings/settings.component').then(m => m.SettingsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./components/about/about.component').then(m => m.AboutComponent),
    canActivate: [authGuard]
  },
  {
    path: 'help-support',
    loadComponent: () =>
      import('./components/help-support/help-support.component').then(m => m.HelpSupportComponent),
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: '/login' }
];