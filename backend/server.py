from fastapi import FastAPI, APIRouter, HTTPException, status
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from datetime import datetime
from typing import List

# Import our models
from models import (
    ContactSubmissionCreate, ContactSubmission,
    PortfolioResponse, PortfolioCategory, PortfolioImage,
    TestimonialsResponse, Testimonial,
    ServicesResponse, ServicePackage,
    BusinessInfo, BusinessAbout, BusinessContact, BusinessStats, BusinessHours, SocialMedia,
    HeroSection,
    APIResponse
)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="Sophographs API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Initialize sample data
async def init_sample_data():
    """Initialize the database with sample data if collections are empty"""
    
    # Check if portfolio images exist
    portfolio_count = await db.portfolio_images.count_documents({})
    if portfolio_count == 0:
        # Sample portfolio images
        sample_images = [
            # Portraits
            PortfolioImage(
                category="portraits",
                title="Executive Portrait",
                imageUrl="https://images.unsplash.com/photo-1585983549382-4e608379fc1b",
                alt="Professional male portrait",
                featured=True,
                order=1
            ),
            PortfolioImage(
                category="portraits", 
                title="Beauty Photography",
                imageUrl="https://images.unsplash.com/photo-1742540531234-146d41a8833b",
                alt="Beauty portrait",
                featured=False,
                order=2
            ),
            PortfolioImage(
                category="portraits",
                title="Fashion Portrait", 
                imageUrl="https://images.unsplash.com/photo-1727686679954-7ddd9f857abc",
                alt="Fashion portrait",
                featured=False,
                order=3
            ),
            PortfolioImage(
                category="portraits",
                title="Professional Portrait",
                imageUrl="https://images.unsplash.com/photo-1727686679745-f0fa8bb01a86",
                alt="Professional portrait", 
                featured=False,
                order=4
            ),
            # Landscapes
            PortfolioImage(
                category="landscapes",
                title="Aerial View",
                imageUrl="https://images.unsplash.com/photo-1534218238612-bace67b05bf2",
                alt="Aerial landscape",
                featured=True,
                order=1
            ),
            PortfolioImage(
                category="landscapes",
                title="Swiss Alps", 
                imageUrl="https://images.unsplash.com/photo-1515961896317-adf9e14bdcc0",
                alt="Mountain landscape",
                featured=False,
                order=2
            ),
            PortfolioImage(
                category="landscapes",
                title="Countryside",
                imageUrl="https://images.unsplash.com/photo-1605447302541-bd14aa1417ab", 
                alt="Countryside view",
                featured=False,
                order=3
            ),
            PortfolioImage(
                category="landscapes",
                title="Golden Coast",
                imageUrl="https://images.unsplash.com/photo-1544954617-f5c6b0d16164",
                alt="Coastal landscape",
                featured=False,
                order=4
            ),
            # Events
            PortfolioImage(
                category="events",
                title="Live Concert",
                imageUrl="https://images.unsplash.com/photo-1612389930565-6975454dc7cc",
                alt="Concert event",
                featured=True,
                order=1
            ),
            PortfolioImage(
                category="events",
                title="Stage Performance",
                imageUrl="https://images.unsplash.com/photo-1501281668745-f7f57925c3b4",
                alt="Stage performance", 
                featured=False,
                order=2
            ),
            # Commercial
            PortfolioImage(
                category="commercial",
                title="Luxury Products",
                imageUrl="https://images.unsplash.com/photo-1595389294696-ae969ff733a8",
                alt="Product photography",
                featured=True, 
                order=1
            ),
            PortfolioImage(
                category="commercial",
                title="Brand Photography",
                imageUrl="https://images.unsplash.com/photo-1554866585-cd94860890b7",
                alt="Beverage photography",
                featured=False,
                order=2
            )
        ]
        
        # Insert portfolio images
        for image in sample_images:
            await db.portfolio_images.insert_one(image.dict())
        logger.info("Initialized portfolio images")

    # Check if testimonials exist
    testimonial_count = await db.testimonials.count_documents({})
    if testimonial_count == 0:
        sample_testimonials = [
            Testimonial(
                clientName="Sarah Johnson",
                role="Bride", 
                text="Sophographs captured our wedding beautifully at such an affordable price. The quality exceeded our expectations!",
                rating=5
            ),
            Testimonial(
                clientName="Mike Chen",
                role="Business Owner",
                text="Professional headshots for my team without the premium price tag. Highly recommend!",
                rating=5
            ),
            Testimonial(
                clientName="Emily Davis", 
                role="Model",
                text="Amazing portfolio shots that helped launch my modeling career. Great value for money!",
                rating=5
            )
        ]
        
        for testimonial in sample_testimonials:
            await db.testimonials.insert_one(testimonial.dict())
        logger.info("Initialized testimonials")

    # Check if service packages exist
    package_count = await db.service_packages.count_documents({})
    if package_count == 0:
        sample_packages = [
            ServicePackage(
                name="Portrait Session",
                price="$99", 
                duration="1 hour",
                features=[
                    "30+ edited photos",
                    "High-resolution downloads", 
                    "Online gallery",
                    "Professional editing"
                ],
                popular=False
            ),
            ServicePackage(
                name="Event Coverage",
                price="$299",
                duration="4 hours",
                features=[
                    "200+ edited photos",
                    "Same-day preview",
                    "Online gallery", 
                    "Print release included",
                    "Professional editing"
                ],
                popular=True
            ),
            ServicePackage(
                name="Commercial Shoot",
                price="$199",
                duration="2 hours", 
                features=[
                    "50+ edited photos",
                    "Commercial license",
                    "Multiple formats",
                    "Rush delivery available"
                ],
                popular=False
            )
        ]
        
        for package in sample_packages:
            await db.service_packages.insert_one(package.dict())
        logger.info("Initialized service packages")

