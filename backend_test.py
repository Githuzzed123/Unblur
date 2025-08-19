#!/usr/bin/env python3
"""
Comprehensive Backend API Testing for Sophographs Photography Website
Tests all implemented API endpoints with proper validation and error handling
"""

import requests
import json
import sys
from datetime import datetime
from typing import Dict, Any

# Get backend URL from frontend .env file
def get_backend_url():
    try:
        with open('/app/frontend/.env', 'r') as f:
            for line in f:
                if line.startswith('REACT_APP_BACKEND_URL='):
                    return line.split('=', 1)[1].strip()
    except Exception as e:
        print(f"Error reading backend URL: {e}")
        return None

BASE_URL = get_backend_url()
if not BASE_URL:
    print("❌ Could not determine backend URL from frontend/.env")
    sys.exit(1)

API_BASE = f"{BASE_URL}/api"

print(f"🔗 Testing backend at: {API_BASE}")
print("=" * 80)

class BackendTester:
    def __init__(self):
        self.results = {
            "total_tests": 0,
            "passed": 0,
            "failed": 0,
            "errors": []
        }
    
    def log_result(self, test_name: str, success: bool, message: str = "", details: str = ""):
        """Log test result"""
        self.results["total_tests"] += 1
        if success:
            self.results["passed"] += 1
            print(f"✅ {test_name}: {message}")
        else:
            self.results["failed"] += 1
            error_info = f"{test_name}: {message}"
            if details:
                error_info += f" - {details}"
            self.results["errors"].append(error_info)
            print(f"❌ {test_name}: {message}")
            if details:
                print(f"   Details: {details}")
    
    def test_api_root(self):
        """Test API root endpoint"""
        try:
            response = requests.get(f"{API_BASE}/", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "version" in data.get("data", {}):
                    self.log_result("API Root", True, "API is running and accessible")
                    return True
                else:
                    self.log_result("API Root", False, "Invalid response format", str(data))
            else:
                self.log_result("API Root", False, f"HTTP {response.status_code}", response.text[:200])
        except Exception as e:
            self.log_result("API Root", False, "Connection failed", str(e))
        return False
    
    def test_hero_endpoint(self):
        """Test GET /api/hero endpoint"""
        try:
            response = requests.get(f"{API_BASE}/hero", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "businessName" in data.get("data", {}):
                    hero_data = data["data"]
                    required_fields = ["businessName", "tagline", "subtitle", "ctaText"]
                    missing_fields = [field for field in required_fields if field not in hero_data]
                    
                    if not missing_fields:
                        self.log_result("Hero Endpoint", True, f"All required fields present: {required_fields}")
                        return True
                    else:
                        self.log_result("Hero Endpoint", False, f"Missing fields: {missing_fields}")
                else:
                    self.log_result("Hero Endpoint", False, "Invalid response structure", str(data))
            else:
                self.log_result("Hero Endpoint", False, f"HTTP {response.status_code}", response.text[:200])
        except Exception as e:
            self.log_result("Hero Endpoint", False, "Request failed", str(e))
        return False
    
    def test_portfolio_endpoint(self):
        """Test GET /api/portfolio endpoint"""
        try:
            response = requests.get(f"{API_BASE}/portfolio", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "categories" in data.get("data", {}):
                    portfolio_data = data["data"]
                    categories = portfolio_data["categories"]
                    
                    # Check if we have the expected categories
                    expected_categories = ["portraits", "landscapes", "events", "commercial"]
                    found_categories = [cat["id"] for cat in categories]
                    
                    if len(categories) > 0:
                        # Check if each category has images
                        categories_with_images = [cat for cat in categories if len(cat.get("images", [])) > 0]
                        
                        if len(categories_with_images) > 0:
                            self.log_result("Portfolio Endpoint", True, 
                                          f"Found {len(categories)} categories with {sum(len(cat.get('images', [])) for cat in categories)} total images")
                            return True
                        else:
                            self.log_result("Portfolio Endpoint", False, "No images found in any category")
                    else:
                        self.log_result("Portfolio Endpoint", False, "No categories found")
                else:
                    self.log_result("Portfolio Endpoint", False, "Invalid response structure", str(data))
            else:
                self.log_result("Portfolio Endpoint", False, f"HTTP {response.status_code}", response.text[:200])
        except Exception as e:
            self.log_result("Portfolio Endpoint", False, "Request failed", str(e))
        return False
    
    def test_services_endpoint(self):
        """Test GET /api/services endpoint"""
        try:
            response = requests.get(f"{API_BASE}/services", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "packages" in data.get("data", {}):
                    services_data = data["data"]
                    packages = services_data["packages"]
                    
                    if len(packages) > 0:
                        # Check if packages have required fields
                        required_fields = ["name", "price", "duration", "features"]
                        valid_packages = 0
                        
                        for package in packages:
                            if all(field in package for field in required_fields):
                                valid_packages += 1
                        
                        if valid_packages == len(packages):
                            self.log_result("Services Endpoint", True, 
                                          f"Found {len(packages)} valid service packages")
                            return True
                        else:
                            self.log_result("Services Endpoint", False, 
                                          f"Only {valid_packages}/{len(packages)} packages have all required fields")
                    else:
                        self.log_result("Services Endpoint", False, "No service packages found")
                else:
                    self.log_result("Services Endpoint", False, "Invalid response structure", str(data))
            else:
                self.log_result("Services Endpoint", False, f"HTTP {response.status_code}", response.text[:200])
        except Exception as e:
            self.log_result("Services Endpoint", False, "Request failed", str(e))
        return False
    
    def test_testimonials_endpoint(self):
        """Test GET /api/testimonials endpoint"""
        try:
            response = requests.get(f"{API_BASE}/testimonials", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "reviews" in data.get("data", {}):
                    testimonials_data = data["data"]
                    reviews = testimonials_data["reviews"]
                    
                    if len(reviews) > 0:
                        # Check if reviews have required fields
                        required_fields = ["clientName", "role", "text", "rating"]
                        valid_reviews = 0
                        
                        for review in reviews:
                            if all(field in review for field in required_fields):
                                # Check rating is valid (1-5)
                                if 1 <= review["rating"] <= 5:
                                    valid_reviews += 1
                        
                        if valid_reviews == len(reviews):
                            self.log_result("Testimonials Endpoint", True, 
                                          f"Found {len(reviews)} valid testimonials")
                            return True
                        else:
                            self.log_result("Testimonials Endpoint", False, 
                                          f"Only {valid_reviews}/{len(reviews)} testimonials are valid")
                    else:
                        self.log_result("Testimonials Endpoint", False, "No testimonials found")
                else:
                    self.log_result("Testimonials Endpoint", False, "Invalid response structure", str(data))
            else:
                self.log_result("Testimonials Endpoint", False, f"HTTP {response.status_code}", response.text[:200])
        except Exception as e:
            self.log_result("Testimonials Endpoint", False, "Request failed", str(e))
        return False
    
    def test_business_info_endpoint(self):
        """Test GET /api/business-info endpoint"""
        try:
            response = requests.get(f"{API_BASE}/business-info", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "about" in data.get("data", {}) and "contact" in data.get("data", {}):
                    business_data = data["data"]
                    
                    # Check about section
                    about = business_data["about"]
                    about_fields = ["title", "description", "stats"]
                    
                    # Check contact section
                    contact = business_data["contact"]
                    contact_fields = ["title", "email", "phone", "address", "socialMedia", "hours"]
                    
                    about_valid = all(field in about for field in about_fields)
                    contact_valid = all(field in contact for field in contact_fields)
                    
                    if about_valid and contact_valid:
                        self.log_result("Business Info Endpoint", True, 
                                      "About and contact sections have all required fields")
                        return True
                    else:
                        missing = []
                        if not about_valid:
                            missing.append("about section fields")
                        if not contact_valid:
                            missing.append("contact section fields")
                        self.log_result("Business Info Endpoint", False, f"Missing: {', '.join(missing)}")
                else:
                    self.log_result("Business Info Endpoint", False, "Invalid response structure", str(data))
            else:
                self.log_result("Business Info Endpoint", False, f"HTTP {response.status_code}", response.text[:200])
        except Exception as e:
            self.log_result("Business Info Endpoint", False, "Request failed", str(e))
        return False
    
    def test_contact_form_valid_submission(self):
        """Test POST /api/contact with valid data"""
        valid_contact_data = {
            "firstName": "Emma",
            "lastName": "Wilson",
            "email": "emma.wilson@email.com",
            "serviceInterest": "Portrait Session",
            "message": "Hi! I'm interested in booking a portrait session for my family. We're looking for something professional but relaxed. Could you please provide more details about your portrait packages and availability?"
        }
        
        try:
            response = requests.post(f"{API_BASE}/contact", 
                                   json=valid_contact_data, 
                                   headers={"Content-Type": "application/json"},
                                   timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "submissionId" in data.get("data", {}):
                    self.log_result("Contact Form (Valid)", True, 
                                  f"Form submitted successfully with ID: {data['data']['submissionId']}")
                    return True
                else:
                    self.log_result("Contact Form (Valid)", False, "Invalid response structure", str(data))
            else:
                self.log_result("Contact Form (Valid)", False, f"HTTP {response.status_code}", response.text[:200])
        except Exception as e:
            self.log_result("Contact Form (Valid)", False, "Request failed", str(e))
        return False
    
    def test_contact_form_invalid_submissions(self):
        """Test POST /api/contact with invalid data"""
        test_cases = [
            {
                "name": "Missing firstName",
                "data": {
                    "lastName": "Smith",
                    "email": "john.smith@email.com",
                    "serviceInterest": "Event Coverage",
                    "message": "I need event photography for my wedding next month."
                }
            },
            {
                "name": "Invalid email",
                "data": {
                    "firstName": "Jane",
                    "lastName": "Doe",
                    "email": "invalid-email",
                    "serviceInterest": "Commercial Shoot",
                    "message": "Looking for commercial photography services for my business."
                }
            },
            {
                "name": "Message too short",
                "data": {
                    "firstName": "Bob",
                    "lastName": "Johnson",
                    "email": "bob@email.com",
                    "serviceInterest": "Other",
                    "message": "Hi"
                }
            },
            {
                "name": "Invalid service interest",
                "data": {
                    "firstName": "Alice",
                    "lastName": "Brown",
                    "email": "alice@email.com",
                    "serviceInterest": "Invalid Service",
                    "message": "I'm interested in your photography services for my upcoming event."
                }
            }
        ]
        
        validation_working = True
        
        for test_case in test_cases:
            try:
                response = requests.post(f"{API_BASE}/contact", 
                                       json=test_case["data"], 
                                       headers={"Content-Type": "application/json"},
                                       timeout=10)
                
                # Should return 422 (validation error) or 400 (bad request)
                if response.status_code in [400, 422]:
                    self.log_result(f"Contact Form Validation ({test_case['name']})", True, 
                                  f"Correctly rejected with HTTP {response.status_code}")
                else:
                    self.log_result(f"Contact Form Validation ({test_case['name']})", False, 
                                  f"Should reject invalid data but got HTTP {response.status_code}")
                    validation_working = False
            except Exception as e:
                self.log_result(f"Contact Form Validation ({test_case['name']})", False, 
                              "Request failed", str(e))
                validation_working = False
        
        return validation_working
    
    def run_all_tests(self):
        """Run all backend tests"""
        print("🚀 Starting Backend API Tests")
        print("-" * 40)
        
        # Test API connectivity first
        if not self.test_api_root():
            print("\n❌ API is not accessible. Stopping tests.")
            return self.results
        
        print()
        
        # Test all endpoints
        print("📋 Testing API Endpoints:")
        self.test_hero_endpoint()
        self.test_portfolio_endpoint()
        self.test_services_endpoint()
        self.test_testimonials_endpoint()
        self.test_business_info_endpoint()
        
        print("\n📝 Testing Contact Form:")
        self.test_contact_form_valid_submission()
        self.test_contact_form_invalid_submissions()
        
        return self.results
    
    def print_summary(self):
        """Print test summary"""
        print("\n" + "=" * 80)
        print("📊 TEST SUMMARY")
        print("=" * 80)
        print(f"Total Tests: {self.results['total_tests']}")
        print(f"✅ Passed: {self.results['passed']}")
        print(f"❌ Failed: {self.results['failed']}")
        
        if self.results['failed'] > 0:
            print(f"\n🔍 FAILED TESTS:")
            for i, error in enumerate(self.results['errors'], 1):
                print(f"{i}. {error}")
        
        success_rate = (self.results['passed'] / self.results['total_tests']) * 100 if self.results['total_tests'] > 0 else 0
        print(f"\n📈 Success Rate: {success_rate:.1f}%")
        
        if success_rate >= 90:
            print("🎉 Excellent! Backend is working well.")
        elif success_rate >= 70:
            print("⚠️  Good, but some issues need attention.")
        else:
            print("🚨 Multiple issues detected. Backend needs fixes.")

def main():
    """Main test execution"""
    tester = BackendTester()
    results = tester.run_all_tests()
    tester.print_summary()
    
    # Return appropriate exit code
    if results['failed'] == 0:
        print("\n✅ All tests passed!")
        sys.exit(0)
    else:
        print(f"\n❌ {results['failed']} test(s) failed!")
        sys.exit(1)

if __name__ == "__main__":
    main()