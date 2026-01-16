# Investor Search AI

[![Netlify](https://img.shields.io/badge/Live_Demo-Netlify-brightgreen)](https://effortless-pastelito-db9379.netlify.app/)
[![Glassmorphism](https://img.shields.io/badge/Design-Glassmorphism-blueviolet)](https://css.glass)
[![AI_Ready](https://img.shields.io/badge/AI-OpenAI%20Ready-green)](https://platform.openai.com)

## Live Demo
**[https://effortless-pastelito-db9379.netlify.app/](https://effortless-pastelito-db9379.netlify.app/)**

**Test it now:** FinTech + India → Sequoia, Accel, Tiger Global

## Features
 -> AI-powered investor discovery  
 -> Glassmorphism design  
 -> Loading skeletons + smooth animations  
 -> Mobile-responsive  
 -> OpenAI API ready (We can uncomment 2 lines if API key is available)  
 -> Production grade error handling  

## Quick Start 

```bash
# 1. Clone/Download
git clone https://github.com/Jeno08/investor-search-ai.git
cd investor-search-ai

# 2. Open 
index.html

# 3. Test demo
Sector: "FinTech" | Country: "India" → Click Search

## AI Integration

Current: Mock AI (we are using Demo)

Input: "Healthcare" + "USA"
Output: Sequoia, Accel, Tiger Global (2s response)

Production level: OpenAI GPT-3.5 (Uncomment 2 lines)

// script.js line 38-39
const response = await callOpenAI(sector, country);
displayResults(response);

## Tech Stack

Frontend: HTML5 + CSS3 + Vanilla JS
Design: Glassmorphism 
AI: Mock data (If API key available: OpenAI GPT-3.5 Turbo)
Deployment: Netlify (CI/CD)