# API Routes

@api_router.get("/", response_model=APIResponse)
async def root():
    return APIResponse(success=True, message="Sophographs API is running", data={"version": "1.0.0"})

@api_router.get("/hero", response_model=APIResponse)
async def get_hero_section():
    """Get hero section data"""
    hero_data = HeroSection(
        businessName="Sophographs",
        tagline="Professional Photography at Affordable Prices", 
        subtitle="Capturing life's precious moments without breaking the budget",
        ctaText="View Portfolio"
    )
    return APIResponse(success=True, message="Hero section retrieved", data=hero_data.dict())

@api_router.post("/contact", response_model=APIResponse)
async def submit_contact_form(contact_data: ContactSubmissionCreate):
    """Handle contact form submissions"""
    try:
        # Create contact submission with generated ID and timestamp
        submission = ContactSubmission(**contact_data.dict())
        
        # Save to database
        result = await db.contact_submissions.insert_one(submission.dict())
        
        if result.inserted_id:
            return APIResponse(
                success=True, 
                message="Thank you for your message! We'll get back to you within 24 hours.",
                data={"submissionId": submission.id}
            )
        else:
            raise HTTPException(status_code=500, detail="Failed to save contact submission")
            
    except Exception as e:
        logger.error(f"Contact form submission error: {e}")
        raise HTTPException(status_code=500, detail="Something went wrong. Please try again.")

