# Requirements Document

## Introduction

CampusVox is a cross-platform mobile application (React Native) that provides a digital suggestion box for campus students and faculty. The system allows authenticated users to submit suggestions and reports, which are automatically categorized by urgency using AI validation. Users can track their submissions through unique tracking codes stored in their account.

## Glossary

- **CampusVox_App**: The React Native mobile application
- **User**: A student or faculty member who uses the application
- **Submission**: A suggestion or report created by a User
- **Tracking_Code**: A unique identifier generated for each Submission
- **AI_Validator**: The system component that analyzes and categorizes Submissions using AI services
- **Gemini_Service**: The primary AI service for validating Submissions
- **Groq_Service**: The fallback AI service used when Gemini_Service is unavailable
- **Urgency_Level**: A classification assigned to a Submission indicating its priority
- **User_Account**: The authenticated account associated with a User
- **Loading_Screen**: The initial screen displayed while checking internet connectivity
- **Authentication_Service**: The system component that handles Gmail-based login
- **Admin_Dashboard**: The web-based interface used by campus administrators to manage Submissions
- **Administrator**: A campus staff member with access to the Admin_Dashboard
- **Submission_Status**: The current state of a Submission in its lifecycle
- **Status_Update**: A change to the Submission_Status with optional Administrator comments
- **Notification_Service**: The system component that sends push notifications to Users
- **Rate_Limiter**: The system component that prevents spam by limiting submission frequency
- **Anonymous_Submission**: A Submission created without associating it with a User_Account
- **Draft_Submission**: A Submission saved locally but not yet submitted to the server
- **Backend_API**: The server-side REST API that handles all data operations
- **Database**: The persistent storage system for all application data
- **AI_Urgency_Criteria**: The rules and patterns used by AI_Validator to determine Urgency_Level

## Requirements

### Requirement 1: User Authentication

**User Story:** As a campus student or faculty member, I want to log in using my Gmail account, so that I can securely access the application and maintain my submission history.

#### Acceptance Criteria

1. THE Authentication_Service SHALL support Gmail-based authentication
2. WHEN a User attempts to log in, THE Authentication_Service SHALL verify the Gmail credentials
3. WHEN authentication succeeds, THE CampusVox_App SHALL create or retrieve the User_Account
4. WHEN authentication fails, THE CampusVox_App SHALL display an error message and allow retry
5. THE CampusVox_App SHALL maintain the User session until the User logs out

### Requirement 2: Internet Connectivity Check

**User Story:** As a user, I want to see a loading screen that checks my internet connection, so that I know whether the application can function properly.

#### Acceptance Criteria

1. WHEN the CampusVox_App launches, THE Loading_Screen SHALL display before any other interface
2. WHILE the Loading_Screen is displayed, THE CampusVox_App SHALL check internet connectivity
3. WHEN internet connectivity is detected, THE CampusVox_App SHALL proceed to the authentication screen
4. WHEN internet connectivity is not detected, THE Loading_Screen SHALL display a connectivity error message
5. WHILE connectivity is unavailable, THE Loading_Screen SHALL retry connectivity checks every 5 seconds

### Requirement 3: Submission Creation

**User Story:** As an authenticated user, I want to submit suggestions or reports, so that I can communicate issues and ideas to campus administration.

#### Acceptance Criteria

1. WHEN a User is authenticated, THE CampusVox_App SHALL provide a submission form interface
2. THE CampusVox_App SHALL accept text input for the Submission content with a minimum of 10 characters
3. THE CampusVox_App SHALL allow Users to categorize Submissions as either suggestion or report
4. WHEN a User submits the form, THE CampusVox_App SHALL validate that all required fields are completed
5. WHEN validation fails, THE CampusVox_App SHALL display specific error messages for incomplete fields

### Requirement 4: AI-Based Urgency Validation

**User Story:** As a system administrator, I want submissions to be automatically categorized by urgency, so that critical issues can be prioritized appropriately.

#### Acceptance Criteria

1. WHEN a Submission is created, THE AI_Validator SHALL analyze the Submission content
2. THE AI_Validator SHALL attempt to use Gemini_Service as the primary validation service
3. WHEN Gemini_Service is unavailable or returns an error, THE AI_Validator SHALL use Groq_Service as fallback
4. THE AI_Validator SHALL assign an Urgency_Level to each Submission within 10 seconds
5. WHEN both Gemini_Service and Groq_Service fail, THE CampusVox_App SHALL assign a default Urgency_Level and log the error
6. THE AI_Validator SHALL categorize Urgency_Level as low, medium, high, or critical

