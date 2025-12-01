# Interactive A/B Test Conversion Chart

This project implements an interactive conversion rate dashboard based on A/B testing data. It visualizes how different variations perform over time, supports switching between daily and weekly views, and allows enabling or disabling specific test variations.  
The application is built with React and TypeScript, uses Recharts for data visualization, and CSS Modules for styling.

---

## Live Demo
GitHub Pages link will be added after deployment:  
https://OligaHan.github.io/ab-test-conversion-chart/

---

## Features

### Core Functionality
- Interactive line chart displaying conversion rate for each variation.
- Conversion rate calculation based on the formula:
(conversions / visits) * 100

markdown
- Hover interaction with a vertical guide line and tooltip containing formatted values.
- All values displayed as percentages (chart ticks, tooltip, table cells).
- At least one variation must always remain visible.
- Variation selector to toggle chart lines.
- Day/Week data modes:
- **Daily** – raw row-based dataset
- **Weekly** – aggregated conversion rates
- Automatic X and Y axis domain recalculation depending on visible variations.
- Responsive layout for screen widths between 671px and 1300px.
- Data table below the chart displaying the exact numerical values used for rendering.

### Planned Enhancements (not implemented)
- Light/Dark theme toggle
- Chart zoom and reset
- Alternative chart styles (smooth, area)
- Export chart to PNG

---

## Chosen Visualization Library

**Recharts** was selected due to:
- readable API for multi-line rendering,
- built-in domain recalculation,
- customizable tooltip content,
- percentage formatting support,
- responsive layout behavior.

---

## Project Structure

src/
components/
ConversionChart/
ConversionsTable/
ui/
VariantsSelector/
data/
data.json
utils/
prepareChartData.ts
prepareWeeklyChartData.ts
types/
dataTypes.ts
App.module.css
App.tsx
main.tsx

---

## Data Preparation

The dataset consists of visits and conversions for each variation per date.

### Daily Dataset

`prepareChartData()` iterates through each record and produces conversion rates based on `(conversions / visits) * 100`:

```ts
{
  date: '2025-01-01',
  Original: 11.59,
  Variation A: 17.16,
  Variation B: 22.74,
  Variation C: 23.52
}
Weekly Aggregation
prepareWeeklyChartData() groups raw records into 7-day blocks, sums visits and conversions, and calculates the cumulative conversion rate:

ts
{
  date: '2025-01-01',
  Original: 12.62,
  Variation A: 18.34,
  Variation B: 22.21
}
Aggregation strictly follows the requirement of fixed 7-day chunks.
Both datasets are computed in advance and switched based on UI mode.

UI Controls
Variation Selector
Multiple checkboxes to toggle visible variations.

The last remaining variation cannot be disabled.

Chart and table re-render instantly based on selection.

Day/Week Mode Switch
Toggles rendering source between daily and aggregated weekly datasets.

Chart Implementation
The chart is implemented with Recharts.LineChart and includes:

percentage-based Y-axis values,

automatic domain scaling,

tooltip with formatted percentage values,

monotone line curves,

one color per variation,

no data point markers for cleaner analytical appearance.

Basic structure:

jsx
<LineChart data={currentData}>
  <CartesianGrid />
  <XAxis dataKey="date" />
  <YAxis domain={['auto', 'auto']} />
  <Tooltip formatter={...} />
  <Line dataKey="Original" />
  <Line dataKey="Variation A" />
  <Line dataKey="Variation B" />
  <Line dataKey="Variation C" />
</LineChart>
Table
A numeric table is rendered under the chart. It displays conversion rate values for all selected variations:

Values match the ones used for chart rendering.

All numbers are formatted as percentages.

Values are rounded to two decimals.

Responsiveness
The UI adapts layout based on screen width.
When insufficient space is available, controls switch into a vertical layout.
The component set has been tested between 671px and 1300px.

Local Setup
Clone the repository:
git clone https://github.com/OligaHan/ab-test-conversion-chart.git

Install dependencies:
npm install

Start development server:
npm run dev

Open in browser:
http://localhost:5173/

Deployment (GitHub Pages)
Recommended approach:
https://github.com/rafgraph/spa-github-pages

Steps:

Install helper package:
npm install --save-dev gh-pages

Add to package.json:
json
"homepage": "https://OligaHan.github.io/ab-test-conversion-chart/",
"scripts": {
  "build": "vite build",
  "deploy": "gh-pages -d dist"
}
Deploy:

npm run build
npm run deploy
After deployment, application will be available at:

https://OligaHan.github.io/ab-test-conversion-chart/

Notes
Recharts provides native axis scaling, tooltips, and multi-line rendering which made it suitable for this task.
Weekly aggregation follows fixed 7-day blocks.
UI state is kept locally within App.tsx for clarity.
TypeScript typings ensure data consistency and prevent mismatches.

Author
Frontend Developer:
Olga Khan