@api_router.get("/portfolio", response_model=APIResponse)
async def get_portfolio():
    """Get all portfolio images organized by category"""
    try:
        # Fetch all portfolio images
        images_cursor = db.portfolio_images.find({}).sort("order", 1)
        images = await images_cursor.to_list(1000)
        
        # Convert to PortfolioImage objects
        portfolio_images = [PortfolioImage(**img) for img in images]
        
        # Group by category
        categories_data = {
            "portraits": {"id": "portraits", "name": "Portraits", "description": "Professional headshots and portrait sessions", "images": []},
            "landscapes": {"id": "landscapes", "name": "Landscapes", "description": "Breathtaking natural scenery and outdoor photography", "images": []},
            "events": {"id": "events", "name": "Events", "description": "Weddings, concerts, and special occasions", "images": []},
            "commercial": {"id": "commercial", "name": "Commercial", "description": "Product photography and brand imaging", "images": []}
        }
        
        # Group images by category
        for image in portfolio_images:
            if image.category in categories_data:
                categories_data[image.category]["images"].append(image)
        
        # Create response
        portfolio_response = PortfolioResponse(
            title="Our Portfolio",
            subtitle="Showcasing our diverse range of photography services",
            categories=[PortfolioCategory(**cat_data) for cat_data in categories_data.values()]
        )
        
        return APIResponse(success=True, message="Portfolio retrieved", data=portfolio_response.dict())
        
    except Exception as e:
        logger.error(f"Portfolio retrieval error: {e}")
        raise HTTPException(status_code=500, detail="Failed to retrieve portfolio")

@api_router.get("/testimonials", response_model=APIResponse)  
async def get_testimonials():
    """Get all approved testimonials"""
    try:
        testimonials_cursor = db.testimonials.find({"approved": True}).sort("dateAdded", -1)
        testimonials = await testimonials_cursor.to_list(1000)
        
        testimonial_objects = [Testimonial(**testimonial) for testimonial in testimonials]
        
        response = TestimonialsResponse(
            title="What Our Clients Say",
            reviews=testimonial_objects
        )
        
        return APIResponse(success=True, message="Testimonials retrieved", data=response.dict())
        
    except Exception as e:
        logger.error(f"Testimonials retrieval error: {e}")
        raise HTTPException(status_code=500, detail="Failed to retrieve testimonials")

@api_router.get("/services", response_model=APIResponse)
async def get_services():
    """Get all service packages"""
    try:
        packages_cursor = db.service_packages.find({})
        packages = await packages_cursor.to_list(1000)
        
        package_objects = [ServicePackage(**package) for package in packages]
        
        response = ServicesResponse(
            title="Our Services", 
            subtitle="Affordable photography packages tailored to your needs",
            packages=package_objects
        )
        
        return APIResponse(success=True, message="Services retrieved", data=response.dict())
        
    except Exception as e:
        logger.error(f"Services retrieval error: {e}")
        raise HTTPException(status_code=500, detail="Failed to retrieve services")

@api_router.get("/business-info", response_model=APIResponse)
async def get_business_info():
    """Get business information including about and contact details"""
    try:
        # Static business information (could be made dynamic later)
        business_info = BusinessInfo(
            about=BusinessAbout(
                title="About Sophographs",
                description="We believe that everyone deserves beautiful, professional photography. At Sophographs, we offer high-quality photography services at prices that won't break your budget. Whether it's portraits, landscapes, events, or commercial work, we're passionate about capturing the perfect shot for you.",
                stats=[
                    BusinessStats(number="500+", label="Happy Clients"),
                    BusinessStats(number="2000+", label="Photos Taken"),
                    BusinessStats(number="3", label="Years Experience"),
                    BusinessStats(number="100%", label="Satisfaction Rate")
                ]
            ),
            contact=BusinessContact(
                title="Get In Touch",
                subtitle="Ready to capture your perfect moment?",
                email="hello@sophographs.com",
                phone="+1 (555) 123-4567", 
                address="123 Photography Lane, Creative City, CC 12345",
                socialMedia=SocialMedia(
                    instagram="@sophographs",
                    facebook="Sophographs Photography",
                    twitter="@sophographs"
                ),
                hours=BusinessHours(
                    weekdays="9:00 AM - 6:00 PM",
                    weekends="10:00 AM - 4:00 PM"
                )
            )
        )
        
        return APIResponse(success=True, message="Business info retrieved", data=business_info.dict())
        
    except Exception as e:
        logger.error(f"Business info retrieval error: {e}")
        raise HTTPException(status_code=500, detail="Failed to retrieve business information")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_db():
    await init_sample_data()
    logger.info("Database initialized successfully")

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()