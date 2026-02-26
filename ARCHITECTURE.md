# CampusVox Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         CampusVox System                         │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────┐         ┌──────────────────┐         ┌──────────────────┐
│   Mobile App     │         │   Backend API    │         │  Admin Dashboard │
│  (React Native)  │◄───────►│   (Node.js)      │◄───────►│     (React)      │
│   + Expo         │  HTTPS  │  + TypeScript    │  HTTPS  │  + TypeScript    │
└──────────────────┘         └──────────────────┘         └──────────────────┘
        │                             │                             │
        │                             │                             │
        ▼                             ▼                             ▼
┌──────────────────┐         ┌──────────────────┐         ┌──────────────────┐
│  Expo Go App     │         │   PostgreSQL     │         │   Web Browser    │
│  (iOS/Android)   │         │    Database      │         │                  │
└──────────────────┘         └──────────────────┘         └──────────────────┘
                                      │
                                      │
                             ┌────────┴────────┐
                             │                 │
                             ▼                 ▼
                    ┌──────────────┐  ┌──────────────┐
                    │    Redis     │  │   Firebase   │
                    │    Cache     │  │     FCM      │
                    └──────────────┘  └──────────────┘
                             │
                             │
                    ┌────────┴────────┐
                    │                 │
                    ▼                 ▼
           ┌──────────────┐  ┌──────────────┐
           │  Gemini API  │  │   Groq API   │
           │  (Primary)   │  │  (Fallback)  │
           └──────────────┘  └──────────────┘
```

## Mobile App Architecture (React Native + Expo)

```
┌─────────────────────────────────────────────────────────────────┐
│                         Mobile App (Expo)                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                    Presentation Layer                   │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │    │
│  │  │   Loading    │  │    Login     │  │  Submission  │ │    │
│  │  │   Screen     │  │   Screen     │  │    Form      │ │    │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │    │
│  │  │  Submission  │  │  Submission  │  │   Settings   │ │    │
│  │  │   History    │  │   Detail     │  │   Screen     │ │    │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │    │
│  └────────────────────────────────────────────────────────┘    │
│                              │                                   │
│                              ▼                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                     Context Layer                       │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │    │
│  │  │     Auth     │  │  Submission  │  │    Theme     │ │    │
│  │  │   Context    │  │   Context    │  │   Context    │ │    │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │    │
│  └────────────────────────────────────────────────────────┘    │
│                              │                                   │
│                              ▼                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                      Hooks Layer                        │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │    │
│  │  │     useAuth  │  │useConnectivity│ │useSubmission │ │    │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │    │
│  └────────────────────────────────────────────────────────┘    │
│                              │                                   │
│                              ▼                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                    Services Layer                       │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │    │
│  │  │     Auth     │  │  Submission  │  │ Notification │ │    │
│  │  │   Service    │  │   Service    │  │   Service    │ │    │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │    │
│  └────────────────────────────────────────────────────────┘    │
│                              │                                   │
│                              ▼                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                     Data Layer                          │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │    │
│  │  │  API Client  │  │ AsyncStorage │  │SecureStorage │ │    │
│  │  │   (Axios)    │  │   (Local)    │  │   (Tokens)   │ │    │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## Backend API Architecture (Node.js + TypeScript)

