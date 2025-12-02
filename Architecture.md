# Project Architecture Documentation

## 1. Project Architecture Overview

This is a modern learning platform built with AWS Amplify Gen 2, featuring video-based courses, AI-powered assistance, and intelligent search capabilities. The application follows a serverless, cloud-native architecture with real-time capabilities.

### High-Level System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Frontend Layer                           │
│  React + TypeScript + Cloudscape Design System + Vite          │
└─────────────────────┬───────────────────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────────────────┐
│                    AWS Amplify Gen 2                           │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌───────────┐ │
│  │ Amplify     │ │ Amplify     │ │ Amplify     │ │ Amplify   │ │
│  │ Auth        │ │ Data        │ │ Functions   │ │ Hosting   │ │
│  │ (Cognito)   │ │ (AppSync)   │ │ (Lambda)    │ │ (S3+CF)   │ │
│  └─────────────┘ └─────────────┘ └─────────────┘ └───────────┘ │
└─────────────────────┬───────────────────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────────────────┐
│                    AWS Services Layer                          │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌───────────┐ │
│  │ DynamoDB    │ │ Amazon      │ │ Step        │ │ S3        │ │
│  │ (Database)  │ │ Bedrock     │ │ Functions   │ │ (Storage) │ │
│  │             │ │ (AI/ML)     │ │ (Workflow)  │ │           │ │
│  └─────────────┘ └─────────────┘ └─────────────┘ └───────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

### Component Interaction Flow

1. **User Authentication**: Cognito User Pools handle user registration, login, and session management
2. **Data Access**: AppSync GraphQL API provides type-safe data operations with real-time subscriptions
3. **AI Integration**: Amazon Bedrock Nova Pro model powers conversational AI and intelligent search
4. **Video Processing**: Step Functions orchestrate video transcription and analysis workflows
5. **File Storage**: S3 handles video files, transcripts, and user-generated content

### Data Flow Between Frontend and Backend

```
Frontend Components
       ↓
Amplify Data Client (GraphQL)
       ↓
AWS AppSync (GraphQL API)
       ↓
┌─────────────────┬─────────────────┬─────────────────┐
│   DynamoDB      │   Bedrock       │   Step Functions│
│   (CRUD Ops)    │   (AI Queries)  │   (Workflows)   │
└─────────────────┴─────────────────┴─────────────────┘
```

## 2. Technology Stack Details

### Frontend Stack
- **React 18.2.0**: Modern React with hooks and functional components
- **TypeScript 5.9.3**: Type-safe development with full IDE support
- **Cloudscape Design System**: AWS's official design system for consistent UI/UX
- **Vite 5.4.11**: Fast build tool and development server
- **React Router 6.22.0**: Client-side routing and navigation
- **React Player 2.16.0**: Video playback with custom controls
- **React Markdown 10.1.0**: Markdown rendering for AI responses

### Backend Stack (AWS Amplify Gen 2)
- **AWS Amplify**: Full-stack development platform
- **AWS AppSync**: Managed GraphQL API with real-time subscriptions
- **Amazon Cognito**: User authentication and authorization
- **AWS Lambda**: Serverless compute for custom business logic
- **Amazon DynamoDB**: NoSQL database for application data
- **Amazon Bedrock**: AI/ML services with Nova Pro model
- **AWS Step Functions**: Workflow orchestration for video processing
- **Amazon S3**: Object storage for videos and files

### AI and ML Services
- **Amazon Bedrock Nova Pro**: Large language model for conversational AI
- **Bedrock Agent**: Intelligent search and course recommendation system
- **Custom AI Functions**: Video transcript analysis and summarization

### Development and Deployment
- **AWS CDK**: Infrastructure as Code for backend resources
- **GitHub Actions**: CI/CD pipeline with security scanning
- **ESLint + TypeScript**: Code quality and type checking
- **Sass**: Enhanced CSS with variables and mixins

## 3. System Architecture Diagram (Text-Based)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              User Interface Layer                           │
│                                                                             │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐          │
│  │   Home      │ │   Catalog   │ │   Profile   │ │ Agent Search│          │
│  │   Page      │ │   Page      │ │   Page      │ │    Page     │          │
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘          │
│                                                                             │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐          │
│  │   Player    │ │    Bot      │ │  Bookmark   │ │   Comments  │          │
│  │ Component   │ │ Component   │ │  Component  │ │ Component   │          │
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘          │
└─────────────────────────┬───────────────────────────────────────────────────┘
                          │ Amplify Data Client (GraphQL)
                          │
┌─────────────────────────▼───────────────────────────────────────────────────┐
│                         AWS AppSync GraphQL API                             │
│                                                                             │
│  ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐              │
│  │   Data Models   │ │  Custom Queries │ │   Mutations     │              │
│  │   (CRUD Ops)    │ │  (AI Functions) │ │  (Workflows)    │              │
│  └─────────────────┘ └─────────────────┘ └─────────────────┘              │
└─────┬───────────────────┬───────────────────┬─────────────────────────────┘
      │                   │                   │
      ▼                   ▼                   ▼