### Requirement 5: Tracking Code Generation

**User Story:** As a user, I want to receive a unique tracking code after submitting, so that I can reference and monitor my submission.

#### Acceptance Criteria

1. WHEN a Submission is successfully created, THE CampusVox_App SHALL generate a unique Tracking_Code
2. THE Tracking_Code SHALL be alphanumeric and contain at least 8 characters
3. THE CampusVox_App SHALL display the Tracking_Code to the User immediately after submission
4. THE CampusVox_App SHALL associate the Tracking_Code with the Submission permanently
5. FOR ALL Tracking_Codes, each code SHALL be unique across all Submissions

### Requirement 6: User Submission History

**User Story:** As a user, I want to view all my tracking codes and submissions in my account, so that I can monitor the status of my previous submissions.

#### Acceptance Criteria

1. THE CampusVox_App SHALL store all Tracking_Codes associated with a User_Account
2. WHEN a User accesses their account, THE CampusVox_App SHALL display a list of their Submissions
3. THE CampusVox_App SHALL display the Tracking_Code, submission date, and Urgency_Level for each Submission
4. THE CampusVox_App SHALL order Submissions by submission date with most recent first
5. WHEN a User selects a Submission from the list, THE CampusVox_App SHALL display the full Submission details

### Requirement 7: Visual Branding

**User Story:** As a product owner, I want the application to use the CampusVox logo and consistent color scheme, so that the application has a professional and recognizable brand identity.

#### Acceptance Criteria

1. THE CampusVox_App SHALL use CampusVox Logo.png as the application icon
2. THE CampusVox_App SHALL display the CampusVox Logo.png on the Loading_Screen
3. THE CampusVox_App SHALL extract the primary color palette from CampusVox Logo.png
4. THE CampusVox_App SHALL apply the extracted color palette consistently across all user interface elements
5. THE CampusVox_App SHALL use the logo colors for buttons, headers, and accent elements

### Requirement 8: Data Persistence

**User Story:** As a user, I want my submissions and tracking codes to be saved permanently, so that I can access them even after closing the application.

#### Acceptance Criteria

1. THE CampusVox_App SHALL store User_Account data persistently on the device
2. THE CampusVox_App SHALL synchronize Submissions and Tracking_Codes with a remote server
3. WHEN internet connectivity is restored, THE CampusVox_App SHALL upload any locally stored Submissions
4. WHEN a User logs in from a different device, THE CampusVox_App SHALL retrieve all associated Submissions and Tracking_Codes
5. THE CampusVox_App SHALL maintain data consistency between local storage and remote server

### Requirement 9: Error Handling

**User Story:** As a user, I want to receive clear error messages when something goes wrong, so that I understand what happened and what I can do about it.

#### Acceptance Criteria

1. WHEN an error occurs during authentication, THE CampusVox_App SHALL display a user-friendly error message
2. WHEN an error occurs during submission, THE CampusVox_App SHALL preserve the User's input and allow retry
3. WHEN network connectivity is lost during submission, THE CampusVox_App SHALL save the Submission locally and retry when connectivity is restored
4. WHEN the AI_Validator fails, THE CampusVox_App SHALL still accept the Submission and notify the User of delayed urgency classification
5. THE CampusVox_App SHALL log all errors with timestamps for debugging purposes

### Requirement 10: Security and Privacy

**User Story:** As a user, I want my submissions and personal information to be secure, so that my privacy is protected.

#### Acceptance Criteria

1. THE CampusVox_App SHALL encrypt all Submission data during transmission
2. THE CampusVox_App SHALL store authentication tokens securely using Expo SecureStore
3. THE CampusVox_App SHALL require re-authentication after 30 days of inactivity
4. THE CampusVox_App SHALL not store Gmail passwords locally
5. WHEN a User logs out, THE CampusVox_App SHALL clear all cached authentication data

### Requirement 11: Admin Dashboard Interface

**User Story:** As a campus administrator, I want to view and manage all submissions through a web dashboard, so that I can efficiently respond to student and faculty concerns.

#### Acceptance Criteria

