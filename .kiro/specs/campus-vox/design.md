# CampusVox Design Document

## Overview

CampusVox is a comprehensive digital suggestion box system for campus environments, consisting of an Android mobile application, a backend REST API, an AI-powered validation service, and a web-based administrative dashboard. The system enables students and faculty to submit suggestions and reports, which are automatically categorized by urgency using AI services, and allows administrators to manage and respond to submissions efficiently.

### System Goals

- Provide an accessible, mobile-first interface for campus community members to voice concerns and suggestions
- Automatically prioritize submissions using AI-based urgency classification
- Enable efficient administrative workflow through a centralized dashboard
- Maintain user privacy with optional anonymous submissions
- Ensure reliable operation with offline capabilities and robust error handling
- Scale to support multiple campuses with thousands of concurrent users

### Key Features

1. **Gmail-based Authentication**: Secure, familiar login experience using existing campus Gmail accounts
2. **AI-Powered Urgency Classification**: Automatic categorization using Gemini API with Groq fallback
3. **Tracking System**: Unique codes for submission monitoring and reference
4. **Anonymous Submissions**: Privacy-preserving option for sensitive reports
5. **Offline Support**: Draft creation and local storage when connectivity is unavailable
6. **Real-time Notifications**: Push notifications for status updates and administrator responses
7. **Administrative Dashboard**: Web interface for submission management, filtering, and response
8. **Rate Limiting**: Spam prevention through submission frequency controls

## Architecture

### High-Level System Architecture

```mermaid
graph TB
    subgraph "Client Layer"
        A[Mobile App (React Native)]
        B[Admin Web Dashboard]
    end
    
    subgraph "API Gateway Layer"49ik3
        C[Backend REST API]
        D[Rate Limiter]
    end
    
    subgraph "Service Layer"
        E[Authentication Service]
        F[Submission Service]
        G[AI Validator Service]
        H[Notification Service]
    end
    
    subgraph "External Services"
        I[Gmail OAuth]
        J[Gemini API]
        K[Groq API]
        L[Firebase Cloud Messaging]
    end
    
    subgraph "Data Layer"
        M[(MongoDB Database)]
        N[Redis Cache]
    end
    
    A -->|HTTPS| C
    B -->|HTTPS| C
    C --> D
    D --> E
    D --> F
    D --> H
    F --> G
    E -->|OAuth| I
    G -->|Primary| J
    G -->|Fallback| K
    H --> L
    E --> M
    F --> M
    H --> M
    F --> N
    E --> N
```

### Technology Stack

#### Mobile Application (React Native / Expo)
- **Language**: TypeScript
- **Target OS**: iOS 13+ / Android 7.0+
- **Architecture**: Context API / Zustand for state management
- **UI Framework**: React Native Paper / Tailwind (NativeWind) for modern, declarative UI
- **Networking**: Axios for REST API communication
- **Local Storage**: AsyncStorage / Expo SQLite for offline data
- **Authentication**: Expo AuthSession / Google Sign-In
- **Push Notifications**: Expo Notifications / Firebase Cloud Messaging (FCM)
- **Image Loading**: Expo Image
- **Async Operations**: Promises / Async-Await

#### Backend API
- **Language**: Node.js with TypeScript
- **Framework**: Express.js for REST API
- **Runtime**: Node.js 20 LTS
- **Authentication**: Passport.js with Google OAuth 2.0 strategy
- **Validation**: Joi for request validation
- **API Documentation**: OpenAPI 3.0 (Swagger)
- **Rate Limiting**: express-rate-limit with Redis store
- **Security**: Helmet.js for HTTP headers, bcrypt for token hashing

#### AI Services
- **Primary**: Google Gemini API (gemini-1.5-flash for speed and cost efficiency)
- **Fallback**: Groq API (llama-3.1-70b-versatile for reliability)
- **Integration**: Direct REST API calls with retry logic
- **Timeout**: 10 seconds per request with circuit breaker pattern

#### Database
- **Primary Database**: MongoDB 6.0+
  - Document-based storage for flexible schema evolution
  - Scalability and high performance for hierarchical data
  - Full-text search capabilities
  - Robust indexing and query optimization
