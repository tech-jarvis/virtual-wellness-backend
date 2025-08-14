# Wellness Platform

A full-stack application for managing wellness appointments, clients, and scheduling.

## Technology Stack

### Backend
- Ruby on Rails API (v7.2.2)
- PostgreSQL database
- Sidekiq for background jobs
- Redis for job queueing
- Whenever gem for cron scheduling

### Frontend
- React.js
- Material UI components
- React Router for navigation
- Axios for API communication
- React DatePicker for appointment scheduling

## Features

- **Responsive Design**: Optimized for both desktop and mobile devices
- **Client Management**: View, search, and filter client information
- **Appointment Scheduling**: Create, edit, and cancel appointments
- **Data Synchronization**: Background job fetches external data every 15 minutes
- **Modern UI**: Material design components for a clean, professional interface

The application includes a background job that runs every 15 minutes to periodicly synchronize 
data from external APIs:

## Setup Instructions

### Prerequisites
- Ruby 3.0+ and Rails 7.0+
- Node.js 14+ and npm
- PostgreSQL
- Redis (for Sidekiq)

### Backend Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd "Wellness Test Project"
   ```

2. Install backend dependencies:
   ```bash
   cd wellness_api
   bundle install
   ```

3. Set up the database:
   ```bash
   rails db:create db:migrate
   ```

4. Start the Rails server:
   ```bash
   rails server -p 3000
   ```

5. In a separate terminal, start Sidekiq:
   ```bash
   cd wellness_api
   bundle exec sidekiq
   ```

6. (Optional) Set up cron job for periodic data sync:
   ```bash
   cd wellness_api
   bundle exec whenever --update-crontab
   ```

### Frontend Setup

1. Install frontend dependencies:
   ```bash
   cd wellness-client
   npm install
   ```

2. Start the React development server:
   ```bash
   npm start
   ```
   The application will be available at http://localhost:3001

## Assumptions Made

1. **External APIs**: The external APIs are assumed to maintain their current structure and endpoints. Any changes to these APIs would require updates to the `ExternalApiService`.

2. **Authentication**: Authentication is not implemented as it wasn't part of the initial requirements. In a production environment, JWT or OAuth would be added.

3. **Data Validation**: Basic validation is implemented (required fields, email format), but more extensive validation would be added in a production environment.

4. **Device Support**: The application is optimized for desktop and mobile browsers, but not specifically for native mobile apps.

## Incomplete Items and Future Improvements

1. **User Authentication**: Adding user login and role-based permissions would be a priority for a production environment.

2. **Advanced Filtering**: Implement more advanced filtering options for appointments (by date range, client, status).

3. **Notifications**: Add email or SMS notifications for upcoming appointments.

4. **Data Analytics**: Add reporting and analytics features to track appointment trends.

5. **Testing**: Add comprehensive test coverage (unit tests, integration tests, E2E tests).

6. **Error Logging**: Implement centralized error logging and monitoring.

7. **API Optimization**: The current implementation makes separate API calls for related data. This could be optimized with GraphQL or more efficient REST endpoints.

8. **Native Mobile App**: Build a minimal mobile version using Swift (for iOS) or Java (for Android) to provide a native mobile experience beyond the responsive web design. This would improve performance and enable features like push notifications and offline functionality.
   - Approach: Start with the most critical features (appointment viewing and booking)
   - Use the existing API endpoints for data communication
   - Implement local storage for offline access to appointments
   - Add push notification integration for appointment reminders


## Total Time Spent

Approximately 4:30 hours, distributed as follows:

- Initial setup and planning: 0.5 hours
- Backend development: 1:30 hours
- Frontend development: 1:30 hours
- Testing and bug fixing: 0.5 hours
- Documentation: 0.5 hours

## API Endpoints

### Clients

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/v1/clients` | GET | List all clients |

### Appointments

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/v1/appointments` | GET | List all appointments |
| `/api/v1/appointments` | POST | Create new appointment |
| `/api/v1/appointments/:id` | PUT | Update appointment |
| `/api/v1/appointments/:id` | DELETE | Cancel appointment |

## Project Structure

### Backend

```
wellness_api/
├── app/
│   ├── controllers/api/v1/      # API controllers
│   ├── models/                  # Database models
│   ├── services/                # Service classes for external APIs
│   └── sidekiq/                 # Background jobs
├── config/
│   ├── initializers/            # Application initializers
│   └── schedule.rb              # Cron schedule for background jobs
└── db/
    └── migrations/              # Database migrations
```

### Frontend

```
wellness-client/
├── public/                     # Static files
└── src/
    ├── components/             # React components
    │   ├── appointments/       # Appointment-related components
    │   ├── clients/            # Client-related components
    │   ├── dashboard/          # Dashboard components
    │   └── layout/             # Layout components like Header
    ├── config/                 # Configuration files
    └── App.js                  # Main app component with routing
```

## External APIs

The application integrates with the following external APIs:

- Client data: `https://a3028643-b860-496d-b9ca-807ee949bdfd.mock.pstmn.io/clients`
- Appointment data: `https://a3028643-b860-496d-b9ca-807ee949bdfd.mock.pstmn.io/appointments`