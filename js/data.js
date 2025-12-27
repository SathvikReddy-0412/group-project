// Sample Assessment Questions
const assessmentQuestions = [
    {
        id: 1,
        text: "I enjoy solving complex mathematical problems and puzzles.",
        category: "analytical",
        options: [
            { text: "Strongly Agree", points: 5 },
            { text: "Agree", points: 4 },
            { text: "Neutral", points: 3 },
            { text: "Disagree", points: 2 }
        ]
    },
    {
        id: 2,
        text: "I prefer working with computers and technology.",
        category: "technical",
        options: [
            { text: "Strongly Agree", points: 5 },
            { text: "Agree", points: 4 },
            { text: "Neutral", points: 3 },
            { text: "Disagree", points: 2 }
        ]
    },
    {
        id: 3,
        text: "I enjoy creating art, music, or other forms of creative expression.",
        category: "creative",
        options: [
            { text: "Strongly Agree", points: 5 },
            { text: "Agree", points: 4 },
            { text: "Neutral", points: 3 },
            { text: "Disagree", points: 2 }
        ]
    },
    {
        id: 4,
        text: "I like helping people and working in teams.",
        category: "social",
        options: [
            { text: "Strongly Agree", points: 5 },
            { text: "Agree", points: 4 },
            { text: "Neutral", points: 3 },
            { text: "Disagree", points: 2 }
        ]
    },
    {
        id: 5,
        text: "I am comfortable taking charge and leading projects.",
        category: "leadership",
        options: [
            { text: "Strongly Agree", points: 5 },
            { text: "Agree", points: 4 },
            { text: "Neutral", points: 3 },
            { text: "Disagree", points: 2 }
        ]
    },
    {
        id: 6,
        text: "I enjoy writing code and building software applications.",
        category: "technical",
        options: [
            { text: "Strongly Agree", points: 5 },
            { text: "Agree", points: 4 },
            { text: "Neutral", points: 3 },
            { text: "Disagree", points: 2 }
        ]
    },
    {
        id: 7,
        text: "I like analyzing data and finding patterns.",
        category: "analytical",
        options: [
            { text: "Strongly Agree", points: 5 },
            { text: "Agree", points: 4 },
            { text: "Neutral", points: 3 },
            { text: "Disagree", points: 2 }
        ]
    },
    {
        id: 8,
        text: "I enjoy designing visual content and user interfaces.",
        category: "creative",
        options: [
            { text: "Strongly Agree", points: 5 },
            { text: "Agree", points: 4 },
            { text: "Neutral", points: 3 },
            { text: "Disagree", points: 2 }
        ]
    },
    {
        id: 9,
        text: "I prefer collaborating with others rather than working alone.",
        category: "social",
        options: [
            { text: "Strongly Agree", points: 5 },
            { text: "Agree", points: 4 },
            { text: "Neutral", points: 3 },
            { text: "Disagree", points: 2 }
        ]
    },
    {
        id: 10,
        text: "I am good at planning and organizing events or projects.",
        category: "leadership",
        options: [
            { text: "Strongly Agree", points: 5 },
            { text: "Agree", points: 4 },
            { text: "Neutral", points: 3 },
            { text: "Disagree", points: 2 }
        ]
    },
    {
        id: 11,
        text: "I enjoy troubleshooting technical issues.",
        category: "technical",
        options: [
            { text: "Strongly Agree", points: 5 },
            { text: "Agree", points: 4 },
            { text: "Neutral", points: 3 },
            { text: "Disagree", points: 2 }
        ]
    },
    {
        id: 12,
        text: "I like conducting research and experiments.",
        category: "analytical",
        options: [
            { text: "Strongly Agree", points: 5 },
            { text: "Agree", points: 4 },
            { text: "Neutral", points: 3 },
            { text: "Disagree", points: 2 }
        ]
    },
    {
        id: 13,
        text: "I have a strong sense of aesthetics and design.",
        category: "creative",
        options: [
            { text: "Strongly Agree", points: 5 },
            { text: "Agree", points: 4 },
            { text: "Neutral", points: 3 },
            { text: "Disagree", points: 2 }
        ]
    },
    {
        id: 14,
        text: "I enjoy teaching or mentoring others.",
        category: "social",
        options: [
            { text: "Strongly Agree", points: 5 },
            { text: "Agree", points: 4 },
            { text: "Neutral", points: 3 },
            { text: "Disagree", points: 2 }
        ]
    },
    {
        id: 15,
        text: "I am confident in making important decisions.",
        category: "leadership",
        options: [
            { text: "Strongly Agree", points: 5 },
            { text: "Agree", points: 4 },
            { text: "Neutral", points: 3 },
            { text: "Disagree", points: 2 }
        ]
    }
];

