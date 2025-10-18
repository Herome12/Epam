// This function fetches all data from the local JSON file
async function getSiteData() {
    try {
        const response = await fetch('src/data/posts.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Could not fetch site data:", error);
        // Return empty arrays as a fallback
        return {
            featuredToursData: [],
            newsData: [],
            faqData: []
        };
    }
}
