// ============ PEST DATABASE ============
const pestDatabase = [
    {
        id: 1,
        name: "Aphids",
        scientific: "Aphidoidea",
        crops: ["Rice", "Wheat", "Cotton", "Vegetables"],
        description: "Small sap-sucking insects that can transmit plant viruses",
        severity: ["Low", "Medium", "High"],
        image: "🐛",
        organic: [
            "Spray neem oil solution (2-3ml per liter)",
            "Release ladybugs as natural predators",
            "Use garlic-chili spray",
            "Apply insecticidal soap"
        ],
        chemical: [
            "Imidacloprid 17.8% SL (0.3ml/L)",
            "Thiamethoxam 25% WG (0.2g/L)",
            "Acetamiprid 20% SP (0.2g/L)"
        ],
        preventive: [
            "Regular crop monitoring",
            "Remove infected plant parts",
            "Maintain proper plant spacing",
            "Avoid excessive nitrogen fertilization"
        ]
    },
    {
        id: 2,
        name: "Brown Planthopper",
        scientific: "Nilaparvata lugens",
        crops: ["Rice"],
        description: "Major rice pest causing hopper burn and transmitting viral diseases",
        severity: ["Medium", "High"],
        image: "🦗",
        organic: [
            "Drain water from fields periodically",
            "Use light traps at night",
            "Encourage natural predators like spiders",
            "Apply neem cake to soil"
        ],
        chemical: [
            "Buprofezin 25% SC (1ml/L)",
            "Pymetrozine 50% WG (0.3g/L)",
            "Dinotefuran 20% SG (0.3g/L)"
        ],
        preventive: [
            "Avoid close planting",
            "Use resistant rice varieties",
            "Split nitrogen application",
            "Maintain field sanitation"
        ]
    },
    {
        id: 3,
        name: "Cotton Bollworm",
        scientific: "Helicoverpa armigera",
        crops: ["Cotton", "Tomato", "Chickpea"],
        description: "Polyphagous pest that damages cotton bolls and other crops",
        severity: ["High"],
        image: "🐛",
        organic: [
            "Install pheromone traps",
            "Release Trichogramma parasitoids",
            "Apply Bacillus thuringiensis (Bt)",
            "Use HaNPV (Nuclear Polyhedrosis Virus)"
        ],
        chemical: [
            "Emamectin benzoate 5% SG (0.4g/L)",
            "Spinosad 45% SC (0.2ml/L)",
            "Chlorantraniliprole 18.5% SC (0.3ml/L)"
        ],
        preventive: [
            "Early sowing",
            "Intercropping with trap crops",
            "Bird perches in field",
            "Destroy crop residues"
        ]
    },
    {
        id: 4,
        name: "Whitefly",
        scientific: "Bemisia tabaci",
        crops: ["Cotton", "Tomato", "Brinjal", "Chilli"],
        description: "Sap-sucking pest that transmits viral diseases and causes leaf curl",
        severity: ["Low", "Medium", "High"],
        image: "🪰",
        organic: [
            "Yellow sticky traps",
            "Neem oil spray (3ml/L)",
            "Spray with soap solution",
            "Encourage natural enemies"
        ],
        chemical: [
            "Spiromesifen 22.9% SC (0.5ml/L)",
            "Diafenthiuron 50% WP (0.8g/L)",
            "Pyriproxyfen 10% EC (1ml/L)"
        ],
        preventive: [
            "Remove alternate host weeds",
            "Avoid cotton after cotton",
            "Use reflective mulches",
            "Optimal irrigation"
        ]
    },
    {
        id: 5,
        name: "Stem Borer",
        scientific: "Scirpophaga incertulas",
        crops: ["Rice", "Sugarcane", "Maize"],
        description: "Bores into stems causing dead hearts and white heads",
        severity: ["Medium", "High"],
        image: "🐛",
        organic: [
            "Release Trichogramma egg parasitoids",
            "Use light traps",
            "Apply neem seed kernel extract",
            "Flood fields to drown pupae"
        ],
        chemical: [
            "Cartap hydrochloride 50% SP (1g/L)",
            "Chlorantraniliprole 0.4% GR (10kg/ha)",
            "Fipronil 0.3% GR (25kg/ha)"
        ],
        preventive: [
            "Clip leaf tips during transplanting",
            "Early planting",
            "Destroy stubbles after harvest",
            "Use resistant varieties"
        ]
    },
    {
        id: 6,
        name: "Red Spider Mite",
        scientific: "Tetranychus urticae",
        crops: ["Cotton", "Vegetables", "Fruit crops"],
        description: "Tiny arachnids that cause leaf stippling and webbing",
        severity: ["Low", "Medium"],
        image: "🕷️",
        organic: [
            "Spray water forcefully to dislodge",
            "Neem oil application",
            "Release predatory mites",
            "Sulfur dust application"
        ],
        chemical: [
            "Dicofol 18.5% EC (2.5ml/L)",
            "Propargite 57% EC (2ml/L)",
            "Spiromesifen 22.9% SC (0.5ml/L)"
        ],
        preventive: [
            "Maintain plant hygiene",
            "Avoid water stress",
            "Regular monitoring",
            "Avoid broad-spectrum insecticides"
        ]
    },
    {
        id: 7,
        name: "Thrips",
        scientific: "Thrips tabaci",
        crops: ["Onion", "Garlic", "Cotton", "Chilli"],
        description: "Tiny insects causing silvery patches and leaf curling",
        severity: ["Low", "Medium", "High"],
        image: "🦟",
        organic: [
            "Blue sticky traps",
            "Neem oil spray",
            "Spinosad organic formulation",
            "Kaolin clay spray"
        ],
        chemical: [
            "Fipronil 5% SC (1ml/L)",
            "Spinosad 45% SC (0.3ml/L)",
            "Cyantraniliprole 10.26% OD (0.9ml/L)"
        ],
        preventive: [
            "Mulching with reflective material",
            "Proper irrigation management",
            "Avoid planting near onion fields",
            "Timely sowing"
        ]
    },
    {
        id: 8,
        name: "Fruit Fly",
        scientific: "Bactrocera dorsalis",
        crops: ["Mango", "Guava", "Citrus", "Vegetables"],
        description: "Major pest causing fruit damage and premature fruit drop",
        severity: ["Medium", "High"],
        image: "🪰",
        organic: [
            "Methyl eugenol traps",
            "Protein bait sprays",
            "Bagging of fruits",
            "Collection and destruction of fallen fruits"
        ],
        chemical: [
            "Malathion 50% EC + protein hydrolysate",
            "Spinosad bait spray",
            "Deltamethrin 2.8% EC (1ml/L)"
        ],
        preventive: [
            "Field sanitation",
            "Early harvesting",
            "Deep ploughing after harvest",
            "Remove alternate hosts"
        ]
    }
];

