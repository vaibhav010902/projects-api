const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

app.use(express.static('./public'));

const projects = [
    {
        id: 1,
        type: "web",
        title: "Chatbot for Course Inquiry And Support",
        description: "This project is a Flask-based chatbot designed to assist users with course inquiries, enrollment, technical support, account management, and more. The chatbot uses natural language processing (NLP) with SpaCy and a Support Vector Machine (SVM) model for intent classification. The frontend is built with HTML, CSS, and JavaScript, providing a user-friendly interface for interacting with the chatbot.",
        tech: ["HTML","CSS","JavaScript","Python","Flask","Scikit-learn"],
        github: "https://github.com/vaibhav010902/Ed-Tech-Chatbot",
        thumbnail: "/thumbnail/chatbotforcourseinquiryandsupport.png"
    },   
    {
        id: 2,
        type: "data-analysis",
        title: "Marketing Analysis For ShopEasy",
        description: "Comprehensive Analysis: Created an interactive Power BI dashboard to analyze market trends and product performance over 2023–2025, enabling efficient decision-making. Automated ETL Workflows: Streamlined data extraction, transformation, and loading using SQL, Power Query, NumPy, and Pandas, ensuring accurate and up-to-date insights while reducing manual effort. Advanced Metrics: Implemented DAX measures to track conversion rates, sentiment trends, revenue growth, and regional performance. Data Visualization: Designed clear visualizations highlighting top-performing products, customer sentiment, and engagement metrics, contributing to improved marketing strategies.",
        tech: ["Python","SQL","Power BI","Numpy","Pandas","Data Visualization","Dashboard"],
        github: "https://github.com/vaibhav010902/Ride-Booking-Analysis-for-OLA",
        dashboard: "https://app.powerbi.com/view?r=eyJrIjoiNjUyMTNjOWQtYmRjZS00OTE3LTg0N2MtYTBlMDdhZmU2ZDQzIiwidCI6IjkwNWEwNDc2LTkyZWEtNDg1ZC1hNThjLTQ5M2I1MDU2NDRjNCJ9",
        thumbnail: "/thumbnail/marketinganalysisfroshopeasy.png"
    },
    {
        id: 3,
        type: "data-analysis",
        title: "Ride Booking Analysis Of OLA",
        description: "Developed an interactive Power BI dashboard to analyze 116K ride bookings, automating the ETL process using Power Query for efficient data cleaning and transformation. Implemented DAX measures to calculate metrics like booking success rates, cancellation trends, and revenue distribution across regions. Collaborated with stakeholders to define actionable KPIs, enabling better decision-making on surge pricing and customer retention strategies. Optimized visualization techniques to track real-time operational metrics, improving decision-making speed by 30%.",
        tech: ["Python","Power BI","Numpy","Pandas","Data Visualization","Dashboard"],
        github: "https://github.com/vaibhav010902/Ride-Booking-Analysis-for-OLA",
        dashboard: "https://app.powerbi.com/view?r=eyJrIjoiYzlmNzUyYzgtMjgzMC00OGM1LWJjZDctZmRhNjg0ODQ5YWZmIiwidCI6IjkwNWEwNDc2LTkyZWEtNDg1ZC1hNThjLTQ5M2I1MDU2NDRjNCJ9",
        thumbnail: "/thumbnail/ridebookinganalysisofola.png"
    },
    {
        id: 4,
        type: "data-analysis",
        title: "Sales Performance Analysis For Electrohub",
        description: "Designed and developed an interactive Power BI dashboard to analyze sales data from 2020–2024, enabling stakeholders to monitor performance and trends efficiently. Automated data extraction, transformation, and loading (ETL) processes using Power Query, reducing manual effort by 30% and ensuring accurate, up-to-date reporting. Leveraged DAX functions to create dynamic measures for tracking revenue, profit margins, and category-wise performance. Utilized data visualization techniques to highlight revenue growth, regional performance, and campaign effectiveness, driving a 10% improvement in strategic planning.",
        tech: ["Python","Power BI","Numpy","Pandas","Data Visualization","Dashboard"],
        github: "https://github.com/vaibhav010902/Sales-Analysis-Of-Electrohub",
        dashboard: "https://app.powerbi.com/view?r=eyJrIjoiNmJhOTdlNTQtYTY4MS00ZGQ1LWIyNjAtMzhlYTA0NTg1NzkwIiwidCI6IjkwNWEwNDc2LTkyZWEtNDg1ZC1hNThjLTQ5M2I1MDU2NDRjNCJ9",
        thumbnail: "/thumbnail/salesperformanceanalysisforelectrohub.png"
    },
    {
        id: 5,
        type: "data-analysis",
        title: "Season Analysis Of IPL and Players",
        description: "Built interactive dashboards in PowerBI to provide actionable insights into team performance and player selection during the IPL season. Analyzed 100+ matches to identify trends in player performance (e.g., batting averages, strike rates). ",
        tech: ["Python","Power BI","Numpy","Pandas","Data Visualization","Dashboard"],
        github: "https://github.com/vaibhav010902/IPL-Analysis",
        dashboard: "https://app.powerbi.com/view?r=eyJrIjoiYzlmNzUyYzgtMjgzMC00OGM1LWJjZDctZmRhNjg0ODQ5YWZmIiwidCI6IjkwNWEwNDc2LTkyZWEtNDg1ZC1hNThjLTQ5M2I1MDU2NDRjNCJ9",
        thumbnail: "/thumbnail/seasonanalsisofiplandplayers.png"
    }
]

app.get("/api/project",(req, res)=>{
    res.json(projects);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>console.log(`API running on port ${PORT}`));