```
┌─────────────────────────────────────────────────────────────────┐
│                      Backend API (Express)                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                     Routes Layer                        │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │    │
│  │  │     Auth     │  │  Submission  │  │    Admin     │ │    │
│  │  │    Routes    │  │    Routes    │  │   Routes     │ │    │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │    │
│  └────────────────────────────────────────────────────────┘    │
│                              │                                   │
│                              ▼                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                   Middleware Layer                      │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │    │
│  │  │     Auth     │  │Rate Limiting │  │  Validation  │ │    │
│  │  │  Middleware  │  │  Middleware  │  │  Middleware  │ │    │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │    │
│  │  ┌──────────────┐  ┌──────────────┐                   │    │
│  │  │    Error     │  │   Security   │                   │    │
│  │  │   Handler    │  │   (Helmet)   │                   │    │
│  │  └──────────────┘  └──────────────┘                   │    │
│  └────────────────────────────────────────────────────────┘    │
│                              │                                   │
│                              ▼                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                    Services Layer                       │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │    │
│  │  │     User     │  │  Submission  │  │ AI Validator │ │    │
│  │  │   Service    │  │   Service    │  │   Service    │ │    │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │    │
│  │  ┌──────────────┐  ┌──────────────┐                   │    │
│  │  │ Notification │  │    Admin     │                   │    │
│  │  │   Service    │  │   Service    │                   │    │
│  │  └──────────────┘  └──────────────┘                   │    │
│  └────────────────────────────────────────────────────────┘    │
│                              │                                   │
│                              ▼                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                     Data Layer                          │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │    │
│  │  │  PostgreSQL  │  │    Redis     │  │   External   │ │    │
│  │  │   Database   │  │    Cache     │  │     APIs     │ │    │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. User Authentication Flow

```
┌──────────┐         ┌──────────┐         ┌──────────┐         ┌──────────┐
│  Mobile  │         │  Backend │         │  Google  │         │ Database │
│   App    │         │   API    │         │  OAuth   │         │          │
└────┬─────┘         └────┬─────┘         └────┬─────┘         └────┬─────┘
     │                    │                    │                    │
     │ 1. Sign in with    │                    │                    │
     │    Google          │                    │                    │
     ├───────────────────►│                    │                    │
     │                    │                    │                    │
     │                    │ 2. Redirect to     │                    │
     │                    │    Google OAuth    │                    │
     │                    ├───────────────────►│                    │
     │                    │                    │                    │
     │                    │ 3. User approves   │                    │
     │                    │◄───────────────────┤                    │
     │                    │                    │                    │
     │                    │ 4. Get user info   │                    │
     │                    ├───────────────────►│                    │
     │                    │◄───────────────────┤                    │
     │                    │                    │                    │
     │                    │ 5. Find/create user│                    │
     │                    ├───────────────────────────────────────►│
     │                    │◄───────────────────────────────────────┤
     │                    │                    │                    │
     │ 6. Return tokens   │                    │                    │
     │    and user data   │                    │                    │
     │◄───────────────────┤                    │                    │
     │                    │                    │                    │
     │ 7. Store tokens    │                    │                    │
     │    securely        │                    │                    │
     │                    │                    │                    │
```

### 2. Submission Creation Flow

```
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│  Mobile  │    │  Backend │    │    AI    │    │ Database │    │   FCM    │
│   App    │    │   API    │    │ Validator│    │          │    │          │
└────┬─────┘    └────┬─────┘    └────┬─────┘    └────┬─────┘    └────┬─────┘
     │               │               │               │               │
     │ 1. Submit     │               │               │               │
     │    form       │               │               │               │
     ├──────────────►│               │               │               │
     │               │               │               │               │
     │               │ 2. Validate   │               │               │
     │               │    content    │               │               │
     │               │               │               │               │
     │               │ 3. Classify   │               │               │
     │               │    urgency    │               │               │
     │               ├──────────────►│               │               │
     │               │               │               │               │
     │               │ 4. Urgency    │               │               │
     │               │    level      │               │               │
     │               │◄──────────────┤               │               │
     │               │               │               │               │
     │               │ 5. Generate   │               │               │
     │               │    tracking   │               │               │
     │               │    code       │               │               │
     │               │               │               │               │
     │               │ 6. Save       │               │               │
     │               │    submission │               │               │
     │               ├──────────────────────────────►│               │
     │               │◄──────────────────────────────┤               │
     │               │               │               │               │
     │ 7. Return     │               │               │               │
     │    tracking   │               │               │               │
     │    code       │               │               │               │
     │◄──────────────┤               │               │               │
     │               │               │               │               │
     │               │ 8. Notify     │               │               │
     │               │    admins     │               │               │
     │               ├──────────────────────────────────────────────►│
     │               │               │               │               │