1. THE Admin_Dashboard SHALL display all Submissions with their Tracking_Code, Urgency_Level, Submission_Status, and submission date
2. THE Admin_Dashboard SHALL allow Administrators to filter Submissions by Urgency_Level, Submission_Status, and date range
3. THE Admin_Dashboard SHALL allow Administrators to search Submissions by Tracking_Code or content keywords
4. WHEN an Administrator selects a Submission, THE Admin_Dashboard SHALL display the full Submission details and history
5. THE Admin_Dashboard SHALL require Administrator authentication before granting access
6. THE Admin_Dashboard SHALL display Anonymous_Submissions without revealing User identity
7. THE Admin_Dashboard SHALL show submission statistics including total count, count by Urgency_Level, and count by Submission_Status

### Requirement 12: Submission Status Management

**User Story:** As an administrator, I want to update the status of submissions, so that users can see progress on their concerns.

#### Acceptance Criteria

1. THE Admin_Dashboard SHALL allow Administrators to change the Submission_Status of any Submission
2. THE Submission_Status SHALL support the following states: received, under_review, in_progress, resolved, closed
3. WHEN a Submission is created, THE CampusVox_App SHALL set the initial Submission_Status to received
4. WHEN an Administrator changes the Submission_Status, THE Admin_Dashboard SHALL record the timestamp and Administrator identity
5. THE Admin_Dashboard SHALL allow Administrators to add comments when updating Submission_Status
6. WHEN Submission_Status is changed, THE Notification_Service SHALL send a notification to the User

### Requirement 13: Administrator Response System

**User Story:** As an administrator, I want to add responses and comments to submissions, so that I can communicate with users about their concerns.

#### Acceptance Criteria

1. THE Admin_Dashboard SHALL allow Administrators to add text responses to any Submission
2. WHEN an Administrator adds a response, THE Admin_Dashboard SHALL associate the response with the Administrator identity and timestamp
3. THE Admin_Dashboard SHALL display all responses in chronological order for each Submission
4. WHEN an Administrator adds a response, THE Notification_Service SHALL notify the User
5. WHERE a Submission is an Anonymous_Submission, THE Admin_Dashboard SHALL allow responses but not reveal User identity

### Requirement 14: Push Notifications

**User Story:** As a user, I want to receive notifications when my submission status changes, so that I stay informed about progress.

#### Acceptance Criteria

1. WHEN Submission_Status changes, THE Notification_Service SHALL send a push notification to the User's device
2. WHEN an Administrator adds a response, THE Notification_Service SHALL send a push notification to the User's device
3. THE Notification_Service SHALL include the Tracking_Code and status change details in the notification
4. WHEN a User taps a notification, THE CampusVox_App SHALL open and display the relevant Submission details
5. THE CampusVox_App SHALL allow Users to enable or disable push notifications in settings
6. WHERE notifications are disabled, THE CampusVox_App SHALL still display status updates when the User opens the application

### Requirement 15: Rate Limiting and Spam Prevention

**User Story:** As a system administrator, I want to prevent spam submissions, so that the system remains usable and legitimate submissions are prioritized.

#### Acceptance Criteria

1. THE Rate_Limiter SHALL limit each User_Account to 10 Submissions per 24-hour period
2. WHEN a User exceeds the rate limit, THE CampusVox_App SHALL display an error message indicating when they can submit again
3. THE Rate_Limiter SHALL limit each User_Account to 3 Submissions per hour
4. THE Rate_Limiter SHALL apply separate limits to Anonymous_Submissions based on device identifier
5. THE Rate_Limiter SHALL limit Anonymous_Submissions to 3 per device per 24-hour period
6. THE Admin_Dashboard SHALL allow Administrators to flag Submissions as spam
7. WHEN a Submission is flagged as spam, THE Admin_Dashboard SHALL hide it from normal view and update its Submission_Status to closed

### Requirement 16: Anonymous Submissions

**User Story:** As a user, I want the option to submit anonymously, so that I can report sensitive issues without revealing my identity.

#### Acceptance Criteria

1. THE CampusVox_App SHALL provide a toggle option to submit anonymously on the submission form
2. WHEN a User creates an Anonymous_Submission, THE CampusVox_App SHALL not associate the Submission with the User_Account
3. WHEN a User creates an Anonymous_Submission, THE CampusVox_App SHALL still generate a Tracking_Code
4. THE CampusVox_App SHALL store Anonymous_Submission Tracking_Codes locally on the device only
5. THE CampusVox_App SHALL allow Users to check status of Anonymous_Submissions by entering the Tracking_Code manually
6. THE Backend_API SHALL not store any User identifying information for Anonymous_Submissions
7. WHEN a User is not authenticated, THE CampusVox_App SHALL only allow Anonymous_Submissions

