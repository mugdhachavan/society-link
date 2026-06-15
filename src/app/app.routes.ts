import { Routes } from '@angular/router';

import { ExplorePageComponent } from './auth/pages/explore-page/explore-page';
import { ForgotPasswordPageComponent } from './auth/pages/forgot-password-page/forgot-password-page';
import { InterestSelectionPageComponent } from './auth/pages/interest-selection-page/interest-selection-page';
import { JoinSocietyOptionPageComponent } from './auth/pages/join-society-option-page/join-society-option-page';
import { LandingPageComponent } from './auth/pages/landing-page/landing-page';
import { LoginPageComponent } from './auth/pages/login-page/login-page';
import { OnboardingStepperPageComponent } from './auth/pages/onboarding-stepper-page/onboarding-stepper-page';
import { OtpVerificationPageComponent } from './auth/pages/otp-verification-page/otp-verification-page';
import { ProfileSetupPageComponent } from './auth/pages/profile-setup-page/profile-setup-page';
import { RegisterPageComponent } from './auth/pages/register-page/register-page';
import { RoleSelectionPageComponent } from './auth/pages/role-selection-page/role-selection-page';
import { HomeFeedComponent } from './feed/pages/home-feed/home-feed';
import { ActivityMatchingComponent } from './activity-matching/pages/activity-matching/activity-matching';
import { LocalHelpComponent } from './local-help/pages/local-help/local-help';
import { BusinessListingComponent } from './business/pages/business-listing/business-listing';
import { BusinessDetailComponent } from './business/pages/business-detail/business-detail';
import { BusinessOwnerDashboardComponent } from './business/pages/business-owner-dashboard/business-owner-dashboard';
import { BusinessProfileFormComponent } from './business/pages/business-profile-form/business-profile-form';
import { BusinessOffersComponent } from './business/pages/business-offers/business-offers';
import { BusinessEnquiriesComponent } from './business/pages/business-enquiries/business-enquiries';
import { BusinessReviewsComponent } from './business/pages/business-reviews/business-reviews';
import { BusinessAnalyticsComponent } from './business/pages/business-analytics/business-analytics';
import { SocietyListingComponent } from './society/pages/society-listing/society-listing';
import { SocietyDashboardComponent } from './society/pages/society-dashboard/society-dashboard';
import { SocietyAdminDashboardPageComponent } from './society/pages/society-admin-dashboard/society-admin-dashboard';
import { SocietyAdminAnnouncementsPageComponent } from './society/pages/society-admin-announcements/society-admin-announcements';
import { SocietyAdminMembersPageComponent } from './society/pages/society-admin-members/society-admin-members';
import { SocietyAdminPollsPageComponent } from './society/pages/society-admin-polls/society-admin-polls';
import { SocietyAdminComplaintsPageComponent } from './society/pages/society-admin-complaints/society-admin-complaints';
import { SocietyAdminEventsPageComponent } from './society/pages/society-admin-events/society-admin-events';
import { SocietyAdminVerificationPageComponent } from './society/pages/society-admin-verification/society-admin-verification';
import { AlertsComponent } from './alerts/pages/alerts/alerts';
import { EventsComponent } from './events/pages/events/events';
import { MarketplaceComponent } from './marketplace/pages/marketplace/marketplace';
import { ItemDetailComponent } from './marketplace/pages/item-detail/item-detail';
import { MessagesComponent } from './messages/pages/messages/messages';
import { NotificationsComponent } from './notifications/pages/notifications/notifications';
import { ProfileComponent } from './profile/pages/profile/profile';
import { AdminDashboardComponent } from './admin/pages/admin-dashboard/admin-dashboard';
import { UserManagementComponent } from './admin/pages/user-management/user-management';
import { BusinessVerificationComponent } from './admin/pages/business-verification/business-verification';
import { SocietyVerificationComponent } from './admin/pages/society-verification/society-verification';
import { ReportManagementComponent } from './admin/pages/report-management/report-management';
import { PostModerationComponent } from './admin/pages/post-moderation/post-moderation';
import { AdminAnalyticsComponent } from './admin/pages/admin-analytics/admin-analytics';
import { CategoryManagementComponent } from './admin/pages/category-management/category-management';
import { BlockedUsersComponent } from './admin/pages/blocked-users/blocked-users';
import { MainLayoutComponent } from './layout/main-layout/main-layout';
import { AppPageComponent } from './layout/pages/app-page/app-page';
import { SettingsComponent } from './settings/pages/settings/settings';