┌─────────────┐ ┌─────────────────┐ ┌─────────────────┐
│  DynamoDB   │ │  Amazon Bedrock │ │ Step Functions  │
│             │ │                 │ │                 │
│ ┌─────────┐ │ │ ┌─────────────┐ │ │ ┌─────────────┐ │
│ │Profile  │ │ │ │ Nova Pro    │ │ │ │Video Process│ │
│ │Reward   │ │ │ │ Model       │ │ │ │Workflow     │ │
│ │Class    │ │ │ │             │ │ │ │             │ │
│ │Course   │ │ │ ┌─────────────┐ │ │ └─────────────┘ │
│ │Comment  │ │ │ │Bedrock Agent│ │ │                 │
│ │Bookmark │ │ │ │             │ │ │                 │
│ └─────────┘ │ │ └─────────────┘ │ │                 │
└─────────────┘ └─────────────────┘ └─────────────────┘
      │                   │                   │
      │                   │                   ▼
      │                   │         ┌─────────────────┐
      │                   │         │      S3         │
      │                   │         │ ┌─────────────┐ │
      │                   │         │ │Video Files  │ │
      │                   │         │ │Transcripts  │ │
      │                   │         │ │Subtitles    │ │
      │                   │         │ └─────────────┘ │
      │                   │         └─────────────────┘
      │                   │
      ▼                   ▼
┌─────────────┐ ┌─────────────────┐
│   Cognito   │ │   Lambda        │
│ User Pools  │ │   Functions     │
│             │ │                 │
│ ┌─────────┐ │ │ ┌─────────────┐ │
│ │Auth     │ │ │ │Bedrock Agent│ │
│ │Users    │ │ │ │Handler      │ │
│ │Sessions │ │ │ │             │ │
│ └─────────┘ │ │ └─────────────┘ │
└─────────────┘ └─────────────────┘
```

## 4. Project Structure Analysis

### `/amplify` - Backend Configuration
```
amplify/
├── auth/resource.ts          # Cognito User Pool configuration
├── data/resource.ts          # GraphQL schema and data models
├── data/bedrock-converse.js  # Bedrock AI integration resolver
├── data/stepfunction.js      # Step Functions workflow resolver
├── functions/               # Lambda functions
│   └── bedrock-agent/       # Bedrock Agent implementation
└── backend.ts              # Main backend configuration
```

**Key Files:**
- `backend.ts`: Defines backend resources, IAM policies, and service integrations
- `data/resource.ts`: GraphQL schema with 6 data models and custom AI queries
- `auth/resource.ts`: Simple email-based authentication configuration

### `/src` - Frontend Code
```
src/
├── components/              # Reusable UI components
│   ├── utils/              # Utility functions and helpers
│   ├── wrappers/           # Router wrapper components
│   ├── Player.tsx          # Video player with reward system
│   ├── Bot.tsx             # AI chat interface
│   ├── BookmarkButton.tsx  # Bookmark functionality
│   └── ...                 # Other UI components
├── pages/                  # Page-level components
│   ├── catalog.tsx         # Course catalog and class viewer
│   ├── agent-search.tsx    # AI-powered search interface
│   ├── profile.tsx         # User profile and rewards
│   └── ...                 # Other pages
├── common/                 # Shared utilities and types
├── static/                 # CSS and image assets
└── App.tsx                 # Main application component
```

**Key Components:**
- `Player.tsx`: Video playback with progress tracking and reward system
- `Bot.tsx`: Conversational AI interface using Bedrock Nova Pro
- `BookmarkButton.tsx`: User bookmark management with real-time updates
- `agent-search.tsx`: Intelligent course search with Bedrock Agent

## 5. Data Models and Relationships

### Core Data Models

```typescript
// User Profile Management
Profile {
  id: string (required)
  point: integer
  userId: string
  name: string
  email: string
  organization: string
}

// Gamification System
Reward {
  id: string (required)
  point: integer
  userId: string
  classId: string
}

// Content Hierarchy
Course {
  id: ID
  name: string (required)
  classes: hasMany(Class)
}

Class {
  id: ID
  name: string (required)
  description: string
  image: string
  class_flag: integer
  courseId: ID
  url: string
  transcript: string
  comments: string
  author: string
  subtitle: string
  course: belongsTo(Course)
}

// User Interactions
Comment {
  id: ID (required)
  classId: string
  content: string
  commentVersion: string
}