### Requirement 17: Offline Functionality

**User Story:** As a user, I want to draft submissions while offline, so that I can prepare my concerns even without internet connectivity.

#### Acceptance Criteria

1. WHEN internet connectivity is unavailable after authentication, THE CampusVox_App SHALL allow Users to create Draft_Submissions
2. THE CampusVox_App SHALL store Draft_Submissions locally on the device
3. THE CampusVox_App SHALL display a clear indicator when a Submission is saved as a draft
4. WHEN internet connectivity is restored, THE CampusVox_App SHALL prompt the User to submit any Draft_Submissions
5. THE CampusVox_App SHALL allow Users to edit or delete Draft_Submissions before submitting
6. WHILE offline, THE CampusVox_App SHALL allow Users to view their previously synced Submission history
7. WHILE offline, THE CampusVox_App SHALL not allow new authentication attempts

### Requirement 18: Backend API Architecture

**User Story:** As a system architect, I want a well-defined REST API, so that the mobile application can reliably communicate with the backend services.

#### Acceptance Criteria

1. THE Backend_API SHALL provide endpoints for authentication, submission creation, submission retrieval, and status updates
2. THE Backend_API SHALL use HTTPS for all communications
3. THE Backend_API SHALL validate authentication tokens on all protected endpoints
4. THE Backend_API SHALL return appropriate HTTP status codes for success, client errors, and server errors
5. THE Backend_API SHALL implement request validation and sanitization to prevent injection attacks
6. THE Backend_API SHALL rate limit requests to prevent abuse
7. THE Backend_API SHALL log all requests with timestamps for auditing purposes

### Requirement 19: Database and Data Storage

**User Story:** As a system architect, I want a reliable database system, so that all submissions and user data are stored securely and can be retrieved efficiently.

#### Acceptance Criteria

1. THE Database SHALL store User_Accounts, Submissions, Tracking_Codes, Submission_Status history, and Administrator responses
2. THE Database SHALL enforce referential integrity between related data entities
3. THE Database SHALL index Tracking_Codes for fast lookup
4. THE Database SHALL store timestamps for all data creation and modification events
5. THE Database SHALL implement automated backups at least once per day
6. THE Database SHALL encrypt sensitive data at rest
7. THE Database SHALL support concurrent access from multiple Administrators and Users

### Requirement 20: Hosting and Deployment Infrastructure

**User Story:** As a system administrator, I want the application hosted on reliable infrastructure, so that users can access the service with minimal downtime.

#### Acceptance Criteria

1. THE Backend_API SHALL be deployed on a cloud hosting platform with at least 99.5% uptime
2. THE Backend_API SHALL automatically scale to handle increased load during peak usage
3. THE hosting infrastructure SHALL implement automated health checks and restart failed services
4. THE hosting infrastructure SHALL provide monitoring and alerting for system errors and performance issues
5. THE Database SHALL be hosted with automated failover capability
6. THE hosting infrastructure SHALL implement firewall rules to restrict access to administrative interfaces
7. THE hosting infrastructure SHALL maintain access logs for security auditing

### Requirement 21: AI Urgency Classification Criteria

**User Story:** As a system architect, I want clearly defined criteria for AI urgency classification, so that submissions are categorized consistently and accurately.

#### Acceptance Criteria

1. THE AI_Validator SHALL classify Submissions as critical when content contains keywords indicating immediate safety threats
2. THE AI_Validator SHALL classify Submissions as high when content indicates urgent infrastructure failures or security concerns
3. THE AI_Validator SHALL classify Submissions as medium when content indicates non-urgent problems affecting multiple people
4. THE AI_Validator SHALL classify Submissions as low when content indicates suggestions or minor issues
5. THE AI_Validator SHALL use sentiment analysis to detect emotional distress and increase Urgency_Level accordingly
6. THE AI_Validator SHALL detect threatening language and automatically classify as critical
7. THE AI_Validator SHALL provide a confidence score with each Urgency_Level classification
8. WHEN the confidence score is below 70%, THE AI_Validator SHALL default to medium Urgency_Level