```

### 3. Offline Sync Flow

```
┌──────────┐         ┌──────────┐         ┌──────────┐
│  Mobile  │         │  Local   │         │  Backend │
│   App    │         │ Storage  │         │   API    │
└────┬─────┘         └────┬─────┘         └────┬─────┘
     │                    │                    │
     │ 1. Create          │                    │
     │    submission      │                    │
     │    (offline)       │                    │
     │                    │                    │
     │ 2. Save to         │                    │
     │    local storage   │                    │
     ├───────────────────►│                    │
     │                    │                    │
     │ 3. Mark as         │                    │
     │    pending sync    │                    │
     │                    │                    │
     │ 4. Internet        │                    │
     │    reconnects      │                    │
     │                    │                    │
     │ 5. Get pending     │                    │
     │    submissions     │                    │
     │◄───────────────────┤                    │
     │                    │                    │
     │ 6. Sync to         │                    │
     │    backend         │                    │
     ├───────────────────────────────────────►│
     │                    │                    │
     │ 7. Success         │                    │
     │◄───────────────────────────────────────┤
     │                    │                    │
     │ 8. Update local    │                    │
     │    status          │                    │
     ├───────────────────►│                    │
     │                    │                    │
```

## Database Schema

```
┌─────────────────────────────────────────────────────────────────┐
│                         Database Schema                          │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────┐         ┌──────────────────┐
│      users       │         │  administrators  │
├──────────────────┤         ├──────────────────┤
│ id (PK)          │         │ id (PK)          │
│ email            │         │ email            │
│ name             │         │ name             │
│ profile_picture  │         │ role             │
│ notifications_   │         │ created_at       │
│   enabled        │         │ last_login_at    │
│ created_at       │         └──────────────────┘
│ last_login_at    │                 │
└────────┬─────────┘                 │
         │                           │
         │ 1:N                       │ 1:N
         │                           │
         ▼                           ▼
┌──────────────────────────────────────────┐
│            submissions                    │
├──────────────────────────────────────────┤
│ id (PK)                                   │
│ tracking_code (UNIQUE)                    │
│ user_id (FK) ────────────────────────────┼──► users.id
│ content                                   │
│ category (suggestion/report)              │
│ urgency_level (low/medium/high/critical)  │
│ urgency_confidence                        │
│ status (received/under_review/...)        │
│ is_anonymous                              │
│ is_spam                                   │
│ ai_service (gemini/groq/default)          │
│ created_at                                │
│ updated_at                                │
└────────┬──────────────────────────────────┘
         │
         │ 1:N
         │
         ├──────────────────┬──────────────────┐
         │                  │                  │
         ▼                  ▼                  ▼
┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
│ status_history   │ │ admin_responses  │ │                  │
├──────────────────┤ ├──────────────────┤ │                  │
│ id (PK)          │ │ id (PK)          │ │                  │
│ submission_id(FK)│ │ submission_id(FK)│ │                  │
│ admin_id (FK) ───┼─┼─► administrators │ │                  │
│ previous_status  │ │ admin_id (FK) ───┼─┘                  │
│ new_status       │ │ content          │                    │
│ comment          │ │ created_at       │                    │
│ created_at       │ └──────────────────┘                    │
└──────────────────┘                                          │
```

## Security Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      Security Layers                             │
└─────────────────────────────────────────────────────────────────┘

1. Transport Layer
   ├─ HTTPS/TLS encryption
   └─ Certificate validation

2. Authentication Layer
   ├─ Google OAuth 2.0
   ├─ JWT tokens (access + refresh)
   └─ Secure token storage (Keystore/SecureStore)

3. Authorization Layer
   ├─ Role-based access control (User/Admin)
   ├─ Token validation middleware
   └─ Resource ownership checks

4. Data Layer
   ├─ SQL injection prevention (parameterized queries)
   ├─ Input validation (Joi schemas)
   ├─ Output sanitization
   └─ Encryption at rest (database)

5. Rate Limiting Layer
   ├─ Per-user rate limits (10/day, 3/hour)
   ├─ Per-device limits (anonymous)
   └─ Redis-based counters

6. Application Layer
   ├─ Helmet.js security headers
   ├─ CORS configuration
   ├─ Error handling (no sensitive data leaks)
   └─ Logging and monitoring
```