- **Cache Layer**: Redis 7
  - Session storage
  - Rate limiting counters
  - Frequently accessed submission data
  - Real-time statistics

#### Admin Dashboard
- **Framework**: React 18 with TypeScript
- **UI Library**: Material-UI (MUI) for professional, accessible components
- **State Management**: React Query for server state, Zustand for client state
- **Routing**: React Router v6
- **Forms**: React Hook Form with Zod validation
- **Charts**: Recharts for statistics visualization
- **Authentication**: JWT tokens with refresh mechanism

#### Infrastructure & Deployment
- **Cloud Platform**: Google Cloud Platform (GCP)
  - Cloud Run for containerized backend (auto-scaling)
  - MongoDB Atlas (managed, automated backups)
  - Memorystore for Redis
  - Cloud Storage for backups and logs
- **Containerization**: Docker with multi-stage builds
- **CI/CD**: GitHub Actions
  - Automated testing on pull requests
  - Automated deployment to staging and production
- **Monitoring**: Google Cloud Monitoring + Logging
- **CDN**: Cloud CDN for admin dashboard static assets


### Implementation Phases

The development is structured into 6 phases, each with clear deliverables and validation checkpoints against the requirements.

#### Phase 1: Foundation & Authentication (Weeks 1-2)

**Deliverables:**
- Backend API skeleton with Express.js and TypeScript
- MongoDB database collections and indexes
- Gmail OAuth integration (backend + Mobile App)
- React Native app skeleton with Expo
- Loading screen with connectivity check
- Basic error handling framework

**Validation Checkpoint 1:**
- ✓ Requirement 1: User can log in with Gmail and session persists
- ✓ Requirement 2: Loading screen checks connectivity and retries every 5 seconds
- ✓ Requirement 10: Authentication tokens stored securely with Expo SecureStore
- ✓ Requirement 18: Backend API uses HTTPS and validates tokens
- ✓ Requirement 19: Database schema created with proper indexes

**Testing:**
- Unit tests for authentication service
- Integration tests for OAuth flow
- UI tests for loading screen and login flow
- Security audit of token storage

#### Phase 2: Core Submission System (Weeks 3-4)

**Deliverables:**
- Submission creation API endpoint
- Submission form UI in Mobile app
- Form validation (minimum 10 characters, required fields)
- Tracking code generation system
- Local storage with Room database
- Submission history view in app

**Validation Checkpoint 2:**
- ✓ Requirement 3: Users can create submissions with validation
- ✓ Requirement 5: Unique tracking codes generated (8+ alphanumeric characters)
- ✓ Requirement 6: Users can view submission history ordered by date
- ✓ Requirement 8: Data persists locally and syncs with server
- ✓ Requirement 18: API validates and sanitizes submission content

**Testing:**
- Property test: Tracking code uniqueness across all submissions
- Unit tests for form validation
- Integration tests for submission creation flow
- Database tests for data persistence

#### Phase 3: AI Urgency Classification (Weeks 5-6)

**Deliverables:**
- AI Validator service with Gemini integration
- Groq fallback implementation
- Circuit breaker pattern for AI service failures
- Urgency level assignment logic
- Default urgency handling for AI failures
- Confidence score calculation

**Validation Checkpoint 3:**
- ✓ Requirement 4: AI validates submissions within 10 seconds
- ✓ Requirement 4: Gemini used as primary, Groq as fallback
- ✓ Requirement 4: Four urgency levels (low, medium, high, critical)
- ✓ Requirement 21: AI classification follows defined criteria
- ✓ Requirement 21: Confidence scores provided, defaults to medium if <70%

**Testing:**
- Property test: All submissions receive urgency classification
- Unit tests for AI service integration
- Integration tests for fallback mechanism
- Load tests for 10-second timeout requirement

#### Phase 4: Admin Dashboard & Status Management (Weeks 7-9)

**Deliverables:**
- React admin dashboard with authentication
- Submission list view with filtering and search
- Status update interface (received, under_review, in_progress, resolved, closed)
- Administrator response system
- Statistics dashboard
- Anonymous submission handling

