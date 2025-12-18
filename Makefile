# Maria AI - Makefile for easy management

.PHONY: help start stop restart logs build clean status

# Default target
help:
	@echo "Maria AI - Docker Management"
	@echo ""
	@echo "Available commands:"
	@echo "  make start    - Start all services"
	@echo "  make stop     - Stop all services"  
	@echo "  make restart  - Restart all services"
	@echo "  make logs     - Show all logs"
	@echo "  make build    - Build containers"
	@echo "  make clean    - Clean system"
	@echo "  make status   - Show status"

# Start all services
start:
	@echo "Starting Maria AI..."
	docker-compose up -d
	@echo "Maria AI started! Check http://localhost:3000"

# Stop all services
stop:
	@echo "Stopping Maria AI..."
	docker-compose down

# Restart all services
restart:
	@echo "Restarting Maria AI..."
	docker-compose restart

# Show logs
logs:
	docker-compose logs -f

# Build containers
build:
	@echo "Building containers..."
	docker-compose build --no-cache

# Clean system
clean:
	@echo "Cleaning system..."
	docker-compose down -v
	docker system prune -f
	docker volume prune -f

# Show status
status:
	docker-compose ps