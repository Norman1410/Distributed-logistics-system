# Distributed Logistics and Parcel Tracking System

This repository contains an educational distributed logistics system designed to simulate parcel registration, routing, and tracking across multiple local nodes and a central node.

The project was developed as an academic exercise to demonstrate:

- Distributed systems
- RESTful APIs
- Database integration
- Authentication and authorization
- Multi-frontend architectures

---

## Project Overview

The system is composed of several independent services that communicate with each other.

---

## Central Node

- Node.js and Express based API
- Connected to Supabase (PostgreSQL)

### Responsibilities

- Validate authorized local nodes
- Store global shipment and delivery data
- Coordinate information between nodes

---

## Local Nodes

- Two independent local nodes
- Node.js and Express APIs
- Connected to SQL Server

### Responsibilities

- Register packages locally
- Synchronize data with the central node

---

## Logistics Web Application

- React-based web application
- Intended for internal staff

### Main features

- Package registration
- Route assignment
- Delivery confirmation

### Backend

- Node.js service
- Communicates with Supabase and the central node

---

## Client PWA

- React-based Progressive Web Application
- Supabase Authentication (Magic Link)
- Intended for end users

### Main features

- Email-based login, supabase
- Shipment tracking
- Delivery status visualization

## Repository Structure
- api-nodo-central/
- api-nodo-local/
- api-nodo-local-2/
- logistica-webapp/
- backend/
- PWAClientes/pwa-clientes/
- scriptproyecto2.sql (for local nodes)

# Environment Configuration

Each module requires its own .env file.

- Environment files are excluded from version control
- Use the provided .env.example files as templates


## Installation

- Install dependencies in each folder that contains a package.json file.

## Running the System

- Each service must be started in a separate terminal.

### Central Node

- cd api-nodo-central
- npm start


### Local Nodes

- cd api-nodo-local
- node index.js

- cd api-nodo-local-2
- node index.js


### Logistics Web App

cd logistica-webapp
npm start


### Logistics Backend

cd logistica-webapp/backend
npm start

### Client PWA

- cd PWAClientes/pwa-clientes
- npm start

*Thx*