**Validation Checkpoint 4:**
- ✓ Requirement 11: Dashboard displays all submissions with filtering
- ✓ Requirement 11: Search by tracking code and keywords
- ✓ Requirement 11: Anonymous submissions don't reveal user identity
- ✓ Requirement 12: Status management with 5 states and timestamps
- ✓ Requirement 13: Administrators can add responses with timestamps

**Testing:**
- E2E tests for admin workflows
- Unit tests for filtering and search logic
- Security tests for admin authentication
- UI tests for dashboard components


#### Phase 5: Notifications & Rate Limiting (Weeks 10-11)

**Deliverables:**
- Firebase Cloud Messaging integration
- Push notification service for status updates
- Push notification service for admin responses
- Notification settings in Mobile app
- Rate limiter implementation with Redis
- Spam flagging in admin dashboard

**Validation Checkpoint 5:**
- ✓ Requirement 14: Notifications sent for status changes and responses
- ✓ Requirement 14: Notifications include tracking code and details
- ✓ Requirement 14: Tapping notification opens relevant submission
- ✓ Requirement 15: Rate limits enforced (10/day, 3/hour per user)
- ✓ Requirement 15: Anonymous submissions limited to 3/day per device
- ✓ Requirement 15: Spam flagging functionality

**Testing:**
- Integration tests for FCM delivery
- Unit tests for rate limiting logic
- Property test: Rate limits enforced for all users
- Load tests for notification service

#### Phase 6: Offline Support & Polish (Weeks 12-13)

**Deliverables:**
- Draft submission functionality
- Offline submission queue with auto-retry
- Anonymous submission support
- Visual branding with logo color extraction
- Comprehensive error messages
- Security hardening and penetration testing
- Performance optimization

**Validation Checkpoint 6:**
- ✓ Requirement 7: Logo used consistently with extracted color palette
- ✓ Requirement 9: Clear error messages for all failure scenarios
- ✓ Requirement 9: Input preserved on errors, local retry on network loss
- ✓ Requirement 16: Anonymous submissions with tracking codes
- ✓ Requirement 16: Anonymous tracking codes stored locally only
- ✓ Requirement 17: Draft submissions work offline
- ✓ Requirement 17: Offline access to synced history

**Testing:**
- E2E tests for offline scenarios
- UI tests for error message clarity
- Security penetration testing
- Performance testing under load
- Accessibility testing

### Cross-Phase Validation Strategy

After each phase, conduct a comprehensive validation session:

1. **Requirements Traceability Matrix Review**: Verify all requirements in the phase are implemented
2. **Automated Test Suite**: Run full test suite (unit, integration, E2E)
3. **Manual QA Testing**: Test user flows on physical Android/iOS devices
4. **Security Review**: Check for vulnerabilities introduced in the phase
5. **Performance Benchmarking**: Measure API response times and app performance
6. **Stakeholder Demo**: Present working features to campus administrators
7. **Documentation Update**: Update API docs and user guides

### Final Validation (Week 14)

Before production deployment, validate ALL requirements:

- Run complete automated test suite (target: 90%+ code coverage)
- Conduct user acceptance testing with campus community members
- Perform load testing (simulate 1000 concurrent users)
- Security audit by third party
- Accessibility audit (WCAG 2.1 Level AA)
- Review all 21 requirements with stakeholders
- Disaster recovery drill (database restore, service failover)


## Components and Interfaces

### Mobile Application Components (React Native)

#### 1. Authentication Module
- **LoginScreen**: Gmail OAuth login interface
- **AuthenticationManager**: Handles OAuth flow and token management
- **SessionManager**: Maintains user session state
- **SecureStoreManager**: Securely stores authentication tokens

#### 2. Connectivity Module
- **LoadingScreen**: Initial screen with connectivity check
- **ConnectivityMonitor**: Observes network state changes
- **RetryScheduler**: Implements 5-second retry logic

#### 3. Submission Module
- **SubmissionFormScreen**: UI for creating submissions
- **SubmissionValidator**: Validates form inputs (10+ characters, required fields)
- **SubmissionRepository**: Manages local and remote submission data
- **DraftManager**: Handles offline draft creation and storage
- **TrackingCodeGenerator**: Generates unique alphanumeric codes

#### 4. History Module
- **SubmissionHistoryScreen**: Displays user's submissions
- **SubmissionDetailScreen**: Shows full submission details
- **HistoryRepository**: Retrieves and caches submission history

