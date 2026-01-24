const fs = require('fs');
const csv = require('csv-parser');

const inputFile = 'input_countries.csv';
const canadaFile = 'canada.txt';
const usaFile = 'usa.txt';

// Function to delete file if it exists
function deleteFileIfExists(filePath) {
    if (fs.existsSync(filePath)) {
        try {
            fs.unlinkSync(filePath);
            console.log(`${filePath} deleted successfully.`);
        } catch (err) {
            console.error(`Error deleting ${filePath}:`, err);
        }
    }
}

// a. Delete canada.txt and usa.txt if already exist
deleteFileIfExists(canadaFile);
deleteFileIfExists(usaFile);

// Write headers to the new files
const header = 'country,year,population\n';
fs.writeFileSync(canadaFile, header);
fs.writeFileSync(usaFile, header);

console.log('Processing data...');

// b. & c. Filter data of Canada and United States
fs.createReadStream(inputFile)
    .pipe(csv())
    .on('data', (row) => {
        // Ensure keys match the CSV column names (case-sensitive usually, but we'll check)
        const country = row.country;
        const year = row.year;
        const population = row.population;

        if (country && country.toLowerCase() === 'canada') {
            const line = `${country},${year},${population}\n`;
            fs.appendFileSync(canadaFile, line);
        }

        if (country && country.toLowerCase() === 'united states') {
            const line = `${country},${year},${population}\n`;
            fs.appendFileSync(usaFile, line);
        }
    })
    .on('end', () => {
        console.log('CSV file successfully processed.');
    });
