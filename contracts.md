# Sophographs Backend Implementation Contracts

## Overview
This document defines the API contracts and integration protocol for converting the Sophographs photography website from mock data to a fully functional backend system.

## Current Mock Data Structure (in mock.js)
- Hero section data
- Portfolio categories and images (4 categories: portraits, landscapes, events, commercial)
- Service packages (3 pricing tiers)
- Client testimonials (3 reviews)
- Contact information and form structure
- About section with business stats

## Backend API Endpoints to Implement

### 1. Contact Form Submission
- **Endpoint**: `POST /api/contact`
- **Purpose**: Handle contact form submissions and quote requests
- **Frontend Form Fields**:
  - firstName (string)
  - lastName (string) 
  - email (string)
  - serviceInterest (enum: "Portrait Session", "Event Coverage", "Commercial Shoot", "Other")
  - message (text)
- **Response**: Success/error message with timestamp
- **Database**: Store in `contact_submissions` collection

### 2. Portfolio Management
- **Endpoint**: `GET /api/portfolio`
- **Purpose**: Fetch all portfolio images by category
- **Response**: Array of categories with nested images
- **Database**: `portfolio_images` collection with fields:
  - id, category, title, imageUrl, alt, featured, uploadDate

### 3. Testimonials Management
- **Endpoint**: `GET /api/testimonials`
- **Purpose**: Fetch client testimonials for display
- **Database**: `testimonials` collection with fields:
  - id, clientName, role, text, rating, approved, dateAdded

### 4. Service Packages
- **Endpoint**: `GET /api/services`
- **Purpose**: Fetch current service packages and pricing
- **Database**: `service_packages` collection

### 5. Business Information
- **Endpoint**: `GET /api/business-info`
- **Purpose**: Fetch dynamic business information (about stats, contact details)
- **Database**: `business_info` collection

## Database Models Required

### ContactSubmission Model
```
{
  _id: ObjectId,
  firstName: String,
  lastName: String,
  email: String,
  serviceInterest: String,
  message: String,
  status: String (enum: "new", "contacted", "closed"),
  submittedAt: Date,
  followUpDate: Date
}
```

### PortfolioImage Model
```
{
  _id: ObjectId,
  category: String (enum: "portraits", "landscapes", "events", "commercial"),
  title: String,
  imageUrl: String,
  alt: String,
  featured: Boolean,
  uploadDate: Date,
  order: Number
}
```

### Testimonial Model
```
{
  _id: ObjectId,
  clientName: String,
  role: String,
  text: String,
  rating: Number (1-5),
  approved: Boolean,
  dateAdded: Date
}
```

## Frontend Integration Changes Required

### 1. Remove Mock Data Usage
- Replace `mockData` imports with API calls
- Add loading states for all sections
- Implement error handling for failed API requests

### 2. Contact Form Integration
- Add form validation
- Show success/error messages using toast notifications
- Reset form after successful submission
- Add loading spinner during submission

### 3. Dynamic Content Loading
- Portfolio images loaded from API
- Testimonials fetched dynamically
- Service packages loaded from backend
- Business info (stats, contact details) from API

### 4. State Management
- Add loading states for each section
- Error handling and retry mechanisms
- Success feedback for user interactions

## Implementation Priority

1. **Phase 1**: Contact form functionality (highest priority for business)
2. **Phase 2**: Portfolio management system
3. **Phase 3**: Testimonials and business info management
4. **Phase 4**: Service package management

## API Response Formats

### Success Response
```json
{
  "success": true,
  "data": {...},
  "message": "Operation completed successfully"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error description",
  "code": "ERROR_CODE"
}
```

## Frontend Libraries to Add
- Form validation (already have react-hook-form in package.json)
- Toast notifications (already have sonner)
- Loading spinners (will use lucide-react icons)

## Testing Requirements
- Contact form submission and validation
- Portfolio image loading and filtering
- Error handling for network failures
- Loading states functionality
- Toast notification display