#### 5. Notification Module
- **FCMService**: Receives and processes push notifications
- **NotificationHandler**: Creates and displays notifications
- **NotificationSettingsScreen**: User preferences for notifications

#### 6. Offline Module
- **SyncManager**: Queues and syncs offline submissions
- **LocalDatabase**: Room database for offline storage
- **ConflictResolver**: Handles sync conflicts

#### 7. UI Theme Module
- **ThemeManager**: Extracts colors from logo and applies theme
- **ColorExtractor**: Analyzes logo image for color palette
- **BrandingComponents**: Reusable branded UI components

### Backend API Endpoints

#### Authentication Endpoints
```
POST /api/v1/auth/google
  Request: { idToken: string }
  Response: { accessToken: string, refreshToken: string, user: User }
  
POST /api/v1/auth/refresh
  Request: { refreshToken: string }
  Response: { accessToken: string }
  
POST /api/v1/auth/logout
  Request: { refreshToken: string }
  Response: { success: boolean }
```

#### Submission Endpoints
```
POST /api/v1/submissions
  Headers: Authorization: Bearer <token>
  Request: { 
    content: string,
    category: 'suggestion' | 'report',
    isAnonymous: boolean
  }
  Response: { 
    trackingCode: string,
    urgencyLevel: string,
    status: string,
    createdAt: string
  }

GET /api/v1/submissions
  Headers: Authorization: Bearer <token>
  Query: ?page=1&limit=20
  Response: { 
    submissions: Submission[],
    total: number,
    page: number
  }

GET /api/v1/submissions/:trackingCode
  Headers: Authorization: Bearer <token> (optional for anonymous)
  Response: Submission

GET /api/v1/submissions/anonymous/:trackingCode
  Response: Submission (without user info)
```

#### Admin Endpoints
```
GET /api/v1/admin/submissions
  Headers: Authorization: Bearer <admin-token>
  Query: ?urgency=high&status=received&search=keyword&page=1
  Response: { 
    submissions: Submission[],
    total: number,
    statistics: Statistics
  }

PATCH /api/v1/admin/submissions/:id/status
  Headers: Authorization: Bearer <admin-token>
  Request: { 
    status: string,
    comment: string
  }
  Response: Submission

POST /api/v1/admin/submissions/:id/responses
  Headers: Authorization: Bearer <admin-token>
  Request: { 
    content: string
  }
  Response: Response

POST /api/v1/admin/submissions/:id/spam
  Headers: Authorization: Bearer <admin-token>
  Response: { success: boolean }
```

#### Health & Monitoring Endpoints
```
GET /api/v1/health
  Response: { 
    status: 'healthy' | 'degraded',
    services: {
      database: boolean,
      redis: boolean,
      gemini: boolean,
      groq: boolean
    }
  }
```


### AI Validator Service Interface

```typescript
interface AIValidatorService {
  validateSubmission(content: string, category: string): Promise<ValidationResult>
}

interface ValidationResult {
  urgencyLevel: 'low' | 'medium' | 'high' | 'critical'
  confidence: number // 0-100
  reasoning: string
  service: 'gemini' | 'groq' | 'default'
}

// Implementation uses circuit breaker pattern
class AIValidator implements AIValidatorService {
  private geminiClient: GeminiClient
  private groqClient: GroqClient
  private circuitBreaker: CircuitBreaker
  
  async validateSubmission(content: string, category: string): Promise<ValidationResult> {
    try {
      // Try Gemini first with 10s timeout
      return await this.circuitBreaker.execute(
        () => this.geminiClient.classify(content, category),
        { timeout: 10000 }
      )
    } catch (error) {
      // Fallback to Groq
      try {
        return await this.groqClient.classify(content, category)
      } catch (fallbackError) {
        // Return default classification
        return {
          urgencyLevel: 'medium',
          confidence: 0,
          reasoning: 'AI services unavailable',
          service: 'default'
        }
      }
    }
  }
}
```

### Notification Service Interface