Bookmark {
  id: ID (required)
  userId: string
  classId: string
  createdAt: datetime
}
```

### Relationships and Associations

1. **Course ↔ Class**: One-to-many relationship (Course has many Classes)
2. **User ↔ Profile**: One-to-one relationship via userId
3. **User ↔ Reward**: One-to-many relationship for gamification
4. **User ↔ Bookmark**: One-to-many relationship for saved content
5. **Class ↔ Comment**: One-to-many relationship for discussions

### Authorization Patterns

- **Owner-based**: Profile, Reward, Bookmark (users can only access their own data)
- **Authenticated**: Class, Course, Comment (any authenticated user can read)
- **Public**: None (all data requires authentication)

## 6. Key Components Documentation

### Authentication Flow
```
1. User Registration/Login → Cognito User Pools
2. JWT Token Generation → Automatic session management
3. GraphQL API Access → Token-based authorization
4. Real-time Subscriptions → WebSocket with auth headers
```

### AI Integration (Bedrock)
```
Bot Component → askBedrock Query → Bedrock Converse API → Nova Pro Model
                     ↓
Agent Search → searchWithAgent Query → Lambda Function → Bedrock Agent
```

**Features:**
- Conversational AI with video transcript context
- Intelligent course search and recommendations
- Real-time streaming responses with markdown support
- Multi-language support and safety guardrails

### Video Player Implementation
```
HTML5 Video Element → Progress Tracking → Reward System → DynamoDB Updates
                           ↓
                    Subtitle Support → S3 VTT Files → Track Element
```

**Features:**
- Custom video controls with Cloudscape styling
- Automatic reward points for viewing progress (every 30 seconds)
- Subtitle support with multiple languages
- Video completion tracking for gamification

### Bookmark System
```
BookmarkButton → Check Status → DynamoDB Query → Toggle State → Real-time Update
```

**Features:**
- Real-time bookmark status checking
- Optimistic UI updates with error handling
- User-specific bookmark management
- Integration with course catalog

### Rewards System
```
Video Progress → Checkpoint Reached → Reward Calculation → Profile Update
                      ↓
              Completion Bonus → Final Reward → Leaderboard Update
```

**Features:**
- Progress-based point system (10 points per 30-second interval)
- Completion bonuses for finishing videos
- User profile integration with total points
- Gamification elements for engagement

## 7. API and Data Layer

### Amplify Data Client Usage
```typescript
import { generateClient } from 'aws-amplify/data';
import { Schema } from '../amplify/data/resource';

const client = generateClient<Schema>();

// CRUD Operations
const { data } = await client.models.Course.list();
await client.models.Bookmark.create({ userId, classId });

// Custom AI Queries
const response = await client.queries.askBedrock({ 
  messages: JSON.stringify(messages),
  system: JSON.stringify(systemPrompt)
});
```

### GraphQL Schema Overview
- **6 Data Models**: Profile, Reward, Class, Course, Comment, Bookmark
- **3 Custom Queries**: askBedrock, searchWithAgent, stepFunction
- **2 Custom Types**: BedrockResponse, BedrockAgentResponse
- **Real-time Subscriptions**: Automatic for all models with proper auth

### Custom Resolvers
1. **bedrock-converse.js**: Direct integration with Bedrock Converse API
2. **stepfunction.js**: Video processing workflow management
3. **bedrock-agent/handler.ts**: Intelligent search with trace logging

## 8. Security Architecture

### Authentication Mechanisms
- **Cognito User Pools**: Email-based registration and login
- **JWT Tokens**: Automatic token management by Amplify
- **Session Management**: Secure session handling with refresh tokens

### Authorization Patterns
```typescript
// Owner-based authorization
.authorization((allow) => [allow.owner()])

// Authenticated user access
.authorization(allow => [allow.authenticated()])
```

### Data Access Controls
- **Row-level Security**: Owner field automatically added to user-specific data
- **API-level Authorization**: All GraphQL operations require authentication
- **Resource-based Policies**: IAM policies for AWS service access

### Security Best Practices
- **Input Validation**: TypeScript types and GraphQL schema validation
- **SQL Injection Prevention**: DynamoDB NoSQL with parameterized queries
- **XSS Protection**: React's built-in XSS prevention and markdown sanitization
- **CORS Configuration**: Proper cross-origin resource sharing setup
- **Secrets Management**: No hardcoded credentials, using IAM roles

### AWS Service Security
- **S3 Bucket Policies**: Authenticated user access only
- **Bedrock Model Access**: Specific model ARN permissions
- **Step Functions**: Execution role with minimal required permissions
- **Lambda Functions**: VPC configuration and resource-based policies

## 9. Deployment and Infrastructure

### AWS Amplify Hosting
- **Static Site Hosting**: S3 + CloudFront distribution
- **Automatic Deployments**: Git-based CI/CD pipeline
- **Environment Management**: Separate dev/prod environments
- **Custom Domain Support**: SSL certificates and DNS management

### Infrastructure as Code
- **AWS CDK**: TypeScript-based infrastructure definitions
- **Amplify Gen 2**: Declarative backend resource configuration
- **Version Control**: All infrastructure code in Git repository
- **Automated Provisioning**: One-command deployment with `npx amplify sandbox`

This architecture provides a scalable, secure, and maintainable foundation for a modern learning platform with advanced AI capabilities and real-time user interactions.