export const routes: Routes = [
  { path: '', component: LandingPageComponent, title: 'SocietyLink' },
  { path: 'explore', component: ExplorePageComponent, title: 'Explore Nearby' },

  { path: 'login', component: LoginPageComponent, title: 'Login' },
  { path: 'register', component: RegisterPageComponent, title: 'Register' },
  {
    path: 'forgot-password',
    component: ForgotPasswordPageComponent,
    title: 'Forgot Password'
  },
  { path: 'otp', component: OtpVerificationPageComponent, title: 'OTP Verification' },
  { path: 'role', component: RoleSelectionPageComponent, title: 'Select Role' },

  { path: 'onboarding', component: OnboardingStepperPageComponent, title: 'Onboarding' },
  { path: 'profile-setup', component: ProfileSetupPageComponent, title: 'Profile Setup' },
  { path: 'interests', component: InterestSelectionPageComponent, title: 'Interests' },
  { path: 'join-society', component: JoinSocietyOptionPageComponent, title: 'Join Society' },

  {
    path: 'app',
    component: MainLayoutComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'feed' },
      {
        path: 'feed',
        component: HomeFeedComponent,
        title: 'Nearby Feed'
      },
      {
        path: 'activity-matching',
        component: ActivityMatchingComponent,
        title: 'Find Nearby Activity Partners'
      },
      {
        path: 'local-help',
        component: LocalHelpComponent,
        title: 'Local Help & Recommendations'
      },
      {
        path: 'businesses',
        component: BusinessListingComponent,
        title: 'Discover Local Businesses Near You'
      },
      {
        path: 'businesses/:id',
        component: BusinessDetailComponent,
        title: 'Business Details'
      },
      {
        path: 'societies',
        component: SocietyListingComponent,
        title: 'Join Your Society Group'
      },
      {
        path: 'societies/:id',
        component: SocietyDashboardComponent,
        title: 'Society Dashboard'
      },
      {
        path: 'alerts',
        component: AlertsComponent,
        title: 'Local Alerts'
      },
      {
        path: 'events',
        component: EventsComponent,
        data: { title: 'Events', subtitle: 'What’s happening nearby', icon: 'event' }
      },
      {
        path: 'marketplace',
        component: MarketplaceComponent,
        title: 'Local Marketplace'
      },
      {
        path: 'marketplace/:id',
        component: ItemDetailComponent,
        title: 'Item Details'
      },
      {
        path: 'messages',
        component: MessagesComponent,
        data: { title: 'Messages', subtitle: 'Chat with neighbours and vendors', icon: 'chat' }
      },
      {
        path: 'notifications',
        component: NotificationsComponent,
        data: { title: 'Notifications', subtitle: 'Updates that matter to you', icon: 'notifications' }
      },
      {
        path: 'profile',
        component: ProfileComponent,
        data: { title: 'Profile', subtitle: 'Your public profile and details', icon: 'person' }
      },
      {
        path: 'settings',
        component: SettingsComponent,
        data: { title: 'Settings', subtitle: 'Privacy and account settings', icon: 'settings' }
      },
      {
        path: 'business/dashboard',
        component: BusinessOwnerDashboardComponent,
        title: 'Business Owner Dashboard'
      },
      {
        path: 'business/profile',
        component: BusinessProfileFormComponent,
        title: 'Business Profile'
      },
      {
        path: 'business/offers',
        component: BusinessOffersComponent,
        data: { title: 'Offers', subtitle: 'Create and manage offers', icon: 'local_offer' }
      },
      {
        path: 'business/enquiries',
        component: BusinessEnquiriesComponent,
        data: { title: 'Enquiries', subtitle: 'Manage customer enquiries', icon: 'support_agent' }
      },
      {
        path: 'business/reviews',
        component: BusinessReviewsComponent,
        data: { title: 'Reviews', subtitle: 'Customer feedback and ratings', icon: 'star_rate' }
      },
      {
        path: 'business/analytics',
        component: BusinessAnalyticsComponent,
        data: { title: 'Analytics', subtitle: 'Insights and performance', icon: 'analytics' }
      },
      {
        path: 'society/dashboard',
        component: SocietyAdminDashboardPageComponent,
        data: { title: 'Society Dashboard', subtitle: 'Society overview', icon: 'dashboard' }
      },
      {
        path: 'society/announcements',
        component: SocietyAdminAnnouncementsPageComponent,
        data: { title: 'Announcements', subtitle: 'Publish society notices', icon: 'campaign' }
      },
      {
        path: 'society/members',
        component: SocietyAdminMembersPageComponent,
        data: { title: 'Members', subtitle: 'Manage society members', icon: 'groups' }
      },
      {
        path: 'society/polls',
        component: SocietyAdminPollsPageComponent,
        data: { title: 'Polls', subtitle: 'Run community polls', icon: 'poll' }
      },
      {
        path: 'society/complaints',
        component: SocietyAdminComplaintsPageComponent,
        data: { title: 'Complaints', subtitle: 'Track and resolve issues', icon: 'report_problem' }
      },
      {
        path: 'society/events',
        component: SocietyAdminEventsPageComponent,
        data: { title: 'Society Events', subtitle: 'Manage society events', icon: 'event' }
      },
      {
        path: 'society/verification',
        component: SocietyAdminVerificationPageComponent,
        data: { title: 'Verification Requests', subtitle: 'Approve residents', icon: 'fact_check' }
      },
      {
        path: 'admin/dashboard',
        component: AdminDashboardComponent,
        data: { title: 'Admin Dashboard', subtitle: 'System overview', icon: 'monitoring' }
      },
      {
        path: 'admin/users',
        component: UserManagementComponent,
        data: { title: 'User Management', subtitle: 'Manage user accounts', icon: 'manage_accounts' }
      },
      {
        path: 'admin/business-verification',
        component: BusinessVerificationComponent,
        data: { title: 'Business Verification', subtitle: 'Verify business accounts', icon: 'verified' }
      },
      {
        path: 'admin/society-verification',
        component: SocietyVerificationComponent,
        data: { title: 'Society Verification', subtitle: 'Verify societies', icon: 'verified_user' }
      },
      {
        path: 'admin/reports',
        component: ReportManagementComponent,
        data: { title: 'Reports', subtitle: 'Review reported content', icon: 'summarize' }
      },
      {
        path: 'admin/moderation',
        component: PostModerationComponent,
        data: { title: 'Moderation', subtitle: 'Moderate posts and users', icon: 'gavel' }
      },
      {
        path: 'admin/analytics',
        component: AdminAnalyticsComponent,
        data: { title: 'Analytics', subtitle: 'Platform analytics', icon: 'analytics' }
      },
      {
        path: 'admin/categories',
        component: CategoryManagementComponent,
        data: { title: 'Categories', subtitle: 'Manage categories', icon: 'category' }
      },
      {
        path: 'admin/blocked-users',
        component: BlockedUsersComponent,
        data: { title: 'Blocked Users', subtitle: 'Review and unblock users', icon: 'block' }
      }
    ]
  },

  { path: 'home', redirectTo: 'app/feed', pathMatch: 'full' },
  { path: '**', redirectTo: '' }
];