// ============ CROP DATA ============
const cropData = [
    { id: 1, name: "Rice", icon: "🌾", pests: [1, 2, 5] },
    { id: 2, name: "Cotton", icon: "☁️", pests: [1, 3, 4, 6] },
    { id: 3, name: "Wheat", icon: "🌾", pests: [1] },
    { id: 4, name: "Tomato", icon: "🍅", pests: [3, 4] },
    { id: 5, name: "Vegetables", icon: "🥬", pests: [1, 6, 8] },
    { id: 6, name: "Sugarcane", icon: "🎋", pests: [5] },
    { id: 7, name: "Maize", icon: "🌽", pests: [5] },
    { id: 8, name: "Mango", icon: "🥭", pests: [8] },
    { id: 9, name: "Onion", icon: "🧅", pests: [7] },
    { id: 10, name: "Chilli", icon: "🌶️", pests: [4, 7] }
];

// ============ WEATHER DATA (SIMULATED) ============
const weatherData = {
    temperature: 28,
    humidity: 75,
    rainfall: "Light",
    forecast: "Partly cloudy with chances of light rain",
    advisory: "Favorable conditions for pest activity. Monitor crops closely."
};

// ============ SAMPLE IMAGES ============
const sampleImages = {
    leaf: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect fill="#90EE90" width="400" height="300"/><text x="200" y="140" text-anchor="middle" font-size="60">🍃</text><text x="200" y="200" text-anchor="middle" fill="#228B22" font-size="18" font-family="Arial">Leaf Sample Image</text></svg>'),
    stem: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect fill="#8FBC8F" width="400" height="300"/><text x="200" y="140" text-anchor="middle" font-size="60">🌿</text><text x="200" y="200" text-anchor="middle" fill="#228B22" font-size="18" font-family="Arial">Stem Sample Image</text></svg>'),
    fruit: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect fill="#FFA07A" width="400" height="300"/><text x="200" y="140" text-anchor="middle" font-size="60">🍅</text><text x="200" y="200" text-anchor="middle" fill="#8B0000" font-size="18" font-family="Arial">Fruit Sample Image</text></svg>')
};

// ============ API ENDPOINTS (SIMULATED) ============
const API_ENDPOINTS = {
    AUTH_REGISTER: '/api/auth/register',
    AUTH_LOGIN: '/api/auth/login',
    UPLOAD_IMAGE: '/api/upload-image',
    DETECT_PEST: '/api/detect-pest',
    GET_REPORT: '/api/pest-report',
    GET_DASHBOARD: '/api/dashboard',
    GET_RECOMMENDATIONS: '/api/recommendations',
    GET_USERS: '/api/admin/users',
    UPDATE_USER: '/api/admin/users',
    DELETE_USER: '/api/admin/users'
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { pestDatabase, cropData, weatherData, sampleImages, API_ENDPOINTS };
}