// Career Database with Mappings
const careers = [
    {
        id: 1,
        title: "Software Engineer",
        description: "Design, develop, and maintain software applications and systems. Work with various programming languages and technologies to solve complex problems.",
        categories: ["technical", "analytical"],
        requiredSkills: ["Programming", "Problem Solving", "Logical Thinking"],
        salaryRange: "$80,000 - $150,000",
        education: "Bachelor's degree in Computer Science or related field"
    },
    {
        id: 2,
        title: "Data Scientist",
        description: "Analyze complex data sets to extract insights and build predictive models. Use statistical methods and machine learning to solve business problems.",
        categories: ["analytical", "technical"],
        requiredSkills: ["Statistics", "Programming", "Data Analysis"],
        salaryRange: "$90,000 - $160,000",
        education: "Bachelor's or Master's degree in Data Science, Statistics, or related field"
    },
    {
        id: 3,
        title: "UX/UI Designer",
        description: "Create user-friendly and visually appealing digital interfaces. Focus on user experience and design principles to enhance product usability.",
        categories: ["creative", "technical"],
        requiredSkills: ["Design", "User Research", "Prototyping"],
        salaryRange: "$70,000 - $130,000",
        education: "Bachelor's degree in Design, HCI, or related field"
    },
    {
        id: 4,
        title: "Graphic Designer",
        description: "Create visual concepts to communicate ideas that inspire and inform consumers. Work on branding, marketing materials, and digital content.",
        categories: ["creative"],
        requiredSkills: ["Design Software", "Creativity", "Visual Communication"],
        salaryRange: "$45,000 - $85,000",
        education: "Bachelor's degree in Graphic Design or related field"
    },
    {
        id: 5,
        title: "Project Manager",
        description: "Plan, execute, and oversee projects from start to finish. Coordinate teams, manage resources, and ensure project goals are met.",
        categories: ["leadership", "social"],
        requiredSkills: ["Organization", "Communication", "Leadership"],
        salaryRange: "$75,000 - $140,000",
        education: "Bachelor's degree and PMP certification preferred"
    },
    {
        id: 6,
        title: "Marketing Manager",
        description: "Develop and implement marketing strategies to promote products or services. Lead marketing campaigns and analyze market trends.",
        categories: ["creative", "leadership", "social"],
        requiredSkills: ["Marketing Strategy", "Communication", "Analytics"],
        salaryRange: "$70,000 - $130,000",
        education: "Bachelor's degree in Marketing or Business"
    },
    {
        id: 7,
        title: "Human Resources Manager",
        description: "Oversee recruitment, employee relations, and organizational development. Manage HR policies and foster a positive workplace culture.",
        categories: ["social", "leadership"],
        requiredSkills: ["Communication", "Conflict Resolution", "Leadership"],
        salaryRange: "$65,000 - $120,000",
        education: "Bachelor's degree in HR or related field"
    },
    {
        id: 8,
        title: "Financial Analyst",
        description: "Analyze financial data and trends to provide insights for business decisions. Prepare reports, forecasts, and investment recommendations.",
        categories: ["analytical"],
        requiredSkills: ["Financial Modeling", "Data Analysis", "Excel"],
        salaryRange: "$65,000 - $110,000",
        education: "Bachelor's degree in Finance or Accounting"
    },
    {
        id: 9,
        title: "Content Writer",
        description: "Create engaging written content for various platforms including websites, blogs, and social media. Research topics and craft compelling narratives.",
        categories: ["creative", "social"],
        requiredSkills: ["Writing", "Research", "SEO"],
        salaryRange: "$45,000 - $80,000",
        education: "Bachelor's degree in English, Communications, or related field"
    },
    {
        id: 10,
        title: "Business Analyst",
        description: "Bridge the gap between IT and business by analyzing processes and recommending improvements. Work with stakeholders to define requirements.",
        categories: ["analytical", "social"],
        requiredSkills: ["Analysis", "Communication", "Problem Solving"],
        salaryRange: "$70,000 - $120,000",
        education: "Bachelor's degree in Business or related field"
    }
];

// Initialize localStorage with default data if empty
function initializeData() {
    if (!localStorage.getItem('assessmentQuestions')) {
        localStorage.setItem('assessmentQuestions', JSON.stringify(assessmentQuestions));
    }
    if (!localStorage.getItem('careers')) {
        localStorage.setItem('careers', JSON.stringify(careers));
    }
    if (!localStorage.getItem('assessmentResults')) {
        localStorage.setItem('assessmentResults', JSON.stringify([]));
    }
}

// Call initialization
initializeData();