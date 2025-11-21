# API Documentation  
This document provides the full documentation for the **Math API** and **Quotes API** implemented in this project.

---

# 1. Math API

The Math API provides various mathematical computations through simple GET endpoints.  
All responses are returned in **JSON format**, except in error cases when noted.

---

## 1.1 Circle Calculations

### **Endpoint**  
`GET /math/circle/:radius`

### **Description**  
Given a numeric `radius`, this endpoint returns the **area** and **circumference** of a circle.

### **Example Request**  
`/math/circle/2`

### **Example Response**
{
  "radius": 2,
  "area": 12.566370614359172,
  "circumference": 12.566370614359172
}

### **Errors**
- 400 Invalid or missing radius

---

## 1.2 Rectangle Calculations

### **Endpoint**  
`GET /math/rectangle/:width/:height`

### **Description**  
Returns the **area** and **perimeter** of a rectangle.

### **Example Request**  
`/math/rectangle/4/2`

### **Example Response**
{
  "width": 4,
  "height": 2,
  "area": 8,
  "perimeter": 12
}

---

## 1.3 Power Calculation With Optional Root

### **Endpoint**  
`GET /math/power/:base/:exponent`

### **Optional Query Parameter**  
`?root=true`

### **Example Request**  
`/math/power/4/2`

### **Example Response**
{
  "result": 16
}

### **Example Request with Root**  
`/math/power/9/2?root=true`

### **Example Response with Root**
{
  "result": 81,
  "root": 3
}

