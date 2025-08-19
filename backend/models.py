from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Literal
from datetime import datetime
import uuid

# Contact Submission Models
class ContactSubmissionCreate(BaseModel):
    firstName: str = Field(..., min_length=1, max_length=100)
    lastName: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    serviceInterest: Literal["Portrait Session", "Event Coverage", "Commercial Shoot", "Other"]
    message: str = Field(..., min_length=10, max_length=2000)

class ContactSubmission(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    firstName: str
    lastName: str
    email: str
    serviceInterest: str
    message: str
    status: Literal["new", "contacted", "closed"] = "new"
    submittedAt: datetime = Field(default_factory=datetime.utcnow)
    followUpDate: Optional[datetime] = None

# Portfolio Models
class PortfolioImage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    category: Literal["portraits", "landscapes", "events", "commercial"]
    title: str
    imageUrl: str
    alt: str
    featured: bool = False
    uploadDate: datetime = Field(default_factory=datetime.utcnow)
    order: int = 0

class PortfolioCategory(BaseModel):
    id: str
    name: str
    description: str
    images: List[PortfolioImage]

class PortfolioResponse(BaseModel):
    title: str
    subtitle: str
    categories: List[PortfolioCategory]

# Testimonial Models
class Testimonial(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    clientName: str
    role: str
    text: str
    rating: int = Field(..., ge=1, le=5)
    approved: bool = True
    dateAdded: datetime = Field(default_factory=datetime.utcnow)

class TestimonialsResponse(BaseModel):
    title: str
    reviews: List[Testimonial]

# Service Package Models
class ServicePackage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    price: str
    duration: str
    features: List[str]
    popular: bool = False

class ServicesResponse(BaseModel):
    title: str
    subtitle: str
    packages: List[ServicePackage]

# Business Info Models
class BusinessStats(BaseModel):
    number: str
    label: str

class BusinessHours(BaseModel):
    weekdays: str
    weekends: str

class SocialMedia(BaseModel):
    instagram: str
    facebook: str
    twitter: str

class BusinessContact(BaseModel):
    title: str
    subtitle: str
    email: str
    phone: str
    address: str
    socialMedia: SocialMedia
    hours: BusinessHours

class BusinessAbout(BaseModel):
    title: str
    description: str
    stats: List[BusinessStats]

class BusinessInfo(BaseModel):
    about: BusinessAbout
    contact: BusinessContact

# Hero Section Model
class HeroSection(BaseModel):
    businessName: str
    tagline: str
    subtitle: str
    ctaText: str

# Standard API Response Models
class APIResponse(BaseModel):
    success: bool
    data: Optional[dict] = None
    message: str
    error: Optional[str] = None