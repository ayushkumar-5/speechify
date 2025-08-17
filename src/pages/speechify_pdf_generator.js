/* global jsPDF */

// PDF Report Generator for Speechify Pro Analysis
// Enhanced with advanced customization options and modern styling
function generatePDFReport(analysisData, chartCanvases = null, config = {}) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

    // Default configuration with enhanced styling
    const defaultConfig = {
        primaryColor: config.primaryColor || '#1e3a8a', // Deep blue
        secondaryColor: config.secondaryColor || '#64748b',
        accentColor: config.accentColor || '#f59e0b', // Amber
        backgroundColor: config.backgroundColor || '#f8fafc',
        fontFamily: config.fontFamily || 'helvetica',
        headerLogo: config.headerLogo || null, // Base64 logo image
        showWatermark: config.showWatermark !== undefined ? config.showWatermark : true,
        watermarkText: config.watermarkText || 'Speechify Pro',
        showCoverPage: config.showCoverPage !== undefined ? config.showCoverPage : true,
        pageMargins: config.pageMargins || { top: 20, left: 20, right: 20, bottom: 20 },
        fontSizes: {
            title: config.fontSizes?.title || 24,
            subtitle: config.fontSizes?.subtitle || 14,
            section: config.fontSizes?.section || 16,
            body: config.fontSizes?.body || 10,
            metric: config.fontSizes?.metric || 12,
            footer: config.fontSizes?.footer || 8
        },
        gradient: config.gradient || {
            enabled: true,
            startColor: '#1e3a8a',
            endColor: '#3b82f6'
        }
    };

    let yPosition = defaultConfig.pageMargins.top;

    // Cover Page
    if (defaultConfig.showCoverPage) {
        // Gradient background
        if (defaultConfig.gradient.enabled && typeof doc.createLinearGradient === 'function') {
            const gradient = doc.createLinearGradient(0, 0, 210, 50);
            gradient.addColorStop(0, defaultConfig.gradient.startColor);
            gradient.addColorStop(1, defaultConfig.gradient.endColor);
            doc.setFillColor(gradient);
            doc.rect(0, 0, 210, 50, 'F');
        } else {
            doc.setFillColor(defaultConfig.primaryColor);
            doc.rect(0, 0, 210, 50, 'F');
        }

        // Logo (if provided)
        if (defaultConfig.headerLogo) {
            doc.addImage(defaultConfig.headerLogo, 'PNG', 20, 10, 30, 30);
        }

        // Cover title
        doc.setFont(defaultConfig.fontFamily, 'bold');
        doc.setFontSize(defaultConfig.fontSizes.title);
        doc.setTextColor(255, 255, 255);
        doc.text('Speech Analysis Report', 60, 25);
        doc.setFontSize(defaultConfig.fontSizes.subtitle);
        doc.text(analysisData.title, 60, 35);
        doc.addPage();
        yPosition = defaultConfig.pageMargins.top;
    }

    // Watermark
    if (defaultConfig.showWatermark) {
        doc.setFontSize(60);
        doc.setFont(defaultConfig.fontFamily, 'normal');
        doc.setTextColor(230, 230, 230);
        doc.text(defaultConfig.watermarkText, 20, 150, { angle: 45 });
    }

    // Header
    doc.setFillColor(defaultConfig.primaryColor);
    doc.rect(0, 0, 210, 30, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(defaultConfig.fontSizes.subtitle);
    doc.setFont(defaultConfig.fontFamily, 'bold');
    doc.text('Speechify Pro', defaultConfig.pageMargins.left, 15);
    doc.text(`Generated on: ${analysisData.date}`, defaultConfig.pageMargins.left, 25);

    // Reset for content
    doc.setTextColor(0, 0, 0);
    yPosition += 40;

    // Title
    doc.setFontSize(defaultConfig.fontSizes.title);
    doc.setFont(defaultConfig.fontFamily, 'bold');
    doc.text(analysisData.title, defaultConfig.pageMargins.left, yPosition);
    yPosition += 15;

    // Overall Score Section
    doc.setFontSize(defaultConfig.fontSizes.section);
    doc.setFont(defaultConfig.fontFamily, 'bold');
    doc.text('Overall Performance', defaultConfig.pageMargins.left, yPosition);
    yPosition += 15;

    // Score Circle
    doc.setFillColor(defaultConfig.backgroundColor);
    doc.circle(defaultConfig.pageMargins.left + 20, yPosition, 25, 'F');
    doc.setDrawColor(defaultConfig.accentColor);
    doc.setLineWidth(2);
    doc.circle(defaultConfig.pageMargins.left + 20, yPosition, 25);
    
    doc.setFontSize(defaultConfig.fontSizes.title);
    doc.setTextColor(defaultConfig.primaryColor);
    doc.text(`${analysisData.overallScore}/100`, defaultConfig.pageMargins.left + 10, yPosition + 5);
    
    doc.setFontSize(defaultConfig.fontSizes.body);
    doc.setTextColor(defaultConfig.accentColor);
    doc.text(getScoreRating(analysisData.overallScore), defaultConfig.pageMargins.left + 10, yPosition + 15);
    yPosition += 40;

    // Key Metrics Section
    doc.setFontSize(defaultConfig.fontSizes.section);
    doc.setFont(defaultConfig.fontFamily, 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text('Key Metrics', defaultConfig.pageMargins.left, yPosition);
    yPosition += 15;

    // Metrics Grid with Icons
    const metrics = [
        { label: 'Duration', value: analysisData.duration, unit: '', icon: '🕒' },
        { label: 'Word Count', value: analysisData.wordCount, unit: 'words', icon: '📜' },
        { label: 'Speaking Speed', value: analysisData.speakingSpeed, unit: 'WPM', icon: '🚀' },
        { label: 'Filler Words', value: analysisData.fillerUsage, unit: 'of total words', icon: '🗣️' }
    ];

    metrics.forEach((metric, index) => {
        const x = defaultConfig.pageMargins.left + (index % 2) * 85;
        const y = yPosition + Math.floor(index / 2) * 30;

        // Metric Card
        doc.setFillColor(defaultConfig.backgroundColor);
        doc.roundedRect(x, y - 5, 80, 25, 3, 3, 'F');
        doc.setDrawColor(defaultConfig.secondaryColor);
        doc.roundedRect(x, y - 5, 80, 25, 3, 3);

        // Icon
        doc.setFontSize(12);
        doc.text(metric.icon, x + 5, y + 5);
        
        // Label
        doc.setFontSize(defaultConfig.fontSizes.body);
        doc.setFont(defaultConfig.fontFamily, 'normal');
        doc.setTextColor(defaultConfig.secondaryColor);
        doc.text(metric.label, x + 15, y + 3);
        
        // Value
        doc.setFontSize(defaultConfig.fontSizes.metric);
        doc.setFont(defaultConfig.fontFamily, 'bold');
        doc.setTextColor(0, 0, 0);
        doc.text(`${metric.value} ${metric.unit}`, x + 15, y + 12);
    });

    yPosition += 70;

    // Filler Words Breakdown
    if (analysisData.fillerWords && Object.keys(analysisData.fillerWords).length > 0) {
        doc.setFontSize(defaultConfig.fontSizes.section);
        doc.setFont(defaultConfig.fontFamily, 'bold');
        doc.setTextColor(0, 0, 0);
        doc.text('Filler Words Breakdown', defaultConfig.pageMargins.left, yPosition);
        yPosition += 15;

        Object.entries(analysisData.fillerWords).forEach(([word, count]) => {
            doc.setFillColor(defaultConfig.backgroundColor);
            doc.rect(defaultConfig.pageMargins.left, yPosition - 5, 170, 10, 'F');
            doc.setFontSize(defaultConfig.fontSizes.body);
            doc.setFont(defaultConfig.fontFamily, 'normal');
            doc.text(`• "${word}": ${count} times`, defaultConfig.pageMargins.left + 5, yPosition);
            yPosition += 12;
        });
        yPosition += 10;
    }

    // Charts Section
    if (chartCanvases && Object.keys(chartCanvases).length > 0) {
        doc.addPage();
        yPosition = defaultConfig.pageMargins.top;

        doc.setFontSize(defaultConfig.fontSizes.section);
        doc.setFont(defaultConfig.fontFamily, 'bold');
        doc.setTextColor(0, 0, 0);
        doc.text('Performance Charts', defaultConfig.pageMargins.left, yPosition);
        yPosition += 20;

        const charts = [
            { key: 'fillerWords', title: 'Filler Words Usage' },
            { key: 'speakingSpeed', title: 'Speaking Speed Over Time' },
            { key: 'pauseFrequency', title: 'Pause Frequency Distribution' }
        ];

        charts.forEach(chart => {
            if (chartCanvases[chart.key]) {
                if (yPosition > 200) {
                    doc.addPage();
                    yPosition = defaultConfig.pageMargins.top;
                }

                doc.setFontSize(defaultConfig.fontSizes.subtitle);
                doc.setFont(defaultConfig.fontFamily, 'bold');
                doc.text(chart.title, defaultConfig.pageMargins.left, yPosition);
                yPosition += 10;

                const chartImg = chartCanvases[chart.key].toDataURL('image/png');
                doc.addImage(chartImg, 'PNG', defaultConfig.pageMargins.left, yPosition, 170, 80);
                yPosition += 90;
            }
        });
    }

    // Transcript Section
    doc.addPage();
    yPosition = defaultConfig.pageMargins.top;

    doc.setFontSize(defaultConfig.fontSizes.section);
    doc.setFont(defaultConfig.fontFamily, 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text('Transcript', defaultConfig.pageMargins.left, yPosition);
    yPosition += 15;

    doc.setFontSize(defaultConfig.fontSizes.body);
    doc.setFont(defaultConfig.fontFamily, 'normal');
    doc.setTextColor(defaultConfig.secondaryColor);

    const transcriptLines = doc.splitTextToSize(analysisData.transcript, 170);
    transcriptLines.forEach(line => {
        if (yPosition > 270) {
            doc.addPage();
            yPosition = defaultConfig.pageMargins.top;
        }
        doc.text(line, defaultConfig.pageMargins.left, yPosition);
        yPosition += 6;
    });

    // Suggestions Section
    doc.addPage();
    yPosition = defaultConfig.pageMargins.top;

    doc.setFontSize(defaultConfig.fontSizes.section);
    doc.setFont(defaultConfig.fontFamily, 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text('Improvement Suggestions', defaultConfig.pageMargins.left, yPosition);
    yPosition += 15;

    analysisData.suggestions.forEach((suggestion, index) => {
        doc.setFillColor(defaultConfig.accentColor);
        doc.roundedRect(defaultConfig.pageMargins.left, yPosition - 5, 170, 25, 3, 3, 'F');
        doc.setDrawColor(defaultConfig.primaryColor);
        doc.roundedRect(defaultConfig.pageMargins.left, yPosition - 5, 170, 25, 3, 3);

        doc.setFontSize(defaultConfig.fontSizes.metric);
        doc.setFont(defaultConfig.fontFamily, 'bold');
        doc.setTextColor(255, 255, 255);
        doc.text(`${index + 1}.`, defaultConfig.pageMargins.left + 5, yPosition + 5);

        doc.setFontSize(defaultConfig.fontSizes.body);
        doc.setFont(defaultConfig.fontFamily, 'normal');
        const suggestionLines = doc.splitTextToSize(suggestion, 150);
        suggestionLines.forEach((line, lineIndex) => {
            doc.text(line, defaultConfig.pageMargins.left + 15, yPosition + 5 + (lineIndex * 5));
        });

        yPosition += 30 + (suggestionLines.length - 1) * 5;
    });

    // Footer
    const totalPages = doc.internal.getNumberOfPages();
    for (let i = defaultConfig.showCoverPage ? 2 : 1; i <= totalPages; i++) {
        doc.setPage(i);
        doc.setFontSize(defaultConfig.fontSizes.footer);
        doc.setFont(defaultConfig.fontFamily, 'normal');
        doc.setTextColor(defaultConfig.secondaryColor);
        doc.text(`Page ${i - (defaultConfig.showCoverPage ? 1 : 0)} of ${totalPages - (defaultConfig.showCoverPage ? 1 : 0)}`, 
                defaultConfig.pageMargins.left, 285);
        doc.text(defaultConfig.watermarkText, 150, 285);
    }

    return doc;
}

// Helper function to get score rating
function getScoreRating(score) {
    if (score >= 90) return 'Excellent';
    if (score >= 80) return 'Good';
    if (score >= 70) return 'Fair';
    if (score >= 60) return 'Needs Improvement';
    return 'Poor';
}

// Function to capture chart canvases
function captureChartCanvases() {
    const chartCanvases = {};
    
    const canvases = document.querySelectorAll('canvas');
    canvases.forEach((canvas, index) => {
        const parentCard = canvas.closest('.card, [class*="card"]');
        if (parentCard) {
            const titleElement = parentCard.querySelector('h3, h2, [class*="title"]');
            const title = titleElement ? titleElement.textContent.toLowerCase() : `chart_${index}`;
            
            if (title.includes('filler') || title.includes('words')) {
                chartCanvases.fillerWords = canvas;
            } else if (title.includes('speed') || title.includes('time')) {
                chartCanvases.speakingSpeed = canvas;
            } else if (title.includes('pause') || title.includes('frequency')) {
                chartCanvases.pauseFrequency = canvas;
            }
        }
    });
    
    return chartCanvases;
}

// Function to capture charts by ID or class
function captureChartCanvasesBySelector() {
    const chartCanvases = {};
    
    const fillerWordsCanvas = document.querySelector('#fillerWordsChart canvas, .filler-words-chart canvas');
    const speakingSpeedCanvas = document.querySelector('#speakingSpeedChart canvas, .speaking-speed-chart canvas');
    const pauseFrequencyCanvas = document.querySelector('#pauseFrequencyChart canvas, .pause-frequency-chart canvas');
    
    if (fillerWordsCanvas) chartCanvases.fillerWords = fillerWordsCanvas;
    if (speakingSpeedCanvas) chartCanvases.speakingSpeed = speakingSpeedCanvas;
    if (pauseFrequencyCanvas) chartCanvases.pauseFrequency = pauseFrequencyCanvas;
    
    return chartCanvases;
}

// Function to download PDF with charts
function downloadPDFReportWithCharts(config = {}) {
    const analysisData = {
        title: "Echocare project",
        date: "7/17/2025, 1:02:48 AM",
        overallScore: 80,
        duration: "2.5 minutes",
        wordCount: 306,
        speakingSpeed: 150,
        fillerUsage: "0.7%",
        pauseFrequency: 7,
        fillerWords: {
            "uh": 1,
            "um": 2
        },
        transcript: "Imagine if technology could help people remember the moments that matter. Introducing EchoCare, an AI-powered memory companion designed for dementia patients and their caregivers. Memory loss can make everyday life challenging and isolating. Conversations are forgotten, tasks are missed, and loved ones struggle to keep up. ECHO Care was born to address this with empathy and technology. ECHO Care listens, transcribes, and summarizes daily conversations in real time. It automatically creates memory cues and to-do lists, helping patients stay connected to their daily lives while providing caregivers with meaningful insights. We built EchoCare using React.js for an accessible interface and Node.js for real-time processing. We integrated Google Speech-to-Text and Natural Language take my medicine at 4pm. Shows live transcription. EcoCare instantly transcribes this and automatically generates a task list. Buy groceries, call daughter, medicine at 4 p.m. Caregivers can view this task in real time helping them support their loved ones with accuracy and care. We face challenges like handling noisy audio and building a UI that's simple for elderly users. caregivers with real-time insights. At the end of each day, ECHO Care provides a summarized overview of all key tasks and conversations helping users recall their entire day easily. ECHO Care Speak. Remember, live freely. Our vision is to partner with health organizations to bring ECHO Care to real-world care settings. Thank you.",
        suggestions: [
            "Reduce filler word usage by practicing mindful speaking to improve clarity and fluency.",
            "Slow down the speaking speed slightly for better pacing and easier understanding.",
            "Consider using visual aids or props to aid in explanation and demonstrate the features of EchoCare more effectively."
        ]
    };

    const chartCanvases = captureChartCanvases();
    if (Object.keys(chartCanvases).length === 0) {
        const chartCanvasesBySelector = captureChartCanvasesBySelector();
        Object.assign(chartCanvases, chartCanvasesBySelector);
    }

    const doc = generatePDFReport(analysisData, chartCanvases, config);
    doc.save(`${analysisData.title}_Analysis_Report.pdf`);
}

// Function to download PDF with custom charts
function downloadPDFReportWithCustomCharts(fillerWordsChart, speakingSpeedChart, pauseFrequencyChart, config = {}) {
    const analysisData = {
        title: "Echocare project",
        date: "7/17/2025, 1:02:48 AM",
        overallScore: 80,
        duration: "2.5 minutes",
        wordCount: 306,
        speakingSpeed: 150,
        fillerUsage: "0.7%",
        pauseFrequency: 7,
        fillerWords: {
            "uh": 1,
            "um": 2
        },
        transcript: "Imagine if technology could help people remember the moments that matter. Introducing EchoCare, an AI-powered memory companion designed for dementia patients and their caregivers. Memory loss can make everyday life challenging and isolating. Conversations are forgotten, tasks are missed, and loved ones struggle to keep up. ECHO Care was born to address this with empathy and technology. ECHO Care listens, transcribes, and summarizes daily conversations in real time. It automatically creates memory cues and to-do lists, helping patients stay connected to their daily lives while providing caregivers with meaningful insights. We built EchoCare using React.js for an accessible interface and Node.js for real-time processing. We integrated Google Speech-to-Text and Natural Language take my medicine at 4pm. Shows live transcription. EcoCare instantly transcribes this and automatically generates a task list. Buy groceries, call daughter, medicine at 4 p.m. Caregivers can view this task in real time helping them support their loved ones with accuracy and care. We face challenges like handling noisy audio and building a UI that's simple for elderly users. caregivers with real-time insights. At the end of each day, ECHO Care provides a summarized overview of all key tasks and conversations helping users recall their entire day easily. ECHO Care Speak. Remember, live freely. Our vision is to partner with health organizations to bring ECHO Care to real-world care settings. Thank you.",
        suggestions: [
            "Reduce filler word usage by practicing mindful speaking to improve clarity and fluency.",
            "Slow down the speaking speed slightly for better pacing and easier understanding.",
            "Consider using visual aids or props to aid in explanation and demonstrate the features of EchoCare more effectively."
        ]
    };
    
    // Generate PDF
    const doc = generatePDFReport(analysisData);
    
    // Download the PDF
    doc.save(`${analysisData.title}_Analysis_Report.pdf`);
}

// Example usage:
// Add this to your download button's click event
// document.getElementById('downloadPdfBtn').addEventListener('click', downloadPDFReport);

// If you want to customize the data, you can call generatePDFReport with your own data:
/*
const customConfig = {
    primaryColor: '#2c5282',
    accentColor: '#ed8936',
    fontFamily: 'times',
    headerLogo: 'data:image/png;base64,...', // Add your logo base64
    showWatermark: false,
    showCoverPage: true,
    fontSizes: {
        title: 28,
        subtitle: 16,
        section: 18,
        body: 11,
        metric: 14,
        footer: 9
    },
    gradient: {
        enabled: true,
        startColor: '#2c5282',
        endColor: '#63b3ed'
    }
};

const customDoc = generatePDFReport(customData);
customDoc.save('custom_report.pdf');
*/