```typescript
interface NotificationService {
  sendStatusUpdate(userId: string, submission: Submission): Promise<void>
  sendAdminResponse(userId: string, submission: Submission, response: Response): Promise<void>
}

interface FCMPayload {
  notification: {
    title: string
    body: string
  }
  data: {
    type: 'status_update' | 'admin_response'
    trackingCode: string
    submissionId: string
  }
}
```

## Data Models

### User Account
```typescript
interface User {
  id: string                    // UUID
  email: string                 // Gmail address
  name: string                  // From Google profile
  profilePicture?: string       // From Google profile
  createdAt: Date
  lastLoginAt: Date
  notificationsEnabled: boolean
}
```

### Submission
```typescript
interface Submission {
  id: string                    // UUID
  trackingCode: string          // 8+ alphanumeric characters
  userId?: string               // NULL for anonymous submissions
  content: string               // Minimum 10 characters
  category: 'suggestion' | 'report'
  urgencyLevel: 'low' | 'medium' | 'high' | 'critical'
  urgencyConfidence: number     // 0-100
  status: 'received' | 'under_review' | 'in_progress' | 'resolved' | 'closed'
  isAnonymous: boolean
  isSpam: boolean
  createdAt: Date
  updatedAt: Date
  aiService: 'gemini' | 'groq' | 'default'
}
```

### Status History
```typescript
interface StatusHistory {
  id: string                    // UUID
  submissionId: string          // Foreign key
  adminId: string               // Foreign key
  previousStatus: string
  newStatus: string
  comment?: string
  createdAt: Date
}
```

### Admin Response
```typescript
interface AdminResponse {
  id: string                    // UUID
  submissionId: string          // Foreign key
  adminId: string               // Foreign key
  content: string
  createdAt: Date
}
```

### Administrator
```typescript
interface Administrator {
  id: string                    // UUID
  email: string
  name: string
  role: 'admin' | 'super_admin'
  createdAt: Date
  lastLoginAt: Date
}
```

### Rate Limit Counter
```typescript
interface RateLimitCounter {
  key: string                   // userId or deviceId
  hourlyCount: number
  dailyCount: number
  hourlyResetAt: Date
  dailyResetAt: Date
}
```

### Database Collections (MongoDB)

```javascript
// Data Models defined via Mongoose or Typegoose

// Users Collection
{
  _id: ObjectId,
  email: { type: String, unique: true, required: true },
  name: { type: String, required: true },
  profile_picture: String,
  notifications_enabled: { type: Boolean, default: true },
  created_at: { type: Date, default: Date.now },
  last_login_at: { type: Date, default: Date.now }
}

// Administrators Collection
{
  _id: ObjectId,
  email: { type: String, unique: true, required: true },
  name: { type: String, required: true },
  role: { type: String, enum: ['admin', 'super_admin'], default: 'admin' },
  created_at: { type: Date, default: Date.now },
  last_login_at: { type: Date, default: Date.now }
}

// Submissions Collection
{
  _id: ObjectId,
  tracking_code: { type: String, unique: true, required: true },
  user_id: { type: ObjectId, ref: 'User', default: null }, // Null for anonymous
  content: { type: String, required: true },
  category: { type: String, enum: ['suggestion', 'report'], required: true },
  urgency_level: { type: String, enum: ['low', 'medium', 'high', 'critical'], required: true },
  urgency_confidence: { type: Number, min: 0, max: 100 },
  status: { type: String, enum: ['received', 'under_review', 'in_progress', 'resolved', 'closed'], default: 'received' },
  is_anonymous: { type: Boolean, default: false },
  is_spam: { type: Boolean, default: false },
  ai_service: String,
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
}
// Indexes: tracking_code (unique), user_id, status, urgency_level, content (text index)

// Status History Collection
{
  _id: ObjectId,
  submission_id: { type: ObjectId, ref: 'Submission', required: true },
  admin_id: { type: ObjectId, ref: 'Administrator', default: null },
  previous_status: String,
  new_status: String,
  comment: String,
  created_at: { type: Date, default: Date.now }
}

// Admin Responses Collection
{
  _id: ObjectId,
  submission_id: { type: ObjectId, ref: 'Submission', required: true },
  admin_id: { type: ObjectId, ref: 'Administrator', default: null },
  content: { type: String, required: true },
  created_at: { type: Date, default: Date.now }
}


```
```

