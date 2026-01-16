document.getElementById('searchForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    await searchInvestors();
});

async function searchInvestors() {
    const sector = document.getElementById('sector').value.trim();
    const country = document.getElementById('country').value.trim();
    const resultsDiv = document.getElementById('results');
    const searchBtn = document.querySelector('.search-btn');
    
    if (!sector || !country) {
        showError('Please enter both sector and country!');
        return;
    }
    
    // Loading state
    searchBtn.classList.add('loading');
    searchBtn.disabled = true;
    showSkeleton();
    
    try {
        // Simulate realistic API delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // UNCOMMENT BELOW FOR REAL OPENAI (IF OPENAPI INTEGRATION IF KEY AVAILABLE)
        // const response = await callOpenAI(sector, country);
        // displayResults(response);
        
        // CURRENT FOR DEMO: Mock AI
        const mockResponse = await mockAIResponse(sector, country);
        displayResults(mockResponse);
        
    } catch (error) {
        console.error('AI Search Error:', error);
        showError('Search failed. Please try again!');
    } finally {
        searchBtn.classList.remove('loading');
        searchBtn.disabled = false;
    }
}

// REAL OPENAI API INTEGRATION 
    async function callOpenAI(sector, country) {
    const API_KEY = 'YOUR_OPENAI_API_KEY_HERE'; // Get from https://platform.openai.com/api-keys
    
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${API_KEY}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [{
                role: 'user',
                content: `Suggest 3 investors who invest in the ${sector} sector in ${country}. 
                Give one-line reasoning for each. Return ONLY JSON format:
                {
                  "investors": [
                    {"name": "Investor Name", "reason": "One line reason"},
                    {"name": "Investor Name", "reason": "One line reason"},
                    {"name": "Investor Name", "reason": "One line reason"}
                  ]
                }`
            }],
            max_tokens: 400,
            temperature: 0.3
        })
    });
    
    if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
    }
    
    const data = await response.json();
    return parseAIResponse(data.choices[0].message.content);
}

function parseAIResponse(aiText) {
    try {
        const jsonMatch = aiText.match(/\{.*\}/s);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }
        throw new Error('Invalid AI response format');
    } catch (error) {
        console.warn('AI response parsing failed, using mock data');
        return mockAIResponse('Technology', 'Global');
    }
}

function showSkeleton() {
    document.getElementById('results').innerHTML = `
        <div style="background: rgba(255,255,255,0.08); border-radius: 16px; padding: 1.5rem; margin: 1rem 0; animation: pulse 1.5s infinite;"></div>
        <div style="background: rgba(255,255,255,0.08); border-radius: 16px; padding: 1.5rem; margin: 1rem 0; animation: pulse 1.5s infinite;"></div>
        <div style="background: rgba(255,255,255,0.08); border-radius: 16px; padding: 1.5rem; margin: 1rem 0; animation: pulse 1.5s infinite;"></div>
        <style>
            @keyframes pulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.5; }
            }
        </style>
    `;
}

function showError(message) {
    document.getElementById('results').innerHTML = `
        <div style="background: rgba(239, 68, 68, 0.15); border: 1px solid rgba(239, 68, 68, 0.3); color: #fca5a5; padding: 1.5rem; border-radius: 16px; text-align: center;">
            <h3 style="margin-bottom: 0.5rem;"> Search Error</h3>
            <p>${message}</p>
        </div>
    `;
}

async function mockAIResponse(sector, country) {
    return {
        investors: [
            {
                name: "Sequoia Capital",
                reason: `Leading VC with extensive ${sector.toLowerCase()} portfolio in ${country}. $500M+ deployed across 20+ startups with 5 unicorns.`
            },
            {
                name: "Accel",
                reason: `Active ${sector.toLowerCase()} investor in ${country} with 15+ successful exits. Focus on Series A/B growth stage.`
            },
            {
                name: "Tiger Global",
                reason: `Aggressive growth investor targeting ${sector.toLowerCase()} scaleups in ${country}. $2B+ AUM in regional funds.`
            }
        ]
    };
}

function displayResults(data) {
    const resultsDiv = document.getElementById('results');
    let html = '<h3 style="margin-bottom: 1.5rem; font-size: 1.25rem; font-weight: 600; text-align: center;"> Top 3 Investor Matches</h3>';
    
    data.investors.forEach((investor, index) => {
        html += `
            <div style="background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12); padding: 1.75rem; margin: 1.25rem 0; border-radius: 20px; transition: all 0.3s ease; position: relative;">
                <div style="font-weight: 600; font-size: 1.25rem; color: #ffffff; margin-bottom: 0.75rem;">${investor.name}</div>
                <div style="color: rgba(255,255,255,0.85); line-height: 1.6;">${investor.reason}</div>
            </div>
        `;
    });
    
    resultsDiv.innerHTML = html;
}