## Deployment Architecture (Production)

```
┌─────────────────────────────────────────────────────────────────┐
│                    Google Cloud Platform                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                     Cloud Run                           │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │    │
│  │  │   Backend    │  │   Backend    │  │   Backend    │ │    │
│  │  │  Instance 1  │  │  Instance 2  │  │  Instance N  │ │    │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │    │
│  │         (Auto-scaling based on load)                   │    │
│  └────────────────────────────────────────────────────────┘    │
│                              │                                   │
│                              ▼                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                     Cloud SQL                           │    │
│  │  ┌──────────────┐         ┌──────────────┐            │    │
│  │  │  PostgreSQL  │◄───────►│  PostgreSQL  │            │    │
│  │  │   Primary    │         │   Replica    │            │    │
│  │  └──────────────┘         └──────────────┘            │    │
│  │         (Automated backups, failover)                  │    │
│  └────────────────────────────────────────────────────────┘    │
│                              │                                   │
│                              ▼                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                   Memorystore (Redis)                   │    │
│  │  ┌──────────────┐         ┌──────────────┐            │    │
│  │  │    Redis     │◄───────►│    Redis     │            │    │
│  │  │   Primary    │         │   Replica    │            │    │
│  │  └──────────────┘         └──────────────┘            │    │
│  └────────────────────────────────────────────────────────┘    │
│                              │                                   │
│                              ▼                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                   Cloud Storage                         │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │    │
│  │  │   Backups    │  │     Logs     │  │    Assets    │ │    │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │    │
│  └────────────────────────────────────────────────────────┘    │
│                              │                                   │
│                              ▼                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              Cloud Monitoring & Logging                 │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │    │
│  │  │  Monitoring  │  │   Logging    │  │   Alerting   │ │    │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

External Services:
├─ Firebase Cloud Messaging (Push notifications)
├─ Google Gemini API (AI classification)
└─ Groq API (AI fallback)
```

## Technology Stack Summary

### Mobile App
- **Framework**: React Native 0.73 + Expo 50
- **Language**: TypeScript 5.3
- **UI**: React Native Paper 5.12
- **Navigation**: React Navigation 6
- **HTTP**: Axios 1.6
- **Storage**: AsyncStorage 1.21
- **Auth**: Expo Auth Session 5.4
- **Notifications**: Expo Notifications 0.27

### Backend API
- **Runtime**: Node.js 20 LTS
- **Framework**: Express.js 4.18
- **Language**: TypeScript 5.3
- **Database**: PostgreSQL 15
- **Cache**: Redis 7
- **Auth**: Passport.js + JWT
- **Validation**: Joi 17
- **Security**: Helmet.js 7

### Infrastructure
- **Cloud**: Google Cloud Platform
- **Compute**: Cloud Run (auto-scaling)
- **Database**: Cloud SQL (PostgreSQL)
- **Cache**: Memorystore (Redis)
- **Storage**: Cloud Storage
- **Monitoring**: Cloud Monitoring
- **CI/CD**: GitHub Actions

---

**This architecture supports:**
- ✅ Scalability (auto-scaling, load balancing)
- ✅ Reliability (failover, backups, monitoring)
- ✅ Security (encryption, authentication, authorization)
- ✅ Performance (caching, CDN, optimized queries)
- ✅ Maintainability (clean architecture, separation of concerns)
