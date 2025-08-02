#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
MAGENTA='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Function to print colored output
print_header() {
    echo -e "\n${CYAN}============================================================${NC}"
    echo -e "${CYAN}$1${NC}"
    echo -e "${CYAN}============================================================${NC}\n"
}

print_step() {
    echo -e "${YELLOW}$1${NC} $2"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

# Check if .env file exists
check_env() {
    if [ ! -f "backend/.env" ]; then
        print_error ".env file not found in backend directory!"
        print_info "Please create a .env file with the following variables:"
        echo "
MONGO_URI=your_mongodb_connection_string
JWT_SECRET_KEY=your_jwt_secret
JWT_EXPIRES=7d
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
        exit 1
    fi
}

# Install dependencies
install_deps() {
    print_step "Installing dependencies for:" "Backend"
        echo "
    cd backend && npm install && cd ..
    
    print_step "Installing dependencies for:" "Frontend"
    cd frontend && npm install && cd ..
    
    print_step "Installing dependencies for:" "Dashboard"
    cd dashboard && npm install && cd ..
    
    print_success "All dependencies installed"
}

# Setup database
setup_database() {
    print_step "Setting up database with Cloudinary..."
    cd backend
    npm run upload:images
    npm run setup:cloudinary
    npm run check
    cd ..
    print_success "Database setup completed"
}

# Start all services
start_services() {
    print_step "Starting all services..."
    
    # Start backend
    cd backend && npm run dev &
    BACKEND_PID=$!
    print_info "Backend started (PID: $BACKEND_PID)"
    
    # Wait a moment
    sleep 3
    
    # Start frontend
    cd ../frontend && npm run dev &
    FRONTEND_PID=$!
    print_info "Frontend started (PID: $FRONTEND_PID)"
    
    # Wait a moment
    sleep 3
    
    # Start dashboard
    cd ../dashboard && npm run dev &
    DASHBOARD_PID=$!
    print_info "Dashboard started (PID: $DASHBOARD_PID)"
    
    print_success "All services started successfully!"
    print_info "Press Ctrl+C to stop all services"
    
    # Handle graceful shutdown
    trap 'echo -e "\n${YELLOW}Shutting down all services...${NC}"; kill $BACKEND_PID $FRONTEND_PID $DASHBOARD_PID 2>/dev/null; exit 0' INT
    
    # Wait for all processes
    wait
}

# Show help
show_help() {
    echo -e "${CYAN}CareSync Hospital Management System - Master Script${NC}"
    echo
    echo -e "${YELLOW}Available Commands:${NC}"
    echo
    echo -e "${GREEN}1. Full Setup & Start:${NC}"
    echo "   ./run-all.sh"
    echo
    echo -e "${GREEN}2. Install Dependencies Only:${NC}"
    echo "   ./run-all.sh install"
    echo
    echo -e "${GREEN}3. Setup Database Only:${NC}"
    echo "   ./run-all.sh setup"
    echo
    echo -e "${GREEN}4. Start Services Only:${NC}"
    echo "   ./run-all.sh start"
    echo
    echo -e "${GREEN}5. Verify Setup Only:${NC}"
    echo "   ./run-all.sh check"
    echo
    echo -e "${GREEN}6. Show Help:${NC}"
    echo "   ./run-all.sh help"
    echo
    echo -e "${YELLOW}Individual Backend Commands:${NC}"
    echo "   cd backend"
    echo "   npm run upload:images      # Upload images to Cloudinary"
    echo "   npm run setup:cloudinary   # Setup database with Cloudinary URLs"
    echo "   npm run setup              # Setup with local file paths"
    echo "   npm run setup:admin        # Add admin only"
    echo "   npm run setup:doctors      # Add doctors only"
    echo "   npm run check              # Verify current setup"
    echo "   npm run dev                # Start backend server"
    echo
    echo -e "${YELLOW}Frontend Commands:${NC}"
    echo "   cd frontend"
    echo "   npm run dev                # Start frontend server"
    echo
    echo -e "${YELLOW}Dashboard Commands:${NC}"
    echo "   cd dashboard"
    echo "   npm run dev                # Start dashboard server"
    echo
    echo -e "${YELLOW}Login Credentials:${NC}"
    echo "   Admin: admin@gmail.com / 123456789"
    echo "   Doctors: [email] / doctor123"
    echo
    echo -e "${YELLOW}Access URLs:${NC}"
    echo "   Frontend: http://localhost:5173"
    echo "   Dashboard: http://localhost:5174"
    echo "   Backend API: http://localhost:4000"
}

# Main function
main() {
    local command=${1:-all}
    
    print_header "CareSync Hospital Management System"
    
    case $command in
        "install")
            print_header "Installing Dependencies"
            install_deps
            print_success "All dependencies installed successfully!"
            ;;
        "setup")
            print_header "Setting Up Database"
            check_env
            setup_database
            print_success "Database setup completed successfully!"
            ;;
        "check")
            print_header "Verifying Setup"
            check_env
            cd backend && npm run check && cd ..
            ;;
        "start")
            print_header "Starting All Services"
            start_services
            ;;
        "help")
            show_help
            ;;
        "all")
            print_header "Full Setup & Start"
            
            # Check environment
            check_env
            
            # Install dependencies
            install_deps
            
            # Setup database
            setup_database
            
            # Start services
            start_services
            ;;
        *)
            print_error "Unknown command: $command"
            show_help
            exit 1
            ;;
    esac
}

# Run the script
main "$@" 